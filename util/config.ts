import { writeFileSync, readFileSync, existsSync, write } from "fs";

const CONFIG_PATH = "./config.json";

export function saveApiKey(key: string) : void {
    writeFileSync(CONFIG_PATH, JSON.stringify({ apiKey: key }, null, 2));
}