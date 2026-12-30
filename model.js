function search(w, h, walls, astar) {
  const end = w * h - 1,
    dist = [0],
    parent = [],
    seen = new Set(),
    open = new Set([0]);
  const heuristic = (i) =>
    astar ? w - 1 - (i % w) + h - 1 - Math.floor(i / w) : 0;
  const score = (i) => dist[i] + heuristic(i);
  while (open.size) {
    let u;
    for (const i of open)
      if (
        u === undefined ||
        score(i) < score(u) ||
        (score(i) === score(u) && heuristic(i) < heuristic(u))
      )
        u = i;
    open.delete(u);
    seen.add(u);
    if (u === end) {
      const path = [];
      for (let i = end; i !== undefined; i = parent[i]) path.push(i);
      return { path: path.reverse(), seen };
    }
    for (const v of [
      u - w,
      u + w,
      ...(u % w ? [u - 1] : []),
      ...(u % w < w - 1 ? [u + 1] : []),
    ]) {
      if (
        v < 0 ||
        v > end ||
        walls.has(v) ||
        seen.has(v) ||
        dist[v] <= dist[u] + 1
      )
        continue;
      dist[v] = dist[u] + 1;
      parent[v] = u;
      open.add(v);
    }
  }
  return { path: [], seen };
}
if (typeof module !== "undefined") module.exports = { search };
