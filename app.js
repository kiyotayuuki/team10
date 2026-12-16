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

    <section class="section" aria-labelledby="attendee-status-heading">
      <div class="section-heading">
        <h2 id="attendee-status-heading">来場者ステータス</h2>
        <span class="status-progress" id="status-progress">STEP 2 / 4</span>
      </div>
      <article class="status-card">
        <div class="status-current">
          <div>
            <p class="label">現在の状態</p>
            <strong class="status-chip" id="attendee-status" aria-live="polite"></strong>
          </div>
          <p class="status-description" id="status-description"></p>
        </div>
        <ol class="status-steps" id="status-steps" aria-label="来場ステータスの進行状況">
          <li data-status="unverified">未確認</li>
          <li data-status="waiting">入場待ち</li>
          <li data-status="entered">入場済み</li>
          <li data-status="exited">退場済み</li>
        </ol>
        <div class="status-controls">
          <label for="status-select">状態を更新</label>
          <div class="status-update-row">
            <select id="status-select">
              <option value="unverified">未確認</option>
              <option value="waiting">入場待ち</option>
              <option value="entered">入場済み</option>
              <option value="exited">退場済み</option>
            </select>
            <button class="status-save-button" id="status-save" type="button">保存</button>
          </div>
          <p class="status-error" id="status-error" role="alert"></p>
        </div>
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
`;

const settingsButton = document.querySelector("#entry-settings");
const notice = document.querySelector("#notice");
const attendeeStatus = document.querySelector("#attendee-status");
const statusDescription = document.querySelector("#status-description");
const statusProgress = document.querySelector("#status-progress");
const statusSelect = document.querySelector("#status-select");
const statusError = document.querySelector("#status-error");
const statusSteps = [...document.querySelectorAll("#status-steps li")];
const attendeeStatuses = [
  { value: "unverified", label: "未確認", description: "入場前の確認が完了していません。" },
  { value: "waiting", label: "入場待ち", description: "入場準備ができています。ゲートへお進みください。" },
  { value: "entered", label: "入場済み", description: "会場への入場が完了しています。" },
  { value: "exited", label: "退場済み", description: "会場を退出した状態です。" },
];
let noticeTimeout;

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add("is-visible");
  window.clearTimeout(noticeTimeout);
  noticeTimeout = window.setTimeout(() => {
    notice.classList.remove("is-visible");
  }, 2800);
}

settingsButton.addEventListener("click", () => {
  showNotice("自動入場は有効です。本人確認も完了しています。");
});

let currentAttendeeStatus = "waiting";
try {
  const savedStatus = window.localStorage.getItem("passage-attendee-status");
  if (attendeeStatuses.some((status) => status.value === savedStatus)) {
    currentAttendeeStatus = savedStatus;
  }
} catch {
  showNotice("保存済みの来場者ステータスを読み込めません。入場待ちとして表示しています。");
}

function renderAttendeeStatus() {
  const currentIndex = attendeeStatuses.findIndex((status) => status.value === currentAttendeeStatus);
  const status = attendeeStatuses[currentIndex];
  attendeeStatus.textContent = status.label;
  attendeeStatus.className = `status-chip status-${status.value}`;
  statusDescription.textContent = status.description;
  statusProgress.textContent = `STEP ${currentIndex + 1} / ${attendeeStatuses.length}`;
  statusSelect.value = status.value;
  statusSteps.forEach((step, index) => {
    step.classList.toggle("is-complete", index < currentIndex);
    step.classList.toggle("is-current", index === currentIndex);
  });
}

renderAttendeeStatus();

document.querySelector("#status-save").addEventListener("click", () => {
  const requestedStatus = statusSelect.value;
  if (!attendeeStatuses.some((status) => status.value === requestedStatus)) {
    statusError.textContent = "有効なステータスを選択してください。";
    return;
  }

  try {
    window.localStorage.setItem("passage-attendee-status", requestedStatus);
  } catch {
    statusError.textContent = "ステータスを保存できませんでした。ブラウザーの保存領域を確認してください。";
    return;
  }

  currentAttendeeStatus = requestedStatus;
  statusError.textContent = "";
  renderAttendeeStatus();
  showNotice(`来場者ステータスを「${attendeeStatuses.find((status) => status.value === requestedStatus).label}」に更新しました。`);
});
