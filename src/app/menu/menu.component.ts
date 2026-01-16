import { Component, model } from "@angular/core";
import { LinkComponent } from "../link/link.component";

@Component({
  selector: "app-menu",
  imports: [LinkComponent],
  templateUrl: "./menu.component.html",
  styleUrl: "./menu.component.css",
})
export class MenuComponent {
  showMenu = model<boolean>();

  closeMenu() {
    this.showMenu.set(false);
  }
}
