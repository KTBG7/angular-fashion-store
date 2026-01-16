import { Routes } from "@angular/router";
import { ProductsComponent } from "./products/products.component";
import { CartComponent } from "./cart/cart.component";
import { LandingComponent } from "./landing/landing.component";
import { ProductDetails } from "./product-details/product-details.component";

export const routes: Routes = [
  {
    path: "",
    component: LandingComponent,
  },
  {
    path: "products",
    component: ProductsComponent,
  },
  {
    path: "products/:product_id",
    component: ProductDetails,
  },
  {
    path: "cart",
    component: CartComponent,
  },
];
