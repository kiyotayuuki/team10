const $ = (selector, root = document) => root.querySelector(selector);
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

let state = { visitors: [], vendors: [], tasks: [] };
let toastTimer;
let refreshTimer;

const cachedTickets = () => {
  try {
    const stored = JSON.parse(localStorage.getItem("eventTickets") || "{}");
    return stored && typeof stored === "object" ? stored : {};
  } catch {
    return {};
  }
};

function cacheTicket(visitor) {
  try {
    const tickets = cachedTickets();
    tickets[visitor.id] = { name: visitor.name, ticket: visitor.ticket };
    localStorage.setItem("eventTickets", JSON.stringify(tickets));
  } catch {
    showToast("端末へのチケット保存に失敗しました");
  }
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("サーバーから正しい応答を受け取れませんでした");
  }
  if (!response.ok) throw new Error(data.error || "処理に失敗しました");
  return data;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function showModal(id) {
  const modal = $(`#${id}`);
  modal.hidden = false;
  const firstInput = modal.querySelector("input:not([type=hidden])");
  if (firstInput) firstInput.focus();
}

function closeModal(modal) {
  modal.hidden = true;
}

function setView(name) {
  document.querySelectorAll(".nav-button").forEach(button => {
    const active = button.dataset.view === name;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === name));
  const activeButton = $(`.nav-button[data-view="${name}"]`);
  if (activeButton) $("#page-title").textContent = activeButton.dataset.label;
}

function render() {
  const entered = state.visitors.filter(visitor => visitor.status === "入場済み").length;
  const open = state.vendors.filter(vendor => vendor.status === "営業中");
  const averageWait = open.length
    ? Math.round(open.reduce((sum, vendor) => sum + Number(vendor.waitMinutes), 0) / open.length)
    : 0;
  const completedTasks = state.tasks.filter(task => task.done).length;

  $("#stat-visitors").textContent = String(entered);
  $("#stat-ticket-total").textContent = `${state.visitors.length} 枚`;
  $("#stat-vendors").textContent = `${open.length} / ${state.vendors.length}`;
  $("#stat-wait").textContent = String(averageWait);
  $("#stat-tasks").textContent = String(state.tasks.length - completedTasks);

  renderMap();
  renderVisitors();
  renderVendors();
  renderTasks();
  renderActivity();
  $("#ticket-cache").textContent = `この端末に保存済み：${Object.keys(cachedTickets()).length} 枚`;
}

function renderMap() {
  const map = $("#map");
  map.replaceChildren();
  state.vendors.forEach(vendor => {
    const dot = document.createElement("button");
    const statusClass = vendor.status === "営業中"
      ? (Number(vendor.waitMinutes) >= 8 ? "busy" : "")
      : vendor.status === "準備中" ? "busy" : "closed";
    dot.className = `map-dot ${statusClass}`;
    dot.style.left = `${vendor.x}%`;
    dot.style.top = `${vendor.y}%`;
    dot.textContent = vendor.name;
    dot.title = `${vendor.name}：${vendor.status} ・ 待ち ${vendor.waitMinutes} 分`;
    dot.setAttribute("aria-label", dot.title);
    dot.addEventListener("click", () => showToast(dot.title));
    map.append(dot);
  });
}

function renderVisitors() {
  const query = $("#visitor-search").value.trim().toLocaleLowerCase();
  const visitors = state.visitors.filter(visitor =>
    `${visitor.name} ${visitor.email} ${visitor.ticket}`.toLocaleLowerCase().includes(query)
  );
  $("#visitor-rows").innerHTML = visitors.length ? visitors.map(visitor => {
    const entered = visitor.status === "入場済み";
    return `<tr>
      <td><span class="guest-name">${escapeHtml(visitor.name)}</span></td>
      <td>${escapeHtml(visitor.email)}</td>
      <td><span class="ticket-code">${escapeHtml(visitor.ticket)}</span></td>
      <td><span class="status ${entered ? "" : "wait"}">${escapeHtml(visitor.status)}</span></td>
      <td><div class="row-actions">
        <button class="small-button ticket-button" type="button" data-id="${escapeHtml(visitor.id)}">チケット表示</button>
        <button class="small-button enter-button" type="button" data-id="${escapeHtml(visitor.id)}" ${entered ? "disabled" : ""}>${entered ? "入場済み" : "入場処理"}</button>
      </div></td>
    </tr>`;
  }).join("") : '<tr><td class="empty" colspan="5">該当する来場者はいません</td></tr>';
}

