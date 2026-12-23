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
