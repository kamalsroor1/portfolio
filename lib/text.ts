/** Drop trailing emoji from a title for compact display (the full title stays in the data and the post page). */
export const cleanTitle = (t: string) => t.replace(/[\s\p{Extended_Pictographic}️‍]+$/u, "").trim();
