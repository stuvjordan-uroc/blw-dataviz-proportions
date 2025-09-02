export default function allKeys(
  R: string[][] | number[][], //either an array of arrays of strings, or an array of arrays of numbers
  G: (string[][] | number[][])[] //this is an array.  Each element is either an array of arrays of strings or an array of arrays of numbers
) {
  if (G.length === 0) {
    return R
  }
  const keys = [] as [string[] | number[], ...(null | string[] | number[])[]][]
  for (const r of R) {
    //make the entries in which none of the groups are included
    keys.push([r, ...new Array(G.length).fill(null)])
    //now iterate through the groups
    let currentGIdx = 0
    for (const currentG of G) {
      //make the entries in which only groups from the current g are included
      for (const group of currentG) {
        const numGroupsLeftOfCurrentG = currentGIdx
        const numGroupsRightOfCurrentG = G.length - 1 - currentGIdx
        keys.push([r, ...new Array(numGroupsLeftOfCurrentG).fill(null), group, ...new Array(numGroupsRightOfCurrentG).fill(null)])
      }
      //if there are no more groups in G to the right of the currentG, we're done.
      if (currentGIdx = G.length - 1) {
        return keys
      }
      //if there are more groups in G to the right of current G, 
      // make the entries consisting of one group from currentG, and one group from one of the groups to the right of G.
      currentGIdx++;
    }
  }
  return keys
}

function combinations(
  G: (string[][] | number[][])[] //this is an array.  Each element is either an array of arrays of strings or an array of arrays of numbers)
) {
  const out = [] as boolean[][]
  //first push the empty combination
  out.push(...new Array(G.length).fill(false))
  //now iterate through the groups
  let currentGIdx = 0
  for (const currentG of G) {
    //make the combination in which only g is included:
    const numGroupsLeftOfCurrentG = currentGIdx;
    const numGroupsRightOfCurrentG = G.length - 1 - currentGIdx
    out.push([...new Array(numGroupsLeftOfCurrentG).fill(false), true, ...new Array(numGroupsRightOfCurrentG).fill(false)])
    //if there are no more groups to the right of currentG, we're done
    if (currentGIdx = G.length - 1) {
      return out
    }
    //otherwise, make the combinations in which currentG plus one of the groups to the right is included

    currentGIdx++;
  }

}

function withEachToTheRight(
  leftCombination: boolean[],
  numRemainingToTheRight: number
) {
  if (numRemainingToTheRight <= 0) {
    return leftCombination
  }
}