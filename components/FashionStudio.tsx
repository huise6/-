"use client";

import { useRef, useState } from "react";
import { ControlPanel } from "./ControlPanel";
import { DesignWorkspace } from "./DesignWorkspace";
import { ProjectSidebar } from "./ProjectSidebar";
import { StudioHeader } from "./StudioHeader";
import { projects, swatches } from "./studio-data";

export function FashionStudio() {
  const [projectId, setProjectId] = useState(projects[0].id);
  const [swatchId, setSwatchId] = useState(swatches[0].id);
  const [silhouetteId, setSilhouetteId] = useState("a-line");
  const [materialId, setMaterialId] = useState("silk");
  const [gloss, setGloss] = useState(72);
  const [exportState, setExportState] = useState<"idle" | "exporting" | "complete" | "error">("idle");
  const artboardRef = useRef<HTMLDivElement>(null);
  const project = projects.find((item) => item.id === projectId) ?? projects[0];
  const swatch = swatches.find((item) => item.id === swatchId) ?? swatches[0];

  const selectProject = (id: string) => { setProjectId(id); setSwatchId("wine"); };

  const exportDesign = async () => {
    const artboard = artboardRef.current;
    if (!artboard || exportState === "exporting") return;

    setExportState("exporting");
    try {
      const { toPng } = await import("html-to-image");
      const imageDataUrl = await toPng(artboard, { backgroundColor: "#faf9f4", pixelRatio: 2, cacheBust: true });
      const link = document.createElement("a");
      link.download = `atelier-08-${project.id}-design.png`;
      link.href = imageDataUrl;
      link.click();
      setExportState("complete");
      window.setTimeout(() => setExportState("idle"), 2400);
    } catch (error) {
      console.error("设计稿导出失败", error);
      setExportState("error");
      window.setTimeout(() => setExportState("idle"), 3200);
    }
  };

  return <div className="app"><StudioHeader /><ProjectSidebar projects={projects} activeId={projectId} onSelect={selectProject} /><DesignWorkspace project={project} swatch={swatch} artboardRef={artboardRef} exportState={exportState} onExport={exportDesign} /><ControlPanel silhouetteId={silhouetteId} swatchId={swatchId} materialId={materialId} gloss={gloss} onSilhouette={setSilhouetteId} onSwatch={setSwatchId} onMaterial={setMaterialId} onGloss={setGloss} /></div>;
}
