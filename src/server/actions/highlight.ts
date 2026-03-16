"use server";

import { codeToHtml } from "shiki";

export async function highlightCode(code: string, lang: string) {
  const html = await codeToHtml(code, {
    lang,
    theme: "vesper",
  });
  return html;
}
