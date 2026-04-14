import { httpGet } from "../util/http";
import { printSuccess, printError } from "../util/print"; 
import { saveToFile } from "../util/save";
import { formatAsTable } from "../util/format";

export async function runSearch(flags: Record<string, string>, positional: string[]) : Promise<void> {
    const keywords = positional.join(" ").trim();

    if(!keywords) {
        printError("Missing keywords argument. Usage: alphacli search <keywords>");
        return;
    }

    const isTable = flags.table !== undefined;    

    try {
        const data = await httpGet({
            function: "SYMBOL_SEARCH",
            keywords,
        });

        const tableOutput = isTable ? formatAsTable(data) : data;

        //Save to file
        if (flags.save) {
            const formatted = isTable ? formatAsTable(data) : undefined;
            const saved = await saveToFile(flags.save, data, "json", formatted);
            if (saved) return;
        }

        //Table output
        if (isTable) {
            console.log(tableOutput);
            return;
        }

        printSuccess(JSON.stringify(data, null, 2));
    } catch(error: any) {
        printError("Failed to fetch daily data.", error);
    }
}