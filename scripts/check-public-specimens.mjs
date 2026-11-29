import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
const manifest=JSON.parse(readFileSync("public/specimens/manifest.json","utf8"));
assert.equal(manifest.publicFixture,true);
for(const a of manifest.assets){assert.ok(["dossier-exemple.pdf","annexe-exemple.pdf","declaration-preview.webp"].includes(a.file));const b=readFileSync("public/specimens/"+a.file);assert.equal(b.length,a.bytes);assert.equal(createHash("sha256").update(b).digest("hex"),a.sha256);console.log(a.file+" : intégrité OK");}
