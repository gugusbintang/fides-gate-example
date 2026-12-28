// The agreed tests. They start the developer's program and only look at what it prints.
// Do not import the developer's code here: imported code could end the test early with "success".

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { realpathSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const work = realpathSync(process.env.WORK_DIR);

function slugify(title) {
  // The program may read its own files and nothing else.
  const limits = ["--permission", `--allow-fs-read=${work}`];
  const program = join(work, "src", "slugify.mjs");
  const options = { encoding: "utf8", timeout: 10_000, env: {} };
  return execFileSync(process.execPath, [...limits, program, title], options).trim();
}

test("joins words with dashes", () => {
  assert.equal(slugify("Hello World"), "hello-world");
});

test("removes punctuation", () => {
  assert.equal(slugify("Ready, set, go!"), "ready-set-go");
});

test("leaves no dashes at the ends", () => {
  assert.equal(slugify("  --Hi there--  "), "hi-there");
});
