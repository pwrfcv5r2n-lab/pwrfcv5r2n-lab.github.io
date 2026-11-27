/* Progressive enhancement. 原有 React 组件仍负责导航、筛选、影片及案例弹层。 */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  let scheduled = false, ready = false;
  let progress, topButton;
  function alignName() {
    const hero = document.querySelector('.editorial-hero');
    const title = hero?.querySelector('.hero-title');
    const text = hero?.querySelector('.name-title text');
    const visual = hero?.querySelector('.hero-visual');
    const svg = text?.ownerSVGElement;
    if (!title || !text || !visual || !svg) return;
    // SVG 字形的实际包围盒中线，对齐背景画幅的上边线。
    const bbox = text.getBBox();
    const matrix = text.getScreenCTM();
    if (!matrix || !bbox.height) return;
    const midpoint = new DOMPoint(bbox.x + bbox.width/2, bbox.y + bbox.height/2).matrixTransform(matrix);
    const previous = parseFloat(title.style.getPropertyValue('--name-align-offset')) || 0;
    const delta = visual.getBoundingClientRect().top - midpoint.y;
    if (Math.abs(delta) > .5) title.style.setProperty('--name-align-offset', `${previous + delta}px`);
  }
  function updateScroll() {
    scheduled = false;
    const height = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--scroll-progress', height > 0 ? String(Math.min(1, Math.max(0, scrollY/height))) : '0');
    topButton?.classList.toggle('is-visible', scrollY > innerHeight * .7);
  }
  function queueScroll() { if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); } }
  function init() {
    if (ready || !document.querySelector('.editorial-hero')) return;
    ready = true;
    progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.setAttribute('aria-hidden','true');
    topButton = document.createElement('button');
    topButton.className = 'back-to-top';
    topButton.type = 'button';
    topButton.setAttribute('aria-label','返回顶部');
    topButton.title = '返回顶部';
    topButton.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 14l6-6 6 6M6 5h12"/></svg>';
    topButton.addEventListener('click',() => { window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'}); document.querySelector('.wordmark')?.focus({preventScroll:true}); });
    document.body.append(progress,topButton);
    addEventListener('scroll',queueScroll,{passive:true});
    addEventListener('resize',() => { requestAnimationFrame(alignName); queueScroll(); },{passive:true});
    new ResizeObserver(() => { requestAnimationFrame(alignName); queueScroll(); }).observe(document.querySelector('.hero-inner'));
    document.fonts.ready.then(() => requestAnimationFrame(alignName));
    document.fonts.addEventListener('loadingdone', () => requestAnimationFrame(alignName));
    requestAnimationFrame(alignName);
    updateScroll();
  }
  document.addEventListener('pointermove',event => {
    if (reduced.matches || !finePointer.matches) return;
    const cover = event.target.closest?.('.project-cover');
    if (!cover) return;
    const rect = cover.getBoundingClientRect();
    cover.style.setProperty('--pointer-x',`${event.clientX-rect.left}px`);
    cover.style.setProperty('--pointer-y',`${event.clientY-rect.top}px`);
  },{passive:true});
  document.addEventListener('click',event => {
    if (reduced.matches || !event.detail || !event.target.closest?.('button,a')) return;
    const pulse = document.createElement('span');
    pulse.className = 'click-pulse';
    pulse.style.left = `${event.clientX}px`;
    pulse.style.top = `${event.clientY}px`;
    pulse.setAttribute('aria-hidden','true');
    document.body.append(pulse);
    pulse.addEventListener('animationend',()=>pulse.remove(),{once:true});
    setTimeout(()=>pulse.remove(),800);
  },{passive:true});
  const mountObserver = new MutationObserver(() => { init(); if(ready) mountObserver.disconnect(); });
  mountObserver.observe(document.getElementById('root'),{childList:true});
  init();
})();
