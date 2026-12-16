(() => {
  const storageKey = "passage-venue-data";
  const legacyStatusKey = "passage-stall-statuses";
  const stallStatuses = ["open", "preparing", "break", "closed"];
  const visitorStatuses = ["unverified", "waiting", "entered", "exited"];
  const crowdStatuses = ["smooth", "moderate", "crowded"];
  const menuCategories = ["フード", "ドリンク", "グッズ", "その他"];
  const defaults = {
    version: 1,
    crowdStatus: "smooth",
    crowdUpdatedAt: null,
    stalls: [
      {
        id: "seabreeze-kitchen",
        name: "海風キッチン",
        category: "フード",
        status: "open",
        updatedAt: null,
        menus: [
          { id: "yakisoba", name: "海風焼きそば", price: 900, category: "フード" },
          { id: "lemon-soda", name: "自家製レモネード", price: 500, category: "ドリンク" },
        ],
      },
      {
        id: "greenroom-coffee",
        name: "GREENROOM COFFEE",
        category: "ドリンク",
        status: "open",
        updatedAt: null,
        menus: [
          { id: "cold-brew", name: "水出しコーヒー", price: 600, category: "ドリンク" },
        ],
      },
      {
        id: "wave-market",
        name: "WAVE MARKET",
        category: "グッズ",
        status: "break",
        updatedAt: null,
        menus: [
          { id: "festival-towel", name: "フェイスタオル", price: 1800, category: "グッズ" },
        ],
      },
    ],
    visitors: [
      { id: "visitor-aoi", name: "葵", ticketId: "GR-1001", status: "waiting", updatedAt: null },
      { id: "visitor-ren", name: "蓮", ticketId: "GR-1002", status: "unverified", updatedAt: null },
      { id: "visitor-yui", name: "結衣", ticketId: "GR-1003", status: "entered", updatedAt: null },
    ],
  };

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(defaults));
  }

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function normalizeData(value) {
    if (!isRecord(value) || !Array.isArray(value.stalls) || !Array.isArray(value.visitors)) {
      throw new Error("保存された会場データの形式が正しくありません。");
    }

    return {
      version: 1,
      crowdStatus: crowdStatuses.includes(value.crowdStatus) ? value.crowdStatus : "smooth",
      crowdUpdatedAt: typeof value.crowdUpdatedAt === "string" ? value.crowdUpdatedAt : null,
      stalls: value.stalls.filter(isRecord).map((stall) => ({
        id: String(stall.id || ""),
        name: String(stall.name || ""),
        category: String(stall.category || "その他"),
        status: stallStatuses.includes(stall.status) ? stall.status : "preparing",
        updatedAt: typeof stall.updatedAt === "string" ? stall.updatedAt : null,
        menus: Array.isArray(stall.menus) ? stall.menus.filter(isRecord).map((menu) => ({
          id: String(menu.id || ""),
          name: String(menu.name || ""),
          price: Number.isFinite(Number(menu.price)) ? Number(menu.price) : 0,
          category: menuCategories.includes(menu.category) ? menu.category : "その他",
        })) : [],
      })),
      visitors: value.visitors.filter(isRecord).map((visitor) => ({
        id: String(visitor.id || ""),
        name: String(visitor.name || ""),
        ticketId: String(visitor.ticketId || ""),
        status: visitorStatuses.includes(visitor.status) ? visitor.status : "unverified",
        updatedAt: typeof visitor.updatedAt === "string" ? visitor.updatedAt : null,
      })),
    };
  }

  function load() {
    const rawData = window.localStorage.getItem(storageKey);
    if (rawData !== null) {
      return normalizeData(JSON.parse(rawData));
    }

    const data = cloneDefaults();
    const legacyStatuses = window.localStorage.getItem(legacyStatusKey);
    if (legacyStatuses !== null) {
      const parsedStatuses = JSON.parse(legacyStatuses);
      data.stalls.forEach((stall) => {
        const saved = parsedStatuses[stall.id];
        if (saved && stallStatuses.includes(saved.status)) {
          stall.status = saved.status;
          stall.updatedAt = typeof saved.updatedAt === "string" ? saved.updatedAt : null;
        }
      });
    }
    return data;
  }

  function save(value) {
    const data = normalizeData(value);
    window.localStorage.setItem(storageKey, JSON.stringify(data));
    if (channel) {
      channel.postMessage(data);
    }
    return data;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]);
  }

  const channel = "BroadcastChannel" in window
    ? new BroadcastChannel("passage-venue-data")
    : null;
  const listeners = new Set();
  const notify = (rawData) => {
    try {
      const data = normalizeData(typeof rawData === "string" ? JSON.parse(rawData) : rawData);
      listeners.forEach((listener) => listener(data));
    } catch (error) {
      console.error("会場データの同期に失敗しました。", error);
    }
  };

  if (channel) {
    channel.addEventListener("message", (event) => notify(event.data));
  }
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey && event.newValue !== null) {
      notify(event.newValue);
    }
  });

  window.PassageStore = {
    load,
    save,
    createDefaults: cloneDefaults,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    escapeHtml,
    stallStatuses,
    visitorStatuses,
    crowdStatuses,
    menuCategories,
  };
})();
