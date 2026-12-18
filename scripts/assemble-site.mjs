// Adds the static tutorial pages next to the built IDE, so dist/ is the whole site.
import { cp } from "node:fs/promises";

for (const path of [
    "data",
    "python-install",
    "vscode-install",
    "scr-lab3",
    "scr-lab3b",
    "scr-lab4",
    "scr-lab5",
    "scr-lab6",
    "prep-col2",
    "ad",
  ]) {
  await cp(path, `dist/${path}`, { recursive: true });
}

await cp("about", "dist/", { recursive: true });
