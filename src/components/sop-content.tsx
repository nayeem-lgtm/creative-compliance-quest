import { useMemo, useState, type ComponentProps } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

type Props = { markdown: string; figures: Record<string, string> };

/** Shows one step of the manual: its text, tables and pictures. Pictures open larger when pressed. */
export function SopContent({ markdown, figures }: Props) {
  const [zoomed, setZoomed] = useState<{ src: string; alt: string } | null>(null);
  // Break only at existing topic headings; keep every source character and picture.
  const sections = useMemo(() => {
    const chunks = markdown.split(/(?=^#{2,3} )/m);
    const result: string[] = [];
    let pending = "";
    for (const chunk of chunks) {
      if (!chunk.trim()) {
        pending += chunk;
        continue;
      }
      const section = pending + chunk;
      if (section.split("\n").every((line) => !line.trim() || /^#{1,6} /.test(line))) {
        pending = section;
      } else {
        result.push(section);
        pending = "";
      }
    }
    if (pending) result.push(pending);
    return result;
  }, [markdown]);

  // Kept stable between renders so pictures are not reloaded each time the page updates.
  const components = useMemo<Components>(
    () => ({
      img: ({ src, alt }: ComponentProps<"img">) => {
        const url = typeof src === "string" ? figures[src] : undefined;
        if (!url) return null;
        const label = alt ?? "Picture from the manual";
        return (
          <button
            type="button"
            onClick={() => setZoomed({ src: url, alt: label })}
            className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-white/95 p-2 transition hover:border-primary/60 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Enlarge: ${label}`}
          >
            <img
              src={url}
              alt={label}
              loading="lazy"
              className="mx-auto h-auto max-h-[640px] max-w-full rounded-md"
            />
          </button>
        );
      },
      table: ({ children }) => (
        <div className="overflow-x-auto rounded-lg">
          <table>{children}</table>
        </div>
      ),
      a: ({ href, children }) => (
        <a href={href} target="_blank" rel="noreferrer noopener">
          {children}
        </a>
      ),
    }),
    [figures],
  );

  return (
    <>
      <div className="space-y-4">
        {sections.map((section, index) => (
          <section key={index} className="sop-prose rounded-xl border border-border bg-card p-4 sm:p-6">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
              components={components}
            >
              {section}
            </ReactMarkdown>
          </section>
        ))}
      </div>

      <Dialog open={zoomed !== null} onOpenChange={(open) => !open && setZoomed(null)}>
        <DialogContent className="max-h-[92vh] max-w-[min(96vw,1400px)] overflow-auto bg-white p-3 sm:max-w-[min(96vw,1400px)]">
          <DialogTitle className="sr-only">{zoomed?.alt}</DialogTitle>
          <DialogDescription className="sr-only">
            Enlarged picture from the manual
          </DialogDescription>
          {zoomed && <img src={zoomed.src} alt={zoomed.alt} className="mx-auto h-auto w-full" />}
        </DialogContent>
      </Dialog>
    </>
  );
}
