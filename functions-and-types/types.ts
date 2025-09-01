export type RawData = (string | number | null)[][];
export interface Variable<T> {
  variableName: string;
  variableIdx: number;
  groups: T[][];
}
export interface VariableGroup<T extends string | number> {
  variableName: string;
  variableIdx: number;
  group: T[];
}

type ByMap = Map<
  (number[] | string[])[], //this is an array of groups of values of  grouping variables, such as [[13,14], ["Independent", "Other"]]
  {
    p: number; //
    by?: ByMap;
  }
>;
export type OutMap<T extends string | number> = Map<
  T[], //each entry is one of the response groups, such as ["Important", "Essential"]
  {
    p: number | undefined; //this is the ungrouped proportion for the relevant response group
    by?: ByMap; //this recursive map takes us to the proportions at the relevant response group at each subgroup
  }
>;
