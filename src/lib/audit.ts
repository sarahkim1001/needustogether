import { auditSections } from "./site";

export type AuditSection = {
  key: string;
  label: string;
  gloss: string;
  markdown: string;
};

export function splitAuditSections(body: string): AuditSection[] {
  const source = body.replace(/<!--[\s\S]*?-->/g, "").trim();
  const chunks = source.split(/^##\s+/m).filter(Boolean);
  const found = new Map<string, string>();

  for (const chunk of chunks) {
    const newline = chunk.indexOf("\n");
    const heading = (newline === -1 ? chunk : chunk.slice(0, newline)).trim();
    const markdown = newline === -1 ? "" : chunk.slice(newline + 1).trim();
    found.set(heading.toLowerCase(), markdown);
  }

  return auditSections.map((section) => ({
    ...section,
    markdown: found.get(section.key) ?? "",
  }));
}
