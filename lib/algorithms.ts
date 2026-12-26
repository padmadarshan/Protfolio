export type Algorithm = "binary-search" | "bubble-sort" | "two-pointers";
export type Frame = {
  array: number[];
  active: number[];
  pointers: Record<number, string>;
  line: number;
  comparisons: number;
  message: string;
  result?: string;
};

export const ALGORITHMS: Record<Algorithm, { label: string; code: string[]; time: string; space: string }> = {
  "binary-search": {
    label: "Binary Search", time: "O(log n)", space: "O(1)",
    code: ["left = 0; right = n - 1", "while left <= right:", "  mid = floor((left + right) / 2)", "  if a[mid] == target: return mid", "  if a[mid] < target: left = mid + 1", "  else: right = mid - 1", "return not found"],
  },
  "bubble-sort": {
    label: "Bubble Sort", time: "O(n²) worst · O(n) best", space: "O(1)",
    code: ["for end = n - 1 down to 1:", "  swapped = false", "  for j = 0 to end - 1:", "    if a[j] > a[j + 1]:", "      swap(a[j], a[j + 1])", "      swapped = true", "  if not swapped: break", "return a"],
  },
  "two-pointers": {
    label: "Two Pointers", time: "O(n)", space: "O(1)",
    code: ["left = 0; right = n - 1", "while left < right:", "  sum = a[left] + a[right]", "  if sum == target: return (left, right)", "  if sum < target: left += 1", "  else: right -= 1", "return not found"],
  },
};

export function parseArray(input: string): { values: number[]; error?: string } {
  if (!input.trim()) return { values: [], error: "Enter at least one integer." };
  if (/,\s*,|^\s*,|,\s*$/.test(input)) return { values: [], error: "Separate values with commas or spaces." };
  const tokens = input.trim().split(/[\s,]+/);
  if (tokens.length > 16) return { values: [], error: "Use at most 16 values." };
  if (tokens.some(t => !/^-?\d+$/.test(t) || Math.abs(Number(t)) > 1000000)) {
    return { values: [], error: "Use integers between −1,000,000 and 1,000,000." };
  }
  return { values: tokens.map(Number) };
}

export function parseTarget(input: string): number | null {
  if (!/^-?\d+$/.test(input.trim())) return null;
  const n = Number(input);
  return Number.isSafeInteger(n) && Math.abs(n) <= 2000000 ? n : null;
}

// Frames are snapshots for display. Algorithm space excludes the visualization history.
export function algorithmFrames(algorithm: Algorithm, input: number[], target: number): Frame[] {
  const a = algorithm === "bubble-sort" ? [...input] : [...input].sort((x, y) => x - y);
  const frames: Frame[] = [];
  let comparisons = 0;
  function add(line: number, message: string, active: number[] = [], pointers: Record<number, string> = {}, result?: string) {
    frames.push({ array: [...a], active, pointers, line, comparisons, message, result });
  }
  function marks(l: number, r: number, m?: number): Record<number, string> {
    const out: Record<number, string> = {};
    for (const [i, label] of [[l, "L"], [r, "R"], ...(m === undefined ? [] : [[m, "M"]])] as [number, string][]) {
      if (i >= 0 && i < a.length) out[i] = out[i] ? out[i] + "/" + label : label;
    }
    return out;
  }
  if (algorithm === "binary-search") {
    let l = 0, r = a.length - 1;
    add(0, "Initialize the search bounds.", [], marks(l, r));
    while (l <= r) {
      const m = Math.floor((l + r) / 2);
      comparisons++;
      if (a[m] === target) {
        add(3, `Found ${target} at sorted index ${m}.`, [m], marks(l, r, m), `Index ${m}`);
        return frames;
      }
      if (a[m] < target) { add(4, `${a[m]} < ${target}. Move left bound to ${m + 1}.`, [m], marks(l, r, m)); l = m + 1; }
      else { add(5, `${a[m]} > ${target}. Move right bound to ${m - 1}.`, [m], marks(l, r, m)); r = m - 1; }
    }
    add(6, "Search bounds have crossed.", [], {}, "Not found");
  } else if (algorithm === "two-pointers") {
    let l = 0, r = a.length - 1;
    add(0, "Start at both ends of the sorted array.", [], marks(l, r));
    while (l < r) {
      const sum = a[l] + a[r];
      comparisons++;
      if (sum === target) {
        add(3, `${a[l]} + ${a[r]} = ${target}.`, [l, r], marks(l, r), `Pair at sorted indices ${l}, ${r}`);
        return frames;
      }
      if (sum < target) { add(4, `Sum ${sum} is below target. Move L right.`, [l, r], marks(l, r)); l++; }
      else { add(5, `Sum ${sum} is above target. Move R left.`, [l, r], marks(l, r)); r--; }
    }
    add(6, "No distinct pair remains.", [], marks(l, r), "No pair found");
  } else {
    add(0, "Compare adjacent values in each pass.");
    for (let end = a.length - 1; end > 0; end--) {
      let swapped = false;
      for (let j = 0; j < end; j++) {
        comparisons++;
        const pointers = { [j]: "J", [j + 1]: "J+1" };
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          swapped = true;
          add(4, "Swap the out-of-order adjacent values.", [j, j + 1], pointers);
        } else add(3, "Adjacent values are already in order.", [j, j + 1], pointers);
      }
      if (!swapped) break;
    }
    add(7, "All values are in ascending order.", [], {}, "Sorted");
  }
  return frames;
}
