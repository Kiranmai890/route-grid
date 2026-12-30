const $ = (id) => document.getElementById(id);
const value = (id) => Number($(id).value);
const percent = (x) => (100 * x).toFixed(1) + "%";
const hero = (label, title, detail) =>
  '<div class="hero">' +
  label +
  "<strong>" +
  title +
  "</strong><span>" +
  detail +
  "</span></div>";
const bar = (label, ratio, amount) =>
  '<div class="line"><span>' +
  label +
  "</span><b>" +
  amount +
  '</b></div><div class="track"><div class="fill" style="width:' +
  Math.max(0, Math.min(100, 100 * ratio)) +
  '%"></div></div>';

const walls = new Set([
  3, 17, 31, 45, 59, 73, 87, 35, 49, 63, 77, 91, 105, 119, 11, 25, 39, 53, 67,
  81,
]);
$("clear").onclick = () => {
  walls.clear();
  render();
};
$("block").onclick = () => {
  walls.add(124);
  walls.add(111);
  render();
};
function render() {
  const a = search(14, 9, walls, true),
    d = search(14, 9, walls, false),
    s = $("mode").value === "A*" ? a : d;
  $("result").innerHTML =
    hero(
      "Shortest route",
      s.path.length ? s.path.length - 1 + " steps" : "No route",
      s.seen.size + " tiles explored",
    ) +
    '<div class="grid" style="grid-template-columns:repeat(14,1fr)">' +
    Array.from({ length: 126 }, (_, i) => {
      const end = i === 0 || i === 125,
        c = end
          ? "end"
          : walls.has(i)
            ? "wall"
            : s.path.includes(i)
              ? "route"
              : s.seen.has(i)
                ? "seen"
                : "empty";
      return (
        '<button class="' +
        c +
        '" aria-label="Tile ' +
        (i + 1) +
        " " +
        c +
        '" ' +
        (end ? "disabled" : "") +
        ' data-i="' +
        i +
        '">' +
        (end ? (i ? "B" : "A") : "") +
        "</button>"
      );
    }).join("") +
    "</div><p>Charcoal walls · Light blue explored · Teal route</p>" +
    bar("A*", a.seen.size / 126, a.seen.size) +
    bar("Dijkstra", d.seen.size / 126, d.seen.size);
}
$("result").onclick = (e) => {
  if (e.target.dataset.i === undefined) return;
  const i = Number(e.target.dataset.i);
  if (!walls.delete(i)) walls.add(i);
  render();
  document.querySelector('[data-i="' + i + '"]').focus();
};
function update() {
  for (const el of document.querySelectorAll("input[type=range]"))
    $(el.id + "Out").textContent = el.value;
  render();
}
document.querySelector("aside").addEventListener("input", update);
$("reset").onclick = () => {
  for (const el of document.querySelectorAll("input,textarea"))
    el.value = el.defaultValue;
  for (const el of document.querySelectorAll("select")) el.selectedIndex = 0;
  location.reload();
};
update();