function renderVendors() {
  const filter = $("#vendor-filter").value;
  const vendors = state.vendors.filter(vendor => !filter || vendor.category === filter);
  $("#vendor-grid").innerHTML = vendors.length ? vendors.map(vendor => {
    const statusClass = vendor.status === "営業中" ? "" : vendor.status === "準備中" ? "wait" : "off";
    return `<article class="vendor-card">
      <div class="vendor-card-head"><div><h3>${escapeHtml(vendor.name)}</h3><span class="status ${statusClass}">${escapeHtml(vendor.status)}</span></div>
      <button class="small-button edit-vendor" type="button" data-id="${escapeHtml(vendor.id)}">編集</button></div>
      <div class="vendor-meta">カテゴリー：<span>${escapeHtml(vendor.category)}</span><br>メニュー：<span>${escapeHtml(vendor.menu)}</span><br>待ち時間：<span>${Number(vendor.waitMinutes)} 分</span></div>
      <div class="vendor-bottom"><span>会場マップに表示中</span><strong>${vendor.status === "営業中" ? `約 ${Number(vendor.waitMinutes)} 分` : ""}</strong></div>
    </article>`;
  }).join("") : '<div class="empty">該当する模擬店がありません</div>';
}

function renderTasks() {
  const done = state.tasks.filter(task => task.done).length;
  const total = state.tasks.length;
  const percentage = total ? Math.round(done / total * 100) : 0;
  $("#task-summary").innerHTML = `<span>${done} / ${total} 件完了</span><span class="progress-track" aria-label="完了率 ${percentage}%"><span class="progress-fill" style="width:${percentage}%"></span></span><span>${percentage}%</span>`;
  $("#task-list").innerHTML = state.tasks.map(task => `<label class="task-row">
    <input type="checkbox" data-id="${escapeHtml(task.id)}" ${task.done ? "checked" : ""}>
    <span class="task-copy ${task.done ? "done" : ""}">${escapeHtml(task.title)}</span>
    <span class="task-team">${escapeHtml(task.team)}</span>
  </label>`).join("") || '<div class="panel empty">タスクはありません</div>';
}

function renderActivity() {
  const items = [
    ...state.visitors.slice(-2).reverse().map(visitor => ({
      icon: "♙", title: `${visitor.name} さんのチケット`, sub: `${visitor.status} ・ ${visitor.ticket}`
    })),
    ...state.vendors.slice(0, 2).map(vendor => ({
      icon: "▤", title: `${vendor.name} の営業状況`, sub: `${vendor.status} ・ 待ち ${vendor.waitMinutes} 分`
    }))
  ].slice(0, 4);
  $("#activity").innerHTML = items.map(item => `<div class="activity-item">
    <span class="activity-mark" aria-hidden="true">${item.icon}</span>
    <div><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.sub)}</small></div>
  </div>`).join("") || '<div class="activity-empty">更新情報はありません</div>';
}

async function refresh() {
  const connection = $("#connection");
  try {
    state = await api("/api/state");
    state.visitors.forEach(cacheTicket);
    connection.innerHTML = "<i></i>接続中";
    connection.classList.remove("offline");
    render();
  } catch (error) {
    connection.innerHTML = "<i></i>オフライン";
    connection.classList.add("offline");
    if (!state.visitors.length && !state.vendors.length && !state.tasks.length) {
      showToast(error.message);
    }
  }
}

