const app = document.querySelector("#app");
const store = window.PassageStore;
const escapeHtml = store.escapeHtml;
const stallStatusLabels = {
  open: "営業中",
  preparing: "準備中",
  break: "休憩中",
  closed: "本日終了",
};
const visitorStatusLabels = {
  unverified: "未確認",
  waiting: "入場待ち",
  entered: "入場済み",
  exited: "退場済み",
};
const visitorStatusDescriptions = {
  unverified: "入場前の確認が完了していません。",
  waiting: "入場準備ができています。ゲートへお進みください。",
  entered: "会場への入場が完了しています。",
  exited: "会場を退出した状態です。",
};
const crowdStatusLabels = {
  smooth: "スムーズ",
  moderate: "やや混雑",
  crowded: "混雑",
};
let venueData;
let dataLoadError = "";
try {
  venueData = store.load();
} catch {
  venueData = store.createDefaults();
  dataLoadError = "保存データを読み込めません。ブラウザーの保存領域を確認してください。";
}

app.innerHTML = `
  <main class="app">
    <header class="topbar">
      <a class="brand" href="#" aria-label="PASSAGE ホーム">
        <span class="brand-mark" aria-hidden="true">P</span> PASSAGE
      </a>
      <button class="icon-button" type="button" aria-label="お知らせ">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M10 21h4" />
        </svg>
      </button>
    </header>

    <section class="welcome" aria-labelledby="welcome-title">
      <div>
        <p class="eyebrow">SATURDAY, OCT 18</p>
        <h1 id="welcome-title">こんにちは、葵さん</h1>
      </div>
      <div class="avatar" aria-label="葵さん">葵</div>
    </section>

    <section class="entry-card" aria-labelledby="entry-title">
      <div class="entry-topline">
        <span class="label">YOUR SMART ENTRY</span>
        <span class="live-pill"><span class="live-dot" aria-hidden="true"></span>自動入場 ON</span>
      </div>
      <div class="entry-main">
        <p class="label">チケット提示は必要ありません</p>
        <h2 class="entry-title" id="entry-title">そのまま、<br /><span>入場ゲートへ。</span></h2>
        <p class="entry-caption">会場に着いたら、立ち止まらずに通るだけ。入場認証の準備ができています。</p>
      </div>
      <div class="entry-footer">
        <span class="verified">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="m5 12 4 4L19 6" />
            <circle cx="12" cy="12" r="10" />
          </svg>
          本人確認済み
        </span>
        <button class="text-button" id="entry-settings" type="button">入場設定を見る →</button>
      </div>
    </section>

    <section class="section" aria-labelledby="visitor-status-heading">
      <div class="section-heading">
        <h2 id="visitor-status-heading">あなたの来場ステータス</h2>
      </div>
      <article class="visitor-status-card" id="visitor-status-card">
        <div>
          <p class="label">現在の状態</p>
          <strong id="visitor-status" class="visitor-status-chip"></strong>
        </div>
        <p id="visitor-status-description"></p>
      </article>
    </section>

    <section class="section" aria-labelledby="event-heading">
      <div class="section-heading">
        <h2 id="event-heading">今日のイベント</h2>
        <a class="subtle-link" href="#event-details">詳細を見る →</a>
      </div>
      <article class="event-card" id="event-details">
        <div class="event-row">
          <div class="event-date" aria-label="10月18日"><span>OCT</span><span>18</span></div>
          <div class="event-info">
            <h3>GREENROOM FESTIVAL</h3>
            <p>音楽とアートを楽しむ一日</p>
          </div>
          <span class="chevron" aria-hidden="true">›</span>
        </div>
        <div class="divider"></div>
        <div class="event-meta">
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
            開場 10:00
          </span>
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            横浜赤レンガ倉庫
          </span>
        </div>
      </article>
    </section>

    <section class="section" aria-labelledby="stall-heading">
      <div class="section-heading">
        <h2 id="stall-heading">模擬店の営業状況</h2>
        <span class="live-pill"><span class="live-dot" aria-hidden="true"></span>リアルタイム</span>
      </div>
      <p class="stall-intro">営業状況は更新と同時に反映されます。</p>
      <div class="stall-list">
        ${venueData.stalls.length ? venueData.stalls.map((stall) => `
          <article class="stall-card" data-stall-id="${escapeHtml(stall.id)}">
            <div class="stall-heading">
              <div>
                <span class="stall-category">${escapeHtml(stall.category)}</span>
                <h3>${escapeHtml(stall.name)}</h3>
              </div>
              <strong class="stall-badge status-${stall.status}" data-stall-status>${stallStatusLabels[stall.status]}</strong>
            </div>
            <p class="stall-updated">${stall.updatedAt ? `更新: ${formatUpdatedAt(stall.updatedAt)}` : "更新: 初期登録"}</p>
            ${stall.menus.length ? `
              <ul class="customer-menu-list">
                ${stall.menus.map((menu) => `<li><span><span class="menu-tag">${escapeHtml(menu.category)}</span>${escapeHtml(menu.name)}</span><strong>${Number(menu.price).toLocaleString("ja-JP")}円</strong></li>`).join("")}
              </ul>
            ` : '<p class="no-menu">現在、登録メニューはありません。</p>'}
          </article>
        `).join("") : '<p class="empty-stalls">現在、営業中の模擬店情報はありません。</p>'}
      </div>
      <p class="stall-admin-link"><a href="./admin.html">管理者ページ →</a></p>
    </section>

    <section class="section" aria-labelledby="guide-heading">
      <div class="section-heading">
        <h2 id="guide-heading">会場ガイド</h2>
        <a class="subtle-link" href="#guide-heading">マップを見る →</a>
      </div>
      <div class="info-grid">
        <article class="info-card">
          <span class="info-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M3 20h18M5 20V8l7-4 7 4v12M9 20v-6h6v6" />
            </svg>
          </span>
          <p>入場ゲート</p>
          <strong>北ゲート A</strong>
        </article>
        <article class="info-card">
          <span class="info-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M3 18h2l2-7h10l2 7h2M5 18v2m14-2v2M7 11l1-4h8l1 4M8 15h.01M16 15h.01" />
            </svg>
          </span>
          <p>現在の混雑状況</p>
          <strong class="crowd-status" id="crowd-status">${crowdStatusLabels[venueData.crowdStatus]}</strong>
        </article>
      </div>
    </section>
  </main>

  <nav class="nav" aria-label="メインナビゲーション">
    <a href="#" aria-current="page">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
        <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1Z" />
      </svg>ホーム
    </a>
    <a href="#event-details">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </svg>イベント
    </a>
    <a href="#guide-heading">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
        <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z" />
        <path d="M9 3v15m6-12v15" />
      </svg>マップ
    </a>
    <a href="#welcome-title">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>マイページ
    </a>
  </nav>
  <div class="notice" id="notice" role="status" aria-live="polite"></div>
`;

