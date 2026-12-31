/* BEYOND (STAR Vol. II) · Deep Space Realism Archive — Museum 2.0 Interactive Controller */

const WORKS_CATALOG = [
  // Chapter I · Series E (4 works · 12-Col Swiss Coordinates: 6+6 / 2..11 / 12)
  {
    code: "E1",
    chapter: "series-e",
    gridCol: "col-1-6",
    title: "双日凌空",
    en: "Kepler-16b · Binary Sunset",
    aspect: "2.35:1",
    lens: "8K BANDS · 8192PX RING",
    spp: "256 SPP",
    quote: "双星系统交错投下的冷暖双影，让系外气态巨行星的急流云带与前景冰卫星呈现出太阳系中绝无仅有的双光晨昏。",
    source: "KEPLER-16 AB · 天鹅座 · 245 光年",
    note: "以 8K 纬向急流与开尔文—亥姆霍兹涡旋重构环双星行星 Kepler-16b，搭配 8192px 林德布拉德共振细环与物理多重大气散射，冷蓝主星与暖橙红矮伴星在冰卫星地平线投出清晰的冷暖双影。",
  },
  {
    code: "E2",
    chapter: "series-e",
    gridCol: "col-7-6",
    title: "两亿公里巨环",
    en: "J1407b · Super-Saturn Rings",
    aspect: "2.35:1",
    lens: "180-HARMONIC SUPER-RINGS",
    spp: "256 SPP",
    quote: "宽度达土星环两百倍的史诗级尘冰巨环铺满整个天幕，行星本体拉出的绝对漆黑本影如刀锋般将同心环系一劈两半。",
    source: "1SWASP J140747.93-394542.6 B · 半人马座 · 451 光年",
    note: "基于 8192px 径向 180 阶谐波密度波与牧羊卫星清缝模型，呈现“超级土星”J1407b 跨越上亿公里的致密环系与行星大气微涡旋细节。",
  },
  {
    code: "E4",
    chapter: "series-e",
    gridCol: "col-2-10",
    title: "永昼与永夜的缝隙",
    en: "Proxima Centauri b · Eyeball Terminator",
    aspect: "2.35:1",
    lens: "8K CLOUDS · MULTI-SCATTER ATMO",
    spp: "256 SPP",
    quote: "被红矮星潮汐锁定的眼球世界：永昼极点翻涌着巨型积云风暴眼，永夜背面冻结成冰原，唯有晨昏交界留下一圈温柔的暮光海。",
    source: "PROXIMA CENTAURI B · 半人马座 · 4.24 光年",
    note: "采用真实 NASA 8K 积云胞与球面多臂气旋拓扑、立体云影及物理瑞利—米氏多重大气散射，从轨道俯瞰距离地球最近的系外宜居带行星。",
  },
  {
    code: "E5",
    chapter: "series-e",
    gridCol: "col-1-12",
    title: "视界边缘",
    en: "Sgr A* · Relativistic Event Horizon",
    aspect: "2.35:1",
    lens: "KERR a*=0.94 · SSAA 2× EXR",
    spp: "224 SPP",
    quote: "极端引力将吸积盘背后的光子折弯为上下环抱的刀锋光环；左侧相对论多普勒蓝移炽白耀眼，一粒微缩永恒号静悬于黑洞深渊之前。",
    source: "SAGITTARIUS A* · 银河系银心 · 26,670 光年",
    note: "由自研克尔旋转黑洞（a*=0.94）弯曲测地线光追器计算双倍超采样 HDR，真实再现相对论多普勒不对称增亮、引力红移与三阶磁流体灯丝结构，并以微缩永恒号建立人类尺度锚点。",
  },

  // Chapter II · Series G (3 vertical works · 12-Col Swiss Coordinates: 6+6 / 5..8)
  {
    code: "G2",
    chapter: "series-g",
    gridCol: "col-1-6",
    title: "光年绝壁",
    en: "NGC 3324 · Cosmic Cliffs",
    aspect: "2:3",
    lens: "UNBIASED OPENVDB VOLUME",
    spp: "256 SPP",
    quote: "数光年高的星际分子云山脉在炽热新生恒星的紫外辐射下缓缓蒸发，暗铜金尘崖与深靛蓝电离空腔交织出崇高的宇宙风景。",
    source: "CARINA NEBULA NGC 3324 · 船底座 · 7,600 光年",
    note: "完全在 Blender 3D 中以多尺度域扭曲 OpenVDB 体积云与无偏空散射（Unbiased Null Scattering）路径追踪构建，以克制暗铜金与深靛蓝还原船底座绝壁的三维纵深光影。",
  },
  {
    code: "G5",
    chapter: "series-g",
    gridCol: "col-7-6",
    title: "恒星的最后一次呼吸",
    en: "NGC 7293 · Helix Nebula",
    aspect: "4:5",
    lens: "6.6K ARCHIVE · ZERO-DENOISE",
    spp: "NATIVE 16-BIT",
    quote: "类太阳恒星生命终点抛出的多层电离气体壳，在中心白矮星的孤冷微光下舒展成数百道指向核心的放射状彗星结。",
    source: "HELIX NEBULA NGC 7293 · 宝瓶座 · 655 光年",
    note: "以 ESA/Hubble 6.6K 无划痕全幅母版保留原生锐度与关闭降噪涂抹，完整呈现中央白矮星周围数百个细腻的电离彗星结与青氧—琥珀—深红三层色域过渡。",
  },
  {
    code: "G3",
    chapter: "series-g",
    gridCol: "col-5-4",
    title: "创生银盐",
    en: "M16 · Pillars in Silver Gelatin",
    aspect: "9:21",
    lens: "UNBIASED VDB · 16-BIT MONO",
    spp: "256 SPP",
    quote: "剥离一切彩色滤镜，仅以近红外银盐黑白的极窄竖碑构图，将四光年高的星际尘埃巨柱凝铸为沉默的粗野主义纪念碑。",
    source: "EAGLE NEBULA M16 · 巨蛇座 · 5,700 光年",
    note: "采用 9:21 垂直神殿画幅与 16-bit 暗房黑白影调曲线，通过三维 OpenVDB 体积尘埃柱的边缘背光散射与内部深黑吸收，向第一卷 C3/C13 黑白竖碑遥相呼应。",
  },

  // Chapter III · Series X (3 widescreen works · 12-Col Swiss Coordinates: 12 / 2..11 / 12)
  {
    code: "X1",
    chapter: "series-x",
    gridCol: "col-1-12",
    title: "草帽光刃",
    en: "M104 · Sombrero Galaxy",
    aspect: "2.35:1",
    lens: "768³ VDB · 1.15M STARS · 8K GC",
    spp: "256 SPP",
    quote: "漆黑立体的多层赤道暗尘悬崖将香槟金球状核球斜切为二，星尘河在尘埃裂谷间隐约闪烁，数千个古老球状星团如金沙浮游于银晕之中。",
    source: "MESSIER 104 (NGC 4594) · 室女座 · 3,110 万光年",
    note: "基于 Blender 3D 768×768×64（160 MB）四通道稀疏 OpenVDB 暗尘盘、各向异性亚体素微雕与能量守恒校准的 115 万颗立体恒星及 8,000 个球状星团完整物理渲染。",
  },
  {
    code: "X2",
    chapter: "series-x",
    gridCol: "col-2-10",
    title: "四十亿年后的夜空",
    en: "M31 · Andromeda Rising",
    aspect: "2.35:1",
    lens: "3D ICY MOON · 4K M31 SKY",
    spp: "224 SPP",
    quote: "站在银河系边缘一颗冰封卫星的轨道上，四十亿年后迫近相撞的仙女座大星系以斜压天穹的姿态升起于微光地平线之上。",
    source: "MESSIER 31 (NGC 224) · 仙女座 · 254 万光年",
    note: "前景以 Blender 3D 冰卫星球面高程与物理临边大气构筑轨道视点，背景融合全分辨率 M31 旋臂尘埃带与 M32/M110 伴星系，记录银河与仙女座相逢前的宁静瞬间。",
  },
  {
    code: "X4",
    chapter: "series-x",
    gridCol: "col-1-12",
    title: "十万光年的拥抱",
    en: "NGC 4038/39 · Antennae Galaxies",
    aspect: "2.35:1",
    lens: "2.5M N-BODY · 640×384×160 VDB",
    spp: "192 SPP",
    quote: "两座螺旋星系在亿年尺度的引力共舞中交错融合，潮汐力将数百万恒星拉扯成跨越数十万光年的修长银白弧线，激波前沿绽放出串串绯红星暴。",
    source: "NGC 4038 / NGC 4039 · 乌鸦座 · 4,500 万光年",
    note: "遵循 Toomre & Toomre (1972) 真顺行温和倾角引力动力学模拟，结合 250 万颗冷盘粒子、三维局部密度焦散收束与 640×384×160 VDB 星雾，在纯黑虚空中绘出宇宙级引力书法。",
  },
];

