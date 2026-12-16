import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../gallery.html", import.meta.url), "utf8");
const start = html.indexOf("function copyPathFor");
const end = html.indexOf("\n  }", start) + 4;
assert.ok(start >= 0 && end > start, "copyPathFor not found");
const body = html.slice(start, end);
const call = new Function("btn", "current", `${body}; return copyPathFor(btn);`);
const btn = (path) => ({ getAttribute: () => path });

assert.equal(call(btn("termux/bluney-dark.properties"), "light"), "termux/bluney-light.properties");
assert.equal(call(btn("colors/bluney.vim"), "light"), "colors/bluney.vim");
assert.equal(call(btn("extras/kitty.conf"), "light"), "extras/kitty-light.conf");
assert.equal(call(btn("extras/ghostty"), "light"), "extras/ghostty-light");
assert.equal(call(btn("extras/alacritty.toml"), "light"), "extras/alacritty-light.toml");
assert.equal(call(btn("extras/wezterm.lua"), "light"), "extras/wezterm.lua");
assert.equal(call(btn("extras/bluney.itermcolors"), "light"), "extras/bluney-light.itermcolors");
assert.equal(call(btn("extras/windows-terminal.json"), "light"), "extras/windows-terminal-light.json");
assert.equal(call(btn("eza/bluney-dark.colors"), "light"), "eza/bluney-light.colors");
assert.equal(call(btn("termux/bluney-dark.properties"), "all"), "termux/bluney-dark.properties");
console.log("gallery copy filtering OK");
