export const ButtonSizes = {
  sm: "sm",
  md: "md",
  lg: "lg",
  xl: "xl",
  xxl: "2xl",
} as const;

export const ButtonVariants = {
  primary: "primary",
  secondary: "secondary",
  tertiary: "tertiary",
} as const;

export type ButtonVariant = keyof typeof ButtonVariants;

export type ButtonSize = keyof typeof ButtonSizes;
