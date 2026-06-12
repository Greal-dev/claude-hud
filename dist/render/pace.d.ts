import type { RenderContext } from "../types.js";
export declare const FIVE_HOUR_WINDOW_MS: number;
export declare const SEVEN_DAY_WINDOW_MS: number;
export declare function computePaceIndex(percent: number | null, resetAt: Date | null, windowMs: number, now: number): number | null;
export declare function formatPaceIndex(percent: number | null, resetAt: Date | null, windowMs: number, colors?: RenderContext["config"]["colors"], now?: number): string;
//# sourceMappingURL=pace.d.ts.map