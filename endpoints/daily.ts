import { httpGet } from "../util/http";
import { printSuccess,printError } from "../util/print";
import { saveToFile } from "../util/save";
import { formatAsTable } from "../util/format";

export async function runDaily(flags: Record<string, string>, positional: string[]) : Promise<void> {
    const symbol = positional[0];

    if(!symbol) {
        printError("Missing symbol argument. Usage: alphacli daily <symbol>");
        return;
    }

    //Adjusted Parameter
    const adjusted = flags.adjusted === "true" || flags.adjusted === "" || flags.adjusted === "1";
    const apiFunction = adjusted ? "TIME_SERIES_DAILY_ADJUSTED" : "TIME_SERIES_DAILY";

    //Arguments Validation
    const outputsize = flags.output || "compact";
    const validOutputSizes = ["compact", "full"];
    if(!validOutputSizes.includes(outputsize)) {
        printError(
            `Invalid output size: ${outputsize}.`,
             `Valid output sizes are: ${validOutputSizes.join(", ")}`
            );
        return;
    }

    const datatype = flags.datatype || "json";
    const validDataTypes = ["json", "csv"];
    if(!validDataTypes.includes(datatype)) {
        printError(
            `Invalid data type: ${datatype}.`, 
            `Valid data types are: ${validDataTypes.join(", ")}`
        );
        return;
    }

    const entitlement = flags.entitlement;
    const validEntitlements = ["realtime", "delayed"];
    if(entitlement) {
        if(!adjusted) {
            printError("The --entitlement flag is only supported for adjusted data. Use with --adjusted flag.");
        }

        if(!validEntitlements.includes(entitlement)) {
            printError(
                `Invalid entitlement: ${entitlement}.`, 
                `Valid entitlements are: ${validEntitlements.join(", ")}`
            );
            return;
        }
    }

    const isTable = flags.table !== undefined;

    try {
      const data = await httpGet({
        function: apiFunction,
        symbol,
        outputsize,
        datatype,
        ...(entitlement ? { entitlement } : {}),
      });

        const tableOutput = isTable ? formatAsTable(data) : data;

        //Save to file
        if (flags.save) {
            const formatted = isTable ? formatAsTable(data) : undefined;
            const saved = await saveToFile(flags.save, data, datatype as "json" | "csv", formatted);
            if (saved) return;
        }

        //Table output
        if (isTable) {
            console.log(tableOutput);
            return;
        }

        //Standard output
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
        printError("Failed to fetch daily data.", error);
    }
}