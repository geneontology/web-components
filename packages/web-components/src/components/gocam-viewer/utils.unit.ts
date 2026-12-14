import { describe, expect, it } from "vitest";

import activeAndAccessoryModel from "../../../test/fixtures/gocam/complexes/active-and-accessory-components.json";
import hasPartModel from "../../../test/fixtures/gocam/complexes/has-part.json";
import {
  ActivityType,
  NoctuaFormConfigService,
  NoctuaGraphService,
} from "../../globals/@noctua.form";
import { getComplexComponentLabels } from "./utils";

// See test/fixtures/gocam/README.md for the models.
const graphService = new NoctuaGraphService(new NoctuaFormConfigService());

/** Parses a model and returns its single protein complex activity. */
function complexActivity(model: unknown) {
  const complexes = graphService
    .getCam(model)
    .activities.filter(
      (activity) => activity.activityType === ActivityType.proteinComplex,
    );
  expect(complexes).toHaveLength(1);
  return complexes[0];
}

/** The relation labels from a protein complex to its components, sorted. */
function componentRelationLabels(model: unknown) {
  const activity = complexActivity(model);
  return activity
    .getEdges(activity.pccNode.id)
    .map((edge) => edge.predicate.edge.label)
    .sort();
}

describe("protein complex components", () => {
  it("lists active components first, then accessory components", () => {
    expect(
      getComplexComponentLabels(complexActivity(activeAndAccessoryModel)),
    ).toEqual(["gene1 Hsap", "gene2 Hsap", "gene3 Hsap"]);
  });

  it("labels has active component (RO:0019005) and has accessory component (RO:0019006)", () => {
    expect(componentRelationLabels(activeAndAccessoryModel)).toEqual([
      "has accessory component",
      "has active component",
      "has active component",
    ]);
  });

  it("still lists has part (BFO:0000051) components, e.g. in Reactome models", () => {
    expect(getComplexComponentLabels(complexActivity(hasPartModel))).toEqual([
      "gene1 Hsap",
      "gene2 Hsap",
    ]);
  });
});
