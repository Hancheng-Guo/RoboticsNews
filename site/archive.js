const periodButtons = [...document.querySelectorAll('.archive-pagination button[data-period]')];
const periodSections = [...document.querySelectorAll('.archive-period[data-period]')];
const periodNavigation = document.querySelector('.archive-pagination');

if (periodNavigation && periodButtons.length > 1 && periodSections.length > 1) {
  periodNavigation.hidden = false;

  function showPeriod() {
    const requested = window.location.hash.slice(1);
    const active = periodSections.some(section => section.dataset.period === requested)
      ? requested
      : periodSections[0].dataset.period;
    for (const section of periodSections) section.hidden = section.dataset.period !== active;
    for (const button of periodButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.period === active));
    }
  }

  for (const button of periodButtons) {
    button.addEventListener('click', () => {
      const period = button.dataset.period;
      if (window.location.hash === `#${period}`) showPeriod();
      else window.location.hash = `#${period}`;
    });
  }
  window.addEventListener('hashchange', showPeriod);
  showPeriod();
}
