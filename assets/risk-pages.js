/* Reviewed snapshot data is read from the same committed source as the hub. */
(function () {
  'use strict';
  const slots = document.querySelectorAll('[data-snapshot]');
  if (!slots.length) return;
  const paragraph = (label, value) => {
    const p = document.createElement('p');
    p.className = 'asof';
    p.textContent = label + value;
    return p;
  };
  fetch('docs/portfolio-state.json', {credentials: 'same-origin'})
    .then(response => {
      if (!response.ok) throw new Error('Snapshot not available');
      return response.json();
    })
    .then(records => {
      if (!Array.isArray(records)) return;
      slots.forEach(slot => {
        const record = records.find(item => item && item.id === slot.dataset.snapshot);
        if (!record || typeof record.status !== 'string') return;
        const release = record.release && typeof record.release.tag === 'string'
          ? record.release.tag : 'No published stable release in this snapshot';
        const closed = Array.isArray(record.milestones)
          ? record.milestones.filter(item => item.state === 'closed' && !item.removed_on && item.closed_at)
            .sort((a,b) => String(b.closed_at).localeCompare(String(a.closed_at))) : [];
        const details = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = 'Full project-reported status and limitations';
        const status = document.createElement('p');
        status.textContent = record.status;
        details.append(summary, status);
        slot.prepend(paragraph('Published stable release: ', release));
        if (closed.length && typeof closed[0].title === 'string') {
          slot.append(paragraph('Last closed milestone: ', closed[0].title + ' (' + String(closed[0].closed_at).slice(0,10) + ')'));
        }
        slot.append(details);
      });
    })
    .catch(() => { /* Preserve the accessible link to the original reviewed snapshot. */ });
}());
