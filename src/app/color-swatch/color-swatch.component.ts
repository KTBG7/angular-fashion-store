import { Component, computed, input, model } from "@angular/core";

type ColorSwatchVariant = "md" | "lg";

const ColorSwatchClasses = {
  md: {
    container: "p-1 gap-2 w-6 h-6",
    circle: "w-4 h-4 rounded-full relative flex items-center justify-center ",
  },
  lg: {
    container:
      "flex items-center justify-center gap-[1.166875rem] p-[0.583125rem]",
    circle:
      "relative w-9.5 h-9.5 flex items-center justify-center hover:not-data-[selected=true]:border-[2.33px] hover:not-data-[selected=true]:border-[#C7D2FE] focus:not-data-[selected=true]:inset-ring-[0.583125rem] focus:not-data-[selected=true]:inset-ring-[#444CE7]/12 data-[selected=true]:inset-ring-2 data-[selected=true]:inset-ring-white data-[selected=true]:outline-1 data-[selected=true]:outline-[#444CE7] rounded-full",
  },
};

@Component({
  selector: "app-color-swatch",
  imports: [],
  templateUrl: "./color-swatch.component.html",
  styleUrl: "./color-swatch.component.css",
})
export class ColorSwatchComponent {
  color = input.required<string>();
  selectable = input.required<boolean>();
  selected = input<boolean>(false);
  outOfStock = input<boolean>(false);
  variant = input<ColorSwatchVariant>("md");
  readonly containerClasses = computed(
    () => ColorSwatchClasses[this.variant()].container,
  );
  readonly circleClasses = computed(
    () => ColorSwatchClasses[this.variant()].circle,
  );

  swatchStyle = computed(() => {
    return { backgroundColor: this.color() };
  });
}
