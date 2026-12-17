(function () {
  const ACCOUNT_KEY = "passage-account-data";
  const SESSION_KEY = "passage-auth-session";
  const PASSWORD_ITERATIONS = 210000;

  function readAccounts() {
    const saved = window.localStorage.getItem(ACCOUNT_KEY);
    if (!saved) return [];
    const accounts = JSON.parse(saved);
    if (!Array.isArray(accounts)) throw new Error("アカウントデータの形式が正しくありません。");
    return accounts;
  }

  function bytesToHex(bytes) {
    return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  function hexToBytes(hex) {
    return new Uint8Array(hex.match(/.{2}/g).map((byte) => Number.parseInt(byte, 16)));
  }

  function createAccountId() {
    const bytes = window.crypto.getRandomValues(new Uint8Array(16));
    return bytesToHex(bytes);
  }

  async function hashPassword(password, salt) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("安全なパスワード処理を利用できません。対応ブラウザーで開き直してください。");
    }
    const key = await window.crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(password),
      "PBKDF2",
      false,
      ["deriveBits"]
    );
    const bits = await window.crypto.subtle.deriveBits({
      name: "PBKDF2",
      salt,
      iterations: PASSWORD_ITERATIONS,
      hash: "SHA-256"
    }, key, 256);
    return bytesToHex(new Uint8Array(bits));
  }

  function publicAccount(account) {
    return {
      id: account.id,
      name: account.name,
      email: account.email,
      ticketId: account.ticketId
    };
  }

  function setSession(account) {
    window.localStorage.setItem(SESSION_KEY, account.id);
  }

  async function register({ name, email, password }) {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanName || cleanName.length > 30) {
      throw new Error("名前は1〜30文字で入力してください。");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw new Error("有効なメールアドレスを入力してください。");
    }
    if (password.length < 8 || password.length > 128) {
      throw new Error("パスワードは8〜128文字で入力してください。");
    }

    const accounts = readAccounts();
    if (accounts.some((account) => account.email === cleanEmail)) {
      throw new Error("このメールアドレスはすでに登録されています。");
    }

    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const account = {
      id: createAccountId(),
      name: cleanName,
      email: cleanEmail,
      ticketId: null,
      passwordSalt: bytesToHex(salt),
      passwordHash: await hashPassword(password, salt),
      createdAt: new Date().toISOString()
    };
    accounts.push(account);
    window.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
    setSession(account);
    return publicAccount(account);
  }

  function linkTicket(ticketId) {
    const accountId = window.localStorage.getItem(SESSION_KEY);
    if (!accountId) throw new Error("ログインしてください。");
    const accounts = readAccounts();
    const account = accounts.find((entry) => entry.id === accountId);
    if (!account) throw new Error("アカウントを確認できません。再度ログインしてください。");
    const cleanTicketId = typeof ticketId === "string" ? ticketId.trim() : "";
    if (!cleanTicketId) throw new Error("チケットIDを入力してください。");
    const visitor = window.PassageStore.getData().visitors.find((entry) => entry.id === cleanTicketId);
    if (!visitor) throw new Error("管理者が登録したチケットIDを入力してください。");
    if (accounts.some((entry) => entry.id !== account.id && entry.ticketId === cleanTicketId)) {
      throw new Error("このチケットIDはすでに別のアカウントに紐付いています。");
    }
    account.ticketId = cleanTicketId;
    window.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(accounts));
    return publicAccount(account);
  }

  async function login(email, password) {
    const cleanEmail = email.trim().toLowerCase();
    const account = readAccounts().find((entry) => entry.email === cleanEmail);
    if (!account) throw new Error("メールアドレスまたはパスワードが違います。");
    const attemptedHash = await hashPassword(password, hexToBytes(account.passwordSalt));
    if (attemptedHash !== account.passwordHash) {
      throw new Error("メールアドレスまたはパスワードが違います。");
    }
    setSession(account);
    return publicAccount(account);
  }

  function getCurrentUser() {
    const accountId = window.localStorage.getItem(SESSION_KEY);
    if (!accountId) return null;
    const account = readAccounts().find((entry) => entry.id === accountId);
    if (!account) {
      window.localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return publicAccount(account);
  }

  function logout() {
    window.localStorage.removeItem(SESSION_KEY);
  }

  window.PassageAuth = { register, login, getCurrentUser, linkTicket, logout };
})();
