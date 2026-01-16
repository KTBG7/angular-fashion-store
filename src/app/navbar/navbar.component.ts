import { Component, signal } from "@angular/core";
import { MenuComponent } from "../menu/menu.component";
import { LinkComponent } from "../link/link.component";
@Component({
  selector: "header",
  host: {
    class: "w-full pb-4 mx-auto",
  },
  imports: [MenuComponent, LinkComponent],
  templateUrl: "./navbar.component.html",
  styleUrl: "./navbar.component.css",
})
export class NavbarComponent {
  showMenu = signal(false);

  toggleMenu() {
    this.showMenu.update((prev) => !prev);
  }
}
