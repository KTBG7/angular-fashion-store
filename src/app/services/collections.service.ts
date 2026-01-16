import { httpResource, HttpResourceRef } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { CollectionsApiResponse } from "../models/collection.model";

@Injectable({
  providedIn: "root",
})
export class CollectionsService {
  private collectionsApiUrl =
    "https://www.greatfrontend.com/api/projects/challenges/e-commerce/collections";

  getCollections(): HttpResourceRef<CollectionsApiResponse | undefined> {
    return httpResource(() => this.collectionsApiUrl);
  }
}
