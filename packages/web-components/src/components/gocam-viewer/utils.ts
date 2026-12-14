import { Activity, noctuaFormConfig } from "../../globals/@noctua.form";

/**
 * Relations from a protein complex to its components, in the order the components are listed:
 * active components first, then accessory components, then "has part" (still used by models that
 * have not been updated, e.g. Reactome models).
 */
export const COMPLEX_COMPONENT_RELATIONS = [
  noctuaFormConfig.edge.hasActiveComponent.id,
  noctuaFormConfig.edge.hasAccessoryComponent.id,
  noctuaFormConfig.edge.hasPart.id,
];

/**
 * Returns the labels of the components of a protein complex activity, active components first.
 */
export function getComplexComponentLabels(activity: Activity): string[] {
  const edges = activity.getEdges(activity.pccNode?.id) ?? [];
  const rank = (relationId: string) =>
    COMPLEX_COMPONENT_RELATIONS.indexOf(relationId);

  return edges
    .filter((edge) => rank(edge.predicate?.edge?.id) !== -1)
    .sort((a, b) => rank(a.predicate.edge.id) - rank(b.predicate.edge.id))
    .map((edge) => edge.object.term?.label);
}
