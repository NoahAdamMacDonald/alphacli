import { httpGet } from "../util/http";
import { printSuccess,printError } from "../util/print";
import { saveToFile } from "../util/save";
import { formatAsTable } from "../util/format";

export async function runMonthly(flags: Record<string, string>, positional: string[]) : Promise<void> {
    const symbol = positional[0];

    if(!symbol) {
        printError("Missing symbol argument. Usage: alphacli monthly <symbol>");
        return;
    }

    //Adjusted Parameter
    const adjusted = flags.adjusted === "true" || flags.adjusted === "" || flags.adjusted === "1";
    const apiFunction = adjusted ? "TIME_SERIES_MONTHLY_ADJUSTED" : "TIME_SERIES_MONTHLY";

    //Arguments Validation
    const datatype = flags.datatype || "json";
    const validDataTypes = ["json", "csv"];
    if(!validDataTypes.includes(datatype)) {
        printError(`Invalid data type: ${datatype}.`, `Valid data types are: ${validDataTypes.join(", ")}`);
        return;
    }

    try {
      const data = await httpGet({
        function: apiFunction,
        symbol,
        datatype,
      });

      //Save to file
      if (flags.save) {
        const saved = await saveToFile(
          flags.save,
          data,
          datatype as "json" | "csv",
        );
        if (saved) return;
      }

      if (datatype === "csv") {
        printSuccess(data);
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
        printError("Failed to fetch monthly data.", error);
    }
}