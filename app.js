const screeningProjects = [
  {
    title: "九三阅兵全流程仿真预演",
    page: "./parade93.html",
    folder: "./assets/parade93/",
    videos: [
      { title: "仿真与实际转播对照", file: "demo.mp4", poster: "overview.webp" }
    ]
  },
  {
    title: "本科毕业设计",
    page: "./thesis.html",
    folder: "./assets/thesis/",
    videos: [
      { title: "系统原型与答辩演示", file: "答辩加速.mp4", poster: "defense-poster.webp" }
    ]
  },
  {
    title: "第十五届全运会开闭幕式仿真",
    page: "./qyh.html",
    folder: "./assets/qyh/",
    videos: [
      { title: "科技节目 · 小车运动预演", file: "小车.mp4", poster: "cars-poster.webp" },
      { title: "科技节目 · 小车现场效果", file: "cars-live.mp4", poster: "cars-live-poster.webp" },
      { title: "共同家园 · 人群队形预演", file: "共同家园.mp4", poster: "shared-home-poster.webp" },
      { title: "暖场 · 人群队形预演", file: "暖场.mp4", poster: "warmup-poster.webp" }
    ]
  },
  {
    title: "2026 年马年央视春晚台型仿真",
    page: "./cw.html",
    folder: "./assets/cw/",
    videos: [
      { title: "节目台型完整预演", file: "stage-rehearsal.mp4", poster: "图片3.png" },
      { title: "现场节目效果", file: "stage-live.mp4", poster: "stage-live-poster.webp" }
    ]
  },
  {
    title: "Unity VR 密室逃脱",
    page: "./unity.html",
    folder: "./assets/unity/",
    videos: [
      { title: "三间密室完整游玩流程", file: "实验五vr密室逃脱最终版.mp4", poster: "demo-poster.webp" }
    ]
  },
  {
    title: "北理工三维校园世界模型",
    page: "./campus.html",
    folder: "./assets/campus/",
    videos: [
      { title: "校园漫游与交互演示", file: "demo.mp4", poster: "demo-poster.webp" }
    ]
  }
];

