/* eslint-env node */
const fs = require("node:fs")
const path = require("node:path")
const ts = require("typescript")

const slash = (file) => file.replaceAll(path.sep, "/")
const isShared = (file) =>
  file.startsWith("src/components/") && !file.startsWith("src/components/sakina/")
const isUiCode = (file) => file.startsWith("src/components/") || file.startsWith("src/screens/")
const exported = (node) =>
  node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)
const layoutSpacing = new Set([
  "gap",
  "rowGap",
  "columnGap",
  "padding",
  "paddingTop",
  "paddingBottom",
  "paddingLeft",
  "paddingRight",
  "paddingStart",
  "paddingEnd",
  "paddingHorizontal",
  "paddingVertical",
  "margin",
  "marginTop",
  "marginBottom",
  "marginLeft",
  "marginRight",
  "marginStart",
  "marginEnd",
  "marginHorizontal",
  "marginVertical",
])
const propertyName = (name) =>
  ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : undefined

/** Check names and resolved imports, including relative paths that bypass ESLint patterns. */
function inspectUiArchitecture(fileName, text, resolveImport) {
  const file = slash(fileName)
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true)
  const violations = []
  const report = (message) => violations.push(`${file}: ${message}`)
  const shared = isShared(file)
  const central = file === "src/components/ui/index.ts"
  if (isUiCode(file)) {
    const inspectStyle = (node) => {
      if (ts.isPropertyAssignment(node)) {
        const name = propertyName(node.name)
        if (
          name &&
          layoutSpacing.has(name) &&
          ts.isNumericLiteral(node.initializer) &&
          Number(node.initializer.text) !== 0
        ) {
          report(`Use Mizan spacing tokens for ${name}; raw numeric spacing is not allowed.`)
        }
      }
      if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
        const variableName = node.name.text
        if (
          /copy|labels|translations/i.test(variableName) &&
          node.initializer &&
          ts.isObjectLiteralExpression(node.initializer)
        ) {
          const locales = new Set(
            node.initializer.properties.map((property) =>
              ts.isPropertyAssignment(property) ? propertyName(property.name) : undefined,
            ),
          )
          if (locales.has("ar") && locales.has("en")) {
            report("Keep bilingual copy dictionaries in src/i18n; use translation keys in UI code.")
          }
        }
      }
      ts.forEachChild(node, inspectStyle)
    }
    inspectStyle(source)
  }
  if (shared && file.endsWith(".tsx") && !path.basename(file).startsWith("App")) {
    report("Reusable component filenames must start with App.")
  }
  for (const node of source.statements) {
    if (shared && exported(node)) {
      const names = ts.isVariableStatement(node)
        ? node.declarationList.declarations
            .filter((declaration) => ts.isIdentifier(declaration.name))
            .map((declaration) => declaration.name.text)
        : node.name && ts.isIdentifier(node.name)
          ? [node.name.text]
          : []
      for (const name of names) {
        if (/^[A-Z]/.test(name) && !/^[A-Z_]+$/.test(name) && !name.startsWith("App")) {
          report(`Reusable declaration ${name} must start with App.`)
        }
      }
    }
    if (central && ts.isExportDeclaration(node)) {
      if (!node.exportClause || !ts.isNamedExports(node.exportClause)) {
        report("The UI entry point must use explicit App-prefixed exports.")
      } else {
        for (const specifier of node.exportClause.elements) {
          if (!specifier.name.text.startsWith("App"))
            report(`Public UI export ${specifier.name.text} must start with App.`)
        }
      }
    }
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      const specifier = node.moduleSpecifier.text
      const themeIntegration = /^src\/theme\/tamagui[.-]/.test(file)
      if (specifier.startsWith("@tamagui/") && !shared && !themeIntegration) {
        report("Tamagui imports belong in shared UI or theme integration.")
      }
      const target = resolveImport(specifier)
      if (!shared && target && isShared(target) && target !== "src/components/ui/index.ts") {
        report(`Import ${specifier} through @/components/ui.`)
      }
    }
  }
  return violations
}

function main() {
  const root = path.resolve(__dirname, "..")
  const config = ts.readConfigFile(path.join(root, "tsconfig.json"), ts.sys.readFile)
  const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root)
  const violations = parsed.fileNames
    .filter(
      (file) =>
        file.startsWith(path.join(root, "src") + path.sep) &&
        !/\.(test|spec)\.[cm]?[jt]sx?$/.test(file),
    )
    .flatMap((file) =>
      inspectUiArchitecture(
        slash(path.relative(root, file)),
        fs.readFileSync(file, "utf8"),
        (specifier) => {
          const target = ts.resolveModuleName(specifier, file, parsed.options, ts.sys)
            .resolvedModule?.resolvedFileName
          return target ? slash(path.relative(root, target)) : undefined
        },
      ),
    )
  if (violations.length) {
    console.error(violations.join("\n"))
    process.exitCode = 1
  } else {
    console.log("UI architecture check passed.")
  }
}

module.exports = { inspectUiArchitecture }
if (require.main === module) main()