let manifestData = {};
let activeIndex = -1;
let introRevealTimer = null;
let introLockActive = false;
let lastPointerY = -1;
let lastPointerX = -1;
let isTouchInteraction = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
let touchChromeVisible = true;
let singleTapTimer = null;
let lastTapTime = 0;
let lastTapX = 0;
let lastTapY = 0;

// Unified Multi-Pointer Pan / Pinch / Swipe-to-Navigate / Pull-Down-to-Close state
const activePointers = new Map();
const viewState = {
  scale: 1,
  tx: 0,
  ty: 0,
  dragging: false,
  gestureMode: "none",
  startX: 0,
  startY: 0,
  startTime: 0,
  origTx: 0,
  origTy: 0,
  moved: false,
  swipeDx: 0,
  dismissDy: 0,
  pinchDist: 0,
  pinchScale: 1,
  pinchMidX: 0,
  pinchMidY: 0,
  pinchOrigTx: 0,
  pinchOrigTy: 0,
};

const dialog = document.getElementById("lightbox");
const lbCode = document.getElementById("lb-code");
const lbTitle = document.getElementById("lb-title");
const lbEn = document.getElementById("lb-en");
const lbCounter = document.getElementById("lb-counter");
const lbQuote = document.getElementById("lb-quote");
const lbNote = document.getElementById("lb-note");
const lbSpecs = document.getElementById("lb-specs");
const lbPlacard = document.getElementById("lb-placard");
const lbViewport = document.getElementById("lb-viewport");
const lbCanvas = document.getElementById("lb-canvas");
const lbImgLow = document.getElementById("lb-img-low");
const lbImgHi = document.getElementById("lb-img-hi");
const lbLoading = document.getElementById("lb-loading");
const btnZoomOut = document.getElementById("btn-zoom-out");
const btnZoomReset = document.getElementById("btn-zoom-reset");
const btnZoomIn = document.getElementById("btn-zoom-in");
const btnInfo = document.getElementById("btn-info");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnLbClose = document.getElementById("btn-lb-close");
const progressBar = document.getElementById("progress-bar");

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayer(element) {
  if (!element.open) return;
  if (!supportsTopLayerExit()) {
    element.setAttribute("data-closing", "");
    const animations = element.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 600)),
      ]);
    }
    if (!element.hasAttribute("data-closing")) return;
    element.removeAttribute("data-closing");
  }
  element.close();
}