const settingsButton = document.querySelector("#entry-settings");
const notice = document.querySelector("#notice");
let noticeTimeout;

if (settingsButton) {
  settingsButton.addEventListener("click", () => {
    showNotice("自動入場は有効です。本人確認も完了しています。");
  });
}

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add("is-visible");
  window.clearTimeout(noticeTimeout);
  noticeTimeout = window.setTimeout(() => {
    notice.classList.remove("is-visible");
  }, 2800);
}

function formatUpdatedAt(timestamp) {
  if (!timestamp) {
    return "初期登録";
  }
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) {
    return "時刻不明";
  }
  return new Intl.DateTimeFormat("ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

function renderVenueData(data) {
  venueData = data;
  const stallList = document.querySelector(".stall-list");
  stallList.innerHTML = data.stalls.length ? data.stalls.map((stall) => `
    <article class="stall-card" data-stall-id="${escapeHtml(stall.id)}">
      <div class="stall-heading">
        <div><span class="stall-category">${escapeHtml(stall.category)}</span><h3>${escapeHtml(stall.name)}</h3></div>
        <strong class="stall-badge status-${stall.status}" data-stall-status>${stallStatusLabels[stall.status]}</strong>
      </div>
      <p class="stall-updated">${stall.updatedAt ? `更新: ${formatUpdatedAt(stall.updatedAt)}` : "更新: 初期登録"}</p>
      ${stall.menus.length ? `<ul class="customer-menu-list">${stall.menus.map((menu) => `<li><span><span class="menu-tag">${escapeHtml(menu.category)}</span>${escapeHtml(menu.name)}</span><strong>${Number(menu.price).toLocaleString("ja-JP")}円</strong></li>`).join("")}</ul>` : '<p class="no-menu">現在、登録メニューはありません。</p>'}
    </article>
  `).join("") : '<p class="empty-stalls">現在、模擬店情報はありません。</p>';

  const visitor = data.visitors.find((item) => item.id === "visitor-aoi");
  const visitorCard = document.querySelector("#visitor-status-card");
  if (visitor) {
    document.querySelector("#visitor-status").textContent = visitorStatusLabels[visitor.status];
    document.querySelector("#visitor-status").className = `visitor-status-chip visitor-${visitor.status}`;
    document.querySelector("#visitor-status-description").textContent = visitorStatusDescriptions[visitor.status];
    visitorCard.hidden = false;
  } else {
    visitorCard.hidden = true;
  }

  document.querySelector("#crowd-status").textContent = crowdStatusLabels[data.crowdStatus];
}

renderVenueData(venueData);
if (dataLoadError) {
  showNotice(dataLoadError);
}
store.subscribe(renderVenueData);
