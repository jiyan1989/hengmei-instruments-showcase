(() => {
  const cards = document.querySelectorAll('.series-card');
  if (!cards.length) return;
  const panel = document.createElement('dialog');
  panel.className = 'series-dialog';
  panel.setAttribute('aria-labelledby', 'seriesDialogTitle');
  panel.innerHTML = '<header class="series-dialog-header"><div><p class="catalog-meta" id="seriesDialogCount"></p><h2 id="seriesDialogTitle"></h2></div><button type="button" class="series-dialog-close" aria-label="Close model list" autofocus>×</button></header><div class="series-dialog-content"></div>';
  document.body.append(panel);
  const content = panel.querySelector('.series-dialog-content');
  let activeCard, trigger, list;
  function open(card, summary) {
    activeCard = card; trigger = summary;
    panel.querySelector('#seriesDialogTitle').textContent = card.querySelector('h2').textContent;
    panel.querySelector('#seriesDialogCount').textContent = card.querySelector('.catalog-meta').textContent;
    list = card.querySelector('.series-models');
    content.append(list);
    summary.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('series-panel-open');
    panel.showModal();
    content.scrollTop = 0;
  }
  panel.querySelector('.series-dialog-close').addEventListener('click', () => panel.close());
  panel.addEventListener('click', event => {
    if (event.target !== panel) return;
    const r = panel.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) panel.close();
  });
  panel.addEventListener('close', () => {
    if (list) activeCard.append(list);
    document.documentElement.classList.remove('series-panel-open');
    trigger?.setAttribute('aria-expanded', 'false');
    trigger?.focus({preventScroll:true});
  });
  cards.forEach(card => {
    const summary = card.querySelector('summary');
    summary.setAttribute('aria-haspopup', 'dialog');
    summary.setAttribute('aria-expanded', 'false');
    summary.addEventListener('click', event => { event.preventDefault(); open(card, summary); });
  });
})();
