const DATA = {
  name: "Minh Duy",
  handles: "n3d06 · 3ky4r0",
  avatar: "https://github.com/n3d06.png",
  links: [
    { name: "Steam", sub: "id/n3d06", url: "https://steamcommunity.com/id/n3d06/", icon: "steam" },
    { name: "FACEIT", sub: "players/3ky4r0", url: "https://faceit.com/vi/players/3ky4r0", icon: "faceit" },
    { name: "GitHub", sub: "n3d06", url: "https://github.com/n3d06", icon: "github" },
    { name: "X", sub: "@Duy1022202", url: "https://x.com/Duy1022202", icon: "x" },
    { name: "Telegram", sub: "nguyenminhduy10102006", url: "https://t.me/nguyenminhduy10102006", icon: "telegram" },
    { name: "TikTok", sub: "@minhduy_1010", url: "https://tiktok.com/@minhduy_1010", icon: "tiktok" },
    { name: "Facebook", sub: "nguyenminhduy10102006", url: "https://facebook.com/nguyenminhduy10102006", icon: "facebook" },
    { name: "Pinterest", sub: "nguyenminhduy10102006", url: "https://pinterest.com/nguyenminhduy10102006/", icon: "pinterest" }
  ]
};

const lightQuery = window.matchMedia("(prefers-color-scheme: light)");
const THEME_KEY = "theme";

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function getCurrentTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return lightQuery.matches ? "light" : "dark";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const iconHex = theme === "light" ? "202124" : "E8EAED";

  document.getElementById("ublock-icon").src =
    `https://cdn.simpleicons.org/ublockorigin/${iconHex}`;

  document.getElementById("links").innerHTML = DATA.links
    .map(
      (item) => `
        <a class="cell" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">
          <img src="https://cdn.simpleicons.org/${encodeURIComponent(item.icon)}/${iconHex}" width="16" height="16" alt="" loading="lazy" />
          <span class="cell-text">
            <span class="cell-name">${esc(item.name)}</span>
            <span class="cell-sub">${esc(item.sub)}</span>
          </span>
        </a>
      `
    )
    .join("");
}

document.getElementById("name").textContent = DATA.name;
document.getElementById("handles").textContent = DATA.handles;

const avatar = document.getElementById("avatar");
avatar.src = DATA.avatar;
avatar.addEventListener("error", () => {
  const box = document.createElement("div");
  box.className = "avatar-fallback";
  box.textContent = DATA.name.slice(0, 1).toUpperCase();
  avatar.replaceWith(box);
});

applyTheme(getCurrentTheme());

document.getElementById("theme-btn").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

lightQuery.addEventListener("change", () => {
  if (!localStorage.getItem(THEME_KEY)) {
    applyTheme(getCurrentTheme());
  }
});

const likeBtn = document.getElementById("like-btn");
const likeCount = document.getElementById("like-count");
let count = Number(localStorage.getItem("likes")) || 0;
likeCount.textContent = count;

likeBtn.addEventListener("click", () => {
  count += 1;
  localStorage.setItem("likes", String(count));
  likeCount.textContent = count;
});
