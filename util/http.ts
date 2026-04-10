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

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const json: any = await response.json();

        //AlphaVantage error messages
        if(json["Error Message"]) {
            throw new Error(json["Error Message"]);
        }

        if(json["Note"]) {
            throw new Error(`API Rate Limit Exceeded: ${json["Note"]}`);
        }

        return json;

    } catch(error: any) {        
        throw new Error(`Network request failed: ${error.message}`)
    }
}