/**
 * 인증 모듈 - 로그인, 회원가입, 상태 관리
 */
const Auth = {
  currentUser: null,

  /** 인증 상태 변경 감지 */
  init() {
    auth.onAuthStateChanged(user => {
      this.currentUser = user;
      this.updateUI(user);
    });
  },

  /** UI 업데이트 */
  updateUI(user) {
    const loginBtn = document.getElementById('loginBtn');
    const applyBtn = document.getElementById('applyBtn');
    if (!loginBtn) return;
    if (user) {
      loginBtn.innerHTML = '<i class="ti ti-logout"></i> 로그아웃';
      loginBtn.onclick = () => { Auth.logout(); return false; };
    } else {
      loginBtn.innerHTML = '<i class="ti ti-login"></i> 로그인';
      loginBtn.onclick = () => { navigateTo('login'); return false; };
    }
  },

  /** 회원가입 */
  async register(email, password, name, phone) {
    try {
      const cred = await auth.createUserWithEmailAndPassword(email, password);
      await db.collection('users').doc(cred.user.uid).set({
        name, email, phone,
        role: 'user',
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      await cred.user.updateProfile({ displayName: name });
      showToast('회원가입이 완료되었습니다!', 'success');
      navigateTo('home');
    } catch (e) {
      const msg = e.code === 'auth/email-already-in-use' ? '이미 사용 중인 이메일입니다.' :
                  e.code === 'auth/weak-password' ? '비밀번호는 6자 이상이어야 합니다.' :
                  '회원가입 중 오류가 발생했습니다.';
      showToast(msg, 'error');
    }
  },

  /** 로그인 */
  async login(email, password) {
    try {
      await auth.signInWithEmailAndPassword(email, password);
      showToast('로그인 성공!', 'success');
      navigateTo('home');
    } catch (e) {
      const msg = e.code === 'auth/user-not-found' ? '존재하지 않는 계정입니다.' :
                  e.code === 'auth/wrong-password' ? '비밀번호가 올바르지 않습니다.' :
                  '로그인 중 오류가 발생했습니다.';
      showToast(msg, 'error');
    }
  },

  /** 로그아웃 */
  async logout() {
    await auth.signOut();
    showToast('로그아웃 되었습니다.', 'info');
    navigateTo('home');
  }
};
