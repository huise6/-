import type { Project } from "./studio-data";

type Props = { projects: Project[]; activeId: string; onSelect: (id: string) => void };

export function ProjectSidebar({ projects, activeId, onSelect }: Props) {
  return (
    <aside className="sidebar">
      <button className="newButton" type="button">+ 新建设计 <span>⌘ N</span></button>
      <p className="sectionLabel">当前项目</p>
      {projects.map((project) => (
        <button key={project.id} className={`project ${activeId === project.id ? "active" : ""}`} type="button" onClick={() => onSelect(project.id)}>
          <i className="dot" style={{ backgroundColor: project.color }} />{project.title}
        </button>
      ))}
      <p className="sectionLabel quickLabel">快速访问</p>
      <button className="project" type="button">✦ 我的面料</button>
      <button className="project" type="button">◼ 版型档案</button>
      <button className="project" type="button">◫ 灵感拼贴</button>
      <div className="bottomNote">本季灵感<br /><b>软雕塑 · 波光 · 自由廓形</b></div>
    </aside>
  );
}
