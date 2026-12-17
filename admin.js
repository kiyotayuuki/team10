const store = window.PassageStore;
const venueForm = document.querySelector("#venue-form");
const vendorForm = document.querySelector("#vendor-form");
const menuForm = document.querySelector("#menu-form");
const visitorForm = document.querySelector("#visitor-form");
const notice = document.querySelector("#admin-notice");
let noticeTimer;
const visitorNextStatuses = {
  本人確認待ち: { status: "入場前", label: "入場前にする" },
  入場前: { status: "入場済み", label: "入場済みにする" },
  入場済み: { status: "退場済み", label: "退場済みにする" },
  退場済み: { status: "入場前", label: "再入場にする" }
};

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add("visible");
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => notice.classList.remove("visible"), 2600);
}

function addButton(container, label, action, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.dataset.action = action;
  if (className) button.className = className;
  container.append(button);
}

function createRecord(titleText, details, actions) {
  const record = document.createElement("article");
  record.className = "record";
  const content = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = titleText;
  content.append(title);
  details.forEach((detail) => {
    const text = document.createElement("p");
    text.textContent = detail;
    content.append(text);
  });
  const buttons = document.createElement("div");
  buttons.className = "record-actions";
  actions(buttons);
  record.append(content, buttons);
  return record;
}

function render(data) {
  venueForm.elements.status.value = data.venue.status;
  venueForm.elements.openTime.value = data.venue.openTime;
  venueForm.elements.closeTime.value = data.venue.closeTime;
  venueForm.elements.crowd.value = data.venue.crowd;
  venueForm.elements.waitMinutes.value = data.venue.waitMinutes;
  const updatedAt = data.venue.crowdUpdatedAt && new Date(data.venue.crowdUpdatedAt);
  document.querySelector("#crowd-last-updated").textContent =
    updatedAt && !Number.isNaN(updatedAt.getTime())
      ? `混雑情報の最終更新：${new Intl.DateTimeFormat("ja-JP", { dateStyle: "medium", timeStyle: "short" }).format(updatedAt)}`
      : "混雑情報はまだ更新されていません。";

  const vendorSelect = menuForm.elements.vendorId;
  const selectedVendor = vendorSelect.value;
  vendorSelect.replaceChildren();
  data.vendors.forEach((vendor) => {
    const option = document.createElement("option");
    option.value = vendor.id;
    option.textContent = vendor.name;
    vendorSelect.append(option);
  });
  if (data.vendors.some((vendor) => vendor.id === selectedVendor)) {
    vendorSelect.value = selectedVendor;
  }
  document.querySelector("#menu-empty").hidden = data.vendors.length > 0;
  menuForm.querySelector('button[type="submit"]').disabled = data.vendors.length === 0;

  const vendorList = document.querySelector("#vendor-list");
  vendorList.replaceChildren();
  data.vendors.forEach((vendor) => {
    vendorList.append(createRecord(vendor.name, [`カテゴリー：${vendor.category}`, `営業状態：${vendor.status}`, `メニュー：${vendor.menus.length}件`], (actions) => {
      addButton(actions, "編集", "edit-vendor");
      actions.lastChild.dataset.id = vendor.id;
      addButton(actions, "削除", "delete-vendor", "danger");
      actions.lastChild.dataset.id = vendor.id;
    }));
  });

  const menuList = document.querySelector("#menu-list");
  menuList.replaceChildren();
  data.vendors.forEach((vendor) => vendor.menus.forEach((menu) => {
    menuList.append(createRecord(menu.name, [
      `${vendor.name} / ${menu.category}`,
      `${menu.price.toLocaleString()}円 ・ ${menu.available ? "販売中" : "売り切れ"}`
    ], (actions) => {
      addButton(actions, "編集", "edit-menu");
      actions.lastChild.dataset.vendorId = vendor.id;
      actions.lastChild.dataset.id = menu.id;
      addButton(actions, menu.available ? "売り切れにする" : "販売再開", "toggle-menu");
      actions.lastChild.dataset.vendorId = vendor.id;
      actions.lastChild.dataset.id = menu.id;
      addButton(actions, "削除", "delete-menu", "danger");
      actions.lastChild.dataset.vendorId = vendor.id;
      actions.lastChild.dataset.id = menu.id;
    }));
  }));

  const visitorList = document.querySelector("#visitor-list");
  visitorList.replaceChildren();
  data.visitors.forEach((visitor) => {
    visitorList.append(createRecord(visitor.name, [`チケットID：${visitor.id}`, `状態：${visitor.status}`], (actions) => {
      const next = visitorNextStatuses[visitor.status];
      if (next) {
        addButton(actions, next.label, "advance-visitor-status");
        actions.lastChild.dataset.id = visitor.id;
      }
      addButton(actions, "編集", "edit-visitor");
      actions.lastChild.dataset.id = visitor.id;
      addButton(actions, "削除", "delete-visitor", "danger");
      actions.lastChild.dataset.id = visitor.id;
    }));
  });
}

venueForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(venueForm);
  const crowd = form.get("crowd");
  const waitMinutes = Number(form.get("waitMinutes"));
  const currentVenue = store.getData().venue;
  const crowdChanged = currentVenue.crowd !== crowd || currentVenue.waitMinutes !== waitMinutes;
  store.update((data) => {
    data.venue.status = form.get("status");
    data.venue.openTime = form.get("openTime");
    data.venue.closeTime = form.get("closeTime");
    data.venue.crowd = crowd;
    data.venue.waitMinutes = waitMinutes;
    if (crowdChanged) data.venue.crowdUpdatedAt = new Date().toISOString();
  });
  showNotice("営業・混雑案内を更新しました。");
});

vendorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(vendorForm);
  const id = form.get("id");
  store.update((data) => {
    const vendor = data.vendors.find((entry) => entry.id === id);
    if (vendor) {
      vendor.name = form.get("name").trim();
      vendor.category = form.get("category").trim();
      vendor.status = form.get("status");
    } else {
      data.vendors.push({
        id: store.createId("vendor"),
        name: form.get("name").trim(),
        category: form.get("category").trim(),
        status: form.get("status"),
        menus: []
      });
    }
  });
  vendorForm.reset();
  showNotice("模擬店を保存しました。");
});

menuForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(menuForm);
  const vendorId = form.get("vendorId");
  const menuId = form.get("id");
  store.update((data) => {
    const vendor = data.vendors.find((entry) => entry.id === vendorId);
    if (!vendor) return;
    const menu = vendor.menus.find((entry) => entry.id === menuId);
    const values = {
      name: form.get("name").trim(),
      category: form.get("category").trim(),
      price: Number(form.get("price")),
      available: form.has("available")
    };
    if (menu) Object.assign(menu, values);
    else vendor.menus.push({ id: store.createId("menu"), ...values });
  });
  menuForm.reset();
  menuForm.elements.available.checked = true;
  showNotice("メニューを保存しました。");
});

visitorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(visitorForm);
  const originalId = form.get("originalId");
  const id = form.get("id").trim();
  const name = form.get("name").trim() || `来場者 (${id})`;
  const duplicate = store.getData().visitors.some((entry) => entry.id === id && entry.id !== originalId);
  if (duplicate) {
    showNotice("このチケットIDはすでに登録されています。");
    visitorForm.elements.id.focus();
    return;
  }
  store.update((data) => {
    const visitor = data.visitors.find((entry) => entry.id === originalId);
    if (visitor) Object.assign(visitor, { id, name, status: form.get("status") });
    else data.visitors.push({ id, name, status: form.get("status") });
  });
  visitorForm.reset();
  visitorForm.elements.status.value = "入場前";
  document.querySelector("#visitor-submit-button").textContent = "チケットIDを追加";
  showNotice(originalId ? "来場者情報を更新しました。" : "チケットIDを追加しました。");
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const data = store.getData();
  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "edit-vendor") {
    const vendor = data.vendors.find((entry) => entry.id === id);
    if (!vendor) return;
    vendorForm.elements.id.value = vendor.id;
    vendorForm.elements.name.value = vendor.name;
    vendorForm.elements.category.value = vendor.category;
    vendorForm.elements.status.value = vendor.status;
    vendorForm.elements.name.focus();
    return;
  }
  if (action === "delete-vendor" && window.confirm("この模擬店と登録済みメニューを削除しますか？")) {
    store.update((state) => { state.vendors = state.vendors.filter((entry) => entry.id !== id); });
    showNotice("模擬店を削除しました。");
    return;
  }
  if (action === "edit-menu") {
    const vendor = data.vendors.find((entry) => entry.id === button.dataset.vendorId);
    const menu = vendor && vendor.menus.find((entry) => entry.id === id);
    if (!menu) return;
    menuForm.elements.id.value = menu.id;
    menuForm.elements.vendorId.value = vendor.id;
    menuForm.elements.name.value = menu.name;
    menuForm.elements.category.value = menu.category;
    menuForm.elements.price.value = menu.price;
    menuForm.elements.available.checked = menu.available;
    menuForm.elements.name.focus();
    return;
  }
  if (["toggle-menu", "delete-menu"].includes(action)) {
    const vendorId = button.dataset.vendorId;
    if (action === "delete-menu" && !window.confirm("このメニューを削除しますか？")) return;
    store.update((state) => {
      const vendor = state.vendors.find((entry) => entry.id === vendorId);
      if (!vendor) return;
      if (action === "toggle-menu") {
        const menu = vendor.menus.find((entry) => entry.id === id);
        if (menu) menu.available = !menu.available;
      } else {
        vendor.menus = vendor.menus.filter((entry) => entry.id !== id);
      }
    });
    showNotice(action === "toggle-menu" ? "販売状態を更新しました。" : "メニューを削除しました。");
    return;
  }
  if (action === "edit-visitor") {
    const visitor = data.visitors.find((entry) => entry.id === id);
    if (!visitor) return;
    visitorForm.elements.originalId.value = visitor.id;
    visitorForm.elements.id.value = visitor.id;
    visitorForm.elements.name.value = visitor.name;
    visitorForm.elements.status.value = visitor.status;
    document.querySelector("#visitor-submit-button").textContent = "変更を保存";
    visitorForm.elements.id.focus();
    return;
  }
  if (action === "delete-visitor" && window.confirm("この来場者を削除しますか？")) {
    store.update((state) => { state.visitors = state.visitors.filter((entry) => entry.id !== id); });
    showNotice("来場者を削除しました。");
    return;
  }
  if (action === "advance-visitor-status") {
    const visitor = data.visitors.find((entry) => entry.id === id);
    const next = visitor && visitorNextStatuses[visitor.status];
    if (!next) return;
    store.update((state) => {
      const target = state.visitors.find((entry) => entry.id === id);
      if (target) target.status = next.status;
    });
    showNotice(`${visitor.name} さんを「${next.status}」に更新しました。`);
  }
});

document.querySelectorAll("[data-reset]").forEach((button) => {
  button.addEventListener("click", () => {
    const form = document.getElementById(button.dataset.reset);
    form.reset();
    const hiddenId = form.querySelector('input[type="hidden"]');
    if (hiddenId) hiddenId.value = "";
    if (form === menuForm) menuForm.elements.available.checked = true;
    if (form === visitorForm) {
      visitorForm.elements.status.value = "入場前";
      document.querySelector("#visitor-submit-button").textContent = "チケットIDを追加";
    }
  });
});

store.subscribe(render);
