//Endpoint Routes
import { runSetKey } from "./endpoints/set-key";
import { runIntraday } from "./endpoints/intraday";
import { runDaily } from "./endpoints/daily";
import { runOverview } from "./endpoints/overview";
import { runQuote } from "./endpoints/quote";
import { runSearch } from "./endpoints/search";

export const routes: Record<string, Function> = {
    "set-key": runSetKey,
    "daily": runDaily,
    "intraday": runIntraday,
    "overview": runOverview,
    "quote": runQuote,
    "search": runSearch
} 