function yieldToMain() {
  if ("scheduler" in window && typeof scheduler.yield === "function") {
    return scheduler.yield();
  }
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function setTouchChrome(visible) {
  touchChromeVisible = visible;
  const showSideOnTablet = visible && window.innerWidth > 640;
  dialog.classList.toggle("show-top", visible);
  dialog.classList.toggle("show-bottom", visible);
  dialog.classList.toggle("show-nav", showSideOnTablet);
  if (visible) flushPlacardSync();
}

function updateChromeFromPointer(clientX, clientY) {
  if (!dialog.open || introLockActive || isTouchInteraction) return;
  if (viewState.dragging) {
    dialog.classList.remove("show-top", "show-bottom", "show-nav");
    return;
  }
  const h = window.innerHeight;
  const w = window.innerWidth;
  const inTop = clientY >= 0 && clientY <= Math.max(96, h * 0.14);
  const inBottom = clientY >= h - Math.max(150, h * 0.20) && clientY <= h;
  const inSide = clientX >= 0 && (clientX <= 110 || clientX >= w - 110) && !inTop && !inBottom;

  dialog.classList.toggle("show-top", inTop);
  dialog.classList.toggle("show-bottom", inBottom);
  dialog.classList.toggle("show-nav", inSide);
  if (inBottom) flushPlacardSync();
}

function revealAllChromeBriefly(durationMs = 2600) {
  clearTimeout(introRevealTimer);
  if (isTouchInteraction) {
    introLockActive = false;
    setTouchChrome(true);
    return;
  }
  introLockActive = true;
  dialog.classList.add("show-top", "show-bottom", "show-nav");
  introRevealTimer = setTimeout(() => {
    introLockActive = false;
    if (!dialog.open || isTouchInteraction) return;
    if (lastPointerX >= 0 && lastPointerY >= 0) {
      updateChromeFromPointer(lastPointerX, lastPointerY);
    } else {
      dialog.classList.remove("show-top", "show-bottom", "show-nav");
    }
  }, durationMs);
}

function flashTopChrome(durationMs = 1800) {
  if (isTouchInteraction) {
    setTouchChrome(true);
    return;
  }
  if (introLockActive) return;
  dialog.classList.add("show-top");
  clearTimeout(introRevealTimer);
  introRevealTimer = setTimeout(() => {
    if (dialog.open && lastPointerX >= 0 && lastPointerY >= 0) {
      updateChromeFromPointer(lastPointerX, lastPointerY);
    } else {
      dialog.classList.remove("show-top");
    }
  }, durationMs);
}

let lastZoomLabel = "100%";
function applyTransform(animate = false) {
  lbCanvas.classList.toggle("is-animating", animate);
  lbCanvas.style.opacity = "1";
  lbCanvas.style.transform = `translate3d(${viewState.tx}px, ${viewState.ty}px, 0) scale(${viewState.scale})`;
  const nextLabel = `${Math.round(viewState.scale * 100)}%`;
  if (nextLabel !== lastZoomLabel) {
    lastZoomLabel = nextLabel;
    btnZoomReset.textContent = nextLabel;
  }
  lbViewport.classList.toggle("is-zoomed", viewState.scale > 1.01);
  if (viewState.scale > 1.05 && pendingHiPromote) {
    pendingHiPromote();
  }
  if (viewState.scale > 1.15) {
    if (introLockActive) {
      clearTimeout(introRevealTimer);
      introLockActive = false;
      updateChromeFromPointer(lastPointerX, lastPointerY);
    } else if (isTouchInteraction && touchChromeVisible) {
      setTouchChrome(false);
    }
  }
}

function resetZoom(animate = false) {
  viewState.scale = 1;
  viewState.tx = 0;
  viewState.ty = 0;
  viewState.swipeDx = 0;
  viewState.dismissDy = 0;
  dialog.style.backgroundColor = "";
  applyTransform(animate);
}

function clampPan() {
  if (viewState.scale <= 1.01) {
    viewState.tx = 0;
    viewState.ty = 0;
    return;
  }
  const rect = lbViewport.getBoundingClientRect();
  const maxX = rect.width * (viewState.scale - 1) * 0.55 + 140;
  const maxY = rect.height * (viewState.scale - 1) * 0.55 + 140;
  viewState.tx = Math.max(-maxX, Math.min(maxX, viewState.tx));
  viewState.ty = Math.max(-maxY, Math.min(maxY, viewState.ty));
}

function setZoom(nextScale, pivotClientX, pivotClientY, animate = false) {
  const clamped = Math.max(1, Math.min(4.5, nextScale));
  if (clamped === viewState.scale) return;
  if (pivotClientX !== undefined && pivotClientY !== undefined && clamped > 1) {
    const rect = lbViewport.getBoundingClientRect();
    const cx = pivotClientX - (rect.left + rect.width / 2);
    const cy = pivotClientY - (rect.top + rect.height / 2);
    const ratio = clamped / viewState.scale;
    viewState.tx = cx - (cx - viewState.tx) * ratio;
    viewState.ty = cy - (cy - viewState.ty) * ratio;
  }
  viewState.scale = clamped;
  clampPan();
  applyTransform(animate);
}

function renderGallery() {
  const containers = {
    "series-e": document.querySelector('[data-chapter="series-e"]'),
    "series-g": document.querySelector('[data-chapter="series-g"]'),
    "series-x": document.querySelector('[data-chapter="series-x"]'),
  };

  WORKS_CATALOG.forEach((work, index) => {
    const m = manifestData[work.code];
    if (!m) return;

    const fig = document.createElement("figure");
    fig.className = `plate ${work.gridCol}`;
    fig.id = `plate-${work.code}`;
    if (index >= 2) fig.classList.add("will-reveal");
    fig.dataset.code = work.code;

    const isLcpHero = index < 2;
    const priorityAttrs = isLcpHero
      ? `fetchpriority="high" decoding="async"`
      : `loading="lazy" decoding="async"`;

    fig.innerHTML = `
      <button type="button" class="plate-trigger" data-index="${index}" aria-label="在暗房灯箱中细览 ${work.code} ${work.title}">
        <img
          class="plate-img"
          src="${m.thumb}"
          width="${m.thumbW}"
          height="${m.thumbH}"
          alt="${work.code} ${work.title} (${work.en})"
          ${priorityAttrs}
        />
        <span class="plate-zoom-badge" aria-hidden="true">4K 暗房细览 ↗</span>
      </button>
      <figcaption class="plate-body">
        <div class="plate-row">
          <div class="plate-title">
            <span class="plate-code">${work.code}</span><span class="plate-zh">${work.title}</span><span class="plate-en">${work.en}</span>
          </div>
          <div class="plate-spec">${work.aspect} · ${m.masterW}×${m.masterH}</div>
        </div>
        <blockquote class="plate-epigraph">
          <p class="plate-quote">「${work.quote}」</p>
          <cite class="plate-cite">—— ${work.source}</cite>
        </blockquote>
        <div class="plate-micro">${work.lens} · ${work.spp} · ${m.masterBit}-BIT MASTER</div>
      </figcaption>
    `;

    containers[work.chapter]?.appendChild(fig);
  });

  document.querySelectorAll(".plate-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(Number(btn.dataset.index));
    });
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            revObs.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    document.querySelectorAll(".plate.will-reveal").forEach((el) => revObs.observe(el));
  } else {
    document.querySelectorAll(".plate.will-reveal").forEach((el) => el.classList.add("is-revealed"));
  }
}

