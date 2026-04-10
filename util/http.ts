import { loadApiKey } from "./config";

const BASE_URL = "https://www.alphavantage.co/query";

export async function httpGet(params: Record<string, string>) : Promise<any> {
    const apiKey = loadApiKey();

    if(!apiKey) {
        throw new Error("API Key not found. Please set it using `alphacli set-key <api-key>`");
    }

    const query = new URLSearchParams({
        ...params,
        apikey: apiKey
    });

    const url = `${BASE_URL}?${query.toString()}`;
    const datatype = params.datatype || "json";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        //CSV
        if (datatype === "csv") {
            const text = await response.text();
            const trimmed = text.trim();
            if(trimmed.startsWith("{")) {
                try {
                    const json = JSON.parse(trimmed);
                    handleJsonErrors(json);
                } catch {
                    return text
                }
            }
            return text;
        }


        //Default to JSON
        const json: any = await response.json();

        //AlphaVantage error messages
        handleJsonErrors(json);

        return json;

    } catch(error: any) {        
        throw new Error(`Network request failed: ${error.message}`)
    }
}

function handleJsonErrors(json: any) : void {
    if (json["Error Message"]) {
        throw new Error(json["Error Message"]);
    }
    if (json["Note"]) {
        throw new Error(
        `API Rate Limit Exceeded: ${json["Note"]}`,
        );
    }
    if (json["Information"]?.includes("premium")) {
        throw new Error(
        `Premium endpoint: ${json["Information"]}`,
        );
    }
}