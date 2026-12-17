let currentUser = null;
try {
  currentUser = window.PassageAuth.getCurrentUser();
} catch (error) {
  console.error("ログイン状態を確認できませんでした。", error);
}
if (!currentUser) window.location.replace("./auth.html");
let signedInUser = currentUser || { name: "ゲスト", ticketId: null };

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
        <h1 id="welcome-title"></h1>
      </div>
      <div class="avatar"></div>
    </section>

    <section class="entry-card" aria-labelledby="entry-title">
      <div class="entry-topline">
        <span class="label">YOUR SMART ENTRY</span>
        <span class="live-pill"><span class="live-dot" aria-hidden="true"></span><span id="ticket-link-status">チケット未登録</span></span>
      </div>
      <div class="entry-main">
        <p class="label">ログイン中のアカウント</p>
        <h2 class="entry-title" id="entry-title">チケットを登録して、<br /><span>来場状況を確認。</span></h2>
        <p class="entry-caption">チケットIDはログイン後に登録できます。登録すると、管理者が更新した来場状況を確認できます。</p>
      </div>
      <div class="entry-footer">
        <span class="verified">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="m5 12 4 4L19 6" />
            <circle cx="12" cy="12" r="10" />
          </svg>
          ログイン中
        </span>
        <button class="text-button" id="entry-settings" type="button">入場設定を見る →</button>
      </div>
    </section>

    <section class="section" aria-labelledby="event-heading">
      <div class="section-heading">
        <h2 id="event-heading">今日のイベント</h2>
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
      <details class="other-events-disclosure">
        <summary>ほかのイベントを見る</summary>
        <div class="other-event-list">
          <article class="event-card other-event-card" aria-labelledby="moonlight-event-title">
            <div class="event-row">
              <div class="event-date" aria-label="10月25日"><span>OCT</span><span>25</span></div>
              <div class="event-info">
                <h3 id="moonlight-event-title">MOONLIGHT ART WALK</h3>
                <p>光と音のアートを楽しむ夜のイベント</p>
              </div>
            </div>
            <div class="divider"></div>
            <div class="event-meta">
              <span>開場 16:00</span>
              <span>シーサイド・アートパーク</span>
            </div>
          </article>
          <article class="event-card other-event-card" aria-labelledby="green-picnic-event-title">
            <div class="event-row">
              <div class="event-date" aria-label="11月2日"><span>NOV</span><span>02</span></div>
              <div class="event-info">
                <h3 id="green-picnic-event-title">GREEN PICNIC MARKET</h3>
                <p>音楽やフードを楽しむ緑のピクニック</p>
              </div>
            </div>
            <div class="divider"></div>
            <div class="event-meta">
              <span>開場 11:00</span>
              <span>みなと緑地</span>
            </div>
          </article>
        </div>
      </details>
    </section>

    <section class="section" aria-labelledby="guide-heading">
      <div class="section-heading">
        <h2 id="guide-heading">会場ガイド</h2>
        <a class="subtle-link" href="#venue-map">マップを見る →</a>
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
    <section class="section map-section" id="venue-map" aria-labelledby="venue-map-heading">
      <div class="section-heading">
        <h2 id="venue-map-heading">デジタル会場マップ</h2>
        <span class="map-label">会場案内</span>
      </div>
      <article class="event-card map-card">
        <svg class="venue-map-graphic" viewBox="0 0 500 390" role="img" aria-labelledby="venue-map-title venue-map-description">
          <title id="venue-map-title">PASSAGE フェスティバル会場案内図</title>
          <desc id="venue-map-description">北ゲート、ステージ、案内所、イベント広場、模擬店エリア、救護室、トイレ、南ゲートの位置を示す架空の会場マップです。</desc>
          <rect x="7" y="7" width="486" height="376" rx="26" fill="#162019" stroke="#354638" stroke-width="2" />
          <text x="250" y="22" class="map-north-label" text-anchor="middle">N ↑</text>
          <path d="M250 64V350M28 185H472M250 278V293" fill="none" stroke="#344638" stroke-width="18" stroke-linecap="round" />
          <path d="M250 64V350M28 185H472M250 278V293" fill="none" stroke="#71806f" stroke-width="2" stroke-dasharray="5 8" stroke-linecap="round" />
          <rect x="188" y="28" width="124" height="36" rx="12" fill="#b7f36b" />
          <text x="250" y="51" class="map-gate-label" text-anchor="middle">北ゲート A</text>
          <rect x="24" y="78" width="185" height="88" rx="16" fill="#25352b" stroke="#405643" />
          <text x="116" y="116" class="map-zone-label" text-anchor="middle">MAIN STAGE</text>
          <text x="116" y="141" class="map-zone-sub" text-anchor="middle">メインステージ</text>
          <circle cx="116" cy="96" r="5" fill="#b7f36b" />
          <rect x="291" y="78" width="185" height="88" rx="16" fill="#25352b" stroke="#405643" />
          <text x="383" y="116" class="map-zone-label" text-anchor="middle">INFO</text>
          <text x="383" y="141" class="map-zone-sub" text-anchor="middle">総合案内</text>
          <circle cx="383" cy="96" r="5" fill="#86c8f2" />
          <rect x="24" y="202" width="185" height="76" rx="16" fill="#24372b" stroke="#405643" />
          <text x="116" y="233" class="map-zone-label" text-anchor="middle">LAWN</text>
          <text x="116" y="256" class="map-zone-sub" text-anchor="middle">芝生エリア</text>
          <rect x="291" y="202" width="185" height="76" rx="16" fill="#2b3428" stroke="#7d7045" />
          <text x="383" y="233" class="map-zone-label" text-anchor="middle">PLAZA</text>
          <text x="383" y="256" class="map-zone-sub" text-anchor="middle">イベント広場</text>
          <rect x="24" y="293" width="116" height="52" rx="14" fill="#25352b" stroke="#405643" />
          <text x="82" y="324" class="map-zone-sub" text-anchor="middle">救護室</text>
          <rect x="154" y="293" width="192" height="52" rx="14" fill="#282f25" stroke="#7d7045" />
          <text x="250" y="311" class="map-stall-label" text-anchor="middle">FOOD &amp; MARKET</text>
          <circle cx="208" cy="330" r="4" fill="#b7f36b" />
          <circle cx="250" cy="330" r="4" fill="#b7f36b" />
          <circle cx="292" cy="330" r="4" fill="#b7f36b" />
          <text x="250" y="341" class="map-stall-label" text-anchor="middle">模擬店エリア</text>
          <rect x="360" y="293" width="116" height="52" rx="14" fill="#25352b" stroke="#405643" />
          <text x="418" y="324" class="map-zone-sub" text-anchor="middle">トイレ</text>
          <rect x="188" y="350" width="124" height="27" rx="10" fill="#344638" />
          <text x="250" y="368" class="map-gate-small" text-anchor="middle">南ゲート / EXIT</text>
        </svg>
        <div class="map-status-row">
          <span>現在の会場状況</span>
          <strong id="map-crowd-status">スムーズ</strong>
        </div>
      </article>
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
    <a href="#venue-map">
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

