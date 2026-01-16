import { Component } from "@angular/core";
import { HeroSectionComponent } from "../hero-section/hero-section.component";
import { ProductSectionComponent } from "../product-section/product-section.component";
import { CollectionsSectionComponent } from "../collections-section/collections-section.component";
import { FeaturesSectionComponent } from "../features-section/features-section.component";

@Component({
  selector: "app-landing",
  host: {
    class: "w-full col-span-full",
  },
  imports: [
    HeroSectionComponent,
    ProductSectionComponent,
    CollectionsSectionComponent,
    FeaturesSectionComponent,
  ],
  templateUrl: "./landing.component.html",
  styleUrl: "./landing.component.css",
})
export class LandingComponent {}
