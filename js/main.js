const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    toggle.textContent = open ? '✕' : '☰';
  });
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById('inquiry-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const feedback = document.getElementById('form-feedback');
    feedback.textContent = '현재는 디자인 시안으로 실제 접수되지 않았습니다. 정식 오픈 전 문의 접수 서비스 연결이 필요합니다.';
  });
}