const scenes = {
  screening: {
    summary: "项目演示视频与对应的项目介绍",
    body: screeningProjects.map((project) => `
      <section class="screening-project">
        <h3>${project.title}</h3>
        <div class="qyh-grid">
          ${project.videos.map((video) => `
            <figure>
              <video controls playsinline preload="none" poster="${project.folder}${video.poster}" src="${project.folder}${video.file}" aria-label="${video.title}"></video>
              <figcaption>
                <span>${video.title}</span>
                <a href="${project.page}" aria-label="查看${project.title}的项目介绍">项目介绍</a>
              </figcaption>
            </figure>`).join("")}
        </div>
      </section>`).join("")
  },
  board: {
    summary: "三维人体动作生成与控制 · 文本到动作、空间编辑与音乐驱动舞蹈",
    body: `<div class="research-board">
      <header>
        <h3>面向虚拟角色的动作生成与控制</h3>
        <p>我在研究怎样用文本、音乐、空间轨迹和局部姿态控制三维人体动作。比如让角色把手抬高一点时，模型需要判断手能否到达目标、躯干是否需要配合，以及哪些原有动作应该保留。</p>
        <p>研究以扩散模型和 Transformer 为基础，结合人体运动学与约束可行性分析，关注生成动作的自然程度、对控制条件的响应，以及条件冲突时系统如何反馈。</p>
      </header>
      <section>
        <h3>已完成的实验</h3>
        <div class="research-experiments">
          <div>
            <h4>文本到动作 · HumanML3D / MDM</h4>
            <p>复现数据处理、模型推理和定量评估流程，从文本条件生成动作，恢复三维骨架并可视化。对照随机种子、引导强度和文本描述，观察生成结果的变化。</p>
          </div>
          <div>
            <h4>空间控制 · OmniControl</h4>
            <p>定制稀疏关键帧、多关节轨迹和自定义空间控制输入，构造语义与轨迹冲突、目标不可达、控制条件突变等样例，检查模型在复杂约束下的表现。</p>
          </div>
          <div>
            <h4>状态感知的局部编辑 · 三维运动学</h4>
            <p>用正向运动学计算末端位置，再通过数值优化和可达性分析比较不同初始姿态。先行实验验证了初始身体状态会影响完成同一目标所需调整的关节范围。</p>
          </div>
          <div>
            <h4>音乐驱动舞蹈 · TeMuDance / FlowerDance</h4>
            <p>复现并对比音乐、文本风格和舞种标签等条件下的生成结果，通过动作可视化分析风格、节奏及控制条件的一致性。</p>
          </div>
        </div>
      </section>
      <section>
        <h3>当前研究方向</h3>
        <p>正在探索用共享的动作生成骨干配合轻量条件适配模块，让不同 conditions 可以按需输入、自由组合。</p>
        <ul>
          <li><strong>细粒度时空控制</strong>　按关节和时间段设置不同的控制强度。</li>
          <li><strong>局部编辑与动作保留</strong>　只调整完成目标所需的部分，尽量保留其他关节的运动、原有节奏和风格。</li>
          <li><strong>约束可行性</strong>　识别不可达目标、关节限制和多条件冲突，探索怎样给出有用的反馈。</li>
          <li><strong>多模态舞蹈</strong>　研究音乐节奏、文本语义和舞蹈风格如何协同控制同一段动作。</li>
        </ul>
      </section>
      <section>
        <h3>技术基础与科研流程</h3>
        <ul>
          <li><strong>模型与条件控制</strong>　Python、PyTorch、Transformer、扩散模型、Classifier-Free Guidance（CFG）、CLIP。</li>
          <li><strong>人体表示与几何</strong>　HumanML3D、SMPL / SMPL-X、骨架恢复、三维运动学、数值优化与可达性分析。</li>
          <li><strong>论文与实验</strong>　整理基线论文、数据集和评估基准。复现预处理、推理和评测流程，固定输入条件做对照，用定量指标、骨架可视化和失败样例核对结果。</li>
        </ul>
      </section>
      <section>
        <h3>长期目标</h3>
        <p>希望让非专业用户也能灵活创作和编辑角色动作，并把单人动作控制逐步扩展到人物与场景、人物之间以及群体的交互，服务数字人、动画和虚拟现实应用。</p>
      </section>
    </div>`
  },
  robot: {
    summary: "智能体辅助构建三维校园，关注具身交互与世界模型",
    body: `<article class="paper feature-project" id="campus-world">
      <a href="./campus.html"><img src="./assets/campus/overview.webp" alt="北理工中关村校区三维总览" width="1600" height="875" loading="lazy"><h3>北理工三维校园世界模型</h3></a>
      <p>基于智能体协作的由 Three.js 参数化建模、道路优先的 A* 导航和昼夜四季切换等功能组成的交互系统。</p>
    </article>`
  },
  camera: {
    summary: "计算机视觉 · 局部纹样匹配与开放集聚类",
    body: `<article class="paper feature-project">
      <a href="./vision.html"><img src="./assets/vision/cover.webp" alt="猞猁、火蝾螈、赤蠵龟和得州角蜥的身份纹样" width="1280" height="310" loading="lazy"><h3>野生动物个体重识别</h3></a>
      <p>从四种动物的斑纹和鳞片出发，把 2,409 张野生动物照片按个体分组。</p>
    </article>`
  },
  model: {
    summary: "三维建模、Unity VR 交互、Unreal Engine 仿真",
    body: `<div class="paper feature-project">
    <a href="./parade93.html"><img src="./assets/parade93/overview.webp" alt="九三阅兵预演中从高处俯视广场的仿真画面"><h3>九三阅兵全流程仿真预演</h3></a>
    <p>Unreal Engine 场景建模、全流程仿真与转播镜头预演。</p></div>
    <div class="paper feature-project">
    <a href="./thesis.html"><img src="./assets/thesis/cover.png" alt="用五种颜色区分部件的三维模型，右侧附分类图例" width="1263" height="705" loading="lazy"><h3>本科毕设｜智能化建模、部件化分割与参数化编辑</h3></a>
    <p>从二维图像智能化生成可分割可编辑的三维网格，并在 Unreal Engine 中验证实验效果。</p></div>
    <article class="paper feature-project" id="national-games">
      <a href="./qyh.html"><img src="./assets/qyh/视频投影功能.png" alt="全运会虚拟舞台与吊屏预演画面" loading="lazy"><h3>第十五届全国运动会开闭幕式仿真</h3></a>
      <p>台型仿真、小车科技节目预演、人群点位调度与闭幕式座椅布局。</p>
    </article>
    <article class="paper feature-project" id="spring-festival-gala">
      <a href="./cw.html"><img src="./assets/cw/系统图片1.png" alt="马年春晚虚拟演播厅舞台外观" loading="lazy"><h3>2026 年央视马年春节联欢晚会虚拟仿真</h3></a>
      <p>节目台型配置、动态预演与机械数据保障。</p>
    </article>
    <article class="paper feature-project" id="maintenance-workshop">
      <a href="./workshop.html"><img src="./assets/workshop/封面.png" alt="虚拟车间工位总览界面" width="1477" height="859" loading="lazy"><h3>高铁维修车间数字孪生</h3></a>
      <p>排程驱动仿真、工位状态与报警处理、参数化运输、人员操作动作孪生。</p>
    </article>
    <article class="paper feature-project" id="unity-escape-room">
      <a href="./unity.html"><img src="./assets/unity/封面1.png" alt="Unity 密室的室内场景与手柄射线" width="930" height="660" loading="lazy"><h3>Unity VR 密室逃脱游戏</h3></a>
      <p>三间密室串联解密故事线，使用unity与虚拟手柄实现。</p>
    </article>`
  },
  terminal: {
    summary: "视觉模型与实验评测、三维生成与仿真、Coding Agent 辅助开发",
    body: `<div class="terminal-topics">
      <section>
        <h3>视觉模型与实验评测</h3>
        <p class="terminal-tools">Python · PyTorch</p>
        <p>图像预处理、视觉特征提取与检索、局部几何匹配、模型训练与微调。用基线对照、消融实验和失败样例分析判断改动是否有效。</p>
      </section>
      <section>
        <h3>交互仿真与空间建模</h3>
        <p class="terminal-tools">Unreal Engine · Unity XR · C++ · C# · Three.js</p>
        <p>参数化场景搭建、数字孪生、游戏引擎架构、XR 交互与路径规划。验证交互流程与仿真数据。</p>
      </section>
      <section>
        <h3>三维生成与几何处理</h3>
        <p class="terminal-tools">图像到三维 · 点云分割 · 网格处理</p>
        <p>从图像生成三维网格，对标注网格进行点云采样和数据增强，训练点云部件分割模型，并将预测标签映射回网格，支持部件级编辑和引擎验证。</p>
      </section>
      <section>
        <h3>Coding Agent 辅助开发</h3>
        <p class="terminal-tools">任务拆解 · 多文件开发 · 回归验证</p>
        <p>把需求拆成可运行、可检查的任务，用 Coding Agent 辅助原型开发与调试，再根据运行截图、测试结果和失败样例定位问题并验证修复。</p>
      </section>
    </div>`
  },
  files: {
    summary: "陈松宇 · 教育背景、项目经历、荣誉与技能",
    body: `<div class="archive-profile">
      <header class="archive-intro">
        <h3>陈松宇</h3>
        <p>北京理工大学计算机科学与技术直博生，项目实践涵盖三维交互、虚拟仿真、数字孪生、
        计算机视觉、深度学习、智能体协作等方向。</p>
        <div class="archive-contact" aria-label="联系邮箱">
          <a href="mailto:sychen2004@163.com">sychen2004@163.com</a>
          <a href="mailto:3120265720@bit.edu.cn">3120265720@bit.edu.cn</a>
        </div>
      </header>
      <details open>
        <summary>教育背景</summary>
        <ul>
          <li><strong>2026.09 至今 · 北京理工大学</strong>｜计算机科学与技术，直博</li>
          <li><strong>2022.09–2026.06 · 北京理工大学</strong>｜计算机科学与技术，本科，专业排名 24 / 114</li>
        </ul>
        <h3 class="archive-subtitle">课程成绩</h3>
        <p class="archive-course-note">线性代数 100、虚拟现实技术 100、程序设计方法与实践 99、大数据可视化与可视分析 98、强化学习 96、语音识别与合成 95、概率论与数理统计 94、计算机新技术专题 93、深度学习基础 92、大学物理 91、面向对象技术与方法 91、机器学习 91、数值分析 90、操作系统 90、人机交互 90、软件工程基础 90、中国近代史纲要 96、毛泽东思想和中国特色社会主义理论体系概论 95。</p>
        <p><strong>英语</strong>　CET-4 637，CET-6 565。</p>
      </details>
      <details open>
        <summary>项目经历</summary>
        <p><strong>2024.08 至今 · 数字表演与仿真北京市重点实验室</strong></p>
        <div class="archive-projects">
        <section>
        <h3 class="archive-subtitle">大型活动仿真与数据保障</h3>
        <ul>
          <li><strong>2025 哈尔滨亚冬会开闭幕式</strong>｜负责开闭幕式全流程仿真与人员点位调度数据保障。</li>
          <li><a href="./parade93.html">九三阅兵全流程仿真预演</a>｜参与 GIS 数据比对、Unreal Engine 仿真预演与央视转播镜头模拟。</li>
          <li><a href="./qyh.html">第十五届全运会开闭幕式仿真</a>｜参与节目流程和舞台效果预演、人员调度与座椅布局仿真。</li>
          <li><a href="./cw.html">2026 年马年央视春晚台型仿真</a>｜负责节目台型预演与数据保障。</li>
        </ul>
        </section>
        <section>
        <h3 class="archive-subtitle">数字孪生与虚拟现实交互</h3>
        <ul>
          <li><a href="./workshop.html">高铁维修车间数字孪生</a>｜完成设备状态、维修工序、运输路线和人员作业的交互开发与数据验证。</li>
          <li><strong>2024 央视南水北调特别节目</strong>｜负责 VR 场景搭建、交互脚本模拟与虚拟现实影片制作。</li>
          <li><a href="./unity.html">Unity VR 密室逃脱</a>｜通过虚拟手柄操作场景物品，实现线索搜集和解谜。</li>
        </ul>
        </section>
        <section>
        <h3 class="archive-subtitle">三维建模与智能体协作</h3>
        <ul>
          <li><a href="./thesis.html">装备智能化建模流程与系统</a>｜研究三维模型生成、部件分割与参数化编辑。</li>
          <li><a href="./campus.html">北理工三维校园世界模型</a>｜用智能体辅助参数化建模与交互开发，实现校园漫游和 A* 步行导航。</li>
        </ul>
        </section>
        <section>
        <h3 class="archive-subtitle">计算机视觉与个体识别</h3>
        <ul>
          <li><a href="./vision.html">野生动物个体重识别</a>｜按物种匹配纹样并对测试照片进行个体分组。</li>
        </ul>
        </section>
        </div>
      </details>
      <details open>
        <summary>荣誉与竞赛</summary>
        <ul>
          <li>2026 年北京市优秀毕业生</li>
          <li>2026 年北京理工大学优秀毕业生</li>
          <li>2026 年北京理工大学优秀毕业论文</li>
          <li>2024 年美国大学生数学建模竞赛 H 奖</li>
          <li>2025 年美国大学生数学建模竞赛 H 奖</li>
          <li>2024 年全国大学生数学建模竞赛北京市二等奖</li>
          <li>全国大学生统计建模大赛校级一等奖</li>
          <li>第 21 届世纪杯课外学术科技作品竞赛一等奖</li>
          <li>2022–2023 学年北理工机甲大师赛三等奖</li>
          <li>2022–2023 学年校级优秀学生</li>
          <li>2023–2024 学年校级优秀学生干部</li>
        </ul>
      </details>
      <details open>
        <summary>技能与实践</summary>
        <ul>
          <li><strong>编程与算法</strong>｜Python、C++、机器学习与深度学习。熟悉大模型、强化学习和智能体开发。</li>
          <li><strong>三维与仿真</strong>｜Unreal Engine、Unity、VR 交互、三维建模、数字孪生。</li>
          <li><strong>校园与志愿服务</strong>｜本科期间担任班级团支书，组织学习会与团日活动 50 余次。参与公益家教与社会实践，累计志愿服务超过 100 小时。</li>
        </ul>
      </details>
    </div>`
  },
  notice: {
    summary: "研究兴趣与联系方式",
    body: `<div class="pin">
      <h3>研究兴趣</h3>
      <p>多模态模型的空间理解与三维生成，把图像和语言里的空间信息转成可编辑的场景/资产，并在其中完成交互操作。</p>
      <p>具身智能中的世界模型、视觉语言动作模型（VLA），以及如何用仿真、可验证的任务和失败反馈做智能体评测与后训练。</p>
      <p>大模型算法相关研究，深度学习算法、强化学习、模型微调等。</p>
      <p>欢迎交流相关研究。</p>
      <p>联系邮箱　<a href="mailto:3120265720@bit.edu.cn">3120265720@bit.edu.cn</a></p>
    </div>`
  }
};

