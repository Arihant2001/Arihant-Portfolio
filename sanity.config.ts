import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";

export default defineConfig({
  basePath: "/studio",
  projectId: projectId || "placeholder-project-id",
  dataset,
  title: "Arihant Jain — Portfolio Studio",
  schema,
  plugins: [
    structureTool({
      structure: (S, context) =>
        S.list()
          .title("Content")
          .items([
            S.documentTypeListItem("siteSettings").title(
              "Portfolio Settings & Copy"
            ),
            orderableDocumentListDeskItem({
              type: "project",
              title: "Projects (Drag to Reorder)",
              S,
              context,
            }),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
