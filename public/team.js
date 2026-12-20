// Shared team data for the availability form and results page.
// Edit TEAM to add or remove people; the roles are what gets pre-checked.
window.TEAM = {
  Eric: ['sound', 'video', 'cam', 'slides'],
  Luke: ['sound', 'video', 'cam'],
  Lucy: ['slides'],
  Gunnar: ['video', 'slides'],
  Seth: ['video', 'cam', 'slides'],
  Malachi: ['cam'],
  Waylan: ['cam'],
  Gavin: ['cam'],
  Dean: ['cam'],
  Zeek: ['cam', 'slides'],
  'Grace R': [],
};
window.ROLES = [['sound', 'Sound', 'var(--sound)'], ['video', 'Video', 'var(--video)'], ['cam', 'CamOP', 'var(--cam)'], ['slides', 'Slides', 'var(--slides)']];
window.FREQ = [['1', 'Once a month'], ['2', 'Twice a month'], ['3', '3 times a month'], ['4', 'Every week'], ['flex', 'Fill-in only']];
window.WEEKS = [['1', '1st'], ['2', '2nd'], ['3', '3rd'], ['4', '4th'], ['5', '5th']];
window.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
window.ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
window.fmtDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }); };
window.fmtRange = (b) => (b.to && b.to !== b.from ? `${fmtDate(b.from)} – ${fmtDate(b.to)}` : fmtDate(b.from));
window.drawFaders = (el) => { el.innerHTML = Array.from({ length: 28 }, (_, i) => `<i style="height:${30 + Math.round(70 * Math.abs(Math.sin(i * 1.7)))}%"${i % 7 === 3 ? ' class="on"' : ''}></i>`).join(''); };
