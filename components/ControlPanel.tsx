import { layers, materials, silhouettes, swatches } from "./studio-data";

type Props = {
  silhouetteId: string; swatchId: string; materialId: string; gloss: number;
  onSilhouette: (id: string) => void; onSwatch: (id: string) => void;
  onMaterial: (id: string) => void; onGloss: (value: number) => void;
};

export function ControlPanel(props: Props) {
  return (
    <aside className="rightbar">
      <section className="panel"><h2>01 / 选择廓形 <span>—</span></h2><div className="silhouettes">
        {silhouettes.map((item) => <button key={item.id} type="button" aria-label={item.name} aria-pressed={props.silhouetteId === item.id} className={`sil ${props.silhouetteId === item.id ? "active" : ""}`} onClick={() => props.onSilhouette(item.id)}><i className={`miniDress ${item.variant}`} /></button>)}
      </div></section>
      <section className="panel"><h2>02 / 颜色 <span>{swatches.length} 色</span></h2><div className="swatches">
        {swatches.map((item) => <button key={item.id} type="button" aria-label={item.name} aria-pressed={props.swatchId === item.id} className={`swatch ${props.swatchId === item.id ? "active" : ""}`} style={{ backgroundColor: item.color }} onClick={() => props.onSwatch(item.id)} />)}
      </div></section>
      <section className="panel"><h2>03 / 面料 <span>自然材质</span></h2><div className="materials">
        {materials.map((item) => <button key={item.id} type="button" aria-label={item.name} aria-pressed={props.materialId === item.id} className={`material ${item.className} ${props.materialId === item.id ? "active" : ""}`} onClick={() => props.onMaterial(item.id)} />)}
      </div><label className="sliderRow">光泽度 <input aria-label="光泽度" type="range" min="0" max="100" value={props.gloss} onChange={(event) => props.onGloss(Number(event.target.value))} /><b>{props.gloss}%</b></label></section>
      <section className="panel"><h2>图层 <span>{layers.length}</span></h2><div className="layers">
        {layers.map((layer) => <div className="layer" key={layer.id}><span className="eye">◉</span>{layer.name}<span className="drag">⋮</span></div>)}
      </div></section>
    </aside>
  );
}
