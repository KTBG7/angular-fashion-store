import { HttpResourceRef } from "@angular/common/http";
import {
  Component,
  computed,
  inject,
  Signal,
  SimpleChanges,
} from "@angular/core";
import { Collection, CollectionsApiResponse } from "../models/collection.model";
import { CollectionsService } from "../services/collections.service";

@Component({
  selector: "app-collections-section",
  imports: [],
  templateUrl: "./collections-section.component.html",
  styleUrl: "./collections-section.component.css",
})
export class CollectionsSectionComponent {
  readonly collectionsService = inject(CollectionsService);
  readonly collections: HttpResourceRef<CollectionsApiResponse | undefined> =
    this.collectionsService.getCollections();
  firstCollection: Signal<Collection | undefined> = computed(() =>
    this.collections.hasValue() ? this.collections.value().data[0] : undefined,
  );
  secondCollection: Signal<Collection | undefined> = computed(() =>
    this.collections.hasValue() ? this.collections.value().data[1] : undefined,
  );
  thirdCollection: Signal<Collection | undefined> = computed(() =>
    this.collections.hasValue() ? this.collections.value().data[2] : undefined,
  );
  ngOnChanges(changes: SimpleChanges) {
    console.log(changes);
  }
}
