import { printSuccess, printError } from "./print";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";

export async function saveToFile(
    savePath: string,
    data: any,
    datatype: "json" | "csv",
    formattedOutput? : string
): Promise<boolean> {
    //Append extension
    let finalPath = savePath;
    const lower = savePath.toLowerCase();
    if(!lower.includes('.')) {
        if(formattedOutput) {
            finalPath = `${savePath}.txt`
        } else {
            finalPath = datatype === "csv" ? `${savePath}.csv` : `${savePath}.json`;
        }
    }

    //Save to file
    const outputPath = resolve(process.cwd(), finalPath);


    const content = formattedOutput 
    ? formattedOutput 
    : datatype === "csv" ? data : JSON.stringify(data, null, 2);

    try {
        await writeFile(outputPath, content, "utf8");
        printSuccess(`Data saved to ${outputPath}`);
        return true;
    } catch (error: any) {
        printError("Failed to save data to file.", error.message);
        return false;
    }
}