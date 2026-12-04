import type { SchemaTypeDefinition } from "sanity";

import { featuredFilmBlock } from "./blocks/featuredFilmBlock";
import { filmDiscoveryBlock } from "./blocks/filmDiscoveryBlock";
import { film } from "./documents/film";
import { genre } from "./documents/genre";
import { page } from "./documents/page";
import { review } from "./documents/review";
import { siteSettings } from "./documents/siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  page,
  film,
  review,
  genre,
  featuredFilmBlock,
  filmDiscoveryBlock,
];
