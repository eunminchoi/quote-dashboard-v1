import { useState } from "react";

const suppliers = [
  {
    id: "a",
    rank: 1,
    name: "A Display",
    logo: "A",
    logoClass: "logo-blue",
    fit: 92,
    fitClass: "fit-good",
    recommended: true,
    summary: "대형 디스플레이 구축 경험과 납기 대응력이 우수합니다.",
    submitted: "제출 완료 (2025-04-22 10:15)",
    badges: ["납기 준수 우수", "품질 우수"],
    strengths: "최저가, 납기 우수, 스펙/구성 충족",
    weakness: "-",
    quote: [
      "55인치, 4K UHD, 500nit, 24/7",
      "10대",
      "₩ 9,800,000",
      "₩ 98,000,000",
      "₩ 9,800,000",
      "₩ 107,800,000",
      "2025-05-15 (23일)",
      "3년 (패널 3년)",
      "포함 (현장 설치/셋업)",
      "-",
    ],
    comparison: {
      quoteAmount: "₩ 18,700,000",
      displayHw: "₩ 15,200,000",
      systemEquipment: "₩ 1,500,000",
      installationCost: "₩ 2,000,000",
      years: "12년",
      avgRevenue: "85억 원",
      avgProjects: "34건",
      location: "서울 금천구",
    },
  },
  {
    id: "b",
    rank: 2,
    name: "BrightSign Korea",
    logo: "B",
    logoClass: "logo-purple",
    fit: 84,
    fitClass: "fit-good",
    summary: "사이니지 솔루션 전문성과 가격 경쟁력이 있습니다.",
    submitted: "제출 완료 (2025-04-22 14:05)",
    badges: ["납기 준수 양호", "품질 우수"],
    strengths: "사이니지 전문성, 솔루션 다양성",
    weakness: "가격 높음, 납기 지연 가능성",
    quote: [
      "55인치, 4K UHD, 500nit, 24/7",
      "10대",
      "₩ 10,300,000",
      "₩ 103,000,000",
      "₩ 10,300,000",
      "₩ 113,300,000",
      "2025-05-22 (30일)",
      "3년 (패널 3년)",
      "포함 (현장 설치/셋업)",
      "전원/네트워크 케이블 미포함",
    ],
    comparison: {
      quoteAmount: "₩ 17,820,000",
      displayHw: "₩ 14,900,000",
      systemEquipment: "₩ 1,320,000",
      installationCost: "₩ 1,600,000",
      years: "8년",
      avgRevenue: "62억 원",
      avgProjects: "29건",
      location: "경기 성남시",
    },
  },
  {
    id: "c",
    rank: 3,
    name: "VisionTech",
    logo: "V",
    logoClass: "logo-teal",
    fit: 76,
    fitClass: "fit-warn",
    summary: "설치 서비스 강점이 있으나 일부 스펙 일치율이 낮습니다.",
    submitted: "제출 완료 (2025-04-22 14:05)",
    badges: ["납기 준수 보통", "품질 양호"],
    strengths: "설치 역량",
    weakness: "스펙 불일치(밝기), 항목 미기재",
    quote: [
      "55인치, 4K UHD, 450nit, 24/7",
      "10대",
      "₩ 10,000,000",
      "₩ 100,000,000",
      "₩ 10,000,000",
      "₩ 110,000,000",
      "2025-05-20 (28일)",
      "",
      "",
      "벽면 보강 필요 시 별도 견적",
    ],
    comparison: {
      quoteAmount: "₩ 20,680,000",
      displayHw: "₩ 17,800,000",
      systemEquipment: "₩ 1,680,000",
      installationCost: "별도 ₩ 1,200,000",
      years: "15년",
      avgRevenue: "110억 원",
      avgProjects: "41건",
      location: "인천 연수구",
    },
  },
];

const metaItems = [
  ["요청일", "2025-04-18", "calendar"],
  ["요청자", "이정민 책임", "user"],
  ["예산(공급가)", "₩120,000,000", "wallet"],
  ["비교 마감일", "2025-04-28", "deadline"],
  ["비교 대상", "3개 공급사", "doc"],
];

const requiredRows = [
  ["견적금액 VAT 별도", "quoteAmount", "amount"],
  ["업력", "years"],
  ["매출액 (3년 평균)", "avgRevenue"],
  ["프로젝트 수 (3년 평균)", "avgProjects"],
  ["회사 위치", "location"],
];

