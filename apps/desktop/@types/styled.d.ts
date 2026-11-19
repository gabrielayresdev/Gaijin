import "styled-components";
import { theme } from "../src/styles/theme.ts";

declare module "styled-components" {
  type ThemeType = typeof theme;

  export interface DefaultTheme extends ThemeType {}
}
