import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

test("App wires AmbientSound menu state, ProjectModal next handler, and 404 route", () => {
  const appSrc = fs.readFileSync(path.join(root, "src", "App.tsx"), "utf8");
  assert.match(appSrc, /<AmbientSound\s+isMenuOpen=\{isMenuOpen\}/);
  assert.match(appSrc, /onNextProject=\{handleNextProject\}/);
  assert.match(appSrc, /path="\*"/);
});

test("Navbar displays SAST instead of SAR", () => {
  const navSrc = fs.readFileSync(path.join(root, "src", "components", "Navbar.tsx"), "utf8");
  assert.match(navSrc, /SAST/);
  assert.equal(/>SAR</.test(navSrc), false);
});

test("CustomCursor uses delegated hover detection and transparent destination-out fade", () => {
  const cursorSrc = fs.readFileSync(path.join(root, "src", "components", "CustomCursor.tsx"), "utf8");
  assert.match(cursorSrc, /destination-out/);
  assert.match(cursorSrc, /closest\(/);
});

test("dead files and build_log.txt are removed and SPA vercel.json exists", () => {
  assert.equal(fs.existsSync(path.join(root, "build_log.txt")), false);
  assert.equal(fs.existsSync(path.join(root, "src", "hooks", "useTheme.ts")), false);
  assert.equal(fs.existsSync(path.join(root, "src", "hooks", "useLenis.ts")), false);
  const vercel = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
  assert.ok(Array.isArray(vercel.rewrites) && vercel.rewrites.length >= 1);
});

test("public favicon and OG image assets exist", () => {
  assert.equal(fs.existsSync(path.join(root, "public", "favicon.svg")), true);
  assert.equal(fs.existsSync(path.join(root, "public", "assets", "og-image.svg")), true);
});
