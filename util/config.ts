import { writeFileSync, readFileSync, existsSync, write, read } from "fs";

const CONFIG_PATH = "./config.json";

//Save API Key to file
export function saveApiKey(key: string) : void {
    writeFileSync(CONFIG_PATH, JSON.stringify({ apiKey: key }, null, 2));
}


//Load API Key if exists, if not return null
export function loadApiKey(): string | null {
    if(!existsSync(CONFIG_PATH)) return null;

    const raw = readFileSync(CONFIG_PATH, "utf8");
    const data = JSON.parse(raw);
    return data.apiKey ?? null;
}