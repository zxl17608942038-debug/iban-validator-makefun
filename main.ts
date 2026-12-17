import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const id = readdirSync("/input").find((f) => f.endsWith(".in"))!.slice(0, -3);
const raw = readFileSync(`/input/${id}.in`, "utf8");
const lines = raw.split("\n");
if (lines.at(-1) === "") lines.pop();

function valid(s: string): boolean {
  if (s.length < 15 || s.length > 34) return false;
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s)) return false;
  let mod = 0;
  const rotated = s.slice(4) + s.slice(0, 4);
  for (const ch of rotated) {
    if (ch >= "0" && ch <= "9") {
      mod = (mod * 10 + (ch.charCodeAt(0) - 48)) % 97;
    } else {
      const v = ch.charCodeAt(0) - 55;
      mod = (mod * 100 + v) % 97;
    }
  }
  return mod === 1;
}

const out = lines.map((line) => {
  const s = line.replace(/ /g, "").toUpperCase();
  const cc = s.slice(0, 2);
  const a = s.charCodeAt(0), b = s.charCodeAt(1);
  if (!(a >= 65 && a <= 90 && b >= 65 && b <= 90)) return "XX INVALID";
  return `${cc} ${valid(s) ? "VALID" : "INVALID"}`;
});

mkdirSync("/output", { recursive: true });
writeFileSync(`/output/${id}.out`, out.join("\n") + (out.length ? "\n" : ""));
