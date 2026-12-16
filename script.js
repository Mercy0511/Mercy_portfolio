'use strict';

/* Apply the saved theme before the page is drawn. */
try {
  const saved = localStorage.getItem('mv-theme');
  if (saved === 'light' || saved === 'dark') document.documentElement.setAttribute('data-mode', saved);
} catch (e) { /* storage unavailable */ }

/* Optional: a form endpoint such as a Formspree URL. Empty = open the visitor's email app. */
const CONTACT_ENDPOINT = '';
const EMAIL = 'mercyvinsent1@gmail.com';
const RESUME_PDF = 'JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQSA8PAovUyAvVVJJIC9UeXBlIC9BY3Rpb24gL1VSSSAobWFpbHRvOm1lcmN5dmluc2VudDFAZ21haWwuY29tKQo+PiAvQm9yZGVyIFsgMCAwIDAgXSAvUmVjdCBbIDIxMC41Njk2IDc0OS4zNjk4IDMyNS45MzI4IDc2MC44ODk4IF0gL1N1YnR5cGUgL0xpbmsgL1R5cGUgL0Fubm90Cj4+CmVuZG9iago1IDAgb2JqCjw8Ci9BIDw8Ci9TIC9VUkkgL1R5cGUgL0FjdGlvbiAvVVJJIChodHRwczovL2dpdGh1Yi5jb20vTWVyY3kwNTExKQo+PiAvQm9yZGVyIFsgMCAwIDAgXSAvUmVjdCBbIDUwIDczNi4zNjk4IDE0Ny4xMDQgNzQ3Ljg4OTggXSAvU3VidHlwZSAvTGluayAvVHlwZSAvQW5ub3QKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0EgPDwKL1MgL1VSSSAvVHlwZSAvQWN0aW9uIC9VUkkgKGh0dHBzOi8vbGlua2VkaW4uY29tL2luL21lcmN5LXZpbmNlbnQtODYxNjgwMzA0LykKPj4gL0JvcmRlciBbIDAgMCAwIF0gL1JlY3QgWyAxNjAuMjc1MiA3MzYuMzY5OCAzMzcuNDA0OCA3NDcuODg5OCBdIC9TdWJ0eXBlIC9MaW5rIC9UeXBlIC9Bbm5vdAo+PgplbmRvYmoKNyAwIG9iago8PAovQW5ub3RzIFsgNCAwIFIgNSAwIFIgNiAwIFIgXSAvQ29udGVudHMgMTEgMCBSIC9NZWRpYUJveCBbIDAgMCA1OTUuMjc1NiA4NDEuODg5OCBdIC9QYXJlbnQgMTAgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIAogIC9UcmFucyA8PAoKPj4gL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjggMCBvYmoKPDwKL1BhZ2VNb2RlIC9Vc2VOb25lIC9QYWdlcyAxMCAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjkgMCBvYmoKPDwKL0F1dGhvciAoTWVyY3kgVmluY2VudCkgL0NyZWF0aW9uRGF0ZSAoRDoyMDI2MTIxNjExMjI0NiswNScwMCcpIC9DcmVhdG9yIChcKHVuc3BlY2lmaWVkXCkpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDI2MTIxNjExMjI0NiswNScwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0IChcKHVuc3BlY2lmaWVkXCkpIC9UaXRsZSAoTWVyY3kgVmluY2VudCAtIFJlc3VtZSkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iagoxMCAwIG9iago8PAovQ291bnQgMSAvS2lkcyBbIDcgMCBSIF0gL1R5cGUgL1BhZ2VzCj4+CmVuZG9iagoxMSAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAyNDM1Cj4+CnN0cmVhbQpHYiEjXTk2XUFUKD5lWDVtWk8ib2AmQClQYyUjbiUsZU9KX2JfRCpkP102Sj82cV05bEY2XmZsT1VOS1xpNiQvKkYiMyhOLzUsYDJtc2IicGlkaElpR2tRP0shLUlAQmUrOkJIQEQybEo+LT5faSE4VnFaY1tyV1VaZlhUTDsoRlNwWFg4XW1pUWpqREQsYjlsUGhmQmpvOXJNTFJTQ09wIXVWbjlGNz40VT0oLl05OiFYKCVZM2ppY2IvR09IRSFIbzxMV0stOVIiJ25lXlBvazBLcy5bcmYlbFpOck9qckNvLEA5P1BhZHIobigkOzYvXztiYSpkRmpgXUVHRU0lQ15VLiJjX0ZVMm9yb1UtMmA6P1RjKXI+TyhNayNbbVZFXkd0XjVtYms4NnBHaUBcPixGLFFvaGxAVVNgZ3AvQERTM05JND1DQ2FqSUIkT3FFMUpUXmZpQWlhU2wwZURMIydeZTZCJjRtb0krXF9xRXFjVWojMjo2RVwiT2BzSkhAKi9aIiNMZUA+dDYsWmErZFJSZz1gYnIxZ289UyE8P1s5akRKJjciXjQsKjVFKWFTMiUhTW41SEhoRjc/RU4/Vl5HbEhUTk1LYVQuJiJeN2NNQEhwMFsmO2FKJ1pRXVVERDpOREZFOzwyWFZcRS9mRzZUWi8hUU4rSnNuOkNDWG8tNldnRmxxcl9fVHNDJylwZFhtQHVdRmA7b0ptLVZDV0hOIWpzM1BTUnMqb09maldkUkUqVSQ3O0ZOLkNDJ09SI29ILXJIRmYmO1hrZkM2WyhPWThJZStWTGc9Uy0mR05vJkpYNDxqWTc8YVZURSwjUjsuO15qZzVlXFJebyoxK15tZ0Y/RihYdDQqXWFvYjpuZWNgLF00LiVjITBVRU5ETk9XN047QlpHJFR1QWEjOW8tIm09UWkqK1JMPDI5NzlPZyo4NzgvP2I7J1Bga1hPTSdNOGlgXzYuKGkmLjRuZUwrLClCVWVqLm8mSUshPDY1dGU1VGpnNGRLT2I2aWhrSCdNRERfJDtSMFtOIi4ic283MFpAPGopa0ltZDdLVjRuIkclcSpyJlk2KGUwYDpAUi9XJChbXnVNZGhIcC5xQ3NiIkohSGRpZmFpRSJhR3E4SGtDMCJKSjpeQis7aSE1VGBmRi5fcSIxaitILDViYXE5JFFZSkEkTGxkL3MyYjA5VlZJYFk3OUYwRWIrbzU9Ji9lLjo3OFIsLktBSzM9ZjU+M2ZbQ1VYbyhAXDhxYmhqLTdLXElYQUNZWUd1aVFkanI2VCNUTys2SidPJWRoUl1HOnFdXDJgaF5fSEE/cTwrSDhmMU1JKG0sOGUvYVQoTGdQajNhOEBZPzcjPEdiRS1tVkRcMGdyVC1PJSlJYmpUMktvK2tHcFslJ18wT0ptMENqY0whclouLENLZSpVIzVQU2ZHOT06M1w9MVNaPmVva2hPc1RXYUkkSkIwbChuZUlLZzMsZG9fKEclWW07XUhwMWYwVU9nKSUySzN1O0dCME9qLmRZLz42ZWMvQlpyWE1rUnRkPWE6S0NARE1LRSZRNWFNVl1qZFlENyRDLThjOjBoTGMrWFotUiFmdU9EMUVzWC84ZE5aOVNIJHEwSlYwWm4lRCdZPyRkYXU0NlBiIlUhN1p0OztvPS4kaiUkNy5HZUgkQUUoQm0uJUxvZTUmPShfVms8LW9bSDFcN2c4azc1OSgnUyskalVHQypZOTI2KjRROkBgW2IuKiNEOF5SSHVgVz0oZUtPSSU2dSZHYGtPPyhVc0w7IiRsNmZqMEpXI2pVZScpNVc5YnNvKkc/Tl4vRztzXyZML00rO1whbypVKjBxOlw9c3NPSjQrRSZLLDJIJ2RMYU8qPkAjQ3IkLUUvO2VoV1lSTj5Ub1cuRmYqUkdlS0RAWF43M3EtXjY+L2FrTCwjRVElI08sOSEjUDpHSlAqM2dDIV05TWQyaGNtRzEnYktZbG5KYUU6WjdeS0ZxYypfSyxhUk9dOzImYiVMR1EnY3RtV2cwbDosSTcsInRuK0UtbHNZQGRIOEloT1FWRi4uM3Awb1NCLStSUGEvQ1VlJ2dRVCZqQkdYRGxJJiteVDUzZDdPXiw8TEVyLz9VTCFsKVNfO1BMbCUkbzpnNDcrYjZXNFlBcjQpNlIuUDleNjx0SkhIJGhXYSxALlY0JllQXXNBN2c1KlMnTV5YYzwkXS0kbCsmb1U+MV9qLyNwV11tKEYyXFhpImUyKUIpQmtTUE5DOUZyM2BeRz07NDg3Sz81PzEsRXV1M0Ujb1cwWTIxPWwudWFxXHMzIkdDXkxYYyshanRyRicxZUQ1YEVvbTJmPnJUImxuI1laRzZoP09bLVxJZmdkc0o2XURqKE5DRjJUKiZaa0BYJjBAQ0EualpTR1JNYV9KPjlLMkdtP2MuLkc9LmIuIyNQMlE8dS0jamZHRzhmUHRpVmRIUSJbODtebD85Pz41NDc4T0pAdGdgPV9uSD1gLS5PaEUmOyVZVGNoN0AzWU5wbUcpJj9hamZBJHE2PSVPLUYnJE45SlMjSHBbaTRdRXNXSGgsLmxFclxiNHNjbFYiMDBITFlWU2FqKCgvcjpcZk82NG8/a0Y0SzxrUCIudG1zW2ciWS4zJ3RwQGxIMm9YV0NcP2s+ITswb1cqJGRTLUdsNychb2M0Y1MtcmBLPT91O0xYdWc6IlA/ZlYoYVpHOlVJJFxvLXFedT5bWXJkVyolYkc7Ll0xSi1qUTNCVjpaWF1Mcj5TdWVwcT5TL1FpYFZwJFIjWC1UWzJPRTgrRCJYOWFraEcxLjU/XEZ0ZTJzMDBPIzNOZEokOm5BVktERk8/LlglTid0OEozY28xQDVBW1NPODNZJVYkQWY3IWJsbXA1UzhLRS8nUGEzLSFrXyRbRUZDYEklLWJgUStVRGE4YmgzcCpHJVk9LG5WQVdCcG9VQ1FxSSlSYV5kX0RPL11qRmErJF4sX2gqS1RYLT1Laz9yRCVFNSQ8VFA0NlNQKUpjVWJxaW0tZ3BVXjhARkpuX1pZRmYqSWsjLy9ISUxMcFZOSmdqQllOdDQzcnNcLV5RbXFnQGFIISRBXCZSSTlqVC5lPUouXW5aIUo2az5BMj1XbThiTEBDOCcmZDZtJHA4aztGSUxcJ1FeMUBXTDdnR21STVJQQSosZnVIb2dsSW8tcj0iVWghbSYrKy9gRzwmRCYjbl1cVDxMb2QxYl5ZMUNqciFzYXM1Uyp+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDEyCjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTAyIDAwMDAwIG4gCjAwMDAwMDAyMDkgMDAwMDAgbiAKMDAwMDAwMDMyMSAwMDAwMCBuIAowMDAwMDAwNTAzIDAwMDAwIG4gCjAwMDAwMDA2NzYgMDAwMDAgbiAKMDAwMDAwMDg3NiAwMDAwMCBuIAowMDAwMDAxMTExIDAwMDAwIG4gCjAwMDAwMDExODAgMDAwMDAgbiAKMDAwMDAwMTQ2OSAwMDAwMCBuIAowMDAwMDAxNTI5IDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPGEzZmExODNkODNiOTI0ZWU3Mzk4ZWE3Y2RkMzZkMGJmPjxhM2ZhMTgzZDgzYjkyNGVlNzM5OGVhN2NkZDM2ZDBiZj5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gOSAwIFIKL1Jvb3QgOCAwIFIKL1NpemUgMTIKPj4Kc3RhcnR4cmVmCjQwNTYKJSVFT0YK';