const room = document.querySelector("#room");
const visitor = document.querySelector("#visitor");
const nearby = document.querySelector("#nearby");
const dialog = document.querySelector("#scene");
const content = document.querySelector("#scene-content");
const mode = document.querySelector("#mode");
const lab3d = document.querySelector("#lab-3d");
const props = [...room.querySelectorAll("[data-scene]")].map((button) => {
  const [x, y] = button.dataset.spot.split(",").map(Number);
  return { button, x, y, id: button.dataset.scene };
});
const labels3d = document.querySelector("#lab-three-labels");
const objects3d = props.map((prop) => {
  const label = document.createElement("button");
  label.type = "button";
  label.className = "lab-three-label";
  label.textContent = prop.button.textContent;
  label.addEventListener("click", () => openScene(prop, label));
  labels3d.append(label);
  return { id: prop.id, label };
});
let loading3d;
let view3d;
const position = { x: 50, y: 84 };
let nearest;
let opener;

function move(x, y) {
  position.x = Math.min(92, Math.max(8, x));
  position.y = Math.min(88, Math.max(30, y));
  visitor.style.left = position.x + "%";
  visitor.style.top = position.y + "%";
  nearest = props.find((prop) => Math.hypot(prop.x - position.x, prop.y - position.y) < 8);
  for (const prop of props) prop.button.classList.toggle("is-near", prop === nearest);
  nearby.textContent = nearest ? nearest.button.textContent + " · 按 E 查看" : "从门口出发，看看桌上放了什么。";
}

