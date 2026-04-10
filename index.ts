#!/usr/bin/env bun

import { runSetKey } from "./endpoints/set-key";
import { runDaily } from "./endpoints/daily";

const args = process.argv.slice(2);
const command = args[0];
const positional = args.slice(1).filter(arg=>!arg.startsWith("--"));

const flags = parseFlags(args);

switch(command) {
    case "set-key":
        runSetKey(flags, positional);
        break;
    case "daily":
        runDaily(flags, positional);
        break;
    default:
        console.log(`Unknown command: ${command}`);
        break;
}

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