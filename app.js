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
      <div class="venue-map-card" aria-label="GREENROOM FESTIVAL 会場マップ">
        <div class="map-toolbar" role="group" aria-label="会場マップの表示切り替え">
          <button class="map-filter" type="button" data-map-filter="all" aria-pressed="true">すべて</button>
          <button class="map-filter" type="button" data-map-filter="food" aria-pressed="false">飲食・物販</button>
          <button class="map-filter" type="button" data-map-filter="facility" aria-pressed="false">施設・ゲート</button>
        </div>
        <div class="venue-map" id="venue-map" role="group" aria-label="会場案内図。場所のマーカーを選択してください">
          <svg class="venue-map-art" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">
            <path class="map-path" d="M-20 305 C85 300 107 222 190 229 S300 302 368 251 458 185 620 193" />
            <path class="map-path-center" d="M-20 305 C85 300 107 222 190 229 S300 302 368 251 458 185 620 193" />
            <path class="map-path" d="M286 -20 C273 72 317 111 298 181 S246 304 273 420" />
            <path class="map-path-center" d="M286 -20 C273 72 317 111 298 181 S246 304 273 420" />
            <path class="map-path" d="M55 92 C142 116 189 100 270 112 S416 123 560 78" />
            <path class="map-path-center" d="M55 92 C142 116 189 100 270 112 S416 123 560 78" />
            <path class="map-lawn" d="M42 132 Q84 111 134 135 L148 194 Q101 212 54 190Z" />
            <path class="map-lawn" d="M394 280 Q448 250 519 279 L535 338 Q466 361 404 336Z" />
            <path class="map-water" d="M0 0H114Q91 32 112 57T81 103H0Z" />
            <path class="map-building" d="M377 25h141v74H377z" />
            <path class="map-building-detail" d="M389 38h117v48H389zM401 25v74m25-74v74m25-74v74m25-74v74m25-74v74" />
            <path class="map-building" d="M382 119h52v40h-52zM443 119h48v40h-48zM500 119h40v40h-40z" />
            <path class="map-building-detail" d="M390 127h35v24h-35zM451 127h32v24h-32zM508 127h24v24h-24z" />
            <path class="map-building" d="M65 252h82v40H65zM74 260h64v24H74z" />
            <path class="map-building" d="M445 208h85v43h-85zM454 217h67v25h-67z" />
            <circle class="map-tree" cx="172" cy="158" r="13" /><circle class="map-tree" cx="199" cy="177" r="10" />
            <circle class="map-tree" cx="166" cy="193" r="9" /><circle class="map-tree" cx="498" cy="308" r="13" />
            <circle class="map-tree" cx="469" cy="322" r="10" /><circle class="map-tree" cx="524" cy="332" r="9" />
            <text class="map-label" x="395" y="58">MAIN STAGE</text>
            <text class="map-label-small" x="394" y="71">メインステージ</text>
            <text class="map-label" x="394" y="112">FOOD &amp; MARKET</text>
            <text class="map-label-small" x="73" y="277">INFORMATION</text>
            <text class="map-label-small" x="455" y="234">REST AREA</text>
            <text class="map-label-small" x="73" y="165">GREEN PARK</text>
            <text class="map-label-small" x="421" y="300">CHILL ZONE</text>
            <text class="map-label-small" x="20" y="35">WATERFRONT</text>
          </svg>
          <button class="map-pin" type="button" style="left:25%;top:75%" data-category="facility" data-kind="gate" data-icon="↗" data-title="北ゲート A" data-description="入場口はこちらです。チケット確認後、会場内へお進みください。" aria-label="北ゲート A" aria-pressed="false">↗</button>
          <button class="map-pin" type="button" style="left:69%;top:20%" data-category="facility" data-kind="facility" data-icon="♪" data-title="メインステージ" data-description="ライブパフォーマンス会場です。ステージ前は混雑する場合があります。" aria-label="メインステージ" aria-pressed="false">♪</button>
          <button class="map-pin" type="button" style="left:69%;top:38%" data-category="food" data-kind="food" data-icon="食" data-title="フードエリア" data-description="フード・ドリンクの出店が並ぶエリアです。営業状況は会場スタッフにご確認ください。" aria-label="フードエリア" aria-pressed="false">食</button>
          <button class="map-pin" type="button" style="left:79%;top:38%" data-category="food" data-kind="food" data-icon="買" data-title="マーケット" data-description="イベントグッズやアート作品を販売するマーケットエリアです。" aria-label="マーケット" aria-pressed="false">買</button>
          <button class="map-pin" type="button" style="left:18%;top:69%" data-category="facility" data-kind="facility" data-icon="i" data-title="インフォメーション" data-description="会場案内や落とし物など、お困りの際はこちらへお越しください。" aria-label="インフォメーション" aria-pressed="false">i</button>
          <button class="map-pin" type="button" style="left:80%;top:56%" data-category="facility" data-kind="facility" data-icon="休" data-title="休憩エリア" data-description="ステージから離れてゆっくり休めるエリアです。" aria-label="休憩エリア" aria-pressed="false">休</button>
          <button class="map-pin" type="button" style="left:49%;top:54%" data-category="facility" data-kind="facility" data-icon="WC" data-title="お手洗い" data-description="会場中央の通路沿いにあります。案内表示に沿ってお進みください。" aria-label="お手洗い" aria-pressed="false">WC</button>
          <button class="map-pin" type="button" style="left:84%;top:79%" data-category="facility" data-kind="facility" data-icon="●" data-title="チルアウトエリア" data-description="緑に囲まれた休憩スペースです。混雑時は譲り合ってご利用ください。" aria-label="チルアウトエリア" aria-pressed="false">●</button>
          <div class="map-compass" aria-label="北"><span>N</span>↑</div>
        </div>
        <div class="map-details" id="map-details" aria-live="polite">
          <span class="map-details-icon" id="map-details-icon" aria-hidden="true">⌖</span>
          <div><h3 id="map-details-title">マップ上の場所を選択</h3><p id="map-details-description">マーカーをタップすると、場所の案内が表示されます。</p></div>
        </div>
        <p class="map-hint">※ 会場内の配置を示す案内図です。現地の案内表示もあわせてご確認ください。</p>
      </div>
    </section>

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
    <a class="desktop-nav-brand" href="#" aria-label="PASSAGE ホーム">
      <span class="brand-mark" aria-hidden="true">P</span><span>PASSAGE<small>EVENT GUIDE</small></span>
    </a>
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
    <div class="desktop-venue">
      <strong>GREENROOM FESTIVAL</strong>
      <span>横浜赤レンガ倉庫</span>
      <span class="desktop-venue-state"><i></i>イベント開催中</span>
    </div>
  </nav>
  </main>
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
const ticketButton = document.querySelector("#show-ticket");
const ticketDialog = document.querySelector("#ticket-dialog");
const ticketCode = document.querySelector("#ticket-code");
const ticketCacheStatus = document.querySelector("#ticket-cache-status");
const closeTicketButton = document.querySelector("#close-ticket");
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
const mapDetailsTitle = document.querySelector("#map-details-title");
const mapDetailsDescription = document.querySelector("#map-details-description");
const mapDetailsIcon = document.querySelector("#map-details-icon");

document.querySelectorAll(".map-filter").forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.mapFilter;
    const selectedPin = mapPins.find((pin) => pin.getAttribute("aria-pressed") === "true");
    document.querySelectorAll(".map-filter").forEach((button) => {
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
