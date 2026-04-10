export function printSuccess(message: string) : void {
    console.log(`Success: ${message}`);
}

export function printError(message: string, details?: any) : void {
    console.error(`Error: ${message}`);
    if(details) {
        console.error(`Details: ${details}`);
    }
}