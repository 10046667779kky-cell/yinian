const screens = [
  {
    flow: "首次唤醒",
    title: "长按电源键唤醒",
    note: "对应 Figma：首次唤醒 / 唤醒结束",
    dot: "#6ecf9f",
    render: () => `
      <div class="wake-bg full"></div>
      <div class="wake-orb"></div>
      <div class="wake-copy">
        <h2>松松醒来啦</h2>
        <p>长按电源键，唤醒你的专属宠物陪伴助手。</p>
      </div>
    `,
  },
  {
    flow: "养宠情况",
    title: "选择你的养宠状态",
    note: "对应 Figma：养宠情况",
    dot: "#9fd8ff",
    render: () => `
      <div class="pet-bg full"></div>
      <div class="top-icons"><span>×</span><span>跳过</span></div>
      <div class="cards">
        <div class="option-card selected">
          <h3>我正在养宠物</h3>
          <p>为现有宠物建立档案，记录生日、健康状态和日常提醒。</p>
        </div>
        <div class="option-card">
          <h3>我准备养宠物</h3>
          <p>生成陪伴形象，先体验互动、提醒和情绪陪伴。</p>
        </div>
        <div class="option-card">
          <h3>我只是想体验</h3>
          <p>快速创建虚拟伙伴，进入高保真陪伴流程。</p>
        </div>
      </div>
      <button class="primary">下一步</button>
    `,
  },
  {
    flow: "宠物形象生成",
    title: "松松的诞生动画",
    note: "对应 Figma：宠物形象生成 / 诞生动画",
    dot: "#ffc1ce",
    render: () => `
      <div class="pet-bg full"></div>
      ${petMarkup()}
      <div class="pet-name">松松</div>
      <div class="wake-copy" style="top: 520px">
        <h2>形象生成中</h2>
        <p>正在根据照片和性格偏好生成宠物形象。</p>
      </div>
    `,
  },
  {
    flow: "宠物档案",
    title: "松松已经陪伴你：76天",
    note: "对应 Figma：宠物档案 / 宠物档案-详细",
    dot: "#6ecf9f",
    render: () => `
      <div class="pet-bg full"></div>
      <div class="top-icons"><span>×</span><span>☰</span></div>
      ${petMarkup()}
      <div class="pet-name">松松</div>
      <div class="days">松松已经陪伴你：76天</div>
      <section class="panel">
        <p class="panel-title">宠物档案</p>
        <div class="info-row">
          <div><span>宠物生日</span><strong>09月15日</strong></div>
          <div><span>宠物状态</span><strong>健康</strong></div>
        </div>
        <div class="info-row">
          <div><span>疫苗日</span><strong>12月1号</strong></div>
          <div><span>提醒频率</span><strong>每年一次</strong></div>
        </div>
      </section>
      <button class="primary">互动一下</button>
    `,
  },
  {
    flow: "日常唤醒",
    title: "情感陪伴对话",
    note: "对应 Figma：日常唤醒 / 情感陪伴",
    dot: "#ffe6a8",
    render: () => `
      <div class="dark-bg full"></div>
      <div class="top-icons" style="color:#fff"><span>‹</span><span>⋯</span></div>
      ${petMarkup("small")}
      <div class="chat">
        <div class="bubble">今天看起来有点累，我陪你待一会儿。</div>
        <div class="bubble me">嗯，想听松松说话。</div>
        <div class="bubble">那我先提醒你：今晚别忘了早点休息。</div>
      </div>
    `,
  },
  {
    flow: "行为预判",
    title: "自动比价中",
    note: "对应 Figma：行为预判",
    dot: "#b8dbff",
    render: () => `
      <div class="food-bg full"></div>
      <div class="top-icons"><span>‹</span><span>⋯</span></div>
      <section class="food-card">
        <h2>今日推荐套餐</h2>
        <p>鸡胸肉主食罐 · 12 罐装</p>
        <div class="price"><span>平台比价</span><strong>¥89</strong></div>
      </section>
      <div class="toast">自动比价中</div>
    `,
  },
  {
    flow: "行为预判",
    title: "饿了么该套餐更便宜哦！",
    note: "对应 Figma：行为预判完成态",
    dot: "#b8dbff",
    render: () => `
      <div class="food-bg full"></div>
      <div class="top-icons"><span>‹</span><span>⋯</span></div>
      <section class="food-card">
        <h2>今日推荐套餐</h2>
        <p>鸡胸肉主食罐 · 12 罐装</p>
        <div class="price"><span>饿了么更低价</span><strong>¥76</strong></div>
      </section>
      <div class="toast">饿了么该套餐更便宜哦！</div>
    `,
  },
  {
    flow: "要事提醒",
    title: "AI 语音直接电话预约",
    note: "对应 Figma：要事提醒 / 要事提醒-对话",
    dot: "#6ecf9f",
    render: () => `
      <div class="pet-bg full"></div>
      <div class="top-icons"><span>‹</span><span>✓</span></div>
      <div class="cards">
        <div class="option-card selected">
          <h3>疫苗预约</h3>
          <p>12月1号 · 每年一次</p>
        </div>
        <div class="option-card">
          <h3>洗澡日</h3>
          <p>1号/15号 · 半月一次</p>
        </div>
        <div class="option-card">
          <h3>健康报告</h3>
          <p>根据档案自动生成详细报告。</p>
        </div>
      </div>
      <div class="voice-pad">
        <div class="voice-grid">
          <span class="voice-chip">电话预约</span>
          <span class="voice-chip">改时间</span>
          <span class="voice-chip">提醒我</span>
        </div>
        <div class="big-mic"></div>
      </div>
    `,
  },
  {
    flow: "异常提醒",
    title: "快捷语录与语音",
    note: "对应 Figma：异常提醒 / 异常提醒-语音 / 异常提醒-喂食",
    dot: "#ffc1ce",
    render: () => `
      <div class="dark-bg full"></div>
      <div class="top-icons" style="color:#fff"><span>‹</span><span>⋯</span></div>
      <div class="wake-copy" style="top: 128px; color:#fff">
        <h2>检测到异常状态</h2>
        <p style="color:rgba(255,255,255,.76)">可以使用快捷语录或语音，马上安抚并处理。</p>
      </div>
      <div class="chat">
        <div class="bubble">快捷语录</div>
        <div class="bubble me">语音</div>
        <div class="bubble">喂水</div>
        <div class="bubble">喂食</div>
      </div>
      <div class="voice-pad">
        <div class="voice-grid">
          <span class="voice-chip">快捷语录</span>
          <span class="voice-chip">语音</span>
          <span class="voice-chip">喂食</span>
        </div>
        <div class="big-mic"></div>
      </div>
    `,
  },
];

