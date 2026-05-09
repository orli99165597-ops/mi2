/** 앱 메인 모듈 - 라우팅, 유틸리티, 초기화 */

let currentPage = 'home';

/** 페이지 이동 */
function navigateTo(page) {
  currentPage = page;
  const main = document.getElementById('mainContent');
  if (Pages[page]) {
    main.innerHTML = '<div class="page-enter">' + Pages[page]() + '</div>';
  }
  // nav active 상태
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === page);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // 페이지별 후처리
  if (page === 'login') renderAuthForm('login');
  if (page === 'cert-apply') renderApplyForm();
}

/** 모바일 메뉴 */
function toggleMobileMenu() {
  document.getElementById('mobileNav').classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('mobileNav').classList.remove('open');
}

/** 토스트 알림 */
function showToast(msg, type = 'info') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  const icon = type === 'success' ? 'circle-check' : type === 'error' ? 'circle-x' : 'info-circle';
  t.innerHTML = '<i class="ti ti-' + icon + '"></i>' + msg;
  c.appendChild(t);
  setTimeout(() => { t.classList.add('hide'); setTimeout(() => t.remove(), 300); }, 3000);
}

/** 로그인/회원가입 탭 전환 */
function switchAuthTab(tab, el) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  renderAuthForm(tab);
}

/** 인증 폼 렌더링 */
function renderAuthForm(tab) {
  const area = document.getElementById('authFormContent');
  if (!area) return;
  if (tab === 'login') {
    area.innerHTML = `
      <form onsubmit="handleLogin(event)">
        <div class="form-group">
          <label class="form-label">이메일 <span class="req">*</span></label>
          <input class="form-input" type="email" id="loginEmail" placeholder="이메일을 입력하세요" required>
        </div>
        <div class="form-group">
          <label class="form-label">비밀번호 <span class="req">*</span></label>
          <input class="form-input" type="password" id="loginPw" placeholder="비밀번호를 입력하세요" required>
        </div>
        <button type="submit" class="btn btn-primary btn-lg" style="width:100%;justify-content:center;margin-top:8px">
          <i class="ti ti-login"></i> 로그인
        </button>
      </form>`;
  } else {
    area.innerHTML = `
      <form onsubmit="handleRegister(event)">
        <div class="form-group">
          <label class="form-label">이름 <span class="req">*</span></label>
          <input class="form-input" type="text" id="regName" placeholder="이름을 입력하세요" required>
        </div>
        <div class="form-group">
          <label class="form-label">이메일 <span class="req">*</span></label>
          <input class="form-input" type="email" id="regEmail" placeholder="이메일을 입력하세요" required>
        </div>
        <div class="form-group">
          <label class="form-label">연락처</label>
          <input class="form-input" type="tel" id="regPhone" placeholder="010-0000-0000">
        </div>
        <div class="form-group">
          <label class="form-label">비밀번호 <span class="req">*</span></label>
          <input class="form-input" type="password" id="regPw" placeholder="6자 이상 입력하세요" required minlength="6">
        </div>
        <button type="submit" class="btn btn-primary btn-lg" style="width:100%;justify-content:center;margin-top:8px">
          <i class="ti ti-user-plus"></i> 회원가입
        </button>
      </form>`;
  }
}

/** 로그인 처리 */
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const pw = document.getElementById('loginPw').value;
  Auth.login(email, pw);
}

/** 회원가입 처리 */
function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const phone = document.getElementById('regPhone').value;
  const pw = document.getElementById('regPw').value;
  Auth.register(email, pw, name, phone);
}