function renderIndexDrawer() {
  const listEl = document.getElementById("drawer-list");
  const groups = [
    { id: "series-e", label: "CHAPTER I · SERIES E · 异星纪实 (04)" },
    { id: "series-g", label: "CHAPTER II · SERIES G · 银河深空 (03)" },
    { id: "series-x", label: "CHAPTER III · SERIES X · 宇宙岛屿 (03)" },
  ];

  groups.forEach((g) => {
    const sec = document.createElement("div");
    const h = document.createElement("div");
    h.className = "drawer-group-title";
    h.textContent = g.label;
    sec.appendChild(h);

    WORKS_CATALOG.forEach((w, idx) => {
      if (w.chapter !== g.id) return;
      const row = document.createElement("div");
      row.className = "drawer-row";
      row.innerHTML = `
        <span class="drawer-row-code">${w.code}</span>
        <button type="button" class="drawer-row-link" data-scroll-target="plate-${w.code}">
          <span class="drawer-row-name">${w.title}</span>
          <span class="drawer-row-cite">${w.source}</span>
        </button>
        <button type="button" class="drawer-row-zoom" data-open-idx="${idx}" title="直接打开 4K 暗房">4K</button>
      `;
      sec.appendChild(row);
    });
    listEl.appendChild(sec);
  });

  listEl.querySelectorAll("[data-scroll-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.scrollTarget;
      closeDrawer();
      setTimeout(() => {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 220);
    });
  });

  listEl.querySelectorAll("[data-open-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.openIdx);
      drawer.close();
      openBtn.setAttribute("aria-expanded", "false");
      openLightbox(idx);
    });
  });
}

const drawer = document.getElementById("index-drawer");
const openBtn = document.getElementById("drawer-open");
const scroller = drawer.querySelector(".Drawer-scroller");
const sheet = drawer.querySelector(".Drawer-sheet");
const closeBtn = document.getElementById("drawer-close");

async function openDrawer() {
  drawer.showModal();
  if (!CSS.supports("scroll-initial-target", "nearest")) {
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }
  scroller.scrollTo({ left: 0, behavior: "auto" });
}

function closeDrawer() {
  scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
}

function onDrawerOpened() {
  openBtn.setAttribute("aria-expanded", "true");
}

function onDrawerClosed() {
  if (drawer.open) drawer.close();
  openBtn.setAttribute("aria-expanded", "false");
}

const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
const drawerObs = new IntersectionObserver(
  (entries) => {
    const entry = entries.at(-1);
    if (!entry) return;
    if (entry.intersectionRatio < visibleThreshold) onDrawerClosed();
    if (entry.intersectionRatio === 1) onDrawerOpened();
  },
  { root: drawer, threshold: [visibleThreshold, 1] }
);
drawerObs.observe(sheet);

if (!CSS.supports("animation-timeline: scroll()")) {
  scroller.addEventListener("scroll", () => {
    if (!sheet.offsetWidth) return;
    const ratio = 1 - scroller.scrollLeft / sheet.offsetWidth;
    drawer.style.setProperty("--drawer-backdrop", String(Math.max(0, Math.min(1, ratio))));
  });
}

openBtn.addEventListener("click", openDrawer);
closeBtn.addEventListener("click", closeDrawer);
drawer.addEventListener("click", (e) => {
  if (!sheet.contains(e.target)) closeDrawer();
});
drawer.addEventListener("cancel", (e) => {
  if (e.cancelable) {
    e.preventDefault();
    closeDrawer();
  }
});