function openScene(prop, source) {
  if (dialog.open) return;
  opener = source;
  const { id, button } = prop;
  dialog.dataset.view = id;
  dialog.style.setProperty("--origin", button.style.getPropertyValue("--x") + " " + button.style.getPropertyValue("--y"));
  document.querySelector("#scene-title").textContent = button.textContent;
  content.innerHTML = scenes[id].body;
  dialog.showModal();
  document.querySelector("#close-scene").focus();
}

dialog.addEventListener("close", () => {
  content.replaceChildren();
  opener?.focus({ preventScroll: true });
});

content.addEventListener("play", (event) => {
  if (dialog.dataset.view !== "screening") return;
  for (const video of content.querySelectorAll("video")) {
    if (video !== event.target) video.pause();
  }
}, true);

for (const prop of props) {
  prop.button.addEventListener("click", () => {
    move(prop.x, prop.y);
    openScene(prop, prop.button);
  });
  const row = document.createElement("article");
  row.className = "index-row";
  const link = document.createElement("button");
  link.type = "button";
  link.textContent = prop.button.textContent;
  link.addEventListener("click", () => openScene(prop, link));
  const summary = document.createElement("p");
  summary.textContent = scenes[prop.id].summary;
  if (prop.id === "model") {
    const project = document.createElement("a");
    project.href = "./parade93.html";
    project.textContent = "九三阅兵全流程仿真预演";
    const thesis = document.createElement("a");
    thesis.href = "./thesis.html";
    thesis.textContent = "本科毕设｜智能化建模与部件化编辑";
    const games = document.createElement("a");
    games.href = "./qyh.html";
    games.textContent = "第十五届全国运动会开闭幕式仿真";
    const gala = document.createElement("a");
    gala.href = "./cw.html";
    gala.textContent = "2026 年马年春节联欢晚会仿真";
    const workshop = document.createElement("a");
    workshop.href = "./workshop.html";
    workshop.textContent = "高铁维修车间数字孪生";
    const unity = document.createElement("a");
    unity.href = "./unity.html";
    unity.textContent = "Unity VR 密室逃脱";
    summary.prepend(project, document.createElement("br"), thesis, document.createElement("br"), games, document.createElement("br"), gala, document.createElement("br"), workshop, document.createElement("br"), unity, document.createElement("br"));
  }
  if (prop.id === "robot") {
    const campus = document.createElement("a");
    campus.href = "./campus.html";
    campus.textContent = "北理工三维校园世界模型";
    summary.prepend(campus, document.createElement("br"));
  }
  if (prop.id === "camera") {
    const vision = document.createElement("a");
    vision.href = "./vision.html";
    vision.textContent = "野生动物个体重识别";
    summary.prepend(vision, document.createElement("br"));
  }
  row.append(link, summary);
  document.querySelector("#index").append(row);
}

