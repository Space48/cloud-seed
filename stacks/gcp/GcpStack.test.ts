import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Testing } from "cdktf";
import GcpStack from "./GcpStack";
import { GcpFunction } from "./types";

const synthFunctions = (functions: GcpFunction[]) => {
  const outDir = mkdtempSync(join(tmpdir(), "cloud-seed-"));
  mkdirSync(join(outDir, "functions"), { recursive: true });
  writeFileSync(join(outDir, "functions.json"), JSON.stringify(functions));

  const stack = new GcpStack(Testing.app(), "test", {
    outDir,
    environment: "staging",
    gcpOptions: { project: "test-project", region: "europe-west2" },
  });
  return JSON.parse(Testing.synth(stack));
};

const firestoreFunction = (document: string): GcpFunction => ({
  cloud: "gcp",
  type: "firestore",
  firestoreEvent: "create",
  document,
  runtime: "nodejs24",
  file: "functions/src/createExport.ts",
  name: "create-export",
});

describe("GcpStack gen2 firestore triggers", () => {
  const getFilters = (document: string) =>
    synthFunctions([firestoreFunction(document)]).resource.google_cloudfunctions2_function[
      "create-export"
    ].event_trigger.event_filters;

  it("matches wildcard document paths with the match-path-pattern operator", () => {
    expect(getFilters("collection/{doc}")).toEqual(
      expect.arrayContaining([
        { attribute: "document", value: "collection/{doc}", operator: "match-path-pattern" },
      ]),
    );
  });

  it("matches documents with a multi segment wildcard using the match-path-pattern operator", () => {
    expect(getFilters("collection/{doc=**}")).toEqual(
      expect.arrayContaining([
        { attribute: "document", value: "collection/{doc=**}", operator: "match-path-pattern" },
      ]),
    );
  });

  it("keeps an exact match for document paths without wildcards", () => {
    const filters = getFilters("collection/doc1");

    expect(filters).toEqual(
      expect.arrayContaining([{ attribute: "document", value: "collection/doc1" }]),
    );
    expect(
      filters.find((filter: { attribute: string }) => filter.attribute === "document"),
    ).not.toHaveProperty("operator");
  });

  it("filters on the default database", () => {
    expect(getFilters("collection/{doc}")).toEqual(
      expect.arrayContaining([{ attribute: "database", value: "(default)" }]),
    );
  });
});
