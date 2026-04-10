import { writeFileSync, readFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import os from "os";

const CONFIG_DIR = join(os.homedir(), ".alphacli");
const CONFIG_PATH = join(CONFIG_DIR, "config.json");

//Save API Key to file
export function saveApiKey(key: string) : void {
    if(!existsSync(CONFIG_DIR)) {
        mkdirSync(CONFIG_DIR, { recursive: true });
    }
    writeFileSync(CONFIG_PATH, JSON.stringify({ apiKey: key }, null, 2));
}


//Load API Key if exists, if not return null
export function loadApiKey(): string | null {
    if(!existsSync(CONFIG_PATH)) return null;

    const raw = readFileSync(CONFIG_PATH, "utf8");
    const data = JSON.parse(raw);
    return data.apiKey ?? null;
}