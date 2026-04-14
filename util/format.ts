import { truncate } from "node:fs";

export function formatAsTable(data: any): string {
    if(typeof data != "object" || data === null) return String(data);

    if(isSearchResult(data)) return formatSearchResults(data.bestMatches);

    const tsKey = findTimeSeriesKey(data);
    if(tsKey) return formatTimeSeries(data[tsKey]);

    if(isGlobalQuote(data)) return formatGlobalQuote(data["Global Quote"]);

    if(!Array.isArray(data)) return formatFlatObjects(data);

    return arrayToTable(data);
}

//Detectors
function isSearchResult(data: any): boolean {
    return Array.isArray(data.bestMatches);
}

function findTimeSeriesKey(data: any): string | null {
    return Object.keys(data).find(key=>key.toLowerCase().includes("time series")) || null;
}

function isGlobalQuote(data: any): boolean {
    return typeof data["Global Quote"] === "object";
}

//Formatters
function formatSearchResults(matches: any[]): string {
    const rows = matches.map(match=> {
        const obj: any = {};
        for(const [key, value] of Object.entries(match)) {
            const cleanKey = key.replace(/^\d+\.\s*/, "");
            obj[cleanKey] = value;
        }
        return obj;
    })
    return arrayToTable(rows);
}

function formatTimeSeries(series: any): string {
    const rows = Object.entries(series).map(([date, values]: any) => {
        const obj: any = { date };
        for (const [key, value] of Object.entries(values)) {
            const cleanKey = key.replace(/^\d+\.\s*/, "");
            obj[cleanKey] = value;
        }
        return obj;
    });

    return arrayToTable(rows);
}

function formatGlobalQuote(obj: any): string {
    const rows = Object.entries(obj).map(([key, value]: any) => ({
        key: key.replace(/^\d+\.\s*/, ""),
        value 
    }));  

    return arrayToTable(rows);
}

function formatFlatObjects(data: any): string {
    const MAX_VALUE_WIDTH = 80;

    const rows = Object.entries(data).map(([key, value]) => {
        let text = typeof value === "object" ? JSON.stringify(value) : String(value);

        //Truncate to fix gap in table
        if (text.length > MAX_VALUE_WIDTH) {
            text = text.slice(0, MAX_VALUE_WIDTH - 3) + "...";
        }

        return { key, value: text };
    });

    return arrayToTable(rows);
}


//Table Builder
function arrayToTable(rows: any[]): string {
  if (rows.length === 0) return "No data";

  const headers = Object.keys(rows[0]);
  const widths = headers.map((header) =>
    Math.max(
      header.length,
      ...rows.map((row) => String(row[header] ?? "").length),
    ),
  );

  const headerRow = headers
    .map((header, index) => header.padEnd(widths[index]!))
    .join(" | ");
  const separatorRow = widths.map((width) => "-".repeat(width)).join("-|-");

  const body = rows
    .map((row) =>
      headers
        .map((header, index) => String(row[header] ?? "").padEnd(widths[index]!))
        .join(" | "),
    )
    .join("\n");

  return `${headerRow}\n${separatorRow}\n${body}`;
}
