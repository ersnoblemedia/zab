import "./globals.css";
import { Poppins } from "next/font/google";
import LanguageProvider from "@/i18n/language-context";
import GlobalHeader from "@/components/layout/GlobalHeader";
import MobileNav from "@/components/layout/MobileNav";
import NextAuthProvider from "@/components/providers/NextAuthProvider";
import { MilestoneToastProvider } from "@/context/MilestoneToastContext";
import { NetworkStatusProvider } from "@/context/NetworkStatusContext";
import ConnectionStatusToast from "@/components/ui/ConnectionStatusToast";
import ConsoleSanitizer from "@/components/providers/ConsoleSanitizer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Zabbot - Yorùbá Language & Heritage",
  description: "AI-Powered Gamified Yorùbá Learning Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window === 'undefined') return;
                function sanitize(arg) {
                  if (!arg) return arg;
                  if (typeof Element !== 'undefined' && arg instanceof Element) {
                    return '<' + arg.tagName.toLowerCase() + (arg.id ? ' id="' + arg.id + '"' : '') + '>';
                  }
                  if (typeof Node !== 'undefined' && arg instanceof Node) {
                    return '[Node: ' + arg.nodeName + ']';
                  }
                  if (typeof arg === 'object') {
                    try {
                      var seen = new WeakSet();
                      return JSON.parse(
                        JSON.stringify(arg, function(key, value) {
                          if (typeof value === 'object' && value !== null) {
                            if (typeof Element !== 'undefined' && value instanceof Element) {
                              return '<' + value.tagName.toLowerCase() + '>';
                            }
                            if (seen.has(value)) return '[Circular]';
                            seen.add(value);
                          }
                          return value;
                        })
                      );
                    } catch (e) {
                      return String(arg);
                    }
                  }
                  return arg;
                }

                ['warn', 'error', 'log', 'info'].forEach(function(m) {
                  var orig = console[m];
                  if (typeof orig === 'function') {
                    console[m] = function() {
                      var args = Array.prototype.slice.call(arguments);
                      var safeArgs = args.map(sanitize);
                      return orig.apply(console, safeArgs);
                    };
                  }
                });
              })();
            `,
          }}
        />
      </head>
      <body className={`${poppins.className} bg-background text-foreground antialiased selection:bg-accent selection:text-white`}>
        <ConsoleSanitizer />
        <NextAuthProvider>
          <LanguageProvider>
            <MilestoneToastProvider>
              <NetworkStatusProvider>
                <ConnectionStatusToast />
                <GlobalHeader />
                <main className="pb-24 md:pb-0 min-h-screen">
                  {children}
                </main>
                <MobileNav />
              </NetworkStatusProvider>
            </MilestoneToastProvider>
          </LanguageProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}


