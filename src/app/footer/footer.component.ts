import { Component } from "@angular/core";
import { NewsletterComponent } from "../newsletter/newsletter.component";
import { LinkComponent } from "../link/link.component";
import { CreditsComponent } from "../credits/credits.component";
import { FooterNavComponent } from "../footer-nav/footer-nav.component";

@Component({
  selector: "app-footer",
  imports: [
    NewsletterComponent,
    LinkComponent,
    CreditsComponent,
    FooterNavComponent,
  ],
  templateUrl: "./footer.component.html",
  styleUrl: "./footer.component.css",
})
export class FooterComponent {}
