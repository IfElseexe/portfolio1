var root = document.documentElement;
var btn = document.querySelector('.theme-btn');
function setTheme(t) {
  root.dataset.theme = t;
  btn.textContent = t === 'dark' ? 'Light' : 'Dark';
  btn.setAttribute('aria-label', 'Switch to ' + btn.textContent.toLowerCase() + ' theme');
}
setTheme(root.dataset.theme);
btn.addEventListener('click', function () {
  var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(t);
  try { localStorage.setItem('theme', t); } catch (e) {}
});
