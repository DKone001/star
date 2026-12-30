/* STAR · Solar System Realism Archive — Museum 2.0 Interactive Controller */

const WORKS_CATALOG = [
  // Chapter I · Series A (5 works · 12-Col Swiss Coordinates: 6+6 / 12 / 6+6)
  {
    code: "A1",
    chapter: "series-a",
    gridCol: "col-1-6",
    title: "水星 · 炽岩晨昏",
    en: "Mercury: Scorched Terminator",
    aspect: "2.35:1",
    lens: "85MM",
    spp: "256 SPP",
    quote: "已经有两个钟头了，白昼纹丝未动，已经有两个钟头了，白昼在沸腾着的金属海洋中抛下了锚。",
    source: "加缪《局外人》",
    note: "紧邻太阳的焦铜色无大气岩质星球。极硬真空掠射光将古老撞击坑雕刻得棱角分明，拉开了太阳系冷峻巡礼的序幕。",
  },
  {
    code: "A4",
    chapter: "series-a",
    gridCol: "col-7-6",
    title: "火星 · 赤锈荒原",
    en: "Mars: Ochre Expanse",
    aspect: "2.35:1",
    lens: "85MM",
    spp: "256 SPP",
    quote: "黄昏了，太阳正落下地平线，辽阔的沙漠被染成一片血色的红。",
    source: "三毛《撒哈拉的故事》",
    note: "赤铁矿尘埃高原、宏大峡谷地貌与极薄粉琥珀色大气边辉在深空黑幕中平静悬浮，呈现克制的红色行星纪实肖像。",
  },
  {
    code: "A5",
    chapter: "series-a",
    gridCol: "col-1-12",
    title: "木星 · 风暴巨轮",
    en: "Jupiter: Storm Colossus",
    aspect: "2.35:1",
    lens: "85MM",
    spp: "256 SPP",
    quote: "即使太阳躲在木星背后，木星仅仅显现其黑暗面，你仍然可以看到一个巨大的圆形黑影遮蔽住星光。",
    source: "阿瑟·克拉克《太空漫游四部曲》",
    note: "气态巨行星的纬向云带与大红斑风暴系统在硬朗侧光下显露磅礴球体曲率，展现太阳系质量之王的静默威压。",
  },
  {
    code: "A7",
    chapter: "series-a",
    gridCol: "col-1-6",
    title: "天王星 · 极寒青玉",
    en: "Uranus: Glacial Cyan",
    aspect: "2.35:1",
    lens: "85MM",
    spp: "256 SPP",
    quote: "微弱的阳光已沉下去，一股寒意袭来，犹如星星的寒光，冷飕飕的。",
    source: "川端康成《雪国》",
    note: "29 亿公里外的冰巨星。近乎无纹的冷青甲烷雾霾球体与极微弱倾斜光环，凝结出远离恒星的极寒孤寂。",
  },
  {
    code: "A8",
    chapter: "series-a",
    gridCol: "col-7-6",
    title: "海王星 · 深海蓝渊",
    en: "Neptune: Abyssal Azure",
    aspect: "2.35:1",
    lens: "85MM",
    spp: "256 SPP",
    quote: "好像有另一个无边际的黑暗天空侵入傍晚的蓝色天空。",
    source: "梅洛-庞蒂《知觉现象学》",
    note: "太阳系边缘最深邃的幽蓝。超音速冷风在暗蓝球面拉出幽微云丝，仿佛深海尽头永不融化的冰封星体。",
  },

  // Chapter II · Series B (5 works · 12-Col Swiss Coordinates: 12 / 2..11 / 12 / 12 / 12)
  {
    code: "B1-a",
    chapter: "series-b",
    gridCol: "col-1-12",
    title: "三重深渊",
    en: "Triple-Scale Abyss",
    aspect: "2.35:1",
    lens: "95MM",
    spp: "256 SPP",
    quote: "勇气也杀死面临深渊的眩晕：而人在哪儿会不面临深渊呢！",
    source: "尼采《查拉图斯特拉如是说》",
    note: "单帧构筑三级宇宙尺度阶梯：前景红褐裂纹冰封木卫二、中景纯黑虚空里孤悬的 500 米级白色热控陶瓷永恒号空间站，与背后占据整面天幕的木星风暴巨墙。",
  },
  {
    code: "B1-b",
    chapter: "series-b",
    gridCol: "col-2-10",
    title: "双星对望 · 跨页双联画",
    en: "Twin Giants Diptych",
    aspect: "2.35:1 × 2",
    lens: "105MM",
    spp: "256 SPP",
    quote: "发现号航行在那个不知多少亿万英里之外的太阳系里的时候，土星和木星之巨大，已经让他目瞪口呆。",
    source: "阿瑟·克拉克《太空漫游四部曲》",
    note: "上幅土星与星环外纯黑虚空里渺小的永恒号，下幅统一右向日照下的木星巨墙与木卫二。两颗气态巨星跨越数亿公里在画册双页间无声对望。",
  },
  {
    code: "B2",
    chapter: "series-b",
    gridCol: "col-1-12",
    title: "阿波罗地出",
    en: "Apollo Earthrise Reimagined",
    aspect: "2.35:1",
    lens: "135MM TELE",
    spp: "256 SPP",
    quote: "地球，这个对月球而言的月球，巨大而明亮，正朝这儿洒落一片光辉。",
    source: "阿瑟·克拉克《太空漫游四部曲》",
    note: "以 135mm 超长焦重构经典地出：前景由真实 NASA SVS #4720 LRO 16-bit 高程雕琢的巨型月球拱顶与 0.16° 刀锋晨昏线，压迫满屏湛蓝太平洋与强气旋云带地球。",
  },
  {
    code: "B3",
    chapter: "series-b",
    gridCol: "col-1-12",
    title: "烈日巨物与水星",
    en: "Solar Colossus & Mercury",
    aspect: "2.35:1",
    lens: "120MM",
    spp: "256 SPP",
    quote: "日神是光明之神，它的光辉使万物呈现美的外观。",
    source: "尼采《悲剧的诞生》",
    note: "参照 NASA SDO 太阳动力学天文台物理重构：沸腾超米粒磁网光球、爱丁顿边缘昏暗与色球针状体、多层无硬边中空磁拱火焰帘日珥，以及前景如铅丸般灼热的水星新月。",
  },
  {
    code: "B5",
    chapter: "series-b",
    gridCol: "col-1-12",
    title: "苍白虚空中的土星",
    en: "The Day the Earth Smiled",
    aspect: "2.35:1",
    lens: "78MM",
    spp: "320 SPP",
    quote: "再下来，太阳沉到土星环的下方，土星环给太阳裱了一道框，天上的烟火也熄了。",
    source: "阿瑟·克拉克《太空漫游四部曲》",
    note: "致敬卡西尼号传世名作 PIA08329 / PIA17172：太阳藏于土星背后 4.8° 切出贯穿全环系的漆黑食影柱，激发 F/G/E 外环米氏前向散射，并在右下星环缝隙中留下一枚微弱淡蓝地月双点。",
  },

  // Chapter III · Series C (12 unified works · 12-Col Swiss Coordinates: 3..10 / 6+6 / 1..4+7..12 / 6+6 / 6+6 / 3..10 / 12 / 5..8)
  {
    code: "C1",
    chapter: "series-c",
    gridCol: "col-3-8",
    title: "黑方与白刃",
    en: "Black Square, White Razor",
    aspect: "1:1",
    lens: "145MM",
    spp: "320 SPP",
    quote: "没有不带阴影的阳光，必须认识黑夜。",
    source: "加缪《西西弗神话》",
    note: "极致的几何减法。在近乎绝对的纯黑方幅之中，侧视土星环化作一道手术刀般凌厉的银白光刃，被看不见的土星本体阴影精准截断，右下孤悬一点微缩土卫二。",
  },
  {
    code: "C2-B",
    chapter: "series-c",
    gridCol: "col-1-6",
    title: "蒙德里安引力框 · 多维拼窗",
    en: "Orbital Lattice Polyptych",
    aspect: "1:1",
    lens: "6 CAMERAS",
    spp: "256 SPP",
    quote: "轮廓只不过是局部视觉的总和，一种轮廓的意识是一种集体存在。",
    source: "梅洛-庞蒂《知觉现象学》",
    note: "绝非单图切块——由 6 台统一仰角的独立高采样相机分别对准土星本体、卡西尼缝微距、环影切片与孤月虚空后无损拼装，构建严谨的视觉明度金字塔。",
  },
  {
    code: "C2-R",
    chapter: "series-c",
    gridCol: "col-7-6",
    title: "金星测绘格栅",
    en: "Réseau Etched Field",
    aspect: "1:1",
    lens: "8 WINDOWS",
    spp: "256 SPP",
    quote: "美也许两者兼而有之吧，既是细部，又是全体；既是金阁，又是包裹金阁的夜。",
    source: "三岛由纪夫《金阁寺》",
    note: "灵感源自阿波罗哈苏光学测绘蚀刻屏与瑞士国际平面风格：8 视窗独立渲染 Akatsuki 丝绒金星硫酸云海，配以纯黑极简格栅、十字标线与同源暖香槟金微铭文。",
  },
  {
    code: "C3",
    chapter: "series-c",
    gridCol: "col-1-4",
    title: "九万公里坠落",
    en: "Vertical Vertigo",
    aspect: "9:21",
    lens: "115MM",
    spp: "256 SPP",
    quote: "将你自己想象成一个意识点，你在广袤的太空中飘浮——没有星星，没有银河，只有空空的空间。",
    source: "埃克哈特·托利《当下的力量》",
    note: "以 9:21 极窄垂直画幅制造生理级深空眩晕：右侧纯净高调的雪白木星巨弧与左侧 100% 漆黑深渊形成窒息反差，正面受光的白色永恒号如一粒微尘垂直下坠。",
  },
  {
    code: "C4",
    chapter: "series-c",
    gridCol: "col-7-6",
    title: "银盐日蚀 · 暗房拓片",
    en: "Silver Gelatin Eclipse",
    aspect: "4:5",
    lens: "180MM",
    spp: "256 SPP",
    quote: "如果人们可以想象有一个倾泻光明与幸福的、黑色的恒星，我要把她比作黑色的太阳。",
    source: "波德莱尔《恶之花·巴黎的忧郁》",
    note: "致敬 19 世纪天文玻璃干板与曼·雷暗房物影摄影：零漏灰的死黑月面圆盘背后，26° 倾斜磁偶极子日冕盔状流束携细腻银盐颗粒静谧延展。",
  },
  {
    code: "C5",
    chapter: "series-c",
    gridCol: "col-1-6",
    title: "平流层色域 · 边界的消逝",
    en: "Dissolution of Horizon",
    aspect: "2:3",
    lens: "135MM",
    spp: "320 SPP",
    quote: "这时，天际已失去了最后一抹蓝色的光芒，在沉沉的黑暗去处，有颗星星在闪烁。",
    source: "赫尔曼·黑塞《黑塞文集》",
    note: "以纯物理三层瑞利散射勾勒地球平流层五阶钴蓝渐变（午夜蓝海 → 冰青 → 电光钴蓝 → 深靛紫 → 漆黑星海），并在极顶部叠加一丝真实 557.7 nm 氧原子淡绿金气辉线。",
  },
  {
    code: "C6",
    chapter: "series-c",
    gridCol: "col-7-6",
    title: "泰坦橙雾 · 浑浊光场",
    en: "Titan Ganzfeld",
    aspect: "4:5",
    lens: "64MM",
    spp: "320 SPP",
    quote: "视觉场的边界是世界结构不可缺少的一个因素，而不是一个客观轮廓。",
    source: "梅洛-庞蒂《知觉现象学》",
    note: "詹姆斯·特瑞尔 Ganzfeld 沉浸光场的宇宙化身。土卫六双层厚重托林（Tholin）琥珀雾霾彻底消融了固态星球边界，极高空浮现卡西尼号标志性的分离淡青蓝霾。",
  },
  {
    code: "C8",
    chapter: "series-c",
    gridCol: "col-1-6",
    title: "卡西尼原始帧",
    en: "Cassini ISS-NAC Raw Frame",
    aspect: "1:1",
    lens: "155MM NAC",
    spp: "256 SPP",
    quote: "当他们凝视自己的星球时，会不会觉得其实躲迷藏是一种很寂寞的游戏呢？",
    source: "袁哲生《寂寞的游戏》",
    note: "复刻 NASA JPL 卡西尼号窄角相机原始下传底片：暗炭色调土星与斜切环影背后，100% 真 16-bit 高程还原土卫五（Rhea）重度撞击高地与 437 km 科罗廖夫双环巨坑，配 16-bit 无损科学遥测标尺。",
  },
  {
    code: "C9",
    chapter: "series-c",
    gridCol: "col-7-6",
    title: "国际克莱因深蓝",
    en: "International Klein Blue Neptune",
    aspect: "4:5",
    lens: "128MM",
    spp: "320 SPP",
    quote: "那天下午，我读的是一本全开蓝底没有封面的无字天书。",
    source: "简媜《水问》",
    note: "将伊夫·克莱因极具吞噬感的国际克莱因蓝（IKB）注入海王星超音速纬向风暴带。16-bit 丝绒渐变自深渊暗靛滑向右上纯黑星海弧切，一缕白色甲烷卷云点破寂静。",
  },
  {
    code: "C10",
    chapter: "series-c",
    gridCol: "col-3-8",
    title: "月球类型学 · 九宫格",
    en: "Lunar Crater Typology (3×3)",
    aspect: "1:1",
    lens: "9 × 180MM",
    spp: "256 SPP",
    quote: "接下来似乎过了好几年的时间，月球才慢慢地扩占天空，太阳沉下地平线——终于，视野为一个巨大的环形山所占满。",
    source: "阿瑟·克拉克《太空漫游四部曲》",
    note: "致敬杜塞尔多夫学派贝歇夫妇（Bernd & Hilla Becher）工业类型学：9 台垂直俯视长焦相机严格统一西向 14° 掠光，客观归档克拉维斯、哥白尼、柏拉图、第谷等 9 座真实月球名坑。",
  },
  {
    code: "C12",
    chapter: "series-c",
    gridCol: "col-1-12",
    title: "光阴的吞噬 · 三联画",
    en: "Eclipse Triptych",
    aspect: "3 × (4:5)",
    lens: "84MM FIXED",
    spp: "256 SPP",
    quote: "总之：逝去，逝去，一切一切，和光阴一同早逝去，在逝去，要逝去了。",
    source: "鲁迅《野草》",
    note: "固定机位凝视火星坠入黑夜的三重时间切片：左幅雕塑般半明赤锈地貌 → 中幅灼铜刀锋细弯月 → 右幅彻底堕入漆黑虚空、仅余发丝般幽微暮光大气尘环。",
  },
  {
    code: "C13",
    chapter: "series-c",
    gridCol: "col-5-4",
    title: "太阳神殿",
    en: "Solar Monolith",
    aspect: "9:21",
    lens: "54MM",
    spp: "256 SPP",
    quote: "这种倾泻是笔直的延伸：所以光束才被称作光线，因为它们就像延伸的线条那样辐射开来。",
    source: "马可·奥勒留《沉思录》",
    note: "与 C3 组成黑白 9:21 极窄竖碑双壁。顶部沸腾的 H-alpha 铂银太阳穹顶向下倾泻极坐标放射状大教堂日冕圣光，在底部纯黑深渊中，一艘 3D 斜切角永恒号静默仰望神殿穹顶。",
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
  gestureMode: "none", // "none" | "pan" | "swipe-x" | "dismiss-y" | "pinch"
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

// =========================================================================
// Top-Layer Exit Animation Feature Detection (modern-web-guidance: animate-to-from-top-layer)
// =========================================================================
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

// =========================================================================
// Adaptive Chrome Visibility:
// - Desktop Mouse: initial 2.6s full reveal -> independent Top / Bottom / Side hover zones
// - Mobile & Tablet Touch: starts cleanly visible -> single tap toggles pure darkroom <-> HUD
// =========================================================================
// modern-web-guidance (performance): yield to main thread to avoid >50ms INP stalls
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

// =========================================================================
// Render Museum Wall & Index Drawer
// =========================================================================
function renderGallery() {
  const containers = {
    "series-a": document.querySelector('[data-chapter="series-a"]'),
    "series-b": document.querySelector('[data-chapter="series-b"]'),
    "series-c": document.querySelector('[data-chapter="series-c"]'),
  };

  WORKS_CATALOG.forEach((work, index) => {
    const m = manifestData[work.code];
    if (!m) return;

    const fig = document.createElement("figure");
    fig.className = `plate ${work.gridCol}`;
    fig.id = `plate-${work.code}`;
    if (index >= 2) fig.classList.add("will-reveal");
    fig.dataset.code = work.code;

    // modern-web-guidance (optimize-image-priority):
    // Elevate ONLY top 2 above-the-fold LCP images; use loading="lazy" alone on below-the-fold.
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

  // Darkroom Silver-Gelatin Scroll Reveal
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
    { id: "series-a", label: "CHAPTER I · SERIES A · 星际巡礼 (05)" },
    { id: "series-b", label: "CHAPTER II · SERIES B · 巨物纪实 (05)" },
    { id: "series-c", label: "CHAPTER III · SERIES C · 先锋思潮 (12)" },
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

// =========================================================================
// Scroll-Snap Navigation Drawer Controller (modern-web-guidance: navigation-drawer)
// =========================================================================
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

// =========================================================================
// Bounded Off-DOM Pre-Decode LRU Cache (prevents tablet decode stalls & VRAM bloat)
// =========================================================================
const MAX_FULL_CACHE = 3;
const MAX_THUMB_CACHE = 10;
const fullImageCache = new Map();  // url -> { img, decoded, promise }
const thumbImageCache = new Map(); // url -> { img, decoded, promise }
let loadToken = 0;
let swipeTimer = null;
let hiPromoteTimer = null;
let pendingHiPromote = null;
let neighborPreloadHandle = null;
let placardRenderedIndex = -1;

// Persistent quote text + cite nodes to avoid layout teardown/re-creation on switch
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
  // Wait one frame so image swap + transform animation starts with zero CJK shaping stall
  await new Promise((r) => requestAnimationFrame(r));
  if (myToken !== loadToken || !dialog.open) return;
  // If placard is hidden in pure darkroom mode, skip layout until revealed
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
    // Pre-decode lightweight 1600px neighbor thumbs first for instant 60fps swipe
    for (const w of neighbors) {
      const m = manifestData[w.code];
      if (!m || !dialog.open || token !== loadToken) return;
      await getOrDecodeImage(m.thumb, thumbImageCache, MAX_THUMB_CACHE).promise;
    }
    // Pre-fetch & decode next 4K neighbor off-DOM unless Save-Data is enabled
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

// =========================================================================
// Darkroom Lightbox Controller
// =========================================================================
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

  // Immediately show pre-decoded 1600px plate and release previous 4K texture
  // so tablet GPU memory & decoder never stall during swipe/switch animation.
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

  // Wait for swipe transition to settle (or promote immediately on zoom / short delay on click)
  const settleDelayMs = swipeDir !== 0 ? 320 : isTouchInteraction ? 220 : 80;
  pendingHiPromote = promoteHiRes;
  if (fullImageCache.get(m.full)?.decoded) {
    lbLoading.classList.remove("is-visible");
  }
  hiPromoteTimer = setTimeout(promoteHiRes, settleDelayMs);

  // Smooth directional slide-in after touch swipe (avoids abrupt 110ms snap)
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

// Route Esc/light-dismiss through top-layer exit helper when browser lacks overlay/display transition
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

// Light-dismiss fallback for browsers without closedby="any"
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
  if (isTouchInteraction) return; // Handled smoothly in touch gesture engine without 300ms delay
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

  // Transition smoothly from 2-finger pinch to 1-finger pan without any jump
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

  // Touch single-tap (toggle HUD) & double-tap (smooth 2.2x zoom at tap point)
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

// =========================================================================
// Scroll Spy + 1px Reading Progress Thread
// =========================================================================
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
    if (window.STAR_MANIFEST) {
      manifestData = window.STAR_MANIFEST;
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
    console.error("Failed to load exhibition manifest:", err);
  }
}

init();
