import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const code = data[i];
  if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
    data[i] = code ^ 32;
  }
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), data);
