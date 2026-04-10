# Alphacli
Get API key here [alphavantage](https://www.alphavantage.co/)

## Commands
### Set Key
> [!IMPORTANT]
> Required Command: Sets API key for other commands to use

> [!NOTE]
> Stores API Key at user's home directory /.alphacli/config.json

```bash
alphacli set-key <API-Key>
```
#### Success Output
```bash
Success: API Key saved successfully.
```
### Daily
```bash
alphacli daily MSFT
```

#### Success Output
```json
Success: {
  "Meta Data": {
    "1. Information": "Daily Prices (open, high, low, close) and Volumes",
    "2. Symbol": "MSFT",
    "3. Last Refreshed": "2026-04-09",
    "4. Output Size": "Compact",
    "5. Time Zone": "US/Eastern"
  },
  "Time Series (Daily)": {
    "2026-04-09": {
      "1. open": "372.5000",
      "2. high": "373.5000",
      "3. low": "367.0500",
      "4. close": "373.0700",
      "5. volume": "30435297"
    },
    "2026-04-08": {
      "1. open": "384.9800",
      "2. high": "385.0000",
      "3. low": "371.4100",
      "4. close": "374.3300",
      "5. volume": "33064818"
    },
    ...
  }
}
```
- - - -

### Intraday
```bash
alphacli intraday MSFT --interval 60min
```

#### Example Success Output
```json
Success: {
  "Meta Data": {
    "1. Information": "Intraday (60min) open, high, low, close prices and volume",
    "2. Symbol": "MSFT",
    "3. Last Refreshed": "2026-04-09 19:00:00",
    "4. Interval": "60min",
    "5. Output Size": "Compact",
    "6. Time Zone": "US/Eastern"
  },
  "Time Series (60min)": {
    "2026-04-09 19:00:00": {
      "1. open": "373.4100",
      "2. high": "373.5100",
      "3. low": "373.0000",
      "4. close": "373.1000",
      "5. volume": "32216"
    }, 
    ...
  }
}
```

- - - -

### Overview 
```bash
alphacli overview MSFT
```
#### Success Output
```json
Success: {
  "Symbol": "MSFT",
  "AssetType": "Common Stock",
  "Name": "Microsoft Corporation",
  "Description": "Microsoft Corporation is an American multinational technology company which produces computer software, consumer electronics, personal computers, and related services. Its best known software products are the Microsoft Windows line of operating systems, the Microsoft Office suite, and the Internet Explorer and Edge web browsers. Its flagship hardware products are the Xbox video game consoles and the Microsoft Surface lineup of touchscreen personal computers. Microsoft ranked No. 21 in the 2020 Fortune 500 rankings of the largest United States corporations by total revenue; it was the world's largest software maker by revenue as of 2016. It is considered one of the Big Five companies in the U.S. information technology industry, along with Google, Apple, Amazon, and Facebook.",
  "CIK": "789019",
  "Exchange": "NASDAQ",
  "Currency": "USD",
  "Country": "USA",
  "Sector": "TECHNOLOGY",
  "Industry": "SOFTWARE - INFRASTRUCTURE",
  "Address": "ONE MICROSOFT WAY, REDMOND, WA, UNITED STATES, 98052-6399",
  "OfficialSite": "https://www.microsoft.com",
  "FiscalYearEnd": "June",
  "LatestQuarter": "2025-12-31",
  "MarketCapitalization": "2772797227000",
  "EBITDA": "175258993000",
  "PERatio": "23.35",
  "PEGRatio": "1.224",
  "BookValue": "52.62",
  "DividendPerShare": "3.48",
  "DividendYield": "0.0093",
  "EPS": "15.98",
  "RevenuePerShareTTM": "41.1",
  "ProfitMargin": "0.39",
  "OperatingMarginTTM": "0.471",
  "ReturnOnAssetsTTM": "0.149",
  "ReturnOnEquityTTM": "0.344",
  "RevenueTTM": "305453007000",
  "GrossProfitTTM": "209498997000",
  "DilutedEPSTTM": "15.98",
  "QuarterlyEarningsGrowthYOY": "0.598",
  "QuarterlyRevenueGrowthYOY": "0.167",
  "AnalystTargetPrice": "587.31",
  "AnalystRatingStrongBuy": "10",
  "AnalystRatingBuy": "45",
  "AnalystRatingHold": "3",
  "AnalystRatingSell": "0",
  "AnalystRatingStrongSell": "0",
  "TrailingPE": "23.35",
  "ForwardPE": "19.65",
  "PriceToSalesRatioTTM": "9.08",
  "PriceToBookRatio": "7.09",
  "EVToRevenue": "8.97",
  "EVToEBITDA": "14.56",
  "Beta": "1.107",
  "52WeekHigh": "552.24",
  "52WeekLow": "352.97",
  "50DayMovingAverage": "402.04",
  "200DayMovingAverage": "476.39",
  "SharesOutstanding": "7425629000",
  "SharesFloat": "7414788000",
  "PercentInsiders": "0.080",
  "PercentInstitutions": "75.951",
  "DividendDate": "2026-06-11",
  "ExDividendDate": "2026-05-21"
}
```

- - - -

### Quote
```bash
alphacli quote MSFT
```

#### Success Output
```json
Success: {
  "Global Quote": {
    "01. symbol": "MSFT",
    "02. open": "372.5000",
    "03. high": "373.5000",
    "04. low": "367.0500",
    "05. price": "373.0700",
    "06. volume": "30435297",
    "07. latest trading day": "2026-04-09",
    "08. previous close": "374.3300",
    "09. change": "-1.2600",
    "10. change percent": "-0.3366%"
  }
}
```

- - - -

### Search
```bash
alphacli search "bank of america"
```
#### Succes Output
```json
Success: {
  "bestMatches": [
    {
      "1. symbol": "NCB.DEX",
      "2. name": "Bank of America Corp",
      "3. type": "Equity",
      "4. region": "XETRA",
      "5. marketOpen": "08:00",
      "6. marketClose": "20:00",
      "7. timezone": "UTC+02",
      "8. currency": "EUR",
      "9. matchScore": "0.8571"
    },
    {
      "1. symbol": "BAC",
      "2. name": "Bank Of America Corp",
      "3. type": "Equity",
      "4. region": "United States",
      "5. marketOpen": "09:30",
      "6. marketClose": "16:00",
      "7. timezone": "UTC-04",
      "8. currency": "USD",
      "9. matchScore": "0.8571"
    },
    ...
  ]
}
```





