const MAX_FULL_CACHE = 3;
const MAX_THUMB_CACHE = 10;
const fullImageCache = new Map();
const thumbImageCache = new Map();
let loadToken = 0;
let swipeTimer = null;
let hiPromoteTimer = null;
let pendingHiPromote = null;
let neighborPreloadHandle = null;
let placardRenderedIndex = -1;

const lbQuoteTextNode = document.createTextNode("");
const lbQuoteCiteNode = document.createElement("cite");
lbQuote.append(lbQuoteTextNode, lbQuoteCiteNode);

function flushPlacardSync() {
  if (activeIndex < 0 || placardRenderedIndex === activeIndex) return;
  const work = WORKS_CATALOG[activeIndex];
  const m = manifestData[work.code];
  if (!work || !m) return;
  placardRenderedIndex = activeIndex;
  lbQuoteTextNode.nodeValue = `「${work.quote}」`;
  lbQuoteCiteNode.textContent = `—— ${work.source}`;
  lbNote.textContent = work.note;
  lbSpecs.textContent = `${work.aspect} · ${work.lens} · ${m.masterW}×${m.masterH} (${m.masterBit}-BIT, ${m.masterMB} MB)`;
}

async function updatePlacardSliced(targetIndex, myToken) {
  const work = WORKS_CATALOG[targetIndex];
  const m = manifestData[work.code];
  if (!work || !m) return;
  await new Promise((r) => requestAnimationFrame(r));
  if (myToken !== loadToken || !dialog.open) return;
  const placardVisible =
    !lbPlacard.classList.contains("is-hidden") &&
    (dialog.classList.contains("show-bottom") || !isTouchInteraction);
  if (!placardVisible) return;

  lbQuoteTextNode.nodeValue = `「${work.quote}」`;
  lbQuoteCiteNode.textContent = `—— ${work.source}`;
  lbSpecs.textContent = `${work.aspect} · ${work.lens} · ${m.masterW}×${m.masterH} (${m.masterBit}-BIT, ${m.masterMB} MB)`;
  await yieldToMain();
  await new Promise((r) => requestAnimationFrame(r));
  if (myToken !== loadToken || !dialog.open) return;
  lbNote.textContent = work.note;
  placardRenderedIndex = targetIndex;
}

function touchLru(cache, key, maxEntries) {
  if (!cache.has(key)) return;
  const val = cache.get(key);
  cache.delete(key);
  cache.set(key, val);
  while (cache.size > maxEntries) {
    const oldestKey = cache.keys().next().value;
    cache.delete(oldestKey);
  }
}

function getOrDecodeImage(url, cache, maxEntries) {
  const existing = cache.get(url);
  if (existing) {
    touchLru(cache, url, maxEntries);
    return existing;
  }
  const img = new Image();
  img.decoding = "async";
  const entry = { img, decoded: false, failed: false, promise: null };
  entry.promise = new Promise((resolve) => {
    let started = false;
    const finish = (ok) => {
      entry.decoded = ok;
      entry.failed = !ok;
      resolve(entry);
    };
    const decodeAndFinish = () => {
      if (started) return;
      started = true;
      if (typeof img.decode === "function") {
        img.decode().then(() => finish(true), () => finish(true));
      } else {
        finish(true);
      }
    };
    img.onload = decodeAndFinish;
    img.onerror = () => {
      if (started) return;
      started = true;
      cache.delete(url);
      finish(false);
    };
    img.src = url;
    if (img.complete && img.naturalWidth > 0) {
      decodeAndFinish();
    }
  });
  cache.set(url, entry);
  touchLru(cache, url, maxEntries);
  return entry;
}

function cancelNeighborPreload() {
  if (neighborPreloadHandle === null) return;
  if (neighborPreloadHandle.type === "idle" && typeof cancelIdleCallback === "function") {
    cancelIdleCallback(neighborPreloadHandle.id);
  } else {
    clearTimeout(neighborPreloadHandle.id);
  }
  neighborPreloadHandle = null;
}

function scheduleNeighborPreload(centerIndex, token) {
  cancelNeighborPreload();
  const run = async () => {
    neighborPreloadHandle = null;
    if (!dialog.open || token !== loadToken) return;
    const total = WORKS_CATALOG.length;
    const neighbors = [
      WORKS_CATALOG[(centerIndex + 1) % total],
      WORKS_CATALOG[(centerIndex - 1 + total) % total],
    ];
    for (const w of neighbors) {
      const m = manifestData[w.code];
      if (!m || !dialog.open || token !== loadToken) return;
      await getOrDecodeImage(m.thumb, thumbImageCache, MAX_THUMB_CACHE).promise;
    }
    if (navigator.connection?.saveData) return;
    const nextWork = neighbors[0];
    const nextM = manifestData[nextWork.code];
    if (nextM && dialog.open && token === loadToken) {
      await getOrDecodeImage(nextM.full, fullImageCache, MAX_FULL_CACHE).promise;
    }
  };
  if (typeof requestIdleCallback === "function") {
    neighborPreloadHandle = { type: "idle", id: requestIdleCallback(run, { timeout: 900 }) };
  } else {
    neighborPreloadHandle = { type: "timer", id: setTimeout(run, 260) };
  }
}

