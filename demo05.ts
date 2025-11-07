#!/usr/bin/env -S deno run

// Ex.: deno run demo05.ts 1 2 3 4 5 6

const total = Deno.args
	.map(Number)	// Converte argumentos para um número
	.reduce((a, b) => a + b, 0);

console.log(total);
