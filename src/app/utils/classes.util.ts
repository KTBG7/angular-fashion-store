export type ComposeClassesArgs = {
  variant: string;
  size: string;
  customClass?: string;
};
export const composeClasses: ({
  variant,
  size,
  customClass,
}: ComposeClassesArgs) => string = ({
  variant,
  size,
  customClass,
}: ComposeClassesArgs) => {
  console.log("running");
  return `${variant} ${size}${customClass ? ` ${customClass}` : ""}`;
};
