const store = window.PassageStore;
const escapeHtml = store.escapeHtml;
const app = document.querySelector("#admin-app");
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
const crowdStatusLabels = {
  smooth: "スムーズ",
  moderate: "やや混雑",
  crowded: "混雑",
};
let venueData;

app.innerHTML = `
  <main class="admin-shell">
    <header class="admin-header">
      <a class="brand" href="./index.html" aria-label="利用者ページへ戻る">
        <span class="brand-mark" aria-hidden="true">P</span> PASSAGE
      </a>
      <a class="back-link" href="./index.html">利用者ページ →</a>
    </header>
    <section class="page-intro">
      <p class="eyebrow">PASSAGE ADMIN</p>
      <h1>運営管理</h1>
      <p>模擬店・メニュー・来場者・会場状況を管理できます。</p>
      <aside class="security-warning" role="note">ローカル試作の管理画面です。ログインと権限確認はありません。公開前にFirebase AuthenticationとSecurity Rulesを設定してください。</aside>
    </section>
    <p class="admin-notice" id="admin-notice" role="status" aria-live="polite"></p>

    <section class="panel" aria-labelledby="venue-heading">
      <div class="panel-heading">
        <div><p class="eyebrow">VENUE</p><h2 id="venue-heading">会場の混雑状況</h2></div>
        <span class="sync-indicator"><span class="live-dot" aria-hidden="true"></span>利用者ページに即時反映</span>
      </div>
      <form id="crowd-form" class="inline-form">
        <label for="crowd-status">混雑状況</label>
        <select id="crowd-status" name="crowdStatus">
          ${Object.entries(crowdStatusLabels).map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}
        </select>
        <button class="primary-button" type="submit">更新</button>
      </form>
    </section>

    <section class="panel" aria-labelledby="stalls-heading">
      <div class="panel-heading">
        <div><p class="eyebrow">STALLS</p><h2 id="stalls-heading">模擬店の登録・編集</h2></div>
      </div>
      <form id="stall-form" class="create-form">
        <label>店名<input name="name" required maxlength="60" placeholder="例: さくらカフェ" /></label>
        <label>カテゴリー<input name="category" required maxlength="30" placeholder="例: フード" /></label>
        <button class="primary-button" type="submit">模擬店を追加</button>
      </form>
      <div class="manage-list" id="stall-list"></div>
    </section>

    <section class="panel" aria-labelledby="menus-heading">
      <div class="panel-heading">
        <div><p class="eyebrow">MENUS</p><h2 id="menus-heading">メニュー・カテゴリー</h2></div>
      </div>
      <form id="menu-form" class="create-form menu-create-form">
        <label>模擬店<select name="stallId" id="menu-stall" required></select></label>
        <label>メニュー名<input name="name" required maxlength="60" placeholder="例: 焼きそば" /></label>
        <label>価格（円）<input name="price" type="number" min="0" max="999999" step="1" required placeholder="900" /></label>
        <label>カテゴリー
          <select name="category">
            ${store.menuCategories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("")}
          </select>
        </label>
        <button class="primary-button" type="submit">メニューを追加</button>
      </form>
      <div class="manage-list menu-list" id="menu-list"></div>
    </section>

    <section class="panel" aria-labelledby="visitors-heading">
      <div class="panel-heading">
        <div><p class="eyebrow">VISITORS</p><h2 id="visitors-heading">来場者ステータス</h2></div>
      </div>
      <form id="visitor-form" class="create-form">
        <label>来場者名<input name="name" required maxlength="60" placeholder="例: 花子" /></label>
        <label>チケットID<input name="ticketId" required maxlength="40" placeholder="例: GR-1004" /></label>
        <button class="primary-button" type="submit">来場者を追加</button>
      </form>
      <div class="manage-list" id="visitor-list"></div>
    </section>
  </main>
`;

const notice = document.querySelector("#admin-notice");

function showNotice(message, isError) {
  notice.textContent = message;
  notice.classList.toggle("is-error", Boolean(isError));
}

