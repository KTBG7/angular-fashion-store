import { Injectable } from "@angular/core";

export type ComposeClassesArgs = {
  variant: string;
  size: string;
  customClass?: string;
};

@Injectable({
  providedIn: "root",
})
export class StylingService {
  composeClasses({ variant, size, customClass }: ComposeClassesArgs) {
    return `${variant} ${size}${customClass ? ` ${customClass}` : ""}`;
  }
}
