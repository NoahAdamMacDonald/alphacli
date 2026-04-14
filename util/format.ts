export function formatAsTable(data: any): string {
    if (typeof data !== "object" || data === null) {
        return String(data);
    }

    // Detect Alpha Vantage time series keys
    const tsKey = Object.keys(data).find((k) =>
        k.toLowerCase().includes("time series"),
    );

    if (tsKey && typeof data[tsKey] === "object") {
        const timeSeries = data[tsKey];

        const rows = Object.entries(timeSeries).map(([date, values]: any) => ({
            date,
            ...values,
        }));

        return arrayToTable(rows);
    }

    if (!Array.isArray(data)) {
        const rows = Object.entries(data).map(([key, value]) => ({
        key,
        value: typeof value === "object" ? JSON.stringify(value) : value,
        }));
        return arrayToTable(rows);
    }

    return arrayToTable(data);
}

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
