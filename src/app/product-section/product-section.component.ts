import { Component, inject, input } from "@angular/core";
import { ProductsService } from "../services/products.service";
import { ProductCardComponent } from "../product-card/product-card.component";
import { HttpResourceRef } from "@angular/common/http";
import { ProductsApiResponse } from "../models/product.model";
import { Router } from "@angular/router";

@Component({
  selector: "app-product-section",
  host: {
    class: "col-span-full gridContainer gap-8",
  },
  imports: [ProductCardComponent],
  templateUrl: "./product-section.component.html",
  styleUrl: "./product-section.component.css",
})
export class ProductSectionComponent {
  readonly productsService = inject(ProductsService);
  collection = input.required<string>();
  title = input.required<string>();
  readonly products: HttpResourceRef<ProductsApiResponse | undefined> =
    this.productsService.getProducts(this.collection);
  private readonly router = inject(Router);

  navigateToProductDetails(product_id: string) {
    this.router.navigate([`/products/${product_id}`]);
  }

  handleProductCardKeyboardInput(event: Event, product_id: string) {
    const keyPressed = (event as KeyboardEvent).key.toLowerCase();
    if (keyPressed === "enter") {
      this.navigateToProductDetails(product_id);
    }
  }
}
