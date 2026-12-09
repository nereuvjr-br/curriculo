import { taglineSvg, wordmarkSvg } from "./logo";

const sized = (svg: string) => svg.replace("<svg ", '<svg style="display:block;height:100%;width:auto" aria-hidden="true" focusable="false" ');

/** "NEREU JR." wordmark, inline so it inherits the text color. Height comes from className. */
export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`block ${className}`} dangerouslySetInnerHTML={{ __html: sized(wordmarkSvg) }} />;
}

export function Tagline({ className = "" }: { className?: string }) {
  return <span className={`block ${className}`} dangerouslySetInnerHTML={{ __html: sized(taglineSvg) }} />;
}