const directions = {
  w: [0, -3], arrowup: [0, -3], s: [0, 3], arrowdown: [0, 3],
  a: [-3, 0], arrowleft: [-3, 0], d: [3, 0], arrowright: [3, 0]
};
document.addEventListener("keydown", (event) => {
  if (dialog.open || !lab3d.hidden || location.hash === "#browse" || event.altKey || event.ctrlKey || event.metaKey) return;
  const key = event.key.toLowerCase();
  if (key === "e" && nearest) {
    event.preventDefault();
    openScene(nearest, room);
  }
  const delta = directions[key];
  if (!delta) return;
  event.preventDefault();
  move(position.x + delta[0], position.y + delta[1]);
});
room.addEventListener("click", (event) => {
  if (event.target.closest("button")) return;
  const box = room.getBoundingClientRect();
  move(100 * (event.clientX - box.left) / box.width, 100 * (event.clientY - box.top) / box.height);
  room.focus({ preventScroll: true });
});

function loadLabScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = () => {
      script.remove();
      reject(new Error("Unable to load " + src));
    };
    document.head.append(script);
  });
}

async function showLab3d() {
  const status = document.querySelector("#lab-three-status");
  const stage = document.querySelector("#lab-three-stage");
  stage.classList.remove("lab-three-fallback");
  status.hidden = false;
  status.textContent = "正在加载三维场景…";
  try {
    if (!window.LabThree) await loadLabScript("./vendor/lab-three.js");
    if (!window.createLab3d) await loadLabScript("./room3d.js");
    view3d = window.createLab3d(stage, objects3d, () => dialog.open);
    status.hidden = true;
    view3d.setActive(!lab3d.hidden);
  } catch (error) {
    console.warn("3D lab unavailable", error);
    stage.classList.add("lab-three-fallback");
    status.textContent = "当前设备无法显示三维场景。可点击下方入口查看内容，或返回二维。";
  }
}

