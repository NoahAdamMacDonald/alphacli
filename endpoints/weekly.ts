import { httpGet } from "../util/http";
import { printSuccess,printError } from "../util/print";
import { saveToFile } from "../util/save";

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

    try {
        const data = await httpGet({ 
            function: apiFunction, 
            symbol,
            datatype
        });

        //Save to file
        if (flags.save) {
            const saved = await saveToFile(flags.save, data, "json");
            if (saved) return;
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