function loadLightboxWork(index, { swipeDir = 0, fromOpen = false } = {}) {
  clearTimeout(swipeTimer);
  clearTimeout(hiPromoteTimer);
  pendingHiPromote = null;
  cancelNeighborPreload();
  const myToken = ++loadToken;

  activeIndex = (index + WORKS_CATALOG.length) % WORKS_CATALOG.length;
  const work = WORKS_CATALOG[activeIndex];
  const m = manifestData[work.code];
  if (!m) return;

  resetZoom(false);
  if (fromOpen || !isTouchInteraction) {
    revealAllChromeBriefly(2600);
  }

  lbCode.textContent = work.code;
  lbTitle.textContent = work.title;
  lbEn.textContent = work.en;
  lbCounter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${WORKS_CATALOG.length}`;
  if (fromOpen) {
    flushPlacardSync();
  } else {
    updatePlacardSliced(activeIndex, myToken);
  }

  lbImgHi.classList.remove("is-ready", "is-instant");
  lbImgHi.removeAttribute("src");
  lbImgLow.width = m.thumbW;
  lbImgLow.height = m.thumbH;
  lbImgLow.alt = `${work.code} ${work.title}`;
  lbImgLow.src = m.thumb;

  lbImgHi.width = m.fullW;
  lbImgHi.height = m.fullH;
  lbImgHi.alt = `${work.code} ${work.title}`;

  const promoteHiRes = () => {
    clearTimeout(hiPromoteTimer);
    pendingHiPromote = null;
    if (myToken !== loadToken || !dialog.open) return;
    const cachedFull = fullImageCache.get(m.full);
    if (cachedFull?.decoded) {
      touchLru(fullImageCache, m.full, MAX_FULL_CACHE);
      lbImgHi.src = m.full;
      lbImgHi.classList.add("is-ready");
      lbLoading.classList.remove("is-visible");
      scheduleNeighborPreload(activeIndex, myToken);
      return;
    }
    lbLoading.classList.add("is-visible");
    const fullEntry = getOrDecodeImage(m.full, fullImageCache, MAX_FULL_CACHE);
    fullEntry.promise.then((res) => {
      if (myToken !== loadToken || !dialog.open) return;
      if (res.decoded) {
        lbImgHi.src = m.full;
        lbImgHi.classList.add("is-ready");
      }
      lbLoading.classList.remove("is-visible");
      scheduleNeighborPreload(activeIndex, myToken);
    });
  };

  const settleDelayMs = swipeDir !== 0 ? 320 : isTouchInteraction ? 220 : 80;
  pendingHiPromote = promoteHiRes;
  if (fullImageCache.get(m.full)?.decoded) {
    lbLoading.classList.remove("is-visible");
  }
  hiPromoteTimer = setTimeout(promoteHiRes, settleDelayMs);

  if (swipeDir !== 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lbCanvas.classList.remove("is-animating");
    lbCanvas.style.transform = `translate3d(${swipeDir * 28}px, 0, 0)`;
    lbCanvas.style.opacity = "0";
    requestAnimationFrame(() => {
      if (myToken !== loadToken) return;
      lbCanvas.classList.add("is-animating");
      lbCanvas.style.transform = "translate3d(0px, 0px, 0) scale(1)";
      lbCanvas.style.opacity = "1";
    });
  }

  const targetHash = `#work=${encodeURIComponent(work.code)}`;
  if (location.hash !== targetHash) {
    history.replaceState(null, "", targetHash);
  }
}

function openLightbox(index) {
  dialog.removeAttribute("data-closing");
  lastPointerX = -1;
  lastPointerY = -1;
  loadLightboxWork(index, { fromOpen: true });
  if (!dialog.open) {
    dialog.showModal();
  }
}

dialog.addEventListener("close", () => {
  dialog.returnValue = "";
  clearTimeout(introRevealTimer);
  clearTimeout(singleTapTimer);
  clearTimeout(swipeTimer);
  clearTimeout(hiPromoteTimer);
  pendingHiPromote = null;
  cancelNeighborPreload();
  loadToken++;
  lbImgHi.classList.remove("is-ready", "is-instant");
  lbImgHi.removeAttribute("src");
  introLockActive = false;
  activePointers.clear();
  viewState.dragging = false;
  viewState.gestureMode = "none";
  dialog.classList.remove("show-top", "show-bottom", "show-nav");
  dialog.style.backgroundColor = "";
  resetZoom(false);
  if (location.hash.startsWith("#work=")) {
    history.replaceState(null, "", location.pathname + location.search);
  }
});

dialog.addEventListener("cancel", (e) => {
  if (!supportsTopLayerExit() && e.cancelable) {
    e.preventDefault();
    closeTopLayer(dialog);
  }
});

btnLbClose.addEventListener("click", (e) => {
  if (!supportsTopLayerExit()) {
    e.preventDefault();
    closeTopLayer(dialog);
  }
});

if (!("closedBy" in HTMLDialogElement.prototype)) {
  const isOutside = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  dialog.addEventListener("pointerdown", (e) => {
    pressedOutside = isOutside(e);
  });
  dialog.addEventListener("pointerup", (e) => {
    if (pressedOutside && isOutside(e)) closeTopLayer(dialog);
  });
}

dialog.addEventListener("pointermove", (e) => {
  if (e.pointerType === "touch") {
    isTouchInteraction = true;
    return;
  }
  if (e.pointerType === "mouse") {
    isTouchInteraction = false;
  }
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  updateChromeFromPointer(e.clientX, e.clientY);
});

document.addEventListener(
  "pointerdown",
  (e) => {
    if (e.pointerType === "touch") {
      isTouchInteraction = true;
    } else if (e.pointerType === "mouse") {
      isTouchInteraction = false;
    }
  },
  { passive: true }
);

