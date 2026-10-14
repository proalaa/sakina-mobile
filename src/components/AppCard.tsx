import { Card as TamaguiCard } from "@tamagui/card"
import { styled } from "@tamagui/core"

import { elevation } from "@/theme/mizan"

/** A surface; headings, content and actions are composed by the caller. */
export const AppCard = styled(TamaguiCard, {
  name: "AppCard",
  unstyled: true,
  backgroundColor: "$mizanSurfaceBase",
  borderColor: "$mizanBorderSubtle",
  borderRadius: "$lg",
  padding: "$5",
  gap: "$4",
  ...elevation.flat,
})
