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
        <button class="ticket-button" id="show-ticket" type="button">電波が悪いときのチケットを表示 <span aria-hidden="true">→</span></button>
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

  <dialog class="ticket-dialog" id="ticket-dialog" aria-labelledby="ticket-dialog-title">
    <div class="ticket-dialog-header">
      <div>
        <p class="label">OFFLINE TICKET</p>
        <h2 id="ticket-dialog-title">入場チケット</h2>
      </div>
      <button class="ticket-close" id="close-ticket" type="button" aria-label="チケットを閉じる">×</button>
    </div>
    <div class="ticket-details">
      <p class="ticket-event">GREENROOM FESTIVAL</p>
      <p class="ticket-date">10月18日（土）・開場 10:00</p>
      <div class="ticket-code-label">この端末に保存されたチケットコード</div>
      <code class="ticket-code" id="ticket-code"></code>
      <p class="ticket-cache-status" id="ticket-cache-status" role="status"></p>
    </div>
    <p class="ticket-demo-note">デモ表示です。実際の入場認証には利用できません。</p>
  </dialog>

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
const ticketButton = document.querySelector("#show-ticket");
const ticketDialog = document.querySelector("#ticket-dialog");
const ticketCode = document.querySelector("#ticket-code");
const ticketCacheStatus = document.querySelector("#ticket-cache-status");
const closeTicketButton = document.querySelector("#close-ticket");
const notice = document.querySelector("#notice");
let noticeTimeout;

const ticketStorageKey = "passage.offline-ticket";
let offlineTicket;
let ticketSaved = false;

try {
  const savedTicket = localStorage.getItem(ticketStorageKey);
  if (savedTicket) {
    try {
      const parsedTicket = JSON.parse(savedTicket);
      if (typeof parsedTicket.code === "string" && parsedTicket.code.startsWith("PG-DEMO-")) {
        offlineTicket = parsedTicket;
        ticketSaved = true;
      }
    } catch (error) {
      console.warn("The saved offline ticket could not be read and will be replaced.", error);
    }
  }
  if (!offlineTicket) {
    const randomPart = window.crypto && typeof window.crypto.randomUUID === "function"
      ? window.crypto.randomUUID().replace(/-/g, "").slice(0, 12).toUpperCase()
      : Math.random().toString(36).slice(2, 14).toUpperCase();
    offlineTicket = { code: `PG-DEMO-${randomPart}` };
    localStorage.setItem(ticketStorageKey, JSON.stringify(offlineTicket));
    ticketSaved = true;
  }
} catch (error) {
  offlineTicket = { code: "PG-DEMO-NOT-SAVED" };
  console.error("Could not save the offline ticket on this device.", error);
}

ticketCode.textContent = offlineTicket.code;
ticketCacheStatus.textContent = ticketSaved
  ? "このチケットはこの端末に保存されています。"
  : "端末への保存に失敗しました。オンライン接続中に再読み込みしてください。";

ticketButton.addEventListener("click", () => {
  ticketDialog.showModal();
});

closeTicketButton.addEventListener("click", () => {
  ticketDialog.close();
});

ticketDialog.addEventListener("click", (event) => {
  if (event.target === ticketDialog) ticketDialog.close();
});

settingsButton.addEventListener("click", () => {
  notice.textContent = "自動入場は有効です。本人確認も完了しています。";
  notice.classList.add("is-visible");
  window.clearTimeout(noticeTimeout);
  noticeTimeout = window.setTimeout(() => {
    notice.classList.remove("is-visible");
  }, 2800);
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Could not enable offline app support.", error);
      notice.textContent = "オフライン表示の準備に失敗しました。オンライン接続を確認してください。";
      notice.classList.add("is-visible");
    });
  });
}

const mapPins = [...document.querySelectorAll(".map-pin")];
const mapFilters = [...document.querySelectorAll(".map-filter")];
const mapDetailsTitle = document.querySelector("#map-details-title");
const mapDetailsDescription = document.querySelector("#map-details-description");
const mapDetailsIcon = document.querySelector("#map-details-icon");

mapFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.mapFilter;
    const selectedPin = mapPins.find((pin) => pin.getAttribute("aria-pressed") === "true");
    mapFilters.forEach((button) => {
      button.setAttribute("aria-pressed", String(button === filter));
    });
    mapPins.forEach((pin) => {
      pin.hidden = category !== "all" && pin.dataset.category !== category;
      if (pin.hidden) pin.setAttribute("aria-pressed", "false");
    });

    if (selectedPin?.hidden) {
      mapDetailsTitle.textContent = "マップ上の場所を選択";
      mapDetailsDescription.textContent = "マーカーをタップすると、場所の案内が表示されます。";
      mapDetailsIcon.textContent = "⌖";
    }
  });
});

mapPins.forEach((pin) => {
  pin.addEventListener("click", () => {
    mapPins.forEach((item) => item.setAttribute("aria-pressed", String(item === pin)));
    mapDetailsIcon.textContent = pin.dataset.icon;
    mapDetailsTitle.textContent = pin.dataset.title;
    mapDetailsDescription.textContent = pin.dataset.description;
  });
});
