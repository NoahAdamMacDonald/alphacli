import { httpGet } from "../util/http";
import { printSuccess, printError } from "../util/print";
import { saveToFile } from "../util/save";
import { formatAsTable } from "../util/format";

export async function runQuote(flags: Record<string, string>, positional: string[]) : Promise<void> {
    const symbol = positional[0];

    if(!symbol) {
        printError("Missing symbol argument. Usage: alphacli quote <symbol>");
        return;
    }

    const isTable = flags.table !== undefined;

    try {
        const data = await httpGet({ 
            function: "GLOBAL_QUOTE", 
            symbol,
        })

        const tableOutput = isTable ? formatAsTable(data) : data;

        //Save to file
        if (flags.save) {
          const formatted = isTable ? formatAsTable(data) : undefined;
          const saved = await saveToFile(
            flags.save,
            data,
            "json",
            formatted,
          );
          if (saved) return;
        }

        //Table output
        if (isTable) {
          console.log(tableOutput);
          return;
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