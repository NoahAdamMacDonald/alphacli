import { httpGet } from "../util/http";
import { printSuccess, printError } from "../util/print";
import { saveToFile } from "../util/save";

export async function runQuote(flags: Record<string, string>, positional: string[]) : Promise<void> {
    const symbol = positional[0];

    if(!symbol) {
        printError("Missing symbol argument. Usage: alphacli quote <symbol>");
        return;
    }

    try {
        const data = await httpGet({ 
            function: "GLOBAL_QUOTE", 
            symbol,
        })

        //Save to file
        if (flags.save) {
            const saved = await saveToFile(flags.save, data, "json");
            if (saved) return;
        }

        printSuccess(JSON.stringify(data, null, 2));
    } catch (error: any) {
      //Invalid Symbol Error
      if (error.message.includes("Invalid API call")) {
        printError(`Invalid symbol: ${symbol.toUpperCase()}`);
        return;
      }

      //Other Errors
      printError("Failed to fetch daily data.", error);
    }
}