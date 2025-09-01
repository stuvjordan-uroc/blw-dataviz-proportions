/* eslint-disable @typescript-eslint/no-non-null-assertion */
import type {
  RawData,
  Variable,
  OutMap,
  VariableGroup,
} from "./functions-and-types/types.ts";
import { groupedProportion } from "./functions-and-types/groupedproportion.ts";

export function proportions<T extends string | number>(
  responseVariable: Variable<T>,
  weightIdx: number | null,
  groupingVariables: (Variable<string> | Variable<number>)[],
  rawData: RawData
): OutMap<T> | Error {
  //first check that the rawData has at least 1 row.  If not return undefined
  if (rawData.length === 0) {
    return new Error("You passed raw data that has zero rows");
  }
  //check that the raw data is "rectangular" (i.e. every row has the same length)
  //if not return undefined
  const numVariablesInRawData = rawData[0]!.length;
  if (!rawData.every((row) => row.length === numVariablesInRawData)) {
    return new Error(
      "You passed raw data that has is not rectangular -- i.e. some rows have different numbers of columns than other rows."
    );
  }
  //compute the un-grouped proportion for each response group
  const out: OutMap<T> = new Map(
    responseVariable.groups
      .map(
        (group: T[]) =>
          ({
            variableName: responseVariable.variableName,
            variableIdx: responseVariable.variableIdx,
            group: group,
          } as VariableGroup<T>)
      )
      .map((vgroup: VariableGroup<T>) => [
        vgroup.group,
        {
          p: groupedProportion(vgroup, weightIdx, [], rawData), //note that passing an empty array gets us the ungrouped proportion.
        },
      ])
  );

  //placeholder for final return
  return out;
}
