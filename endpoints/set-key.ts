import { printSuccess, printError } from "../util/print";
import { saveApiKey } from "../util/config";

export function runSetKey(flags: any, positional: string[]) : void {
    try {
        const key = flags.key || positional[0];
        if(!key) {
            printError("Missing required flag: --key");
            return;
        }

        saveApiKey(key);
        printSuccess("API Key saved successfully.");
    } catch(error: any) {
        printError("Failed to save API Key.", error);
    }
}