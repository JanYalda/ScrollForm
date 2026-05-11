import { CSSProperties } from "react";
import { StyleResult } from "../types";

/** Resolves a StyleResult into { className, style } props for spreading onto an element */
export function resolveStyle(result: StyleResult | undefined): {
  className?: string;
  style?: CSSProperties;
} {
  if (!result) return {};
  if (typeof result === "string") return { className: result || undefined };
  if (
    typeof result === "object" &&
    ("className" in result || "style" in result)
  ) {
    return result as { className?: string; style?: CSSProperties };
  }
  // It's a plain CSSProperties object
  return { style: result as CSSProperties };
}