dialog.addEventListener("pointerleave", (e) => {
  if (e.pointerType === "touch") return;
  lastPointerX = -1;
  lastPointerY = -1;
  if (!introLockActive) {
    dialog.classList.remove("show-top", "show-bottom", "show-nav");
  }
});

btnPrev.addEventListener("click", () => loadLightboxWork(activeIndex - 1));
btnNext.addEventListener("click", () => loadLightboxWork(activeIndex + 1));
btnZoomIn.addEventListener("click", () => setZoom(viewState.scale * 1.4, undefined, undefined, true));
btnZoomOut.addEventListener("click", () => setZoom(viewState.scale / 1.4, undefined, undefined, true));
btnZoomReset.addEventListener("click", () => resetZoom(true));

btnInfo.addEventListener("click", () => {
  const hidden = lbPlacard.classList.toggle("is-hidden");
  btnInfo.setAttribute("aria-pressed", String(!hidden));
  if (!hidden) {
    flushPlacardSync();
    dialog.classList.add("show-bottom");
  }
});

lbViewport.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
    setZoom(viewState.scale * factor, e.clientX, e.clientY, false);
  },
  { passive: false }
);

lbViewport.addEventListener("dblclick", (e) => {
  if (isTouchInteraction) return;
  if (viewState.scale > 1.1) {
    resetZoom(true);
  } else {
    setZoom(2.2, e.clientX, e.clientY, true);
  }
});

function beginPinchFromActivePointers() {
  const pts = Array.from(activePointers.values());
  if (pts.length < 2) return;
  const [p1, p2] = pts;
  viewState.gestureMode = "pinch";
  viewState.dragging = true;
  viewState.moved = true;
  viewState.pinchDist = Math.max(1, Math.hypot(p1.x - p2.x, p1.y - p2.y));
  viewState.pinchScale = viewState.scale;
  viewState.pinchMidX = (p1.x + p2.x) / 2;
  viewState.pinchMidY = (p1.y + p2.y) / 2;
  viewState.pinchOrigTx = viewState.tx;
  viewState.pinchOrigTy = viewState.ty;
  lbCanvas.classList.remove("is-animating");
}

lbViewport.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "mouse" && e.button !== 0) return;
  if (e.pointerType === "touch") {
    isTouchInteraction = true;
  } else if (e.pointerType === "mouse") {
    isTouchInteraction = false;
  }

  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType });
  try {
    lbViewport.setPointerCapture(e.pointerId);
  } catch {
    // Ignore synthetic/un-capturable pointer events
  }

  if (activePointers.size === 2) {
    clearTimeout(singleTapTimer);
    beginPinchFromActivePointers();
    return;
  }

  if (activePointers.size === 1) {
    viewState.startX = e.clientX;
    viewState.startY = e.clientY;
    viewState.startTime = performance.now();
    viewState.origTx = viewState.tx;
    viewState.origTy = viewState.ty;
    viewState.moved = false;
    viewState.swipeDx = 0;
    viewState.dismissDy = 0;
    lbCanvas.classList.remove("is-animating");

    if (viewState.scale > 1.03) {
      viewState.gestureMode = "pan";
      viewState.dragging = true;
      lbViewport.classList.add("is-dragging");
    } else if (e.pointerType === "touch" || e.pointerType === "pen") {
      viewState.gestureMode = "undecided";
      viewState.dragging = true;
    } else {
      viewState.gestureMode = "none";
      viewState.dragging = false;
    }
  }
});

lbViewport.addEventListener("pointermove", (e) => {
  if (!activePointers.has(e.pointerId)) return;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY, type: e.pointerType });

  if (activePointers.size >= 2 && viewState.gestureMode === "pinch") {
    const [p1, p2] = Array.from(activePointers.values());
    const dist = Math.max(1, Math.hypot(p1.x - p2.x, p1.y - p2.y));
    const midX = (p1.x + p2.x) / 2;
    const midY = (p1.y + p2.y) / 2;
    const nextScale = Math.max(1, Math.min(4.5, viewState.pinchScale * (dist / viewState.pinchDist)));
    const rect = lbViewport.getBoundingClientRect();
    const cx = viewState.pinchMidX - (rect.left + rect.width / 2);
    const cy = viewState.pinchMidY - (rect.top + rect.height / 2);
    const ratio = nextScale / viewState.pinchScale;
    viewState.scale = nextScale;
    viewState.tx = cx - (cx - viewState.pinchOrigTx) * ratio + (midX - viewState.pinchMidX);
    viewState.ty = cy - (cy - viewState.pinchOrigTy) * ratio + (midY - viewState.pinchMidY);
    clampPan();
    applyTransform(false);
    return;
  }

  if (activePointers.size !== 1 || !viewState.dragging) return;
  const dx = e.clientX - viewState.startX;
  const dy = e.clientY - viewState.startY;
  if (Math.hypot(dx, dy) > 8) viewState.moved = true;

  if (viewState.gestureMode === "pan") {
    viewState.tx = viewState.origTx + dx;
    viewState.ty = viewState.origTy + dy;
    clampPan();
    applyTransform(false);
    return;
  }

  if (viewState.gestureMode === "undecided" && Math.hypot(dx, dy) > 12) {
    if (Math.abs(dx) >= Math.abs(dy)) {
      viewState.gestureMode = "swipe-x";
    } else if (dy > 0) {
      viewState.gestureMode = "dismiss-y";
    } else {
      viewState.gestureMode = "none";
    }
  }

  if (viewState.gestureMode === "swipe-x") {
    viewState.swipeDx = dx;
    const fade = Math.max(0.45, 1 - Math.abs(dx) / (window.innerWidth * 0.9));
    lbCanvas.style.transform = `translate3d(${dx}px, 0, 0)`;
    lbCanvas.style.opacity = fade.toFixed(3);
  } else if (viewState.gestureMode === "dismiss-y") {
    viewState.dismissDy = Math.max(0, dy);
    const progress = Math.min(1, viewState.dismissDy / 240);
    const s = 1 - progress * 0.14;
    lbCanvas.style.transform = `translate3d(0, ${viewState.dismissDy}px, 0) scale(${s.toFixed(3)})`;
    lbCanvas.style.opacity = (1 - progress * 0.45).toFixed(3);
    dialog.style.backgroundColor = `rgba(3, 3, 4, ${(1 - progress * 0.55).toFixed(3)})`;
  }
});

