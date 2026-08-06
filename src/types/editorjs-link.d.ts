declare module "@editorjs/link" {
  import type { BlockTool, BlockToolConstructorOptions } from "@editorjs/editorjs";

  export default class LinkTool implements BlockTool {
    constructor(options: BlockToolConstructorOptions);
    render(): HTMLElement;
    save(blockContent: HTMLElement): unknown;
    static get toolbox(): { icon: string; title: string };
  }
}
