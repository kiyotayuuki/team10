const authMessage = document.querySelector("#auth-message");
const registerForm = document.querySelector("#register-form");
const loginForm = document.querySelector("#login-form");

function showAuthMessage(message, type) {
  authMessage.textContent = message;
  authMessage.dataset.type = type || "error";
}

function setAuthMode(mode) {
  const isRegister = mode === "register";
  registerForm.hidden = !isRegister;
  loginForm.hidden = isRegister;
  document.querySelectorAll(".tabs button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  });
  showAuthMessage("", "");
}

document.querySelectorAll(".tabs button").forEach((button) => {
  button.addEventListener("click", () => setAuthMode(button.dataset.mode));
});

async function submitAuthForm(form, action) {
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  showAuthMessage("", "");
  try {
    await action(new FormData(form));
  } catch (error) {
    showAuthMessage(error instanceof Error ? error.message : "処理に失敗しました。入力内容をご確認ください。");
  } finally {
    submitButton.disabled = false;
  }
}

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitAuthForm(registerForm, async (form) => {
    const password = form.get("password");
    if (password !== form.get("passwordConfirm")) {
      throw new Error("確認用パスワードが一致しません。");
    }
    await window.PassageAuth.register({
      name: form.get("name"),
      email: form.get("email"),
      password
    });
    window.location.replace("./index.html");
  });
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitAuthForm(loginForm, async (form) => {
    await window.PassageAuth.login(form.get("email"), form.get("password"));
    window.location.replace("./index.html");
  });
});

try {
  if (window.PassageAuth.getCurrentUser()) window.location.replace("./index.html");
} catch (error) {
  showAuthMessage(error instanceof Error ? error.message : "アカウント情報を読み込めませんでした。");
}