function createId(prefix) {
  const suffix = window.crypto && window.crypto.randomUUID
    ? window.crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${prefix}-${suffix}`;
}

function cloneData() {
  return JSON.parse(JSON.stringify(venueData));
}

function formatUpdatedAt(timestamp) {
  if (!timestamp) {
    return "未更新";
  }
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) {
    return "時刻不明";
  }
  return new Intl.DateTimeFormat("ja-JP", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function commitData(nextData, successMessage) {
  try {
    venueData = store.save(nextData);
    renderAll();
    showNotice(successMessage, false);
  } catch {
    showNotice("保存できませんでした。ブラウザーの保存領域を確認してください。", true);
  }
}

function renderStalls() {
  document.querySelector("#stall-list").innerHTML = venueData.stalls.length
    ? venueData.stalls.map((stall) => `
      <article class="manage-card" data-stall-card="${escapeHtml(stall.id)}">
        <div class="card-title-row">
          <div><span class="eyebrow">模擬店</span><h3>${escapeHtml(stall.name)}</h3></div>
          <span class="status-badge status-${stall.status}">${stallStatusLabels[stall.status]}</span>
        </div>
        <p class="updated-at">最終更新: ${formatUpdatedAt(stall.updatedAt)}</p>
        <div class="edit-grid">
          <label>店名<input data-stall-name value="${escapeHtml(stall.name)}" maxlength="60" /></label>
          <label>カテゴリー<input data-stall-category value="${escapeHtml(stall.category)}" maxlength="30" /></label>
          <label>営業状況
            <select data-stall-status>
              ${Object.entries(stallStatusLabels).map(([value, label]) => `<option value="${value}" ${stall.status === value ? "selected" : ""}>${label}</option>`).join("")}
            </select>
          </label>
        </div>
        <p class="form-error" data-stall-error role="alert"></p>
        <div class="card-actions">
          <button type="button" class="primary-button" data-stall-save>変更を保存</button>
          <button type="button" class="danger-button" data-stall-delete>模擬店を削除</button>
        </div>
      </article>
    `).join("")
    : '<p class="empty-state">模擬店はまだ登録されていません。</p>';
}

function renderMenuStallOptions() {
  const select = document.querySelector("#menu-stall");
  const previousSelection = select.value;
  select.innerHTML = venueData.stalls.map((stall) =>
    `<option value="${escapeHtml(stall.id)}">${escapeHtml(stall.name)}</option>`
  ).join("");
  if (venueData.stalls.some((stall) => stall.id === previousSelection)) {
    select.value = previousSelection;
  }
  select.disabled = venueData.stalls.length === 0;
  document.querySelector("#menu-form button").disabled = venueData.stalls.length === 0;
}

function renderMenus() {
  const menuRows = venueData.stalls.flatMap((stall) => stall.menus.map((menu) => ({ stall, menu })));
  document.querySelector("#menu-list").innerHTML = menuRows.length
    ? menuRows.map(({ stall, menu }) => `
      <article class="menu-row" data-menu-card="${escapeHtml(stall.id)}" data-menu-id="${escapeHtml(menu.id)}">
        <div class="menu-edit-fields">
          <span class="tag">${escapeHtml(menu.category)}</span>
          <span class="menu-owner">${escapeHtml(stall.name)}</span>
          <label class="sr-only" for="menu-name-${escapeHtml(menu.id)}">メニュー名</label>
          <input id="menu-name-${escapeHtml(menu.id)}" data-menu-name value="${escapeHtml(menu.name)}" maxlength="60" />
          <label class="sr-only" for="menu-price-${escapeHtml(menu.id)}">価格</label>
          <input id="menu-price-${escapeHtml(menu.id)}" data-menu-price type="number" min="0" max="999999" step="1" value="${Number(menu.price)}" />
          <label class="sr-only" for="menu-category-${escapeHtml(menu.id)}">カテゴリー</label>
          <select id="menu-category-${escapeHtml(menu.id)}" data-menu-category>
            ${store.menuCategories.map((category) => `<option value="${escapeHtml(category)}" ${menu.category === category ? "selected" : ""}>${escapeHtml(category)}</option>`).join("")}
          </select>
        </div>
        <div class="menu-actions">
          <button type="button" class="primary-button compact-button" data-menu-save>保存</button>
          <button type="button" class="danger-button compact-button" data-menu-delete>削除</button>
        </div>
      </article>
    `).join("")
    : '<p class="empty-state">メニューはまだ登録されていません。</p>';
}

function renderVisitors() {
  document.querySelector("#visitor-list").innerHTML = venueData.visitors.length
    ? venueData.visitors.map((visitor) => `
      <article class="visitor-row" data-visitor-card="${escapeHtml(visitor.id)}">
        <div class="visitor-info">
          <strong>${escapeHtml(visitor.name)}</strong>
          <span>チケット: ${escapeHtml(visitor.ticketId)}</span>
          <span>最終更新: ${formatUpdatedAt(visitor.updatedAt)}</span>
        </div>
        <div class="visitor-actions">
          <label class="sr-only" for="visitor-${escapeHtml(visitor.id)}">${escapeHtml(visitor.name)}さんのステータス</label>
          <select id="visitor-${escapeHtml(visitor.id)}" data-visitor-status>
            ${Object.entries(visitorStatusLabels).map(([value, label]) => `<option value="${value}" ${visitor.status === value ? "selected" : ""}>${label}</option>`).join("")}
          </select>
          <button type="button" class="primary-button" data-visitor-save>更新</button>
          <button type="button" class="danger-button compact-button" data-visitor-delete>削除</button>
        </div>
      </article>
    `).join("")
    : '<p class="empty-state">来場者はまだ登録されていません。</p>';
}

function renderAll() {
  renderStalls();
  renderMenuStallOptions();
  renderMenus();
  renderVisitors();
  document.querySelector("#crowd-status").value = venueData.crowdStatus;
}

function submitStall(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get("name")).trim();
  const category = String(formData.get("category")).trim();
  if (!name || !category) {
    showNotice("店名とカテゴリーを入力してください。", true);
    return;
  }

  const nextData = cloneData();
  nextData.stalls.push({
    id: createId("stall"),
    name,
    category,
    status: "preparing",
    updatedAt: new Date().toISOString(),
    menus: [],
  });
  commitData(nextData, `${name}を登録しました。`);
}

function submitMenu(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const stall = venueData.stalls.find((item) => item.id === formData.get("stallId"));
  const name = String(formData.get("name")).trim();
  const price = Number(formData.get("price"));
  const category = String(formData.get("category"));
  if (!stall || !name || !Number.isInteger(price) || price < 0 || !store.menuCategories.includes(category)) {
    showNotice("模擬店・メニュー名・価格・カテゴリーを確認してください。", true);
    return;
  }

  const nextData = cloneData();
  nextData.stalls.find((item) => item.id === stall.id).menus.push({
    id: createId("menu"),
    name,
    price,
    category,
  });
  commitData(nextData, `${name}をメニューに追加しました。`);
  form.reset();
}

document.querySelector("#stall-form").addEventListener("submit", submitStall);
document.querySelector("#menu-form").addEventListener("submit", submitMenu);
document.querySelector("#visitor-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name")).trim();
  const ticketId = String(formData.get("ticketId")).trim();
  if (!name || !ticketId || venueData.visitors.some((visitor) => visitor.ticketId === ticketId)) {
    showNotice("来場者名と重複しないチケットIDを入力してください。", true);
    return;
  }
  const nextData = cloneData();
  nextData.visitors.push({
    id: createId("visitor"),
    name,
    ticketId,
    status: "unverified",
    updatedAt: new Date().toISOString(),
  });
  commitData(nextData, `${name}さんを来場者に追加しました。`);
  event.currentTarget.reset();
});
document.querySelector("#crowd-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const nextData = cloneData();
  nextData.crowdStatus = document.querySelector("#crowd-status").value;
  nextData.crowdUpdatedAt = new Date().toISOString();
  commitData(nextData, `混雑状況を「${crowdStatusLabels[nextData.crowdStatus]}」に更新しました。`);
});

document.querySelector("#stall-list").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  const card = event.target.closest("[data-stall-card]");
  if (!button || !card) {
    return;
  }
  const stallId = card.dataset.stallCard;
  const stall = venueData.stalls.find((item) => item.id === stallId);
  if (!stall) {
    showNotice("対象の模擬店が見つかりません。再読み込みしてください。", true);
    return;
  }

  const nextData = cloneData();
  if (button.hasAttribute("data-stall-delete")) {
    nextData.stalls = nextData.stalls.filter((item) => item.id !== stallId);
    commitData(nextData, `${stall.name}を削除しました。`);
    return;
  }
  if (button.hasAttribute("data-stall-save")) {
    const name = card.querySelector("[data-stall-name]").value.trim();
    const category = card.querySelector("[data-stall-category]").value.trim();
    const status = card.querySelector("[data-stall-status]").value;
    if (!name || !category) {
      card.querySelector("[data-stall-error]").textContent = "店名とカテゴリーを入力してください。";
      return;
    }

    const updatedStall = nextData.stalls.find((item) => item.id === stallId);
    updatedStall.name = name;
    updatedStall.category = category;
    updatedStall.status = status;
    updatedStall.updatedAt = new Date().toISOString();
    commitData(nextData, `${name}の情報を更新しました。`);
  }
});

document.querySelector("#menu-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-menu-delete], [data-menu-save]");
  const row = event.target.closest("[data-menu-card]");
  if (!button || !row) {
    return;
  }
  const nextData = cloneData();
  const stall = nextData.stalls.find((item) => item.id === row.dataset.menuCard);
  if (!stall) {
    showNotice("対象の模擬店が見つかりません。再読み込みしてください。", true);
    return;
  }
  const menu = stall.menus.find((item) => item.id === row.dataset.menuId);
  if (button.hasAttribute("data-menu-delete")) {
    stall.menus = stall.menus.filter((item) => item.id !== row.dataset.menuId);
    commitData(nextData, `${menu ? menu.name : "メニュー"}を削除しました。`);
    return;
  }
  const name = row.querySelector("[data-menu-name]").value.trim();
  const price = Number(row.querySelector("[data-menu-price]").value);
  const category = row.querySelector("[data-menu-category]").value;
  if (!menu || !name || !Number.isInteger(price) || price < 0 || !store.menuCategories.includes(category)) {
    showNotice("メニュー名・価格・カテゴリーを確認してください。", true);
    return;
  }
  menu.name = name;
  menu.price = price;
  menu.category = category;
  commitData(nextData, `${name}を更新しました。`);
});

document.querySelector("#visitor-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-visitor-save], [data-visitor-delete]");
  const card = event.target.closest("[data-visitor-card]");
  if (!button || !card) {
    return;
  }
  const visitor = venueData.visitors.find((item) => item.id === card.dataset.visitorCard);
  if (!visitor) {
    showNotice("来場者が見つかりません。再読み込みしてください。", true);
    return;
  }
  if (button.hasAttribute("data-visitor-delete")) {
    const nextData = cloneData();
    nextData.visitors = nextData.visitors.filter((item) => item.id !== visitor.id);
    commitData(nextData, `${visitor.name}さんを来場者一覧から削除しました。`);
    return;
  }
  const status = card.querySelector("[data-visitor-status]").value;
  if (!store.visitorStatuses.includes(status)) {
    showNotice("来場者またはステータスが正しくありません。", true);
    return;
  }
  const nextData = cloneData();
  const updatedVisitor = nextData.visitors.find((item) => item.id === visitor.id);
  updatedVisitor.status = status;
  updatedVisitor.updatedAt = new Date().toISOString();
  commitData(nextData, `${visitor.name}さんを「${visitorStatusLabels[status]}」に更新しました。`);
});

try {
  venueData = store.load();
  renderAll();
} catch {
  showNotice("会場データを読み込めません。ブラウザーの保存領域を確認してください。", true);
}

store.subscribe((data) => {
  venueData = data;
  renderAll();
});
