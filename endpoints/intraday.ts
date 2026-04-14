import { httpGet } from "../util/http";
import { printSuccess,printError } from "../util/print";
import { saveToFile } from "../util/save";
import { formatAsTable } from "../util/format";

export async function runIntraday(flags: Record<string, string>, positional: string[]) : Promise<void> {
    const symbol = positional[0];
    const interval = flags.interval;

    if(!symbol) {
        printError("Missing symbol argument. Usage: alphacli intraday <symbol> --interval <interval>");
        return;
    }

    if(!interval) {
        printError(
            "Missing interval argument. Usage: alphacli intraday <symbol> --interval <interval>", 
            "1min, 5min, 15min, 30min, 60min");
        return;
    }

    const isTable = flags.table !== undefined;

    try {
      const data = await httpGet({
        function: "TIME_SERIES_INTRADAY",
        symbol,
        interval,
        outputsize: flags.output || "compact",
      });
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

      if (isTable) {
        console.log(formatAsTable(data));
        return;
      }

      printSuccess(JSON.stringify(data, null, 2));
    } catch(error: any) {
        //Invalid Symbol Error
        if(error.message.includes("Invalid API call")) {
            printError(`Invalid symbol: ${symbol.toUpperCase()}`);
            return;
        }

        //Other Errors
        printError("Failed to fetch daily data.", error);
    }
}