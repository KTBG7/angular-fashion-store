export const LinkSizes = {
  sm: "sm",
  md: "md",
  lg: "lg",
  xl: "xl",
  xxl: "2xl",
} as const;
export const LinkVariants = {
  color: "color",
  gray: "gray",
} as const;

export type LinkVariant = (typeof LinkVariants)[keyof typeof LinkVariants];

export type LinkSize = keyof typeof LinkSizes;