function updateMode(event) {
  const browsing = location.hash === "#browse";
  const destination = location.hash;
  const spatial = destination === "#lab-3d";
  document.querySelector("#lab").hidden = spatial;
  lab3d.hidden = !spatial;
  mode.textContent = spatial ? "返回二维" : browsing ? "返回实验室" : "三维浏览";
  mode.href = spatial || browsing ? "#lab" : "#lab-3d";
  if (view3d) view3d.setActive(spatial);
  else if (spatial && !loading3d) {
    loading3d = showLab3d().finally(() => { loading3d = undefined; });
  }
  if (destination === "#sand-table" || destination === "#robot-bench" || destination === "#camera-bench") {
    // A return link opens its scene once. Refresh the lab as the default view.
    history.replaceState(history.state, "", "#lab");
    const reloading = !event && performance.getEntriesByType("navigation")[0]?.type === "reload";
    if (!reloading) document.querySelector(destination).click();
  }
}
window.addEventListener("hashchange", updateMode);
move(position.x, position.y);
updateMode();

function paintRoom() {
  const ctx = document.querySelector("#floor").getContext("2d");
  if (!ctx) return;
  function rect(x, y, w, h, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
  }
  function surface(x, y, w, h, color, depth = 12) {
    rect(x + 8, y + 10, w, h + depth, "#372b2b48");
    rect(x, y + depth, w, h, "#594435");
    rect(x, y, w, h, color);
    rect(x + 3, y + 3, w - 6, 2, "#fff4d155");
  }

  rect(0, 0, 960, 590, "#ae8b65");
  const woods = ["#b18e67", "#ba9871", "#b4936e", "#a98560"];
  for (let row = 0; row < 19; row++) {
    for (let col = -1; col < 8; col++) {
      rect(col * 142 + (row % 2) * 71, row * 32, 140, 31, woods[(row * 7 + col + 4) % 4]);
    }
  }
  rect(0, 0, 960, 117, "#66796a");
  rect(0, 0, 960, 17, "#36473d");
  rect(0, 112, 960, 8, "#42564a");
  rect(0, 120, 18, 470, "#5c4a3d");
  rect(942, 120, 18, 470, "#5c4a3d");

  // Projection screen and whiteboard along the back wall.
  surface(145, 43, 174, 65, "#293932", 7);
  rect(153, 49, 158, 51, "#e0e6d6");
  rect(178, 61, 48, 3, "#9ab1a4");
  rect(178, 70, 103, 3, "#aabcae");
  surface(408, 45, 161, 62, "#e8e8d3", 7);
  rect(423, 56, 65, 3, "#71877f");
  rect(428, 65, 94, 3, "#9aab91");
  rect(515, 88, 36, 5, "#c18960");

  // Robot bench, camera, and terminal.
  surface(652, 80, 183, 100, "#bf9364");
  rect(751, 91, 42, 31, "#42554f");
  rect(758, 76, 28, 28, "#d4c6a6");
  rect(765, 83, 14, 7, "#4e7670");
  rect(741, 101, 9, 18, "#d7c58e");
  rect(796, 101, 10, 18, "#d7c58e");
  surface(100, 252, 140, 99, "#caab81");
  rect(120, 268, 66, 39, "#344140");
  rect(176, 275, 38, 25, "#272e30");
  rect(198, 281, 15, 13, "#8caaa3");
  rect(135, 262, 19, 8, "#4f655f");
  surface(720, 252, 143, 97, "#b68c61");
  surface(738, 259, 91, 47, "#293d35", 5);
  rect(744, 266, 77, 29, "#6a9880");
  rect(752, 274, 37, 3, "#c7ddba");
  rect(752, 283, 26, 3, "#aec5a4");

  // Campus model with paths, miniature buildings and planted blocks.
  surface(340, 232, 283, 156, "#b9926c");
  rect(354, 245, 255, 132, "#779270");
  rect(355, 301, 253, 18, "#e7d4a7");
  rect(474, 247, 19, 129, "#e7d4a7");
  for (const [x, y, w] of [[370, 256, 55], [500, 264, 68], [370, 334, 52], [510, 338, 61]]) {
    surface(x, y, w, 25, "#e7dcc3", 6);
  }
  for (const [x, y] of [[440, 273], [450, 287], [581, 280], [591, 347], [440, 350]]) {
    ctx.beginPath();
    ctx.fillStyle = "#42664e";
    ctx.arc(x, y, 7, 0, 2 * Math.PI);
    ctx.fill();
  }

  surface(124, 412, 152, 74, "#8a9b8b");
  for (let i = 0; i < 3; i++) {
    rect(133 + i * 44, 421, 39, 47, "#aab5a2");
    rect(144 + i * 44, 431, 17, 4, "#4c6155");
  }
  surface(681, 414, 145, 78, "#a76a49");
  rect(692, 424, 41, 34, "#e1ce99");
  rect(750, 425, 56, 39, "#f1dfbf");
  rect(442, 513, 77, 46, "#617a6b");
  rect(448, 518, 65, 3, "#b5c2a5");
  rect(0, 564, 425, 26, "#4a3c32");
  rect(535, 564, 425, 26, "#4a3c32");
}
paintRoom();
