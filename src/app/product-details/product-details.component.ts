import {
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  Signal,
  WritableSignal,
} from "@angular/core";
import { ProductsService } from "../services/products.service";
import {
  InventoryItem,
  ProductImage,
  ProductInfo,
  SingleProductApiResponse,
} from "../models/product.model";
import { ColorSwatchComponent } from "../color-swatch/color-swatch.component";
import { HttpResourceRef } from "@angular/common/http";
import { ProductSpecificationComponent } from "../product-specification/product-specification.component";
import { ProductSectionComponent } from "../product-section/product-section.component";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-product-details",
  host: {
    class:
      "col-span-full gridContainer gap-24 tablet:gap-32 desktop:gap-48 py-12 tablet:py-16 desktop:py-24",
  },
  imports: [
    ColorSwatchComponent,
    ProductSpecificationComponent,
    ProductSectionComponent,
    RouterLink,
  ],
  templateUrl: "./product-details.component.html",
})
export class ProductDetails {
  private readonly productsService = inject(ProductsService);

  product_id: Signal<string> = input.required<string>();
  colorSelection = input.required<boolean>();

  productApiResponse: HttpResourceRef<SingleProductApiResponse | undefined> =
    this.productsService.getProductById(this.product_id);

  productDetails: WritableSignal<SingleProductApiResponse | undefined> =
    signal(undefined);
  selectedColor: WritableSignal<string | undefined> = signal(undefined);
  selectedImage: WritableSignal<ProductImage | undefined> = signal(undefined);
  imagesForColor: WritableSignal<ProductImage[] | undefined> =
    signal(undefined);
  originalPrice: WritableSignal<string | undefined> = signal(undefined);
  currentPrice: WritableSignal<string | undefined> = signal(undefined);
  selectedSize: WritableSignal<string | undefined> = signal(undefined);
  inventoryItem: WritableSignal<InventoryItem | undefined> = signal(undefined);
  quantity: WritableSignal<number> = signal(1);
  info: Signal<ProductInfo[] | undefined> = computed(() =>
    this.productDetails() ? this.productDetails()?.info : undefined,
  );
  reviewPageRoute = computed(() => `/reviews/${this.product_id()}`);
  flooredRating = computed(() =>
    this.productApiResponse.hasValue()
      ? Math.floor(this.productApiResponse.value().rating)
      : 0,
  );
  rating = computed(() =>
    this.productApiResponse.hasValue()
      ? [...Array(Math.ceil(this.productApiResponse.value().rating)).keys()]
      : [],
  );
  constructor() {
    // Effect to initialize product details when API response arrives
    effect(() => {
      const response = this.productApiResponse.value();
      if (this.productApiResponse.hasValue() && response) {
        this.productDetails.set(response);

        // Set initial color and image from first image
        if (response.images?.length > 0) {
          const firstImage = response.images[0];
          this.selectedColor.set(firstImage.color);
          this.selectedImage.set(firstImage);
        }
      }
    });

    effect(() => {
      const product = this.productDetails();
      const color = this.selectedColor();

      if (product && color) {
        console.log("here", product, color);
        const currentImage = this.selectedImage();
        if (!currentImage || currentImage.color !== color) {
          // Update images for selected color
          const colorFilteredImages = product.images.filter(
            (img: ProductImage) => img.color === color,
          );

          // Update selected image if current image doesn't match selected color
          this.selectedImage.set(colorFilteredImages[0]);
          this.imagesForColor.set(colorFilteredImages);
        }
        const currentSize = this.selectedSize();
        // Update prices based on selected color
        const inventoryItems = product.inventory.filter(
          (inv: InventoryItem) => inv.color === color,
        );
        if (inventoryItems.length) {
          const inventoryItem = currentSize
            ? (inventoryItems.find((item) => item.size === currentSize) ??
              inventoryItems[0])
            : inventoryItems[0];
          if (!currentSize)
            this.selectedSize.set(inventoryItem.size?.toString() ?? undefined);
          this.inventoryItem.set(inventoryItem);
          this.originalPrice.set(inventoryItem.list_price.toString());
          this.currentPrice.set(inventoryItem.sale_price.toString());
        }
      }
    });
  }

  getPriceDetails(original?: boolean): string {
    return original
      ? (this.originalPrice() ?? "")
      : (this.currentPrice() ?? "");
  }

  getImagesForSelectedColor() {
    const product = this.productDetails();
    const color = this.selectedColor();

    if (product && color) {
      const colorFilteredImages = product.images.filter(
        (img: ProductImage) => img.color === color,
      );

      if (!this.selectedImage() || this.selectedImage()!.color !== color) {
        this.selectedImage.set(colorFilteredImages[0]);
      }
      this.imagesForColor.set(colorFilteredImages);
    }
  }

  switchImage(image: ProductImage) {
    if (this.selectedImage()?.image_url === image.image_url) return;
    this.selectedImage.set(image);
  }

  switchColor(color: string) {
    if (color === this.selectedColor()) return;
    this.selectedColor.set(color);
  }

  switchSize(size: string) {
    const currentSize = this.selectedSize();
    if (currentSize === size) return;
    this.selectedSize.set(size);
  }

  handleQuantityButtonKeyDown(
    event: Event,
    quantityButtonType: "increment" | "decrement",
  ) {
    console.log(event, quantityButtonType);
  }

  incrementQuantity() {
    const stock = this.inventoryItem()?.stock ?? 0;
    this.quantity.update((prev) =>
      stock > 0 && stock < prev ? prev + 1 : prev,
    );
  }
  decrementQuantity() {
    this.quantity.update((prev) => (prev > 0 ? prev - 1 : prev));
  }
}