document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const html = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme toggle ---------- */
  const themeButton = $('#theme-toggle');
  const showTheme = () => {
    const dark = html.getAttribute('data-mode') !== 'light';
    $('[data-icon="sun"]', themeButton).toggleAttribute('hidden', !dark);
    $('[data-icon="moon"]', themeButton).toggleAttribute('hidden', dark);
    themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
    $('meta[name="theme-color"]').setAttribute('content', dark ? '#1b2340' : '#f6f7fb');
  };
  themeButton.addEventListener('click', () => {
    const next = html.getAttribute('data-mode') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-mode', next);
    try { localStorage.setItem('mv-theme', next); } catch (e) { /* storage unavailable */ }
    showTheme();
  });
  showTheme();

  /* ---------- Mobile menu ---------- */
  const menu = $('#mobile-menu');
  const menuButton = $('#menu-toggle');
  const setMenu = (open) => {
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    $('[data-icon="menu"]', menuButton).toggleAttribute('hidden', open);
    $('[data-icon="close"]', menuButton).toggleAttribute('hidden', !open);
    if (open && !reduceMotion) {
      menu.animate([{ opacity: 0, translate: '0 -8px' }, { opacity: 1, translate: '0 0' }], { duration: 250, easing: 'ease-out' });
    }
  };
  menuButton.addEventListener('click', () => setMenu(menu.hidden));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

  /* ---------- Smooth scrolling ---------- */
  $$('a[href^="#"]').forEach((link) => link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    setMenu(false);
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    try { history.replaceState(null, '', `#${id}`); } catch (err) { /* ignore */ }
  }));

  /* ---------- Active navigation indicator ---------- */
  const desktopLinks = $$('header nav ul a');
  const mobileLinks = $$('a', menu);
  const ids = desktopLinks.map((a) => a.getAttribute('href').slice(1));
  const indicator = $('header nav ul span');
  let active = ids[0];

  const setActive = (id) => {
    if (id === active) return;
    active = id;
    const before = indicator.getBoundingClientRect();
    desktopLinks.forEach((a) => {
      const on = a.getAttribute('href') === `#${id}`;
      a.classList.toggle('text-fg', on);
      a.classList.toggle('text-muted', !on);
      a.classList.toggle('hover:text-fg', !on);
      a.toggleAttribute('aria-current', false);
      if (on) { a.setAttribute('aria-current', 'location'); a.appendChild(indicator); }
    });
    mobileLinks.forEach((a) => {
      const on = a.getAttribute('href') === `#${id}`;
      a.classList.toggle('bg-accent-soft', on);
      a.classList.toggle('text-accent-text', on);
      a.classList.toggle('text-muted', !on);
      a.toggleAttribute('aria-current', false);
      if (on) a.setAttribute('aria-current', 'location');
    });
    const after = indicator.getBoundingClientRect();
    if (!reduceMotion && before.width && after.width) {
      indicator.animate(
        [{ translate: `${before.left - after.left}px 0`, width: `${before.width}px` }, { translate: '0 0', width: `${after.width}px` }],
        { duration: 300, easing: 'ease-out' },
      );
    }
  };

  const onScroll = () => {
    const line = window.innerHeight * 0.35;
    let current = ids[0];
    ids.forEach((id) => { if (document.getElementById(id).getBoundingClientRect().top <= line) current = id; });
    if (window.innerHeight + window.scrollY >= html.scrollHeight - 4) current = ids[ids.length - 1];
    setActive(current);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Animations ---------- */
  if (!reduceMotion) {
    const slideUp = (el, distance, delay = 0, duration = 500) => el.animate(
      [{ translate: `0 ${distance}px` }, { translate: '0 0' }],
      { duration, delay, easing: 'ease-out', fill: 'backwards' },
    );

    // Hero text on load
    slideUp($('#hero-title').parentElement, 20, 0, 600);

    // Floating code card and label
    $$('#home .glass').forEach((el, i) => el.animate(
      [{ translate: '0 0' }, { translate: '0 -8px' }, { translate: '0 0' }],
      { duration: 7000, delay: i * 2000, iterations: Infinity, easing: 'ease-in-out' },
    ));

    // Cards slide up when they scroll into view
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        const index = [...entry.target.parentElement.children].indexOf(entry.target);
        slideUp(entry.target, 18, (index % 3) * 60);
      }), { rootMargin: '-40px' });
      $$('main section:not(#home) .card').forEach((card) => observer.observe(card));
    }
  }

  /* ---------- Project pop-up ---------- */
  const dialog = $('#project-dialog');
  $$('[data-project]').forEach((button) => button.addEventListener('click', () => {
    dialog.replaceChildren($(`#project-${button.dataset.project}`).content.cloneNode(true));
    $('button', dialog).addEventListener('click', () => dialog.close());
    dialog.showModal();
    html.style.overflow = 'hidden';
  }));
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { html.style.overflow = ''; dialog.replaceChildren(); });

  /* ---------- Resume download ---------- */
  $('#resume-button').addEventListener('click', () => {
    try {
      const bytes = Uint8Array.from(atob(RESUME_PDF), (c) => c.charCodeAt(0));
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      link.download = 'Mercy_Vincent_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      $('#resume-status').textContent = '';
    } catch (e) {
      $('#resume-status').textContent = 'The download could not be started. Please try again.';
    }
  });

  /* ---------- Copy email and phone ---------- */
  const CHECK = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  $$('[data-copy]').forEach((button) => {
    const original = button.innerHTML;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.innerHTML = `${CHECK}<span class="sr-only" role="status">Copied</span>`;
      } catch (e) {
        button.title = 'Copy failed. Select the text instead.';
      }
      setTimeout(() => { button.innerHTML = original; }, 1800);
    });
  });

  /* ---------- Contact form ---------- */
  const form = $('#contact-form');
  const status = $('#form-status');
  const copyMessage = $('#copy-message');
  const values = () => Object.fromEntries(new FormData(form));
  const body = (v) => `${v.message}\n\nFrom: ${v.name} <${v.email}>`;

  form.addEventListener('input', () => { copyMessage.disabled = !values().message; });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const v = values();
    if (!CONTACT_ENDPOINT) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body(v))}`;
      status.textContent = 'Nothing has been sent yet. Send the draft from your email app. If no draft opened, use "Copy message" and email it to the address shown.';
      return;
    }
    status.textContent = 'Sending…';
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(v),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      status.textContent = 'Message sent.';
    } catch (err) {
      status.textContent = `The message was not sent. Please try again or email ${EMAIL}.`;
    }
  });

  copyMessage.addEventListener('click', async () => {
    const v = values();
    try {
      await navigator.clipboard.writeText(`To: ${EMAIL}\nSubject: ${v.subject}\n\n${body(v)}`);
      status.textContent = 'Message copied. Paste it into an email to send it.';
    } catch (e) {
      status.textContent = 'Copying failed. Select the message text and copy it manually.';
    }
  });
});