function editVendor(id) {
  const vendor = state.vendors.find(item => item.id === id);
  if (!vendor) return;
  const form = $("#vendor-form");
  form.elements.id.value = vendor.id;
  for (const key of ["name", "category", "status", "menu", "waitMinutes", "x", "y"]) {
    form.elements[key].value = vendor[key];
  }
  $("#vendor-modal-title").textContent = "模擬店を編集";
  showModal("vendor-modal");
}

document.querySelectorAll(".nav-button").forEach(button => {
  button.addEventListener("click", () => setView(button.dataset.view));
});
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => setView(button.dataset.go));
});
$("#new-visitor").addEventListener("click", () => showModal("visitor-modal"));
$("#new-vendor").addEventListener("click", () => {
  $("#vendor-form").reset();
  $("#vendor-form").elements.id.value = "";
  $("#vendor-modal-title").textContent = "模擬店を登録";
  showModal("vendor-modal");
});
document.querySelectorAll(".cancel").forEach(button => {
  button.addEventListener("click", () => closeModal(button.closest(".modal-backdrop")));
});
document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) closeModal(backdrop);
  });
});
$("#visitor-search").addEventListener("input", renderVisitors);
$("#vendor-filter").addEventListener("change", renderVendors);

$("#visitor-rows").addEventListener("click", async event => {
  const button = event.target.closest("button");
  if (!button) return;
  const id = button.dataset.id;
  if (button.classList.contains("ticket-button")) {
    const ticket = cachedTickets()[id];
    if (!ticket) {
      showToast("この端末にチケットが保存されていません");
      return;
    }
    $("#ticket-owner").textContent = ticket.name;
    $("#ticket-number").textContent = ticket.ticket;
    showModal("ticket-modal");
  }
  if (button.classList.contains("enter-button")) {
    button.disabled = true;
    try {
      await api(`/api/entry/${encodeURIComponent(id)}`, { method: "POST" });
      await refresh();
      showToast("入場を記録しました");
    } catch (error) {
      showToast(error.message);
      button.disabled = false;
    }
  }
});

$("#vendor-grid").addEventListener("click", event => {
  const button = event.target.closest(".edit-vendor");
  if (button) editVendor(button.dataset.id);
});

$("#task-list").addEventListener("change", async event => {
  const checkbox = event.target.closest("input[type=checkbox]");
  if (!checkbox) return;
  checkbox.disabled = true;
  try {
    await api(`/api/tasks/${encodeURIComponent(checkbox.dataset.id)}`, { method: "POST" });
    await refresh();
  } catch (error) {
    checkbox.checked = !checkbox.checked;
    checkbox.disabled = false;
    showToast(error.message);
  }
});

$("#visitor-form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = $("button.primary", form);
  button.disabled = true;
  try {
    const visitor = await api("/api/visitors", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    cacheTicket(visitor);
    form.reset();
    closeModal($("#visitor-modal"));
    await refresh();
    showToast(`チケット ${visitor.ticket} を発行しました`);
  } catch (error) {
    showToast(error.message);
  } finally {
    button.disabled = false;
  }
});

$("#vendor-form").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const id = data.id;
  delete data.id;
  for (const key of ["waitMinutes", "x", "y"]) data[key] = Number(data[key]);
  const button = $("button.primary", form);
  button.disabled = true;
  try {
    await api(id ? `/api/vendors/${encodeURIComponent(id)}` : "/api/vendors", {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(data)
    });
    closeModal($("#vendor-modal"));
    await refresh();
    showToast("模擬店情報を保存しました");
  } catch (error) {
    showToast(error.message);
  } finally {
    button.disabled = false;
  }
});

$("#today-date").textContent = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric", month: "long", day: "numeric", weekday: "short"
}).format(new Date());
window.addEventListener("online", refresh);
window.addEventListener("offline", () => {
  $("#connection").innerHTML = "<i></i>オフライン";
  $("#connection").classList.add("offline");
});
refresh();
refreshTimer = window.setInterval(refresh, 2000);
window.addEventListener("beforeunload", () => window.clearInterval(refreshTimer));
