import Image from "next/image";
import type { RefObject } from "react";
import type { Project, Swatch } from "./studio-data";

type ExportState = "idle" | "exporting" | "complete" | "error";

type Props = {
  project: Project;
  swatch: Swatch;
  artboardRef: RefObject<HTMLDivElement | null>;
  exportState: ExportState;
  onExport: () => void;
};

export function DesignWorkspace({ project, swatch, artboardRef, exportState, onExport }: Props) {
  const exportLabel = exportState === "exporting" ? "正在生成…" : exportState === "complete" ? "已下载 ✓" : exportState === "error" ? "导出失败，请重试" : "导出设计稿";

  return (
    <main>
      <div className="workspaceHead">
        <h1>{project.title}</h1><small>已保存 2 分钟前</small>
        <div className="workspaceActions">
          <button className="tinyButton" type="button">↗ 预览</button>
          <button className="tinyButton dark disabled:cursor-wait disabled:opacity-70" type="button" onClick={onExport} disabled={exportState === "exporting"}>{exportLabel}</button>
        </div>
      </div>
      <section className="canvas" aria-label="设计画布">
        <div className="artboard" ref={artboardRef}>
          <Image className="generatedLook" src="/rose-look-01.png" alt="酒红色真丝露背礼服设计效果图" fill priority sizes="(max-width: 620px) 88vw, (max-width: 950px) 78vw, 500px" style={{ filter: swatch.filter }} />
          <div className="artboardTitle">{project.code}</div>
          <div className="scribble note1">{project.note}</div>
          <div className="scribble note2">move with the body</div>
          <i className="pin one" /><i className="pin two" />
        </div>
      </section>
    </main>
  );
}
