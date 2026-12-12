import { describe, expect, it } from "vitest";

import constitutivelyUpstreamReplacedModel from "../../test/fixtures/gocam/causal-relations/constitutively-upstream-replaced.json";
import immediatelyConstitutivelyUpstreamModel from "../../test/fixtures/gocam/causal-relations/immediately-constitutively-upstream.json";
import { NoctuaFormConfigService, NoctuaGraphService } from "./@noctua.form";
import { glyph, Relations, STYLES } from "./relations";

// See test/fixtures/gocam/README.md for the models; they can also be viewed with
// components/gocam-viewer/local.html.
const MODEL_ID = "gomodel:0000000000000001";

const configService = new NoctuaFormConfigService();
const graphService = new NoctuaGraphService(configService);

/** The causal relations the pathway viewer draws for a model. */
function drawnRelations(model: unknown) {
  return graphService
    .getCam(model)
    .causalRelations.filter((triple) =>
      configService.isAllowedEdge(triple.predicate.edge.id),
    );
}

describe("immediately constitutively upstream of (RO:0019004)", () => {
  it("is drawn as a solid line", () => {
    expect(glyph(Relations.IMMEDIATELY_CONSTITUTIVELY_UPSTREAM_OF)).toEqual(
      expect.objectContaining({
        lineStyle: STYLES.LINE_STYLES.SOLID,
        label: "immediately constitutively upstream of",
      }),
    );
  });

  it("is drawn between the two activities, with its label", () => {
    const relations = drawnRelations(immediatelyConstitutivelyUpstreamModel);

    expect(relations).toHaveLength(1);
    const [triple] = relations;
    expect(triple.subject.id).toBe(`${MODEL_ID}/mf1`);
    expect(triple.object.id).toBe(`${MODEL_ID}/mf2`);
    expect(triple.predicate.edge).toEqual(
      expect.objectContaining({
        id: "RO:0019004",
        label: "immediately constitutively upstream of",
      }),
    );
  });
});

describe("constitutively upstream of (RO:0012009)", () => {
  it("is replaced by RO:0019004, so it is no longer drawn", () => {
    expect(drawnRelations(constitutivelyUpstreamReplacedModel)).toHaveLength(0);
  });
});
