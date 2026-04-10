export function printSuccess(message: string) : void {
    console.log(`Success: ${message}`);
}

export function printError(message: string, details?: any) : void {
    console.log(`Error: ${message}`);
    if(details) {
        console.log(`Details: ${details}`);
    }
}