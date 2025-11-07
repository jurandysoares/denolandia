#!/usr/bin/env -S deno run --allow-net

const res = await fetch("https://examples.deno.land/hello-world.ts");
const text = await res.text();
console.log(text);
