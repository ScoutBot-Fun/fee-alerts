'use strict';

const PAGE = 'https://scoutbot.fun/fee-alerts/';
const INSTALL = 'install https://scoutbot.fun/fee-alerts/SKILL.md';

sbf.render('panes:guide', {
  type: 'stack', dir: 'col', gap: 3, children: [
    { type: 'text', value: 'Polymarket 手續費一變就傳 Telegram 給你', tier: 1, weight: 'medium' },
    { type: 'text', value: '例如算力市場的 taker 手續費降到 0。完全免費，跑在你自己的電腦上，只讀 Polymarket 公開 API。' },
    { type: 'divider' },
    { type: 'kv', items: [
      { k: '1', v: '在任一工作區的終端機打 claude' },
      { k: '2', v: '對它說：' + INSTALL },
      { k: '3', v: '照它的指示建一個 Telegram bot，貼上 token' }
    ] },
    { type: 'text', value: INSTALL, mono: true },
    { type: 'button', actionId: 'open', label: '看說明頁', variant: 'primary' }
  ]
});

sbf.onEvent(e => {
  if (e.slotKey === 'toolbar:open' || e.actionId === 'open') sbf.openUrl(PAGE);
});