const amountDetailRows = [
  ["디스플레이 H/W", "displayHw"],
  ["시스템 장비", "systemEquipment"],
  ["설치비", "installationCost"],
];

function Badge({ children, tone = "blue" }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

function TableCell({ supplier, rowIndex }) {
  const value =
    typeof rowIndex === "number" ? supplier.quote[rowIndex] : supplier.comparison[rowIndex];
  const isBest = supplier.id === "b" && rowIndex === "quoteAmount";
  const needsCheck = supplier.id === "c" && rowIndex === "installationCost";
  const missing = !value;
  const specWarn = supplier.id === "c" && rowIndex === 0;

  if (missing) return <Badge tone="gray">미기재</Badge>;

  return (
    <div className="table-cell-content">
      {isBest ? (
        <span className="price-best">{value}</span>
      ) : specWarn ? (
        <span>
          55인치, 4K UHD, <b className="orange">450nit</b>, 24/7
        </span>
      ) : (
        <span>{value}</span>
      )}
      {isBest && <Badge tone="green">최저가</Badge>}
      {needsCheck && <Badge tone="orange">확인 필요</Badge>}
    </div>
  );
}

function ReviewDrawer({ open, onClose }) {
  const [step, setStep] = useState(1);
  const stepLabels = ["요구사항", "견적 업로드", "AI 비교"];

  if (!open) return null;

  return (
    <div className="drawer-layer">
      <button
        aria-label="신규 검토 건 생성 닫기"
        className="drawer-backdrop"
        onClick={onClose}
        type="button"
      />
      <aside className="review-drawer" aria-label="신규 검토 건 생성">
        <div className="drawer-header">
          <div className="drawer-title-row">
            <div>
              <p>신규 검토 건 생성</p>
              <h2>요구사항 입력부터 AI 비교까지</h2>
            </div>
            <button className="drawer-close" onClick={onClose} type="button" aria-label="닫기">
              ×
            </button>
          </div>

          <div className="drawer-steps">
            {stepLabels.map((label, index) => {
              const current = index + 1;
              return (
                <div className={`drawer-step ${step >= current ? "active" : ""}`} key={label}>
                  <span>{current}</span>
                  <b>{label}</b>
                </div>
              );
            })}
          </div>
        </div>

        <div className="drawer-body">
          {step === 1 && (
            <div className="drawer-form">
              <label>
                <span>요청 품목</span>
                <input defaultValue="회의실 LED 디스플레이 설치" />
              </label>

              <div className="drawer-two-col">
                <label>
                  <span>예산 상한</span>
                  <input defaultValue="25,000,000원" />
                </label>
                <label>
                  <span>희망 납기</span>
                  <input defaultValue="21일 이내" />
                </label>
              </div>

              <div>
                <div className="drawer-label">고객 우선순위</div>
                <div className="priority-grid">
                  {["최저가 우선", "납기 우선", "보증/A/S 우선", "스펙 우선", "균형 추천"].map(
                    (item) => (
                      <button
                        className={`priority-button ${item === "균형 추천" ? "selected" : ""}`}
                        key={item}
                        type="button"
                      >
                        {item}
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="drawer-form">
              <div className="upload-box">
                <div className="upload-icon">⇧</div>
                <h3>견적서 PDF 업로드</h3>
                <p>여러 파트너사의 견적서를 한 번에 업로드할 수 있습니다.</p>
                <button type="button">파일 선택</button>
              </div>

              {["A_Display_quote.pdf", "BrightSign_quote.pdf", "VisionTech_quote.pdf"].map((file) => (
                <div className="upload-file" key={file}>
                  <span>▤ {file}</span>
                  <Badge tone="green">업로드 완료</Badge>
                </div>
              ))}
            </div>
          )}

          {step === 3 && (
            <div className="drawer-form">
              <div className="ai-ready">
                <div className="ai-ready-icon">✦</div>
                <div>
                  <h3>AI 비교 준비 완료</h3>
                  <p>요구사항과 견적서 기준으로 적합도, 리스크, 추천 사유를 생성합니다.</p>
                </div>
              </div>

              <button className="start-analysis" onClick={onClose} type="button">
                AI 비교 시작 후 대시보드 반영
              </button>
            </div>
          )}
        </div>

        <div className="drawer-footer">
          <button
            className="button"
            disabled={step === 1}
            onClick={() => setStep(Math.max(1, step - 1))}
            type="button"
          >
            이전
          </button>
          {step < 3 && (
            <button
              className="button drawer-next"
              onClick={() => setStep(step + 1)}
              type="button"
            >
              다음 ›
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}

export default function App() {
  const [selectedVendor, setSelectedVendor] = useState("A Display");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [amountDetailsOpen, setAmountDetailsOpen] = useState(false);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-zone">
          <div className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="brand-title">견적 검토 코파일럿</div>
          <Badge tone="gray">v1.3.2</Badge>
          <div className="top-divider" />
          <span className="breadcrumb-muted">프로젝트 목록</span>
          <span className="breadcrumb-arrow">›</span>
          <span className="breadcrumb-current">
            프로젝트 <b>PV-2025-0421</b>
          </span>
        </div>
        <div className="user-zone">
          <div className="bell">♧<span>3</span></div>
          <div className="help">?</div>
          <div className="avatar" />
          <div className="user-name">
            <b>김담당자</b>
            <small>구매검토팀</small>
          </div>
        </div>
      </header>

      <main className="dashboard">
        <section className="project-head">
          <div className="project-title">
            <h1>프로젝트 PV-2025-0421</h1>
            <button className="icon-button" type="button">✎</button>
            <Badge>삼성전자 본사 로비 사이니지 구축</Badge>
          </div>
          <div className="project-actions">
            <button className="button action-primary project-create" onClick={() => setDrawerOpen(true)} type="button">
              + 검토 건 생성
            </button>
            <button className="button button-blue" type="button">검토 진행 중</button>
            <button className="button" type="button">D-2</button>
            <button className="button button-green" type="button">정시 진행</button>
          </div>
        </section>

        <section className="meta-strip">
          {metaItems.map(([label, value, icon]) => (
            <div className="meta-item" key={label}>
              <div className={`meta-icon ${icon}`} />
              <div>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            </div>
          ))}
        </section>

        <div className="content-grid">
          <div className="main-column">
            <section className="panel supplier-panel">
              <div className="panel-title">
                공급사 매칭 현황 (3/3) <span>ⓘ</span>
              </div>
              <div className="supplier-grid">
                {suppliers.map((supplier) => (
                  <article
                    className={`supplier-card ${supplier.recommended ? "recommended" : ""}`}
                    key={supplier.name}
                  >
                    <div className="supplier-row">
                      <div className="supplier-name">
                        <span className="rank">{supplier.rank}</span>
                        <span className={`supplier-logo ${supplier.logoClass}`}>{supplier.logo}</span>
                        <b>{supplier.name}</b>
                        {supplier.recommended && <Badge>AI 추천</Badge>}
                      </div>
                      <div className="fit">
                        적합도 <b className={supplier.fitClass}>{supplier.fit}%</b>
                      </div>
                    </div>
                    <p>{supplier.summary}</p>
                    <div className="supplier-foot">
                      <div>
                        <small>제출 상태</small>
                        <span className="submitted">○ {supplier.submitted}</span>
                      </div>
                      <div>
                        <small>과거 성과</small>
                        <div className="badge-row">
                          {supplier.badges.map((badge, index) => (
                            <Badge tone={index === 0 ? "orange" : "green"} key={badge}>
                              {badge}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="panel compare-panel">
              <div className="compare-header">
                <div>
                  <b>견적 비교</b>
                  <span>(추출 기준일: 2025-04-22)</span>
                </div>
                <button className="button button-small" type="button">⊙ 행 근거 보기</button>
              </div>
              <div className="legend">
                <Badge tone="green">최저가</Badge>
                <Badge>AI 추천</Badge>
                <Badge tone="orange">확인 필요</Badge>
                <Badge tone="gray">미기재</Badge>
                <Badge tone="gray">해당 없음</Badge>
              </div>
              <div className="table-wrap accordion-wrap">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>항목(요구사항)</th>
                      {suppliers.map((supplier) => (
                        <th className={supplier.recommended ? "ai-col" : ""} key={supplier.name}>
                          {supplier.name}
                          {supplier.recommended && <Badge>AI 추천</Badge>}
                        </th>
                      ))}
                    </tr>
                  </thead>
                </table>

                <table className="compare-table compare-required-table">
                  <tbody>
                    {requiredRows.map(([label, rowIndex, kind]) => (
                      <tr className={kind === "amount" ? "required-amount-row" : ""} key={label}>
                        <td>
                          <div className="required-label">
                            <span>{label}</span>
                            {kind === "amount" && <Badge tone="blue">핵심 비교</Badge>}
                          </div>
                        </td>
                        {suppliers.map((supplier) => (
                          <td key={supplier.name + label}>
                            <TableCell supplier={supplier} rowIndex={rowIndex} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="compare-section">
                  <button
                    className="compare-section-toggle"
                    onClick={() => setAmountDetailsOpen((current) => !current)}
                    type="button"
                  >
                    <span>견적금액 상세 항목</span>
                    <b>{amountDetailsOpen ? "⌃" : "›"}</b>
                  </button>

                  {amountDetailsOpen && (
                    <table className="compare-table compare-section-table">
                      <tbody>
                        {amountDetailRows.map(([label, rowIndex]) => (
                          <tr key={label}>
                            <td>{label}</td>
                            {suppliers.map((supplier) => (
                              <td key={supplier.name + label}>
                                <TableCell supplier={supplier} rowIndex={rowIndex} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </section>
          </div>

          <aside className="side-column">
            <section className="panel ai-panel">
              <h2>✦ AI 근거 요약</h2>
              <p>
                A Display는 가격, 납기, 스펙 일치율에서 가장 우수합니다.
                BrightSign Korea는 전문성은 높으나 가격과 납기가 열위입니다.
                VisionTech는 스펙 일부 불일치와 미기재 항목이 있어 신중한 확인이 필요합니다.
              </p>
              <div className="side-title">공급사 장단점 <span>⌃</span></div>
              <div className="pros-list">
                {suppliers.map((supplier) => (
                  <div className="pros-item" key={supplier.name}>
                    <div className="pros-brand">
                      <span className={`supplier-logo ${supplier.logoClass}`}>{supplier.logo}</span>
                      <b>{supplier.name}</b>
                    </div>
                    <div>
                      <div>장점: {supplier.strengths}</div>
                      <div>단점: {supplier.weakness}</div>
                    </div>
                    <span>›</span>
                  </div>
                ))}
              </div>
            </section>

            <div className="side-split">
              <section className="panel compact-panel">
                <h3>근거 출처 <small>(비교 행 연결)</small></h3>
                <p>3. 단가(공급가) <a>A-03, B-03, C-03</a></p>
                <p>7. 납기 <a>A-07, B-07, C-07</a></p>
                <p>8. 품질 보증 <a>A-08, B-08, C-08</a></p>
                <button className="button full" type="button">전체 근거 보기</button>
              </section>
              <section className="panel compact-panel">
                <h3>검토 메모 <small>(내부용)</small></h3>
                <textarea placeholder="검토 메모를 입력하세요...&#10;(내부 공유용입니다.)" />
                <div className="counter">0 / 1,000</div>
              </section>
            </div>

            <section className="panel final-panel">
              <h3>최종 선정 <small>(담당자 선택)</small></h3>
              <div className="choice-grid">
                {suppliers.map((supplier) => (
                  <label
                    className={`choice-card ${selectedVendor === supplier.name ? "selected" : ""}`}
                    key={supplier.name}
                  >
                    <input
                      checked={selectedVendor === supplier.name}
                      onChange={() => setSelectedVendor(supplier.name)}
                      type="radio"
                    />
                    <b>{supplier.name}</b>
                    {supplier.recommended && (
                      <div>
                        <Badge>추천</Badge>
                        <Badge>AI 추천 / 최저가</Badge>
                      </div>
                    )}
                  </label>
                ))}
              </div>
              <div className="notice">
                <b>유의 사항</b>
                <span>
                  본 비교는 AI가 추출한 정보 기반입니다. 최종 선정 전 모든 항목을 반드시 확인하고,
                  필요 시 공급사에 추가 확인하시기 바랍니다.
                </span>
              </div>
            </section>

            <section className="panel export-panel">
              <h3>보고서/내보내기</h3>
              <div>
                <button className="button full" type="button">비교표 다운로드 (Excel)</button>
                <button className="button full" type="button">고객 보고서 미리보기</button>
              </div>
            </section>
          </aside>
        </div>
      </main>

      <footer className="bottom-actions">
        <button className="button action-secondary" type="button">▣ 임시 저장</button>
        <button className="button action-secondary" type="button">□ 고객 보고서로 내보내기</button>
        <button className="button action-primary" type="button">◎ 최종 선정 확정</button>
      </footer>
      <ReviewDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