let current = 0;

const screen = document.querySelector("#screen");
const list = document.querySelector("#screenList");
const timeline = document.querySelector("#timeline");
const flowName = document.querySelector("#flowName");
const screenTitle = document.querySelector("#screenTitle");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");

function petMarkup(size = "default") {
  const scale = size === "small" ? "transform: translateX(-50%) scale(.78); top: 122px;" : "";
  return `
    <div class="hero-pet" style="${scale}">
      <div class="pet-body">
        <div class="pet-ear left"></div>
        <div class="pet-ear right"></div>
        <div class="pet-face"></div>
      </div>
    </div>
  `;
}

function render() {
  const item = screens[current];
  screen.innerHTML = item.render();
  flowName.textContent = item.flow;
  screenTitle.textContent = item.title;

  document.querySelectorAll(".screen-tab").forEach((button, index) => {
    button.classList.toggle("active", index === current);
  });
  document.querySelectorAll(".dot-btn").forEach((button, index) => {
    button.classList.toggle("active", index === current);
  });
}

function go(index) {
  current = (index + screens.length) % screens.length;
  render();
}

screens.forEach((item, index) => {
  const tab = document.createElement("button");
  tab.type = "button";
  tab.className = "screen-tab";
  tab.style.setProperty("--dot", item.dot);
  tab.innerHTML = `<strong>${item.flow}</strong><span>${item.title}</span>`;
  tab.addEventListener("click", () => go(index));
  list.appendChild(tab);

  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "dot-btn";
  dot.title = item.note;
  dot.addEventListener("click", () => go(index));
  timeline.appendChild(dot);
});

prevBtn.addEventListener("click", () => go(current - 1));
nextBtn.addEventListener("click", () => go(current + 1));

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") go(current - 1);
  if (event.key === "ArrowRight") go(current + 1);
});

render();
