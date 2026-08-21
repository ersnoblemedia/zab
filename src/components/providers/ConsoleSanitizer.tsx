"use client";

import { useEffect } from "react";

export default function ConsoleSanitizer() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    function sanitize(arg: any): any {
      if (!arg) return arg;
      if (typeof Element !== "undefined" && arg instanceof Element) {
        return `<${arg.tagName.toLowerCase()}${arg.id ? ` id="${arg.id}"` : ""}${arg.className ? ` class="${arg.className.toString().slice(0, 30)}"` : ""}>`;
      }
      if (typeof Node !== "undefined" && arg instanceof Node) {
        return `[Node: ${arg.nodeName}]`;
      }
      if (typeof arg === "object") {
        try {
          const seen = new WeakSet();
          return JSON.parse(
            JSON.stringify(arg, (key, value) => {
              if (typeof value === "object" && value !== null) {
                if (typeof Element !== "undefined" && value instanceof Element) {
                  return `<${value.tagName.toLowerCase()}>`;
                }
                if (seen.has(value)) {
                  return "[Circular]";
                }
                seen.add(value);
              }
              return value;
            })
          );
        } catch {
          return String(arg);
        }
      }
      return arg;
    }

    const methods: ("warn" | "error" | "log" | "info")[] = ["warn", "error", "log", "info"];
    const originals: Record<string, any> = {};

    methods.forEach((method) => {
      const orig = console[method];
      originals[method] = orig;
      console[method] = function (...args: any[]) {
        const safeArgs = args.map(sanitize);
        return orig.apply(console, safeArgs);
      };
    });

    return () => {
      methods.forEach((method) => {
        if (originals[method]) {
          console[method] = originals[method];
        }
      });
    };
  }, []);

  return null;
}
