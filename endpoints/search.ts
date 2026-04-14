import { httpGet } from "../util/http";
import { printSuccess, printError } from "../util/print"; 
import { saveToFile } from "../util/save";

export async function runSearch(flags: Record<string, string>, positional: string[]) : Promise<void> {
    const keywords = positional.join(" ").trim();

    if(!keywords) {
        printError("Missing keywords argument. Usage: alphacli search <keywords>");
        return;
    }

    try {
        const data = await httpGet({
            function: "SYMBOL_SEARCH",
            keywords,
        });

        //Save to file
        if (flags.save) {
            const saved = await saveToFile(flags.save, data, "json");
            if (saved) return;
        }

        printSuccess(JSON.stringify(data, null, 2));
    } catch(error: any) {
        printError("Failed to fetch daily data.", error);
    }
}