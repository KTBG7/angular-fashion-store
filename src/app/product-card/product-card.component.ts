import { Component, inject, input } from "@angular/core";
import { Product } from "../models/product.model";
import { ColorSwatchComponent } from "../color-swatch/color-swatch.component";
import { Router } from "@angular/router";

@Component({
  selector: "app-product-card",
  imports: [ColorSwatchComponent],
  host: {
    class: "focusRing rounded-lg",
  },
  templateUrl: "./product-card.component.html",
  styleUrl: "./product-card.component.css",
})
export class ProductCardComponent {
  productDetails = input.required<Product>();
  colorSelection = input.required<boolean>();
  private readonly router = inject(Router);
  image: string = "";
  selectedColor: string = "";
  originalPrice: string | undefined;
  currentPrice: string = "";

  ngOnInit() {
    this.setProductImageAndPriceBasedOnInventory();
  }
  setProductImageAndPriceBasedOnInventory() {
    let i = 0;
    let j = 0;
    while (i < this.productDetails().inventory.length) {
      let currentItem = this.productDetails().inventory[i];
      let currentItemImages = this.productDetails().images;
      if (currentItem.stock) {
        this.selectedColor =
          currentItem.color[0].toUpperCase() + currentItem.color.substring(1);
        this.originalPrice =
          currentItem.sale_price < currentItem.list_price
            ? currentItem.list_price.toString()
            : undefined;
        this.currentPrice = currentItem.sale_price.toString();
        while (j < currentItemImages.length) {
          if (currentItemImages[j].color === currentItem.color) {
            this.image = currentItemImages[j].image_url;
            break;
          }
        }
        break;
      }
    }
    return;
  }
}