const main = document.querySelector("main.app");
main.insertAdjacentHTML("beforeend", `
  <section class="section" aria-labelledby="operating-heading">
    <div class="section-heading">
      <h2 id="operating-heading">営業状況</h2>
      <span class="live-pill" id="operating-status"></span>
    </div>
    <article class="event-card">
      <p class="operating-hours" id="operating-hours"></p>
      <p class="entry-caption">会場の営業状況は管理者ページから更新されます。</p>
    </article>
  </section>
  <section class="section" aria-labelledby="crowd-heading">
    <div class="section-heading">
      <h2 id="crowd-heading">リアルタイム混雑案内</h2>
      <span class="crowd-live-indicator"><span aria-hidden="true"></span>LIVE</span>
    </div>
    <article class="event-card crowd-guidance" id="crowd-guidance" aria-live="polite">
      <div class="crowd-guidance-top">
        <div>
          <p class="label">会場の混雑状況</p>
          <h3 id="crowd-guidance-level"></h3>
        </div>
        <p class="crowd-wait"><strong id="crowd-wait-minutes"></strong><span>待ち時間目安</span></p>
      </div>
      <p class="crowd-guidance-message" id="crowd-guidance-message" role="status"></p>
      <p class="crowd-updated" id="crowd-updated-at"></p>
      <p class="crowd-disclaimer">管理者が更新した情報です。待ち時間は目安として、現地スタッフの案内に従ってください。</p>
    </article>
  </section>
  <section class="section" aria-labelledby="vendors-heading">
    <div class="section-heading">
      <h2 id="vendors-heading">模擬店・メニュー</h2>
    </div>
    <div id="vendor-list" class="vendor-list"></div>
  </section>
  <section class="section" aria-labelledby="visitor-status-heading">
    <div class="section-heading">
      <h2 id="visitor-status-heading">来場ステータス</h2>
    </div>
    <form id="visitor-lookup" class="visitor-lookup">
      <label for="ticket-id">チケットID</label>
      <div class="visitor-lookup-row">
        <input id="ticket-id" name="ticketId" placeholder="例：GRF-2026-0001" autocomplete="off" required />
        <button id="visitor-lookup-submit" type="submit">登録・確認</button>
      </div>
      <p class="visitor-lookup-help">管理者登録済みのチケットIDを入力してください。登録後はアカウントに紐付きます。</p>
    </form>
    <p id="visitor-result" class="entry-caption" role="status" aria-live="polite"></p>
  </section>
`);

