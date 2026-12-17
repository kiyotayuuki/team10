let currentUser = null;
try {
  currentUser = window.PassageAuth.getCurrentUser();
} catch (error) {
  console.error("ログイン状態を確認できませんでした。", error);
}
if (!currentUser) window.location.replace("./auth.html");
let signedInUser = currentUser || { name: "ゲスト", ticketId: null };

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
          <strong class="crowd-status" id="crowd-status">${crowdStatusLabels[venueData.crowdStatus]}</strong>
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
const ticketButton = document.querySelector("#show-ticket");
const ticketDialog = document.querySelector("#ticket-dialog");
const ticketCode = document.querySelector("#ticket-code");
const ticketCacheStatus = document.querySelector("#ticket-cache-status");
const closeTicketButton = document.querySelector("#close-ticket");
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
