import { httpGet } from "../util/http";
import { printSuccess,printError } from "../util/print";
import { saveToFile } from "../util/save";
import { formatAsTable } from "../util/format";

export async function runWeekly(flags: Record<string, string>, positional: string[]) : Promise<void> {
    const symbol = positional[0];

    if(!symbol) {
        printError("Missing symbol argument. Usage: alphacli weekly <symbol>");
        return;
    }

    //Adjusted Parameter
    const adjusted = flags.adjusted === "true" || flags.adjusted === "" || flags.adjusted === "1";
    const apiFunction = adjusted ? "TIME_SERIES_WEEKLY_ADJUSTED" : "TIME_SERIES_WEEKLY";

    //Arguments Validation
    const datatype = flags.datatype || "json";
    const validDataTypes = ["json", "csv"];
    if(!validDataTypes.includes(datatype)) {
        printError(`Invalid data type: ${datatype}.`, `Valid data types are: ${validDataTypes.join(", ")}`);
        return;
    }

    const isTable = flags.table !== undefined;

    try {
        const data = await httpGet({ 
            function: apiFunction, 
            symbol,
            datatype
        });

        const tableOutput = isTable ? formatAsTable(data) : data;

        //Save to file
        if (flags.save) {
          const formatted = isTable ? formatAsTable(data) : undefined;
          const saved = await saveToFile(
            flags.save,
            data,
            datatype as "json" | "csv",
            formatted,
          );
          if (saved) return;
        }

        //Table output
        if (isTable) {
          console.log(tableOutput);
          return;
        }

        if(datatype === "csv") {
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
        printError("Failed to fetch weekly data.", error);
    }
}