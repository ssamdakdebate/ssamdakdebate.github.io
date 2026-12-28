// 앱 이용자의 로그인도 이 주소로 돌아온다. 관리자 화면이 보이기 전에 앱으로 보낸다. 관리자가 시작한 로그인이면(sessionStorage의 v) 그대로 둔다.
window.LEAVING = Boolean(localStorage.getItem('faceup.login')) && !sessionStorage.getItem('v') && /[?#&](code|error)=/.test(location.search + location.hash);
if (window.LEAVING) {
  document.documentElement.hidden = true;
  location.replace(`/login${location.search}${location.hash}`);
}
