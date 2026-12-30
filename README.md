# Wayfinder

Build a maze and compare how far two search algorithms explore before they reach the goal.

[Open the interactive demo](https://kiranmai890.github.io/route-grid/)

## Method

Each move costs one. A\* uses Manhattan distance and breaks ties toward the goal. Dijkstra uses distance travelled alone. A simple frontier scan keeps the implementation readable on small grids. Both count settled cells including the start and, when reachable, the goal.

## Run locally

Open index.html directly in a modern browser. All calculations stay on the device. Reset example restores the initial inputs.

Run `node test.js` with Node.js 18 or later. No packages or API keys are required. The tests exercise the logic in model.js independently of the interface in app.js.
