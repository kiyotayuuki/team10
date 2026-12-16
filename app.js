const app = document.querySelector("#app");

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
        <span class="live-pill" id="entry-status-indicator"><span class="live-dot" aria-hidden="true"></span><span id="entry-status">自動入場 ON</span></span>
      </div>
      <div class="entry-main">
        <p class="label" id="entry-label">チケット提示は必要ありません</p>
        <h2 class="entry-title" id="entry-title"><span id="entry-title-lead">そのまま、</span><br /><span id="entry-title-highlight">入場ゲートへ。</span></h2>
        <p class="entry-caption" id="entry-caption">会場に着いたら、立ち止まらずに通るだけ。入場認証の準備ができています。</p>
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
          <strong class="crowd-status">スムーズ</strong>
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
  <dialog class="settings-dialog" id="entry-settings-dialog" aria-labelledby="settings-title" aria-describedby="settings-description">
    <div class="settings-header">
      <div>
        <p class="label">SMART ENTRY</p>
        <h2 id="settings-title">入場設定</h2>
      </div>
      <button class="dialog-close" id="settings-close" type="button" aria-label="閉じる">×</button>
    </div>
    <p class="settings-description" id="settings-description">自動入場を有効にすると、対応ゲートでチケットを提示せずに入場できます。</p>
    <label class="setting-toggle" for="auto-entry-toggle">
      <span>
        <strong>スマート自動入場</strong>
        <span class="setting-hint">この端末に設定を保存します</span>
      </span>
      <input id="auto-entry-toggle" type="checkbox" />
    </label>
    <p class="settings-error" id="settings-error" role="alert"></p>
    <div class="settings-actions">
      <button class="secondary-button" id="settings-cancel" type="button">キャンセル</button>
      <button class="primary-button" id="settings-save" type="button">設定を保存</button>
    </div>
  </dialog>
`;

const settingsButton = document.querySelector("#entry-settings");
const notice = document.querySelector("#notice");
const settingsDialog = document.querySelector("#entry-settings-dialog");
const settingsToggle = document.querySelector("#auto-entry-toggle");
const settingsError = document.querySelector("#settings-error");
const entryStatusIndicator = document.querySelector("#entry-status-indicator");
const entryStatus = document.querySelector("#entry-status");
const entryLabel = document.querySelector("#entry-label");
const entryTitleLead = document.querySelector("#entry-title-lead");
const entryTitleHighlight = document.querySelector("#entry-title-highlight");
const entryCaption = document.querySelector("#entry-caption");
let noticeTimeout;

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add("is-visible");
  window.clearTimeout(noticeTimeout);
  noticeTimeout = window.setTimeout(() => {
    notice.classList.remove("is-visible");
  }, 2800);
}

function updateEntryStatus(enabled) {
  entryStatusIndicator.classList.toggle("is-disabled", !enabled);
  entryStatus.textContent = `自動入場 ${enabled ? "ON" : "OFF"}`;
  entryLabel.textContent = enabled
    ? "チケット提示は必要ありません"
    : "自動入場は現在オフです";
  entryTitleLead.textContent = enabled ? "そのまま、" : "入場前に、";
  entryTitleHighlight.textContent = enabled ? "入場ゲートへ。" : "設定を確認。";
  entryCaption.textContent = enabled
    ? "会場に着いたら、立ち止まらずに通るだけ。入場認証の準備ができています。"
    : "スマート自動入場をオンにすると、対応ゲートでスムーズに入場できます。";
}

let autoEntryEnabled = true;
try {
  const savedSetting = window.localStorage.getItem("passage-auto-entry");
  if (savedSetting === "true" || savedSetting === "false") {
    autoEntryEnabled = savedSetting === "true";
  }
} catch {
  showNotice("保存済みの入場設定を読み込めません。自動入場 ON として表示しています。");
}

updateEntryStatus(autoEntryEnabled);

settingsButton.addEventListener("click", () => {
  settingsToggle.checked = autoEntryEnabled;
  settingsError.textContent = "";
  settingsDialog.showModal();
});

document.querySelector("#settings-close").addEventListener("click", () => {
  settingsDialog.close();
});

document.querySelector("#settings-cancel").addEventListener("click", () => {
  settingsDialog.close();
});

document.querySelector("#settings-save").addEventListener("click", () => {
  const requestedSetting = settingsToggle.checked;
  try {
    window.localStorage.setItem("passage-auto-entry", String(requestedSetting));
  } catch {
    settingsError.textContent = "設定を保存できませんでした。ブラウザーの保存領域を確認して、もう一度お試しください。";
    return;
  }

  autoEntryEnabled = requestedSetting;
  updateEntryStatus(autoEntryEnabled);
  settingsDialog.close();
  showNotice(autoEntryEnabled ? "スマート自動入場を有効にしました。" : "スマート自動入場をオフにしました。");
});
