#!/usr/bin/env bun

import { routes } from "./routes";

const args = process.argv.slice(2);
const command = args[0];
const positional = args.slice(1).filter(arg=>!arg.startsWith("--"));

const flags = parseFlags(args);

if(!command) {
    console.log("Missing command.");
    process.exit(1);
}

const handler = routes[command];

if(!handler) {
    console.log(`Unknown command: ${command}`);
    process.exit(1);
}

handler(flags, positional);

function parseFlags(args: string[]) {
    const flags: Record<string, string> = {}

    for(let index=0; index<args.length; index++) {
        
        //Prevent error for undefined args
        const arg = args[index];
        if(!arg) continue;

        if(arg.startsWith("--")) {
            const key = arg.slice(2);
            const value = args[index+1] ?? "";
            flags[key]=value;
        }
    }
    return flags;
}