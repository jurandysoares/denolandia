#!/usr/bin/env -S deno run --allow-read

import cowsay from "npm:cowsay@1.5.0";

let output: string = cowsay.say({text: "Hello from typescript!"});

console.log(output);

