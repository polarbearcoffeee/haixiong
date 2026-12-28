const header = document.querySelector('header');
const nav = header.querySelector('nav');
const links = [...nav.querySelectorAll('a[href*="#"]')];
const sections = links.map(link => document.querySelector(link.hash));
if (sections.every(Boolean)) {
  const marker = document.createElement('span');
  marker.className = 'menu-marker';
  nav.append(marker);
  let active;
  function highlight(link) {
    if (active === link) return;
    active?.removeAttribute('aria-current');
    active = link;
    marker.style.opacity = link ? '1' : '0';
    if (!link) return;
    link.setAttribute('aria-current', 'location');
    marker.style.width = link.offsetWidth + 'px';
    marker.style.transform = 'translateX(' + link.offsetLeft + 'px)';
  }
  function followScroll() {
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const index = bottom ? links.length - 1 : sections.findLastIndex(section =>
      section.getBoundingClientRect().top <= header.offsetHeight + 24);
    highlight(links[index]);
  }
  function resizeMenu() {
    document.documentElement.style.scrollPaddingTop = header.offsetHeight + 'px';
    active?.removeAttribute('aria-current');
    active = null; marker.style.opacity = "0";
    followScroll();
  }
  resizeMenu();
  new ResizeObserver(resizeMenu).observe(nav);
  window.addEventListener('scroll', followScroll, { passive:true });
}

const choices = document.querySelector('.choices');
if (choices) {
  const buttons = [...choices.querySelectorAll('button')];
  function selectPlan(selected) {
    for (const button of buttons) {
      const on = button === selected;
      button.setAttribute('aria-pressed', String(on));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !on;
    }
  }
  choices.hidden = false;
  selectPlan(buttons[0]);
  buttons.forEach(button => button.addEventListener('click', () => selectPlan(button)));
}

const estimate = document.getElementById('estimate');
if (estimate) {
  const output = estimate.querySelector('output');
  function calculate() {
    const [count, before, after] = [...estimate.querySelectorAll('input')].map(input => input.valueAsNumber);
    const hours = count * (before - after) / 60;
    const amount = Math.abs(hours).toLocaleString('zh-TW', {maximumFractionDigits:2});
    output.value = !estimate.checkValidity() || !Number.isFinite(hours)
      ? '請填寫有效的件數與時間'
      : hours === 0 ? '每月工時相同' : '每月預估' + (hours > 0 ? '節省 ' : '增加 ') + (amount === '0' ? '不到 0.01' : amount) + ' 小時';
  }
  estimate.addEventListener('submit', event => event.preventDefault());
  estimate.addEventListener('input', calculate);
  calculate();
}
