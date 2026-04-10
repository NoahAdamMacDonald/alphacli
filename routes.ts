//Endpoint Routes
import { runSetKey } from "./endpoints/set-key";
import { runIntraday } from "./endpoints/intraday";
import { runDaily } from "./endpoints/daily";

export const routes: Record<string, Function> = {
    "set-key": runSetKey,
    "daily": runDaily,
    "intraday": runIntraday
} 