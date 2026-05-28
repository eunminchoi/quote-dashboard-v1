import { useState } from 'react';
import Badge from '../components/Badge';
import FlowTopbar from '../components/FlowTopbar';

export default function ProjectListPage({ projects, onCreate, onOpenDashboard, onEditProject, onDeleteProjects }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [openMenuId, setOpenMenuId] = useState("");
  const completedCount = projects.filter((project) => project.status === "완료").length;
  const activeCount = projects.length - completedCount;

  const toggleSelected = (projectId) => {
    setSelectedIds((current) =>
      current.includes(projectId)
        ? current.filter((id) => id !== projectId)
        : [...current, projectId],
    );
  };

  const deleteSelected = () => {
    onDeleteProjects(selectedIds);
    setSelectedIds([]);
  };

  return (
    <div className="flow-page">
      <FlowTopbar
        action={
          <>
            <div className="bell">
              알림<span>3</span>
            </div>
            <div className="avatar" />
            <div className="user-name">
              <b>김담당자</b>
              <small>구매검토팀</small>
            </div>
          </>
        }
      />
      <main className="flow-main">
        <section className="flow-hero">
          <div>
            <p>프로젝트 히스토리</p>
            <h1>프로젝트 목록</h1>
            <span>진행 중인 견적 검토와 완료된 선정 이력을 프로젝트 단위로 관리합니다.</span>
          </div>
          <button className="button action-primary" onClick={onCreate} type="button">
            + 새 프로젝트 생성
          </button>
        </section>

        <section className="flow-stats">
          <article>
            <b>{projects.length}</b>
            <span>전체 프로젝트</span>
          </article>
          <article>
            <b className="blue-text">{activeCount}</b>
            <span>진행 중</span>
          </article>
          <article>
            <b className="green-text">{completedCount}</b>
            <span>완료</span>
          </article>
        </section>

        <section className="project-tools">
          <input placeholder="프로젝트명 또는 ID 검색" />
          <button className="chip active" type="button">전체</button>
          <button className="chip" type="button">작성 중</button>
          <button className="chip" type="button">검토 중</button>
          <button className="chip" type="button">완료</button>
          <button
            className="chip danger-chip"
            disabled={selectedIds.length === 0}
            onClick={deleteSelected}
            type="button"
          >
            선택 삭제
          </button>
          <button
            className="chip danger-chip"
            disabled={projects.length === 0}
            onClick={() => {
              onDeleteProjects(projects.map((project) => project.id));
              setSelectedIds([]);
            }}
            type="button"
          >
            전체 삭제
          </button>
        </section>

        <section className="project-card-grid">
          <button className="new-project-card" onClick={onCreate} type="button">
            <b>+</b>
            <span>새 프로젝트 생성</span>
            <small>요구사항 입력 후 견적서를 업로드합니다.</small>
          </button>
          {projects.map((project) => (
            <article
              className="history-card"
              key={project.id}
            >
              <div className="history-card-top">
                <label className="project-select-check">
                  <input
                    checked={selectedIds.includes(project.id)}
                    onChange={() => toggleSelected(project.id)}
                    type="checkbox"
                  />
                  <span>{project.id}</span>
                </label>
                <Badge tone={project.statusTone}>{project.status}</Badge>
                <button
                  className="project-more-button"
                  onClick={() => setOpenMenuId(openMenuId === project.id ? "" : project.id)}
                  type="button"
                  aria-label={`${project.name} 메뉴`}
                >
                  ⋯
                </button>
                {openMenuId === project.id && (
                  <div className="project-menu">
                    <button onClick={() => onEditProject(project)} type="button">수정</button>
                    <button onClick={() => onDeleteProjects([project.id])} type="button">삭제</button>
                  </div>
                )}
              </div>
              <button className="history-card-main" onClick={() => onOpenDashboard(project.id)} type="button">
                <h2>{project.name}</h2>
                <p>{project.desc}</p>
              </button>
              <div className="history-meta">
                {project.meta.map((item) => (
                  <Badge tone="gray" key={item}>{item}</Badge>
                ))}
              </div>
            </article>
          ))}

        </section>
      </main>
    </div>
  );
}
