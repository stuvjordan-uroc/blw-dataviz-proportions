import type { RawData, VariableGroup } from "./types.ts";
import subset from "./subset.ts";

export function groupedProportion<T extends string | number>(
  rg: VariableGroup<T>,
  weightIdx: number | null,
  groups: (VariableGroup<string> | VariableGroup<number>)[],
  rawData: RawData
): number | undefined {
  //subset the data
  //returns all rows that have...
  //a nonempty value at index rg.variableIdx
  //a numeric, non-NaN value index weightIdx (if weightIdx is non-null)
  //a values at each group index that is in the relevant group.
  const subSet = subset(rg.variableIdx, weightIdx, groups, rawData);
  //if the subset is empty, return undefined
  if (subSet.length === 0) {
    return undefined;
  }
  //compute the total weight
  const totalWeight = subSet
    .map(
      (row: (string | number | null)[]) =>
        weightIdx === null ? 1 : (row[weightIdx] as number) //cast to number is safe because subset() filters out rows with non-numeric weights
    )
    .reduce((acc: number, curr: number) => acc + curr, 0);
  //compute the weight at rg
  const weightAtRg = subSet
    .filter(
      (row: (string | number | null)[]) =>
        (rg.group.every((r) => typeof r === "string") &&
          (rg.group as string[]).includes(row[rg.variableIdx] as string)) ||
        (rg.group.every((r) => typeof r === "number") &&
          (rg.group as number[]).includes(row[rg.variableIdx] as number))
    )
    .map((row: (string | number | null)[]) =>
      weightIdx === null ? 1 : (row[weightIdx] as number)
    ) //cast to number is safe because subset function above got rid of rows with non-numeric and NaN values at weightIdx
    .reduce((acc: number, curr: number) => acc + curr, 0);
  return weightAtRg / totalWeight;
}
