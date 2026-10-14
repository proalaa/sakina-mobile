# Shared UI refactor — completed implementation record

The initial plan to preserve Ignite wrapper APIs was superseded by the accepted [Mizan UI Components specification](../specs/2026-10-14-shared-components-tamagui-design.md) and [ADR 0002](../../adr/0002-tamagui-as-mizan-implementation-foundation.md). Future work follows those documents, not the original compatibility migration.

Completed changes:

- Replace legacy wrapper contracts and generic Toggle interaction with Mizan defaults implemented using Tamagui controls.
- Centralize exports at `@/components/ui`; migrate existing application consumers.
- Prefix reusable declarations, filenames and public types with App.
- Preserve required localization and platform services; document and test narrow native accessibility adapters.
- Enforce UI naming and resolved import boundaries in the existing repository check and CI.

Verification and pending native presentation checks are recorded in [UI Components verification](../../design/ui-components-verification.md).
