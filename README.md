# Alphacli
Get API key here [alphavantage](https://www.alphavantage.co/)

Command Line Interface for Alphavantage API

## Navigation
1. [Project Overview](#project-overview)
2. [Set Up](#set-up-and-installation)
3. [Commands](#commands)
    1. [daily, weekly, monthly](#daily-weekly-monthly)
    2. [intraday](#intraday)
    3. [search](#search)
    4. [quote](#quote)
    5. [overview](#overview)
    6. [set-key](#set-key)
    7. [help](#help)
4. [Advanced Features](#advanced-features)

## Project Overview
alphacli is a command-line client that uses alphavantage api to access financial market data. 

Supports daily, weekly, monthly and intraday time series.
Has a search command to find stock symbols, overview for company details and real time stock quotes.

Supports Table formatting and saving data to file.

## Set Up and Installation
1. Download from github
```bash
git clone https://github.com/NoahAdamMacDonald/alphacli.git
cd alphacli
```

2. Install Bun (Required)
[bun install document](https://bun.com/docs/installation)

```bash
bun --version
```

3. Install dependencies
```bash
bun install
```

4. Link globally

> [!IMPORTANT]
> Run while inside project directory

```bash
bun link
```
Test
```bash
alphacli help
```

5. Set API Key
[Get Free Alphavantage API Key](https://www.alphavantage.co/support/#api-key)
```
alphacli set-key <Alpha Vantage API Key>
```

## Commands
### daily, weekly, monthly
Get data for a stock within daily, weekly or monthly timeframe

```bash
alphacli daily <symbol> --[flags]
```

```bash
alphacli weekly <symbol> --[flags]
```

```bash
alphacli monthly <symbol> --[flags]
```

| Flags | Options | Description |
| :--- | :--- | :--- |
| output | compact / full | compact returns last 100 days. (default: compact) |
| datatype | json / csv | output type (default: json) |
| adjusted |  | uses adjusted time series. Requires premium api |
| entitlement | realtime / delayed | delay 15 minutes or realtime data. Requires adjusted. |
| table |  | format data into a table |
| save | <file name> | saves data to file |


Example
```bash
alphacli daily MSFT --save microsoft
```

```bash
alphacli weekly bac --adjusted --datatype csv
```

```bash
alphacli monthly TSLA --output full --save telsa-data
```

### intraday
Gets intraday data for a stock in specific intervals

```bash
alphacli intraday <symbol> --interval <value> [flags]
```

<details>
      <summary>(required) interval </summary>
       <p>5min</p>
 <p>15min</p>
 <p>30min</p>
 <p>60min</p>
    </details>

| Flags | Options | Description |
| :--- | :--- | :--- |
| table |  | format data into a table |
| save | <file name> | saves data to file |

Example
```bash
alphacli intraday AAPL --interval 60min --table
```

### search
Search for companies or symbols by keyword

```bash
alphacli search "<query>" [flags]
```

| Flags | Options | Description |
| :--- | :--- | :--- |
| table |  | format data into a table |
| save | <file name> | saves data to file |

Example
```bash
alphacli search "bank of america" --table
```

### quote
Fetches latest trading price and metrics

```bash
alphacli quote <symbol> [flags]
```
| Flags | Options | Description |
| :--- | :--- | :--- |
| table |  | format data into a table |
| save | <file name> | saves data to file |

Example
```bash
alphacli quote MSFT --save msft-quote
```

### overview
Fetches company fundamentals, financial ratios and metadata

```bash
alphacli overview <symbol> [flags]
```

| Flags | Options | Description |
| :--- | :--- | :--- |
| table |  | format data into a table |
| save | <file name> | saves data to file |

Example
```bash
alphacli overview MSFT
```

### set-key
Stores your alphavantage api key locally to `~/.alphacli/config.json`

```bash
alphacli set-key <apikey>
```

### help
Displays all commands, flags and usages

```bash
alphacli help
```

## Advanced Features
### Table Formatting
Most Alphavantage endpoints return large nested JSON objects that can be difficult to read in terminal.
Using the `--table` flag alphacli will
    - Detect the endpoint type (search, quote, time series, overview)
    - Normalize and flatten nested fields
    - Format the output into ASCII table

### Save Output to file
Each command can save its output directly to a file
    - Saves JSON or CSV depending on `--datatype` and appends the extension
    - Saves table output as `.txt`

### Local API Key Configuration
Instead of requiring the API key on every command, alphacli stores it locally in `~/.alphacli/config.json`



