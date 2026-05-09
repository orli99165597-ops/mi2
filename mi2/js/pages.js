/** 페이지 렌더링 모듈 */
const Pages = {
  home() {
    return `
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-content">
          <div class="hero-tag">민간자격증 발급기관 · 온라인교육</div>
          <h1>AI 시대를 이끄는<br><span>AI영상콘텐츠제작전문가</span><br>자격증 취득</h1>
          <p>뉴콘텐츠능력개발원에서 AI영상콘텐츠제작전문가 1급·2급 자격증을 온라인으로 취득하세요. 체계적인 커리큘럼과 전문 강사진이 함께합니다.</p>
          <div class="hero-cta">
            <button class="btn btn-lg btn-white" onclick="navigateTo('cert-apply')">자격증 신청하기 →</button>
            <button class="btn btn-lg" style="background:rgba(255,255,255,.15);color:#fff;border:1.5px solid rgba(255,255,255,.4)" onclick="navigateTo('cert-info')">자격증 알아보기</button>
          </div>
        </div>
        <div class="hero-visual"><i class="ti ti-brand-cinema-4d"></i></div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        <div class="stats-grid">
          <div class="stat-card"><div class="stat-icon blue"><i class="ti ti-certificate"></i></div><div><div class="stat-label">발급 자격증</div><div class="stat-value">2종</div></div></div>
          <div class="stat-card"><div class="stat-icon green"><i class="ti ti-users"></i></div><div><div class="stat-label">누적 수강생</div><div class="stat-value">1,200+</div></div></div>
          <div class="stat-card"><div class="stat-icon amber"><i class="ti ti-award"></i></div><div><div class="stat-label">합격률</div><div class="stat-value">95%</div></div></div>
          <div class="stat-card"><div class="stat-icon red"><i class="ti ti-player-play"></i></div><div><div class="stat-label">온라인 강의</div><div class="stat-value">100%</div></div></div>
        </div>
      </div>
    </section>
    <section class="section alt">
      <div class="section-inner">
        <div class="section-header"><h2>자격증 과정 안내</h2><p>AI영상콘텐츠제작전문가 자격증을 확인하세요</p><div class="line"></div></div>
        <div class="card-grid">
          <div class="cert-card">
            <div class="cert-card-header"><small>AI영상콘텐츠제작전문가</small><h3>1급 (전문가)</h3></div>
            <div class="cert-card-body">
              <div class="cert-row"><span class="cert-row-label">등급</span><span class="cert-row-value">1급 (전문가)</span></div>
              <div class="cert-row"><span class="cert-row-label">발급기관</span><span class="cert-row-value">뉴콘텐츠능력개발원</span></div>
              <div class="cert-row"><span class="cert-row-label">자격종류</span><span class="cert-row-value">민간자격증</span></div>
              <div class="cert-row"><span class="cert-row-label">교육방식</span><span class="cert-row-value">온라인 교육</span></div>
              <div style="margin-top:16px"><button class="btn btn-primary btn-md" style="width:100%" onclick="navigateTo('cert-info')">상세보기</button></div>
            </div>
          </div>
          <div class="cert-card">
            <div class="cert-card-header" style="background:linear-gradient(135deg,var(--info-700),var(--info-500))"><small>AI영상콘텐츠제작전문가</small><h3>2급 (실무자)</h3></div>
            <div class="cert-card-body">
              <div class="cert-row"><span class="cert-row-label">등급</span><span class="cert-row-value">2급 (실무자)</span></div>
              <div class="cert-row"><span class="cert-row-label">발급기관</span><span class="cert-row-value">뉴콘텐츠능력개발원</span></div>
              <div class="cert-row"><span class="cert-row-label">자격종류</span><span class="cert-row-value">민간자격증</span></div>
              <div class="cert-row"><span class="cert-row-label">교육방식</span><span class="cert-row-value">온라인 교육</span></div>
              <div style="margin-top:16px"><button class="btn btn-primary btn-md" style="width:100%" onclick="navigateTo('cert-info')">상세보기</button></div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        <div class="section-header"><h2>공지사항</h2><p>뉴콘텐츠능력개발원의 최신 소식을 확인하세요</p><div class="line"></div></div>
        <div style="background:#fff;border-radius:var(--radius-xl);border:1px solid var(--neutral-200);padding:20px">
          <div class="notice-item"><span class="notice-cat" style="background:var(--primary-50);color:var(--primary-700)">공지</span><span class="notice-title">2025년 AI영상콘텐츠제작전문가 자격시험 일정 안내</span><span class="notice-date">2025.05.01</span></div>
          <div class="notice-item"><span class="notice-cat" style="background:var(--error-50);color:var(--error-700)">중요</span><span class="notice-title">자격증 발급 절차 안내 및 유의사항</span><span class="notice-date">2025.04.20</span></div>
          <div class="notice-item"><span class="notice-cat" style="background:var(--success-50);color:var(--success-700)">이벤트</span><span class="notice-title">신규 회원 가입 시 교육비 할인 이벤트</span><span class="notice-date">2025.04.15</span></div>
          <div class="notice-item" style="border-bottom:none"><span class="notice-cat" style="background:var(--neutral-100);color:var(--neutral-600)">일반</span><span class="notice-title">온라인 교육 플랫폼 업데이트 안내</span><span class="notice-date">2025.04.10</span></div>
        </div>
      </div>
    </section>`;
  },

  about() {
    return `
    <section class="section alt">
      <div class="section-inner">
        <div class="section-header"><h2>기관소개</h2><p>뉴콘텐츠능력개발원을 소개합니다</p><div class="line"></div></div>
        <div class="about-grid">
          <div class="about-img"><i class="ti ti-building"></i></div>
          <div>
            <h3 style="font-size:22px;font-weight:700;margin-bottom:16px">뉴콘텐츠능력개발원</h3>
            <p style="font-size:14px;color:var(--neutral-600);line-height:1.8;margin-bottom:16px">뉴콘텐츠능력개발원은 AI 시대에 필요한 영상 콘텐츠 제작 역량을 갖춘 전문 인재를 양성하기 위해 설립된 민간자격증 발급기관입니다.</p>
            <p style="font-size:14px;color:var(--neutral-600);line-height:1.8;margin-bottom:24px">온라인 교육을 통해 시간과 장소에 구애받지 않고 AI영상콘텐츠제작전문가 자격증(1급, 2급)을 취득할 수 있도록 체계적인 교육 프로그램을 운영하고 있습니다.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <span class="badge badge-primary"><i class="ti ti-award" style="font-size:12px"></i> 민간자격증 발급기관</span>
              <span class="badge badge-success"><i class="ti ti-device-laptop" style="font-size:12px"></i> 온라인 교육</span>
              <span class="badge badge-info">AI 전문</span>
            </div>
          </div>
        </div>
        <div class="info-grid">
          <div class="info-card"><h4><i class="ti ti-target"></i> 설립 목적</h4><p>AI 기술 기반 영상 콘텐츠 제작 전문 인력 양성 및 민간자격증 발급을 통한 직무능력 검증</p></div>
          <div class="info-card"><h4><i class="ti ti-eye"></i> 비전</h4><p>누구나 접근 가능한 온라인 교육으로 AI 영상 콘텐츠 제작 분야의 전문성을 인정받는 사회 구현</p></div>
          <div class="info-card"><h4><i class="ti ti-certificate"></i> 발급 자격증</h4><p>AI영상콘텐츠제작전문가 1급(전문가), 2급(실무자) — 한국직업능력연구원 등록 민간자격증</p></div>
        </div>
        <div class="map-section">
          <h3 style="font-size:20px;font-weight:700;margin-bottom:20px;text-align:center">찾아오는 길</h3>
          <div style="background:#fff;border-radius:var(--radius-xl);border:1px solid var(--neutral-200);overflow:hidden">
            <iframe src="https://www.google.com/maps?q=전북특별자치도+전주시+완산구+기린대로+219&output=embed" width="100%" height="300" style="border:0" allowfullscreen loading="lazy"></iframe>
          </div>
          <div class="map-info">
            <div class="map-item"><i class="ti ti-map-pin"></i><div><h4>주소</h4><p>전북특별자치도 전주시 완산구 기린대로 219</p></div></div>
            <div class="map-item"><i class="ti ti-user"></i><div><h4>대표</h4><p>김미영</p></div></div>
            <div class="map-item"><i class="ti ti-phone"></i><div><h4>전화</h4><p>063-717-1001</p></div></div>
            <div class="map-item"><i class="ti ti-mail"></i><div><h4>이메일</h4><p>dpham@nate.com</p></div></div>
          </div>
        </div>
      </div>
    </section>`;
  },

  'cert-info'() {
    return `
    <section class="section alt">
      <div class="section-inner">
        <div class="section-header"><h2>자격증안내</h2><p>AI영상콘텐츠제작전문가 자격증을 소개합니다</p><div class="line"></div></div>
        <div class="alert alert-info"><i class="ti ti-info-circle"></i><div><strong>민간자격증 안내</strong><br>본 자격증은 뉴콘텐츠능력개발원에서 발급하는 민간자격증(등록번호 확인 가능)이며, 국가공인 자격증이 아닙니다.</div></div>
        <div class="card-grid" style="margin-top:32px">
          <div style="background:#fff;border-radius:var(--radius-xl);border:1px solid var(--neutral-200);padding:32px">
            <h3 style="font-size:20px;font-weight:700;margin-bottom:6px;color:var(--primary-700)">AI영상콘텐츠제작전문가 1급</h3>
            <span class="badge badge-solid-primary" style="margin-bottom:20px">전문가 등급</span>
            <p style="font-size:13px;color:var(--neutral-600);line-height:1.7;margin:16px 0">AI 기반 영상 콘텐츠 제작의 전반적인 기획, 제작, 편집, 배포 능력을 검증하는 최상위 등급입니다. AI 도구 활용 능력과 창의적 콘텐츠 기획력을 종합적으로 평가합니다.</p>
            <h4 style="font-size:14px;font-weight:600;margin:20px 0 12px">검정 기준</h4>
            <div class="cert-row"><span class="cert-row-label">응시자격</span><span class="cert-row-value">2급 취득자 또는 관련 경력 1년 이상</span></div>
            <div class="cert-row"><span class="cert-row-label">검정방법</span><span class="cert-row-value">온라인 필기(60문항) + 실기(포트폴리오)</span></div>
            <div class="cert-row"><span class="cert-row-label">합격기준</span><span class="cert-row-value">필기 70점 이상, 실기 70점 이상</span></div>
            <div class="cert-row"><span class="cert-row-label">검정비용</span><span class="cert-row-value">필기 50,000원 / 실기 70,000원</span></div>
            <div class="cert-row"><span class="cert-row-label">자격유효기간</span><span class="cert-row-value">5년 (갱신 가능)</span></div>
          </div>
          <div style="background:#fff;border-radius:var(--radius-xl);border:1px solid var(--neutral-200);padding:32px">
            <h3 style="font-size:20px;font-weight:700;margin-bottom:6px;color:var(--info-700)">AI영상콘텐츠제작전문가 2급</h3>
            <span class="badge badge-info" style="margin-bottom:20px">실무자 등급</span>
            <p style="font-size:13px;color:var(--neutral-600);line-height:1.7;margin:16px 0">AI 영상 편집 도구의 기본 활용 능력과 콘텐츠 제작 기초 역량을 검증하는 등급입니다. AI 영상 제작에 입문하는 분들에게 적합합니다.</p>
            <h4 style="font-size:14px;font-weight:600;margin:20px 0 12px">검정 기준</h4>
            <div class="cert-row"><span class="cert-row-label">응시자격</span><span class="cert-row-value">제한 없음 (누구나 응시 가능)</span></div>
            <div class="cert-row"><span class="cert-row-label">검정방법</span><span class="cert-row-value">온라인 필기(40문항) + 실기(과제)</span></div>
            <div class="cert-row"><span class="cert-row-label">합격기준</span><span class="cert-row-value">필기 60점 이상, 실기 60점 이상</span></div>
            <div class="cert-row"><span class="cert-row-label">검정비용</span><span class="cert-row-value">필기 30,000원 / 실기 50,000원</span></div>
            <div class="cert-row"><span class="cert-row-label">자격유효기간</span><span class="cert-row-value">5년 (갱신 가능)</span></div>
          </div>
        </div>
        <div class="alert alert-warning" style="margin-top:32px"><i class="ti ti-alert-triangle"></i><div><strong>환불 규정</strong><br>접수 마감 전 취소 시 전액 환불, 접수 마감 후~시험 시행 전 50% 환불, 시험 시행 후 환불 불가</div></div>
      </div>
    </section>`;
  },

  programs() {
    return `
    <section class="section alt">
      <div class="section-inner">
        <div class="section-header"><h2>교육프로그램</h2><p>체계적인 커리큘럼으로 자격증 취득을 도와드립니다</p><div class="line"></div></div>
        <div class="card-grid">
          <div class="card">
            <div class="card-img" style="background:linear-gradient(135deg,var(--primary-200),var(--primary-600))"><i class="ti ti-video"></i><span class="badge badge-solid-primary" style="position:absolute;top:12px;right:12px">1급 과정</span></div>
            <div class="card-body">
              <div class="card-category">전문가 과정</div>
              <div class="card-title">AI영상콘텐츠제작전문가 1급 과정</div>
              <div class="card-text">AI 영상 기획부터 고급 편집, 포트폴리오 제작까지 전문가 수준의 역량을 갖출 수 있는 심화 과정입니다.</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="badge badge-primary">총 45강</span><span class="badge badge-success">수료증 발급</span><span class="badge badge-warning">실기 포함</span></div>
            </div>
            <div class="card-footer"><span style="font-size:12px;color:var(--neutral-500)"><i class="ti ti-clock"></i> 약 60시간</span><div class="card-price">350,000원</div></div>
          </div>
          <div class="card">
            <div class="card-img" style="background:linear-gradient(135deg,var(--info-50),var(--info-500))"><i class="ti ti-device-laptop"></i><span class="badge badge-info" style="position:absolute;top:12px;right:12px;background:var(--info-500);color:#fff">2급 과정</span></div>
            <div class="card-body">
              <div class="card-category">실무자 과정</div>
              <div class="card-title">AI영상콘텐츠제작전문가 2급 과정</div>
              <div class="card-text">AI 영상 제작 입문자를 위한 기초 과정으로, 주요 AI 도구 사용법과 기본 영상 편집 기술을 학습합니다.</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="badge badge-primary">총 30강</span><span class="badge badge-success">수료증 발급</span></div>
            </div>
            <div class="card-footer"><span style="font-size:12px;color:var(--neutral-500)"><i class="ti ti-clock"></i> 약 40시간</span><div class="card-price">250,000원</div></div>
          </div>
        </div>
        <div style="margin-top:48px">
          <h3 style="font-size:20px;font-weight:700;margin-bottom:24px;text-align:center">2급 커리큘럼</h3>
          <div class="curriculum">
            <div class="curr-item"><h4><span class="curr-num">1</span> AI 영상 콘텐츠 개론</h4><p>AI 기술의 발전과 영상 콘텐츠 시장의 변화, AI 영상 제작의 개념과 활용 분야 이해</p></div>
            <div class="curr-item"><h4><span class="curr-num">2</span> AI 영상 생성 도구 기초</h4><p>주요 AI 영상 생성 도구(Runway, Pika, Sora 등) 소개 및 기본 사용법 실습</p></div>
            <div class="curr-item"><h4><span class="curr-num">3</span> 프롬프트 엔지니어링 기초</h4><p>효과적인 프롬프트 작성법, 영상 생성을 위한 텍스트 프롬프트 구조 이해</p></div>
            <div class="curr-item"><h4><span class="curr-num">4</span> AI 영상 편집 기초</h4><p>AI 기반 영상 편집 도구를 활용한 기초 편집 기술, 컷 편집, 트랜지션, 자막 생성</p></div>
            <div class="curr-item"><h4><span class="curr-num">5</span> 콘텐츠 기획 및 스토리보드</h4><p>영상 콘텐츠 기획 프로세스, 스토리보드 작성법, 타겟 분석 및 채널 전략 수립</p></div>
            <div class="curr-item"><h4><span class="curr-num">6</span> 실전 프로젝트 & 과제 제출</h4><p>학습한 내용을 종합 활용하여 AI 영상 콘텐츠 제작 실전 프로젝트 수행</p></div>
          </div>
        </div>
        <div style="margin-top:48px">
          <h3 style="font-size:20px;font-weight:700;margin-bottom:24px;text-align:center">1급 커리큘럼 (심화)</h3>
          <div class="curriculum">
            <div class="curr-item"><h4><span class="curr-num">1</span> 고급 AI 영상 생성 기법</h4><p>고해상도 영상 생성, 스타일 트랜스퍼, 모션 컨트롤 등 고급 AI 영상 제작 기법</p></div>
            <div class="curr-item"><h4><span class="curr-num">2</span> AI 음성·음악 콘텐츠 제작</h4><p>AI TTS, 음성 클로닝, AI 음악 생성 도구를 활용한 오디오 콘텐츠 제작</p></div>
            <div class="curr-item"><h4><span class="curr-num">3</span> 멀티모달 AI 활용</h4><p>텍스트→영상, 이미지→영상, 음성→영상 등 멀티모달 AI 기술 활용 및 워크플로우 설계</p></div>
            <div class="curr-item"><h4><span class="curr-num">4</span> 영상 후반 작업 및 VFX</h4><p>AI 기반 색보정, 합성, VFX 효과 적용, 고급 편집 및 마스터링 기술</p></div>
            <div class="curr-item"><h4><span class="curr-num">5</span> 포트폴리오 제작</h4><p>전문가 수준의 AI 영상 포트폴리오 기획·제작·프레젠테이션 실습</p></div>
          </div>
        </div>
      </div>
    </section>`;
  },

  'cert-apply'() {
    return `
    <section class="section alt">
      <div class="section-inner">
        <div class="section-header"><h2>자격증 신청</h2><p>AI영상콘텐츠제작전문가 자격증을 신청하세요</p><div class="line"></div></div>
        <div class="apply-steps">
          <div class="apply-step"><div class="step-circle active">1</div><div class="step-label active">신청서 작성</div></div>
          <div class="step-connector"></div>
          <div class="apply-step"><div class="step-circle">2</div><div class="step-label">서류 확인</div></div>
          <div class="step-connector"></div>
          <div class="apply-step"><div class="step-circle">3</div><div class="step-label">결제</div></div>
          <div class="step-connector"></div>
          <div class="apply-step"><div class="step-circle">4</div><div class="step-label">자격증 발급</div></div>
        </div>
        <div id="applyFormArea"></div>
      </div>
    </section>`;
  },

  login() {
    return `
    <div class="auth-page page-enter">
      <div class="auth-card">
        <h2>환영합니다</h2>
        <p class="subtitle">뉴콘텐츠능력개발원 계정으로 로그인하세요</p>
        <div class="auth-tabs">
          <div class="auth-tab active" onclick="switchAuthTab('login',this)">로그인</div>
          <div class="auth-tab" onclick="switchAuthTab('register',this)">회원가입</div>
        </div>
        <div id="authFormContent"></div>
      </div>
    </div>`;
  }
};
