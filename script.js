const feed = document.getElementById("feed");
const sentinel = document.getElementById("sentinel");

// 随机姓名生成
const names = [
  "快乐星球居民",
  "摸鱼冠军",
  "派大星",
  "代码诗人",
  "极简主义者",
  "冷笑话收藏家",
];

// 加载数据
const loadData = async () => {
  const res = await fetch("data.json");
  return await res.json();
};

function createCard(item) {
  const card = document.createElement("div");
  card.className = "card";

  const randomName = names[Math.floor(Math.random() * names.length)];
  const randomAvatar = `https://api.dicebear.com/7.x/adventurer/svg?seed=${Math.random()}`;

  let mediaTag = "";
  if (item.type === "image") {
    mediaTag = `<div class="card-media"><img src="${item.media}" loading="lazy"></div>`;
  } else if (item.type === "video") {
    mediaTag = `<div class="card-media"><video src="${item.media}" muted loop playsinline></video></div>`;
  }

  card.innerHTML = `
    <div class="card-header">
      <img class="avatar" src="${randomAvatar}">
      <span class="user-name">${randomName}</span>
    </div>
    <div class="card-content">${item.content}</div>
    ${mediaTag}
  `;
  return card;
}

// 自动播放逻辑
const videoObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  },
  { threshold: 0.6 }
);

let hasLoaded = false;
const loadItems = async () => {
  if (hasLoaded) return;
  hasLoaded = true;
  const data = await loadData();
  data.forEach((item) => {
    const card = createCard(item);
    feed.appendChild(card);
    const v = card.querySelector("video");
    if (v) videoObserver.observe(v);
  });
  sentinel.innerHTML = "<span>已经看到地球尽头啦～</span>";
  const spinner = sentinel.querySelector(".spinner");
  if (spinner) spinner.style.display = "none";
};

const scrollObserver = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) loadItems();
  },
  { threshold: 0.1 }
);

scrollObserver.observe(sentinel);
