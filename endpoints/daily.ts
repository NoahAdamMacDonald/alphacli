import { httpGet } from "../util/http";
import { printSuccess,printError } from "../util/print";

export async function runDaily(flags: Record<string, string>, positional: string[]) : Promise<void> {
    const symbol = positional[0];

    if(!symbol) {
        printError("Missing symbol argument. Usage: alphacli daily <symbol>");
        return;
    }

    try {
        const data = await httpGet({ 
            function: "TIME_SERIES_DAILY", 
            symbol,
            outputsize: flags.output || "compact"
        });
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