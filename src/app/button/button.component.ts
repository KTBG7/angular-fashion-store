import {
  Component,
  input,
  InputSignal,
  InputSignalWithTransform,
} from "@angular/core";
import {
  ButtonSize,
  ButtonSizes,
  ButtonVariant,
  ButtonVariants,
} from "../types/button.types";
import { ButtonVariantClasses, ButtonSizeClasses } from "../utils/button.util";

@Component({
  selector: "button[appButton]",
  imports: [],
  templateUrl: "./button.component.html",
  styleUrl: "./button.component.css",
  host: {
    "[class.button-sm]": "size() === 'sm'",
    "[class.button-md]": "size() === 'md'",
    "[class.button-lg]": "size() === 'lg'",
    "[class.button-xl]": "size() === 'xl'",
    "[class.button-2xl]": "size() === '2xl'",
  },
})
export class ButtonComponent {
  variant: InputSignalWithTransform<string, ButtonVariant> = input(
    ButtonVariantClasses[ButtonVariants.primary],
    {
      transform: (inputVariant: ButtonVariant) =>
        ButtonVariantClasses[inputVariant],
    },
  );
  size: InputSignalWithTransform<string, ButtonSize> = input(ButtonSizes.md, {
    transform: (inputSize: ButtonSize) => ButtonSizeClasses[inputSize],
  });
}