/** 자격증 신청 폼 렌더링 */
function renderApplyForm() {
  const area = document.getElementById('applyFormArea');
  if (!area) return;

  const loggedIn = Auth.currentUser;
  if (!loggedIn) {
    area.innerHTML = `
      <div class="alert alert-warning"><i class="ti ti-alert-triangle"></i>
        <div><strong>로그인이 필요합니다</strong><br>자격증 신청을 위해 먼저 로그인해 주세요.
          <div style="margin-top:12px"><button class="btn btn-primary btn-sm" onclick="navigateTo('login')"><i class="ti ti-login"></i> 로그인하기</button></div>
        </div>
      </div>`;
    return;
  }

  area.innerHTML = `
    <div style="max-width:640px;margin:0 auto;background:#fff;border-radius:var(--radius-xl);border:1px solid var(--neutral-200);padding:32px">
      <h3 style="font-size:18px;font-weight:700;margin-bottom:24px"><i class="ti ti-file-text" style="color:var(--primary-500)"></i> 자격증 신청서</h3>
      <form onsubmit="handleCertApply(event)">
        <div class="form-group">
          <label class="form-label">이름 <span class="req">*</span></label>
          <input class="form-input" type="text" id="applyName" value="${loggedIn.displayName||''}" required>
        </div>
        <div class="form-group">
          <label class="form-label">이메일 <span class="req">*</span></label>
          <input class="form-input" type="email" id="applyEmail" value="${loggedIn.email||''}" required>
        </div>
        <div class="form-group">
          <label class="form-label">연락처 <span class="req">*</span></label>
          <input class="form-input" type="tel" id="applyPhone" placeholder="010-0000-0000" required>
        </div>
        <div class="form-group">
          <label class="form-label">신청 자격증 <span class="req">*</span></label>
          <select class="form-input form-select" id="applyCert" required>
            <option value="">선택하세요</option>
            <option value="AI영상콘텐츠제작전문가 1급">AI영상콘텐츠제작전문가 1급</option>
            <option value="AI영상콘텐츠제작전문가 2급">AI영상콘텐츠제작전문가 2급</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">증명사진 업로드</label>
          <div class="upload-area" onclick="document.getElementById('photoInput').click()">
            <i class="ti ti-upload" style="display:block"></i>
            <p id="uploadText">클릭하여 사진을 업로드하세요<br><small>JPG, PNG (최대 5MB)</small></p>
          </div>
          <input type="file" id="photoInput" accept="image/*" style="display:none" onchange="handlePhotoSelect(this)">
        </div>
        <div class="form-group">
          <label class="form-label">비고</label>
          <textarea class="form-input" id="applyNote" rows="3" placeholder="기타 문의사항을 입력하세요" style="resize:vertical"></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-lg" style="width:100%;justify-content:center" id="applySubmitBtn">
          <i class="ti ti-send"></i> 신청서 제출
        </button>
      </form>
    </div>`;
}

let selectedPhoto = null;

/** 사진 선택 처리 */
function handlePhotoSelect(input) {
  if (input.files && input.files[0]) {
    selectedPhoto = input.files[0];
    document.getElementById('uploadText').textContent = '선택됨: ' + selectedPhoto.name;
  }
}

/** Cloudinary 이미지 업로드 */
async function uploadToCloudinary(file) {
  const fd = new FormData();
  fd.append('file', file);
  fd.append('upload_preset', CLOUDINARY_PRESET);
  const res = await fetch(CLOUDINARY_UPLOAD_URL, { method: 'POST', body: fd });
  const data = await res.json();
  return data.secure_url;
}

/** 자격증 신청 처리 */
async function handleCertApply(e) {
  e.preventDefault();
  const btn = document.getElementById('applySubmitBtn');
  btn.disabled = true;
  btn.innerHTML = '<i class="ti ti-loader" style="animation:spin 1s linear infinite"></i> 제출 중...';

  try {
    let photoUrl = '';
    if (selectedPhoto) {
      photoUrl = await uploadToCloudinary(selectedPhoto);
    }

    await db.collection('certApplications').add({
      userId: Auth.currentUser.uid,
      name: document.getElementById('applyName').value,
      email: document.getElementById('applyEmail').value,
      phone: document.getElementById('applyPhone').value,
      certType: document.getElementById('applyCert').value,
      photoUrl: photoUrl,
      note: document.getElementById('applyNote').value,
      status: '접수완료',
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    showToast('자격증 신청이 완료되었습니다!', 'success');
    selectedPhoto = null;
    renderApplyForm();
  } catch (err) {
    console.error(err);
    showToast('신청 중 오류가 발생했습니다.', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="ti ti-send"></i> 신청서 제출';
  }
}

/** 모달 닫기 */
function closeModal() {
  document.getElementById('modalOverlay').style.display = 'none';
  document.getElementById('modalContainer').style.display = 'none';
}

/** 초기화 */
document.addEventListener('DOMContentLoaded', () => {
  Auth.init();
  navigateTo('home');
});

/* spin animation for loader */
const spinStyle = document.createElement('style');
spinStyle.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
document.head.appendChild(spinStyle);
