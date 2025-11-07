#!/usr/bin/env -S deno run

// Ex.: deno run demo06.ts 1 2 3 quatro cinco seis

let total: Number = 0

for (const arg of Deno.args) {
	const num = parseFloat(arg);
	if (isNaN(num)) {
		console.error(`Aviso: '${arg}' não é um número e será ignorado.`);
		continue;
	}
	total += num;
}

console.log(total);
