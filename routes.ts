//Endpoint Routes
import { runSetKey } from "./endpoints/set-key";
import { runIntraday } from "./endpoints/intraday";
import { runDaily } from "./endpoints/daily";
import { runWeekly } from "./endpoints/weekly";
import { runMonthly } from "./endpoints/monthly";
import { runOverview } from "./endpoints/overview";
import { runQuote } from "./endpoints/quote";
import { runSearch } from "./endpoints/search";
import { runHelp } from "./endpoints/help";

export const routes: Record<string, Function> = {
    "set-key": runSetKey,
    "daily": runDaily,
    "weekly": runWeekly,
    "monthly": runMonthly,
    "intraday": runIntraday,
    "overview": runOverview,
    "quote": runQuote,
    "search": runSearch,
    "help": runHelp
} 