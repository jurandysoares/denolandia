#!/usr/bin/env -S deno run

// Ex.: deno run demo04.ts --nome=Alice --idade=15 abra cadabra

import {parse} from "https://deno.land/std@0.224.0/flags/mod.ts";
const args = parse(Deno.args)
console.log(args);

console.log("Argumentos posicionais:")
console.log(args._)


// console.log(`Nome: ${args.nome}`)
// console.log(`Idade: ${args.idade}`)
