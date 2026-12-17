(function () {
  const STORAGE_KEY = "passage-venue-data";
  const defaultData = {
    venue: {
      status: "営業中",
      openTime: "10:00",
      closeTime: "18:00",
      crowd: "スムーズ",
      waitMinutes: 5,
      crowdUpdatedAt: null
    },
    vendors: [
      {
        id: "vendor-1",
        name: "GREEN TACOS",
        category: "フード",
        status: "営業中",
        menus: [
          { id: "menu-1", name: "アボカドタコス", price: 800, category: "フード", available: true },
          { id: "menu-2", name: "自家製レモネード", price: 500, category: "ドリンク", available: true }
        ]
      },
      {
        id: "vendor-2",
        name: "COFFEE STAND",
        category: "ドリンク",
        status: "営業中",
        menus: [
          { id: "menu-3", name: "ハンドドリップコーヒー", price: 600, category: "ドリンク", available: true }
        ]
      },
      {
        id: "vendor-3",
        name: "GOOD BAKE",
        category: "スイーツ",
        status: "準備中",
        menus: [
          { id: "menu-4", name: "季節の焼き菓子", price: 450, category: "スイーツ", available: true }
        ]
      }
    ],
    visitors: [
      { id: "GRF-2026-0001", name: "葵", status: "入場済み" },
      { id: "GRF-2026-0002", name: "来場者 002", status: "入場前" },
      { id: "GRF-2026-0003", name: "来場者 003", status: "入場前" }
    ]
  };
  const legacyTicketIds = {
    "P-2025-001": "GRF-2026-0001",
    "P-2025-002": "GRF-2026-0002",
    "P-2025-003": "GRF-2026-0003",
    "visitor-aoi": "GRF-2026-0001",
    "visitor-ren": "GRF-2026-0002",
    "visitor-yui": "GRF-2026-0003"
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function normalizeStatus(value, statuses) {
    return statuses[value] || value;
  }

  function readStoredData() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return clone(defaultData);
      const parsed = JSON.parse(saved);
      const vendors = Array.isArray(parsed.vendors) ? parsed.vendors : clone(defaultData.vendors);
      const visitors = Array.isArray(parsed.visitors) ? parsed.visitors : clone(defaultData.visitors);
      const usedVisitorIds = new Set(visitors.map((visitor) => visitor.id));
      vendors.forEach((vendor) => {
        vendor.menus = Array.isArray(vendor.menus) ? vendor.menus : [];
        vendor.status = normalizeStatus(vendor.status, {
          open: "営業中",
          preparing: "準備中",
          closed: "営業終了"
        });
      });
      visitors.forEach((visitor) => {
        const replacementId = Object.prototype.hasOwnProperty.call(legacyTicketIds, visitor.id)
          ? legacyTicketIds[visitor.id]
          : null;
        if (replacementId && !usedVisitorIds.has(replacementId)) {
          usedVisitorIds.delete(visitor.id);
          visitor.id = replacementId;
          usedVisitorIds.add(replacementId);
        }
        visitor.status = normalizeStatus(visitor.status, {
          waiting: "入場前",
          unverified: "本人確認待ち",
          entered: "入場済み",
          checked_in: "入場済み",
          left: "退場済み"
        });
      });
      const venue = { ...defaultData.venue, ...(parsed.venue || {}) };
      venue.crowd = normalizeStatus(venue.crowd, {
        smooth: "スムーズ",
        moderate: "やや混雑",
        crowded: "混雑",
        restricted: "入場制限中"
      });
      if (!Number.isFinite(Number(venue.waitMinutes)) || Number(venue.waitMinutes) < 0) {
        venue.waitMinutes = defaultData.venue.waitMinutes;
      } else {
        venue.waitMinutes = Number(venue.waitMinutes);
      }
      return {
        venue,
        vendors,
        visitors
      };
    } catch (error) {
      console.error("保存データを読み込めませんでした。初期データを表示します。", error);
      return clone(defaultData);
    }
  }

  let data = readStoredData();
  const listeners = new Set();
  const channel = "BroadcastChannel" in window
    ? new BroadcastChannel("passage-venue-data")
    : null;

  function notify() {
    const snapshot = clone(data);
    listeners.forEach((listener) => listener(snapshot));
  }

  function save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error("データを保存できませんでした。", error);
      throw error;
    }
    if (channel) channel.postMessage(data);
    notify();
  }

  if (channel) {
    channel.addEventListener("message", (event) => {
      if (!event.data || typeof event.data !== "object") return;
      data = event.data;
      notify();
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    try {
      data = JSON.parse(event.newValue);
      notify();
    } catch (error) {
      console.error("別タブからの更新データを読み込めませんでした。", error);
    }
  });

  window.PassageStore = {
    getData() {
      return clone(data);
    },
    subscribe(listener) {
      listeners.add(listener);
      listener(clone(data));
      return () => listeners.delete(listener);
    },
    update(mutator) {
      const next = clone(data);
      mutator(next);
      data = next;
      save();
    },
    createId(prefix) {
      return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    }
  };
})();
