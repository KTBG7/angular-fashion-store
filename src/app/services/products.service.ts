import { Injectable, Signal } from "@angular/core";
import {
  ProductsApiResponse,
  SingleProductApiResponse,
} from "../models/product.model";
import { httpResource, HttpResourceRef } from "@angular/common/http";

@Injectable({
  providedIn: "root",
})
export class ProductsService {
  private productsApiUrl =
    "https://www.greatfrontend.com/api/projects/challenges/e-commerce/products";

  getProducts(
    collection: Signal<string>,
  ): HttpResourceRef<ProductsApiResponse | undefined> {
    return httpResource(() =>
      collection() && collection().length
        ? `${this.productsApiUrl}?collection=${collection()}`
        : this.productsApiUrl,
    );
  }

  getProductById(
    product_id: Signal<string>,
  ): HttpResourceRef<SingleProductApiResponse | undefined> {
    return httpResource(() => `${this.productsApiUrl}/${product_id()}`);
  }
}
