"use client";

import { useEffect, useRef, useState } from "react";
import type EditorJS from "@editorjs/editorjs";
import { createClient } from "@/lib/supabase/client";
import { blocksToHtml, htmlToBlocks } from "@/lib/editorjs-html";

interface RichTextEditorProps {
  name: string;
  defaultValue?: string;
}

async function uploadImage(file: File) {
  const supabase = createClient();
  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

  const { error } = await supabase.storage.from("realisations-images").upload(fileName, file);
  if (error) {
    return { success: 0 as const };
  }

  const { data } = supabase.storage.from("realisations-images").getPublicUrl(fileName);
  return { success: 1 as const, file: { url: data.publicUrl } };
}

export default function RichTextEditor({ name, defaultValue = "" }: RichTextEditorProps) {
  const holderRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<EditorJS | null>(null);
  const hiddenRef = useRef<HTMLInputElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      const [
        { default: EditorJS },
        { default: Header },
        { default: NestedList },
        { default: Quote },
        { default: LinkTool },
        { default: ImageTool },
      ] = await Promise.all([
        import("@editorjs/editorjs"),
        import("@editorjs/header"),
        import("@editorjs/list"),
        import("@editorjs/quote"),
        import("@editorjs/link"),
        import("@editorjs/image"),
      ]);

      if (cancelled || !holderRef.current) return;

      const editor = new EditorJS({
        holder: holderRef.current,
        placeholder: "Rédigez le contenu...",
        data: htmlToBlocks(defaultValue),
        tools: {
          header: { class: Header, inlineToolbar: true },
          list: { class: NestedList, inlineToolbar: true },
          quote: { class: Quote, inlineToolbar: true },
          linkTool: {
            class: LinkTool,
            config: { endpoint: "/api/link-preview" },
          },
          image: {
            class: ImageTool,
            config: { uploader: { uploadByFile: uploadImage } },
          },
        },
        onChange: async (api) => {
          const output = await api.saver.save();
          if (hiddenRef.current) {
            hiddenRef.current.value = blocksToHtml(output);
          }
        },
      });

      editorRef.current = editor;
      await editor.isReady;
      if (!cancelled) setReady(true);
    }

    init();

    return () => {
      cancelled = true;
      editorRef.current?.destroy?.();
      editorRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div
        ref={holderRef}
        className="prose max-w-none min-h-[150px] rounded-xl border border-bandhal-border px-3.5 py-2.5 transition-colors focus-within:border-bandhal-primary focus-within:ring-2 focus-within:ring-bandhal-primary/20 [&_.codex-editor]:min-h-[150px]"
      />
      {!ready && <p className="mt-1.5 text-xs text-bandhal-muted">Chargement de l&apos;éditeur...</p>}
      <input ref={hiddenRef} type="hidden" name={name} defaultValue={defaultValue} />
    </div>
  );
}