const adminLink = document.createElement("a");
adminLink.href = "./admin.html";
adminLink.className = "subtle-link";
adminLink.textContent = "管理ページ";
const logoutButton = document.createElement("button");
logoutButton.type = "button";
logoutButton.className = "logout-button";
logoutButton.textContent = "ログアウト";
const topbarActions = document.createElement("div");
topbarActions.className = "topbar-actions";
const notificationButton = document.querySelector(".topbar .icon-button");
notificationButton.replaceWith(topbarActions);
topbarActions.append(notificationButton, adminLink, logoutButton);
logoutButton.addEventListener("click", () => {
  window.PassageAuth.logout();
  window.location.replace("./auth.html");
});

document.querySelector("#welcome-title").textContent = `こんにちは、${signedInUser.name}さん`;
const avatar = document.querySelector(".avatar");
avatar.textContent = signedInUser.name.slice(0, 1);
avatar.setAttribute("aria-label", `${signedInUser.name}さん`);

const navLinks = [...document.querySelectorAll(".nav a")];
function updateActiveNavigation() {
  const currentHash = window.location.hash || "#";
  const activeLink = navLinks.find((link) => link.getAttribute("href") === currentHash) || navLinks[0];
  navLinks.forEach((link) => {
    if (link === activeLink) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("hashchange", updateActiveNavigation);
updateActiveNavigation();

function renderVenue(data) {
  const status = document.querySelector("#operating-status");
  status.textContent = data.venue.status;
  document.querySelector("#operating-hours").textContent =
    `営業時間 ${data.venue.openTime}〜${data.venue.closeTime} ・ 会場の混雑状況：${data.venue.crowd}`;
  document.querySelector(".crowd-status").textContent = data.venue.crowd;
  const crowdMessages = {
    "スムーズ": "混雑は少なめです。通常どおりお進みください。",
    "やや混雑": "ゲート周辺が混み始めています。時間に余裕を持ち、スタッフの案内に沿ってお進みください。",
    "混雑": "入場に時間がかかる場合があります。列の最後尾からお並びください。",
    "入場制限中": "現在、入場を制限しています。入場再開や待機場所は現地スタッフの案内に従ってください。"
  };
  const crowdCard = document.querySelector("#crowd-guidance");
  crowdCard.dataset.level = Object.prototype.hasOwnProperty.call(crowdMessages, data.venue.crowd)
    ? data.venue.crowd
    : "unknown";
  document.querySelector("#crowd-guidance-level").textContent = data.venue.crowd || "未設定";
  document.querySelector("#crowd-wait-minutes").textContent =
    `${Math.round(Number(data.venue.waitMinutes) || 0)}分`;
  document.querySelector("#crowd-guidance-message").textContent =
    crowdMessages[data.venue.crowd] || "混雑状況は現在確認できません。現地スタッフにご確認ください。";
  document.querySelector("#map-crowd-status").textContent = data.venue.crowd || "未設定";
  const crowdUpdatedAt = data.venue.crowdUpdatedAt && new Date(data.venue.crowdUpdatedAt);
  document.querySelector("#crowd-updated-at").textContent =
    crowdUpdatedAt && !Number.isNaN(crowdUpdatedAt.getTime())
      ? `最終更新：${new Intl.DateTimeFormat("ja-JP", { hour: "2-digit", minute: "2-digit" }).format(crowdUpdatedAt)}`
      : "最終更新：記録なし";
  const ticketInput = document.querySelector("#ticket-id");
  ticketInput.value = signedInUser.ticketId || "";
  document.querySelector("#ticket-link-status").textContent =
    signedInUser.ticketId ? "チケット登録済み" : "チケット未登録";
  const currentVisitor = data.visitors.find((visitor) => visitor.id === signedInUser.ticketId);
  document.querySelector("#visitor-result").textContent = currentVisitor
    ? `${currentVisitor.name} さんの状態：${currentVisitor.status}`
    : signedInUser.ticketId
      ? "登録チケット情報が見つかりません。管理者にお問い合わせください。"
      : "チケットIDを入力して登録してください。";

  const vendorList = document.querySelector("#vendor-list");
  vendorList.replaceChildren();
  data.vendors.forEach((vendor) => {
    const card = document.createElement("article");
    card.className = "event-card vendor-card";
    const title = document.createElement("div");
    title.className = "section-heading";
    const name = document.createElement("h3");
    name.textContent = vendor.name;
    const vendorStatus = document.createElement("span");
    vendorStatus.className = "label";
    vendorStatus.textContent = vendor.status;
    title.append(name, vendorStatus);
    const category = document.createElement("p");
    category.className = "entry-caption";
    category.textContent = vendor.category;
    const menuList = document.createElement("ul");
    menuList.className = "menu-list";
    vendor.menus.forEach((menu) => {
      const item = document.createElement("li");
      item.textContent = `${menu.name} ・ ${menu.price.toLocaleString()}円 ・ ${menu.available ? "販売中" : "売り切れ"}`;
      menuList.append(item);
    });
    card.append(title, category, menuList);
    vendorList.append(card);
  });

}

document.querySelector("#visitor-lookup").addEventListener("submit", (event) => {
  event.preventDefault();
  const ticketId = document.querySelector("#ticket-id").value.trim();
  const visitorResult = document.querySelector("#visitor-result");
  try {
    signedInUser = window.PassageAuth.linkTicket(ticketId);
    const visitor = window.PassageStore.getData().visitors.find((entry) => entry.id === signedInUser.ticketId);
    visitorResult.textContent = visitor
      ? `${visitor.name} さんの状態：${visitor.status}`
      : "登録チケット情報が見つかりません。管理者にお問い合わせください。";
    renderVenue(window.PassageStore.getData());
  } catch (error) {
    visitorResult.textContent = error instanceof Error
      ? error.message
      : "チケットIDを登録できませんでした。入力内容をご確認ください。";
  }
});

window.PassageStore.subscribe(renderVenue);

const settingsButton = document.querySelector("#entry-settings");
const notice = document.querySelector("#notice");
let noticeTimeout;

settingsButton.addEventListener("click", () => {
  notice.textContent = "自動入場は有効です。本人確認も完了しています。";
  notice.classList.add("is-visible");
  window.clearTimeout(noticeTimeout);
  noticeTimeout = window.setTimeout(() => {
    notice.classList.remove("is-visible");
  }, 2800);
});
