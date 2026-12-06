(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const $$ = (sel) => [...document.querySelectorAll(sel)];

  /* --- video: muted, no controls, no interaction --- */
  const video = $('mainVideo');
  if (video) {
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.controls = false;
    video.setAttribute('playsinline', '');
    video.setAttribute('disablepictureinpicture', '');
    video.addEventListener('contextmenu', (e) => e.preventDefault());
    video.addEventListener('click', (e) => e.preventDefault());
    const play = () => { const r = video.play(); if (r && r.catch) r.catch(() => {}); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', play, { once: true });
    else play();
  }

  /* --- scrollspy: highlight the matching nav link in both the sidebar and the mobile bar --- */
  const sections = $$('section[id]');
  const navLinks = $$('.nav-list a');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const setActive = (id) => {
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    };
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, .25, .5, .75, 1] }
    );
    sections.forEach((s) => io.observe(s));
  }

  /* --- login iframe reload --- */
  $('reloadLoginFrame')?.addEventListener('click', () => {
    const f = $('olmLoginFrame');
    if (f) f.src = f.src;
  });

  /* --- notes: copy / clear (local only, nothing is sent anywhere) --- */
  const noteArea = $('noteArea');
  const noteStatus = $('noteStatus');
  $('copyNoteBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(noteArea.value);
      noteStatus.textContent = 'Đã sao chép nội dung.';
    } catch {
      noteStatus.textContent = 'Trình duyệt này không hỗ trợ sao chép tự động — hãy chọn và sao chép thủ công.';
    }
  });
  $('clearNoteBtn')?.addEventListener('click', () => {
    noteArea.value = '';
    noteStatus.textContent = 'Đã xóa nội dung.';
  });

  /* --- one single orchestrated reveal for the hero, not per-section --- */
  requestAnimationFrame(() => {
    $('heroReveal')?.classList.add('in');
  });
})();
