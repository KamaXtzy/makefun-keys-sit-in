import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "In our defence, this is a sit-in on the hallway rug: your coat pocket smells of cough drops, " +
  "and the only outing we ever get is being forgotten in the front door.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
