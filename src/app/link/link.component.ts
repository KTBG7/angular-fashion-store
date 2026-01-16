import {
  Component,
  computed,
  inject,
  input,
  InputOptionsWithTransform,
  InputSignal,
  InputSignalWithTransform,
  signal,
} from "@angular/core";
import {
  LinkSize,
  LinkSizes,
  LinkVariant,
  LinkVariants,
} from "../types/link.types";
import { LinkSizeClasses, LinkVariantClasses } from "../utils/link.util";
import { StylingService } from "../services/styling.service";

@Component({
  selector: "a[appLink]",
  host: {
    "[class]":
      "stylingService.composeClasses({variant: variant(), size: size()})",
  },
  templateUrl: "./link.component.html",
  styleUrl: "./link.component.css",
})
export class LinkComponent {
  private readonly stylingService = inject(StylingService);
  variant: InputSignalWithTransform<string, LinkVariant> = input(
    LinkVariantClasses[LinkVariants.gray],
    {
      transform: (inputVariant: LinkVariant) =>
        LinkVariantClasses[inputVariant],
    },
  );
  size: InputSignalWithTransform<string, LinkSize> = input(LinkSizes.md, {
    transform: (inputSize: LinkSize) => LinkSizeClasses[inputSize],
  });
}
