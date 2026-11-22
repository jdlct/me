const DISCORD_ID = "749652933959876718";
const REFRESH_MS = 30000;

const dot = document.getElementById("pDot");
const avatar = document.getElementById("pAvatar");
const nameEl = document.getElementById("pName");
const statusText = document.getElementById("presenceStatus");

const STATUS_LABEL = {
  online: "Online",
  idle: "Idle",
  dnd: "Do not disturb",
  offline: "Offline",
};

function avatarUrl(user) {
  if (user.avatar) {
    return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=256`;
  }
  const index = Number((BigInt(user.id) >> 22n) % 6n);
  return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
}

function setAvatar(url) {
  if (avatar.dataset.src === url) return;
  avatar.dataset.src = url;
  avatar.onload = () => avatar.classList.add("on");
  avatar.src = url;
}

function render(data) {
  const user = data.discord_user;
  const status = data.discord_status || "offline";

  dot.className = `pill-dot ${status}`;
  statusText.textContent = STATUS_LABEL[status] || "Offline";
  nameEl.textContent = user.global_name || user.username;
  setAvatar(avatarUrl(user));
}

async function loadPresence() {
  try {
    const res = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`);
    const json = await res.json();
    if (!json.success) throw new Error(json.error?.message || "Lanyard error");
    render(json.data);
  } catch (err) {
    console.error("Discord presence error:", err);
    dot.className = "pill-dot offline";
    statusText.textContent = "Unavailable";
  }
}

loadPresence();
setInterval(loadPresence, REFRESH_MS);
