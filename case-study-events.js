/* Editorial click events only. No conversion configuration or form changes. */
(() => {
  const events = new Set(['case_study_open', 'case_study_contact', 'case_study_pdf_download']);
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-case-event]');
    if (!link || !events.has(link.dataset.caseEvent) || typeof window.gtag !== 'function') return;
    // Opens belong to the destination. Bookings and downloads belong to the current story.
    const path = link.dataset.caseEvent === 'case_study_open' ? link.pathname : window.location.pathname;
    const study = path.match(/^\/case-studies\/([a-z0-9-]+)(?:\.html)?\/?$/);
    if (!study) return;
    // Queue with the existing Google tag. Never delay or prevent navigation.
    window.gtag('event', link.dataset.caseEvent, {
      case_study_id: study[1].replace(/-/g, '_'),
      placement: link.dataset.casePlacement || 'navigation',
      transport_type: 'beacon'
    });
  });
})();
