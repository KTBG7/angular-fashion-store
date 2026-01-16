import { Component, signal } from "@angular/core";

type TabValue = "sustainability" | "comfort" | "durability" | "versatility";

type Tab = {
  label: string;
  value: TabValue;
};

type Specification = {
  value: TabValue;
  title: string;
  description: string;
  img: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
  items: {
    label: string;
    icon: string;
  }[];
};

const TABS: Tab[] = [
  { label: "Sustainability", value: "sustainability" },
  { label: "Comfort", value: "comfort" },
  { label: "Durability", value: "durability" },
  { label: "Versatility", value: "versatility" },
];

const SPECIFICATIONS: Specification[] = [
  {
    value: "sustainability",
    title: "Eco-Friendly Choice",
    description:
      "With our sustainable approach, we curate clothing that makes a statement of care—care for the planet, and for the art of fashion.",
    img: {
      desktop:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/yellow-desktop.jpg",
      tablet:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/yellow-tablet.jpg",
      mobile:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/yellow-mobile.jpg",
    },
    items: [
      {
        label: "Recycled Materials",
        icon: "icons/recycle.svg",
      },
      {
        label: "Low Impact Dye",
        icon: "icons/paint.svg",
      },
      {
        label: "Carbon Neutral",
        icon: "icons/plant.svg",
      },
      {
        label: "Water Conservation",
        icon: "icons/water.svg",
      },
    ],
  },
  {
    value: "comfort",
    title: "Uncompromised Comfort",
    description:
      "Our garments are a sanctuary of softness, tailored to drape gracefully and allow for freedom of movement.",
    img: {
      desktop:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/black-desktop.jpg",
      tablet:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/black-tablet.jpg",
      mobile:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/black-mobile.jpg",
    },
    items: [
      {
        label: "Ergonomic Fits",
        icon: "icons/tshirt.svg",
      },
      {
        label: "Soft-to-the-Touch Fabrics",
        icon: "icons/handheart.svg",
      },
      {
        label: "Breathable Weaves",
        icon: "icons/windy.svg",
      },
      {
        label: "Thoughtful Design",
        icon: "icons/color.svg",
      },
    ],
  },
  {
    value: "durability",
    title: "Built to Last",
    description:
      "Here’s to apparel that you can trust to look as good as new, wear after wear, year after year.",
    img: {
      desktop:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/chair-desktop.jpg",
      tablet:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/chair-tablet.jpg",
      mobile:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/chair-mobile.jpg",
    },
    items: [
      {
        label: "Reinforced Construction",
        icon: "icons/construction.svg",
      },
      {
        label: "Quality Control",
        icon: "icons/quality.svg",
      },
      {
        label: "Material Resilience",
        icon: "icons/shieldstar.svg",
      },
      {
        label: "Warranty and Repair",
        icon: "icons/warranty.svg",
      },
    ],
  },
  {
    value: "versatility",
    title: "Versatile by Design",
    description:
      "Our pieces are a celebration of versatility, offering a range of styles that are as perfect for a business meeting as they are for a casual brunch. ",
    img: {
      desktop:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/clothes-desktop.jpg",
      tablet:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/clothes-tablet.jpg",
      mobile:
        "https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/product-specifications-section/clothes-mobile.jpg",
    },
    items: [
      {
        label: "Adaptive Styles",
        icon: "icons/rainbow.svg",
      },
      {
        label: "Functional Fashion",
        icon: "icons/shirt.svg",
      },
      {
        label: "Timeless Aesthetics",
        icon: "icons/infinity.svg",
      },
      {
        label: "Mix-and-Match Potential",
        icon: "icons/shapes.svg",
      },
    ],
  },
];

@Component({
  selector: "app-product-specification",
  imports: [],
  templateUrl: "./product-specification.component.html",
  styleUrl: "./product-specification.component.css",
})
export class ProductSpecificationComponent {
  selectedTab = signal<TabValue>("sustainability");
  tabs = TABS;
  specification = signal<Specification>(SPECIFICATIONS[0]);

  onTabClick(tab: TabValue) {
    if (this.selectedTab() !== tab) {
      this.selectedTab.set(tab);
      this.specification.set(
        SPECIFICATIONS.filter((spec) => spec.value === tab)[0],
      );
    }
  }
}
