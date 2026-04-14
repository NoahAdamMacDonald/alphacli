export function runHelp() : void {
    const text = `
    alphacli - Command Line Interface for AlphaVantage API
    ------------------------------------------------------

    Usage:
        alphacli <command> [options] [flags]
    
    Commands:
        set-key <api-key>       Stores your API key for other commands to use. Stores at ~/.alphacli/config.json
        search <keywords>       Search for symbols by keyword or name
        quote <symbol>          Get quote data for a given symbol
        overview <symbol>       Get company overview and fundamental data
        daily <symbol>          Get daily time series data for a given symbol.
        weekly <symbol>         Get weekly time series data for a given symbol
        monthly <symbol>        Get monthly time series data for a given symbol
        intraday <symbol>       Get intraday time series data for a given symbol (Requires --interval flag)
        help                    Display this help message
        
    Flags:
        --interval              Required for intraday command. Valid values: 1min, 5min, 15min, 30min, 60min
        --datatype <json|csv>   Output format for daily, weekly, monthly commands. Valid values: json, csv
        --output <compact|full> Output format for intraday command. Valid values: compact, full>
        --adjusted              Use adjusted data for daily, weekly, monthly commands. Requires premium plan
        --entitlement           Get realtime or delayed data for adjusted daily, weekly, monthly commands.
        --table                 Format data as table
        --save <filename>       Save data to a file

    Examples:
        alphacli set-key abc123
        alphacli daily MSFT --output full --adjusted --datatype csv --save msft.csv
        alphacli search "bank of america"
        alphacli quote TSLA --table --save tesla-table
        alphacli overview MSFT
    `

    console.log(text);
}