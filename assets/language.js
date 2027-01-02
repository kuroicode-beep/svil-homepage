// 공통 언어 선택: 직접 링크 > 저장한 선택 > 같은 출처의 국가 정보 > 영어.
(() => {
  'use strict';
  const supported = ['ko', 'en', 'ja', 'zh', 'vi'];
  const valid = value => supported.includes(value);
  let saved;
  try { saved = localStorage.getItem('site-lang'); } catch {}
  const linked = new URL(location.href).searchParams.get('lang');
  let current = valid(linked) ? linked : valid(saved) ? saved : 'en';
  let explicit = valid(linked) || valid(saved);
  let revision = 0;
  let started = false;
  let onChange = () => {};
  const originals = new WeakMap();

  // 직접 언어 링크로 들어오면 내부 HTML 이동에서도 그 선택을 유지한다.
  function updateLinks() {
    if (!explicit) return;
    document.querySelectorAll('a[href]').forEach(link => {
      if (!originals.has(link)) originals.set(link, link.getAttribute('href'));
      const original = originals.get(link);
      if (!original || original === '#') return;
      const url = new URL(original, location.href);
      if (url.origin !== location.origin || url.searchParams.has('lang')) return;
      if (!url.pathname.endsWith('/') && !url.pathname.endsWith('.html')) return;
      url.searchParams.set('lang', current);
      link.setAttribute('href', url.pathname + url.search + url.hash);
    });
  }

  // 수동 선택만 저장하며, 저장소가 차단돼도 현재 화면과 직접 링크는 동작한다.
  function choose(language) {
    if (!valid(language)) return;
    current = language;
    explicit = true;
    revision += 1;
    try { localStorage.setItem('site-lang', language); } catch {}
    try {
      const url = new URL(location.href);
      url.searchParams.set('lang', language);
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch {}
    updateLinks();
    onChange(current);
  }

  // 국가 조회는 같은 출처에만 요청하고 국가 코드 외 정보는 저장·전송하지 않는다.
  async function start(callback) {
    onChange = callback;
    updateLinks();
    callback(current);
    if (started || explicit) return;
    started = true;
    const requestRevision = revision;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1000);
    try {
      const response = await fetch('/cdn-cgi/trace', {
        signal: controller.signal, credentials: 'omit', cache: 'no-store',
        redirect: 'error', referrerPolicy: 'no-referrer'
      });
      if (!response.ok) return;
      const trace = await response.text();
      const host = /^h=([^\r\n]+)$/m.exec(trace)?.[1];
      const country = /^loc=([A-Z]{2})\r?$/m.exec(trace)?.[1];
      if (host !== location.hostname || !country || revision !== requestRevision || explicit) return;
      current = country === 'KR' ? 'ko' : 'en';
      callback(current);
    } catch {
      // 정보 없음·접속 실패·시간 초과는 영어 기본값을 유지한다.
    } finally { clearTimeout(timeout); }
  }
  window.svilLanguage = { get: () => current, choose, start };
})();