function handlePointerEnd(e) {
  if (!activePointers.has(e.pointerId)) return;
  const endedPointer = activePointers.get(e.pointerId);
  activePointers.delete(e.pointerId);

  if (activePointers.size === 1) {
    const remaining = Array.from(activePointers.values())[0];
    viewState.startX = remaining.x;
    viewState.startY = remaining.y;
    viewState.origTx = viewState.tx;
    viewState.origTy = viewState.ty;
    viewState.gestureMode = viewState.scale > 1.03 ? "pan" : "none";
    viewState.dragging = viewState.scale > 1.03;
    return;
  }

  const mode = viewState.gestureMode;
  const moved = viewState.moved;
  const elapsed = performance.now() - viewState.startTime;
  const swipeDx = viewState.swipeDx;
  const dismissDy = viewState.dismissDy;

  viewState.dragging = false;
  viewState.gestureMode = "none";
  lbViewport.classList.remove("is-dragging");

  if (mode === "swipe-x") {
    const isSwipe = Math.abs(swipeDx) > 52 || (Math.abs(swipeDx) > 28 && elapsed < 240);
    if (isSwipe) {
      const dir = swipeDx < 0 ? 1 : -1;
      lbCanvas.classList.add("is-animating");
      lbCanvas.style.transform = `translate3d(${dir * -48}px, 0, 0)`;
      lbCanvas.style.opacity = "0";
      clearTimeout(swipeTimer);
      swipeTimer = setTimeout(() => {
        loadLightboxWork(activeIndex + dir, { swipeDir: dir });
      }, 110);
    } else {
      resetZoom(true);
    }
    return;
  }

  if (mode === "dismiss-y") {
    const isDismiss = dismissDy > 90 || (dismissDy > 46 && elapsed < 240);
    if (isDismiss) {
      closeTopLayer(dialog);
    } else {
      resetZoom(true);
    }
    return;
  }

  if (!moved && endedPointer?.type === "touch") {
    const now = performance.now();
    const isDoubleTap =
      now - lastTapTime < 280 && Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY) < 32;

    if (isDoubleTap) {
      clearTimeout(singleTapTimer);
      lastTapTime = 0;
      if (viewState.scale > 1.1) {
        resetZoom(true);
      } else {
        setZoom(2.2, e.clientX, e.clientY, true);
      }
    } else {
      lastTapTime = now;
      lastTapX = e.clientX;
      lastTapY = e.clientY;
      clearTimeout(singleTapTimer);
      singleTapTimer = setTimeout(() => {
        if (dialog.open && isTouchInteraction) {
          setTouchChrome(!touchChromeVisible);
        }
      }, 250);
    }
  }
}

lbViewport.addEventListener("pointerup", handlePointerEnd);
lbViewport.addEventListener("pointercancel", handlePointerEnd);

document.addEventListener("keydown", (e) => {
  if (!dialog.open) return;
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    loadLightboxWork(activeIndex - 1);
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    loadLightboxWork(activeIndex + 1);
  } else if (e.key === "+" || e.key === "=") {
    e.preventDefault();
    setZoom(viewState.scale * 1.3);
    flashTopChrome();
  } else if (e.key === "-" || e.key === "_") {
    e.preventDefault();
    setZoom(viewState.scale / 1.3);
    flashTopChrome();
  } else if (e.key === "0") {
    e.preventDefault();
    resetZoom();
    flashTopChrome();
  } else if (e.key === "i" || e.key === "I") {
    btnInfo.click();
  }
});

function setupScrollSpy() {
  const navMap = new Map();
  document.querySelectorAll(".nav-links a[data-nav]").forEach((a) => {
    navMap.set(a.dataset.nav, a);
  });
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          navMap.forEach((el) => el.classList.remove("is-active"));
          navMap.get(entry.target.id)?.classList.add("is-active");
        }
      }
    },
    { rootMargin: "-28% 0px -62% 0px", threshold: 0 }
  );
  document.querySelectorAll("main section[id]").forEach((sec) => observer.observe(sec));

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
        ticking = false;
      });
    },
    { passive: true }
  );
}

async function init() {
  try {
    if (window.BEYOND_MANIFEST) {
      manifestData = window.BEYOND_MANIFEST;
    } else {
      const res = await fetch("assets/manifest.json");
      manifestData = await res.json();
    }
    renderGallery();
    renderIndexDrawer();
    setupScrollSpy();

    if (location.hash.startsWith("#work=")) {
      const code = decodeURIComponent(location.hash.slice(6));
      const idx = WORKS_CATALOG.findIndex((w) => w.code.toLowerCase() === code.toLowerCase());
      if (idx >= 0) openLightbox(idx);
    }
  } catch (err) {
    console.error("Failed to load BEYOND exhibition manifest:", err);
  }
}

init();
