import { type SchemaTypeDefinition } from "sanity";
import { siteSettingsType } from "./siteSettings";
import { projectType } from "./project";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [siteSettingsType, projectType],
};
