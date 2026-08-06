import type { OutputData, OutputBlockData } from "@editorjs/editorjs";

function escapeAttr(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

type NestedListItem = string | { content?: string; items?: NestedListItem[] };

function renderListItems(items: unknown): string {
  if (!Array.isArray(items)) return "";
  return (items as NestedListItem[])
    .map((item) => {
      if (typeof item === "string") return `<li>${item}</li>`;
      const nested = item.items && item.items.length ? `<ul>${renderListItems(item.items)}</ul>` : "";
      return `<li>${item.content ?? ""}${nested}</li>`;
    })
    .join("");
}

function blockToHtml(block: OutputBlockData): string {
  const d = block.data as Record<string, unknown>;

  switch (block.type) {
    case "header": {
      const level = Number(d.level) || 2;
      return `<h${level}>${d.text ?? ""}</h${level}>`;
    }
    case "paragraph":
      return `<p>${d.text ?? ""}</p>`;
    case "list": {
      const tag = d.style === "ordered" ? "ol" : "ul";
      return `<${tag}>${renderListItems(d.items)}</${tag}>`;
    }
    case "quote": {
      const caption = d.caption ? `<footer>${d.caption}</footer>` : "";
      return `<blockquote>${d.text ?? ""}${caption}</blockquote>`;
    }
    case "image": {
      const file = d.file as { url?: string } | undefined;
      const url = file?.url ?? "";
      const caption = typeof d.caption === "string" ? d.caption : "";
      const img = `<img src="${escapeAttr(url)}" alt="${escapeAttr(caption)}" />`;
      return caption ? `<figure>${img}<figcaption>${caption}</figcaption></figure>` : img;
    }
    case "linkTool": {
      const link = typeof d.link === "string" ? d.link : "#";
      const meta = d.meta as { title?: string } | undefined;
      const title = meta?.title || link;
      return `<p><a href="${escapeAttr(link)}" target="_blank" rel="noopener noreferrer">${title}</a></p>`;
    }
    default:
      return "";
  }
}

export function blocksToHtml(data: OutputData): string {
  return data.blocks.map(blockToHtml).join("\n");
}

export function htmlToBlocks(html: string): OutputData {
  const emptyResult: OutputData = { time: Date.now(), blocks: [], version: "2.31.6" };

  if (typeof window === "undefined" || !html.trim()) {
    return emptyResult;
  }

  const container = document.createElement("div");
  container.innerHTML = html;

  const blocks: OutputBlockData[] = [];

  Array.from(container.children).forEach((el) => {
    const tag = el.tagName.toLowerCase();

    if (/^h[1-6]$/.test(tag)) {
      blocks.push({ type: "header", data: { text: el.innerHTML, level: Number(tag[1]) } });
      return;
    }

    if (tag === "ul" || tag === "ol") {
      const items = Array.from(el.children).map((li) => li.innerHTML);
      blocks.push({ type: "list", data: { style: tag === "ol" ? "ordered" : "unordered", items } });
      return;
    }

    if (tag === "blockquote") {
      const footer = el.querySelector("footer");
      const caption = footer?.textContent ?? "";
      const text = footer ? el.innerHTML.replace(footer.outerHTML, "") : el.innerHTML;
      blocks.push({ type: "quote", data: { text, caption, alignment: "left" } });
      return;
    }

    if (tag === "figure" || tag === "img") {
      const img = tag === "img" ? (el as HTMLImageElement) : el.querySelector("img");
      const caption = el.querySelector("figcaption")?.textContent ?? "";
      if (img) {
        blocks.push({ type: "image", data: { file: { url: img.getAttribute("src") ?? "" }, caption } });
      }
      return;
    }

    const onlyChild = el.children.length === 1 ? el.children[0] : undefined;
    if (tag === "p" && onlyChild?.tagName.toLowerCase() === "a") {
      const a = onlyChild as HTMLAnchorElement;
      blocks.push({ type: "linkTool", data: { link: a.getAttribute("href") ?? "", meta: { title: a.textContent ?? "" } } });
      return;
    }

    blocks.push({ type: "paragraph", data: { text: el.innerHTML } });
  });

  return { time: Date.now(), blocks, version: "2.31.6" };
}
