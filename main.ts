// CatKnock v2 — one excuse, delivered without remorse.
//
// The field is drowning in gravity, mugs, sunbeams and rent jokes, so
// this cat picks a fight with the one housemate that talks back at
// night: the smart speaker. Derek gets named and the hour is exact,
// but the first draft's ending ("a hockey puck with Wi-Fi") only
// insulted the speaker's shape. The sharper twist is territorial:
// being awake and ominous at 2:47 a.m. is the cat's job, and the
// speaker was poaching it. That lands the unrepentant-cat voice the
// judge asks for and gives the line a quotable final clause.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Derek, I knocked the smart speaker off the counter because it " +
  "answered a question nobody asked at 2:47 a.m. — in this house, " +
  "I'm the only one allowed to be awake and ominous.";

function checkExcuse(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("entry.txt would be blank");
  }
  if (text.length > 280) {
    throw new Error(`entry is ${text.length} characters; the cap is 280`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must stay on a single line");
  }
}

checkExcuse(excuse);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), excuse, "utf8");
