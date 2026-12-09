import Link from "next/link";
import { locales, localeInfo, localePath, type Locale } from "./i18n/config";

/* Inline SVG flags: emoji flags don't render on Windows, so draw them. viewBox 0 0 20 14 (≈ 10:7). */

function FlagBR() {
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true" className="block h-full w-full">
      <rect width="20" height="14" fill="#009C3B" />
      <path d="M10 1.5 18.5 7 10 12.5 1.5 7z" fill="#FFDF00" />
      <circle cx="10" cy="7" r="3.5" fill="#002776" />
      <path d="M6.6 6.3c2.3-.6 4.8-.2 6.8 1.2" stroke="#fff" strokeWidth=".7" fill="none" />
    </svg>
  );
}

function FlagUS() {
  const stripe = 14 / 13;
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true" className="block h-full w-full">
      <rect width="20" height="14" fill="#B22234" />
      {[1, 3, 5, 7, 9, 11].map((i) => (
        <rect key={i} y={i * stripe} width="20" height={stripe} fill="#fff" />
      ))}
      <rect width="8.5" height={7 * stripe} fill="#3C3B6E" />
      {[1.4, 3.3, 5.2, 7.1].flatMap((x) =>
        [1.3, 3.1, 4.9, 6.7].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r=".42" fill="#fff" />),
      )}
    </svg>
  );
}

function FlagES() {
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true" className="block h-full w-full">
      <rect width="20" height="14" fill="#AA151B" />
      <rect y="3.5" width="20" height="7" fill="#F1BF00" />
    </svg>
  );
}

export const flags: Record<Locale, () => React.ReactElement> = { pt: FlagBR, en: FlagUS, es: FlagES };

export function Flag({ locale, className = "h-3.5 w-5" }: { locale: Locale; className?: string }) {
  const Svg = flags[locale];
  return (
    <span className={`inline-block shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/10 ${className}`}>
      <Svg />
    </span>
  );
}

/**
 * Flag links to the same page in each language.
 * `path` is the locale-independent path of the current page ("" for home, "/links", "/projetos/<slug>").
 */
export function LanguageSwitcher({ locale, path, label }: { locale: Locale; path: string; label: string }) {
  return (
    <nav aria-label={label} className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
      {locales.map((item) => {
        const active = item === locale;
        const info = localeInfo[item];
        return (
          <Link
            key={item}
            href={localePath(item, path)}
            hrefLang={info.htmlLang}
            lang={info.htmlLang}
            title={info.label}
            aria-label={info.label}
            aria-current={active ? "page" : undefined}
            className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-semibold transition-colors ${
              active ? "bg-slate-100 text-ink" : "text-slate-500 hover:bg-slate-50 hover:text-ink"
            }`}
          >
            <Flag locale={item} />
            {info.short}
          </Link>
        );
      })}
    </nav>
  );
}
