import type { RawData, VariableGroup } from "./types.ts";
import { emptyValues } from "./empty-values.ts";

//return the subset within the groups, and where the weight is valid and non-empty and the response is non-empty
export default function subset(
  rgIdx: number,
  weightIdx: number | null,
  groups: (VariableGroup<string> | VariableGroup<number>)[],
  rawData: RawData
): RawData {
  return rawData.filter(
    (row: (number | string | null)[]) =>
      //rg column exists and is non-empty
      !emptyValues.includes(row[rgIdx]) &&
      //either weightIdx is null, or weightIdx is non-null and
      //weight column exists and has a value that is number and not NaN
      (weightIdx === null ||
        (typeof row[weightIdx] === "number" && !isNaN(row[weightIdx]))) &&
      //either there are no groups, or the row belongs to all the groups in the groups array
      groups.every(
        (group: VariableGroup<string> | VariableGroup<number>) =>
          (group.group.every((r) => typeof r === "string") &&
            group.group.includes(row[group.variableIdx] as string)) ||
          (group.group.every((r) => typeof r === "number") &&
            group.group.includes(row[group.variableIdx] as number))
      )
  );
}
