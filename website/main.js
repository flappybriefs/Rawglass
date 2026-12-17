/**
 * RawGlass 官网发布配置
 * 上线前只需将 downloadUrl 替换为你的直链地址（GitHub Releases / 腾讯云 COS / Cloudflare R2）
 */
const RELEASE_CONFIG = {
  version: "0.3.5 Beta",
  build: "20261216.2210",
  filename: "Rawglass-0.3.5beta-build20261216.2210.zip",
  size: "214 MB",
  arch: "Apple Silicon (arm64)",
  minOS: "macOS 26.0+",
  sha256: "",
  downloadUrl: "https://dl.rawglass.app/Rawglass-0.3.5beta-build20261216.2210.zip",
};

/* 交互式 RawGlass 网页演示器：示例照片库 */
const RG_PHOTOS = {
  sunset: {
    file: "DSC06399.ARW",
    cam: "ILCE-7RM5",
    lens: "FE 70-200mm F4 Macro G OSS II",
    exif: "200 mm · f/8 · 1/50 s · ISO 100",
    res: "9504 × 6336",
    src: "./assets/samples/sunset.jpg",
    inspect: {
      luminance: "./assets/samples/sunset-luminance.jpg",
      saturation: "./assets/samples/sunset-saturation.jpg",
      banding: "./assets/samples/sunset-banding.jpg",
    },
  },
  night: {
    file: "DSC02671.ARW",
    cam: "ILCE-7RM5",
    lens: "FE 50mm F1.2 GM",
    exif: "50 mm · f/1.2 · 1/50 s · ISO 1600",
    res: "9504 × 6336",
    src: "./assets/samples/night-mirror.jpg",
  },
  starry: {
    file: "DSC08956-AI-2.dng",
    cam: "ILCE-7RM5",
    lens: "FE 16-35mm F2.8 GM",
    exif: "16 mm · f/2 · 20 s · ISO 3200",
    res: "9504 × 6336",
    src: "./assets/samples/starry-sky.jpg",
  },
  "starry-raw": {
    file: "DSC08956.ARW",
    cam: "ILCE-7RM5",
    lens: "FE 16-35mm F2.8 GM",
    exif: "16 mm · f/2 · 20 s · ISO 3200",
    res: "9504 × 6336",
    src: "./assets/samples/starry-noisy.jpg",
  },
};

/* 观察图层专题区：4 种视图数据 */
const INSPECTION_LAYERS = {
  luminance: {
    label: "亮度观察图层",
    image: "./assets/inspection-luminance.png",
    alt: "RawGlass 亮度观察图层诊断视图",
    caption: "亮度观察图层（Luminance）：剥离色彩干扰，清晰检视画面黑白影调、高光溢出与暗部层次",
  },
  saturation: {
    label: "饱和度观察图层",
    image: "./assets/inspection-saturation.png",
    alt: "RawGlass 饱和度观察图层诊断视图",
    caption: "饱和度观察图层（Saturation）：直观定位画面过饱和与灰闷区域，精准把控色彩浓淡",
  },
  banding: {
    label: "色阶断层观察图层",
    image: "./assets/inspection-banding.png",
    alt: "RawGlass 色阶断层观察图层诊断视图",
    caption: "色阶断层观察图层（Banding）：伪彩色等高线视图，提前发现天空与暗部渐变的色阶断层隐患",
  },
  original: {
    label: "正常显影原片",
    image: "./assets/develop.png",
    alt: "RawGlass 正常显影原片视图",
    caption: "正常显影原片：同一张日落 RAW（DSC06399.ARW）关闭观察图层后的正常视图",
  },
};

/* 核心功能展示区数据 */
const FEATURES = {
  masking: {
    badge: "13 种蒙版工具",
    title: "AI 智能蒙版与局部精修",
    desc: "内置丰富的专业蒙版体系，涵盖传统画笔、线性/径向渐变、颜色/亮度/饱和度/深度范围选区，以及 AI 识别主体、背景、人物、天空、浏览物体与涂抹选物体，并集成人像皮肤精修。",
    image: "./assets/masking-tools.png",
    caption: "AI 智能蒙版：内置 13 种专业蒙版工具（画笔、渐变、颜色/亮度/饱和度/深度范围、AI 主体/背景/人物/天空/物体识别）与人像皮肤精修",
    points: [
      "AI 一键识别：主体、背景、人物、天空、浏览物体、涂抹选物体",
      "精细范围选区：颜色范围、亮度范围、饱和度范围、深度范围",
      "传统手绘与渐变：画笔、线性渐变、径向渐变，支持多层叠加与人像皮肤精修",
    ],
  },
  "color-slice": {
    badge: "精准选色",
    title: "颜色切片（Color Slice）",
    desc: "通过可视化色轮直接划定目标色相区间与羽化范围，内置品红、红色、肤色等常用预设，在不干扰周围色彩的前提下精细调节色相、明度与浓郁度。",
    image: "./assets/color-slice.png",
    caption: "颜色切片：可视化色轮选区、羽化与范围微调，支持肤色与指定色彩精准控制",
    points: [
      "色轮可视化选区，实时调节目标角度、范围与羽化过渡",
      "支持黑白遮罩预览（B&W），一眼确认选区边界",
      "色相、明度、浓郁度三轴微调，肤色保护更自然",
    ],
  },
  "color-warper": {
    badge: "三维调色",
    title: "专业色彩分级与色度扭曲",
    desc: "提供色度扭曲、色相-饱和度、色度-亮度三维网格调色盘，支持相邻控制点联动与多密度网格切换，搭配顶部实时 RGB 波形/直方/矢量示波器精准定调。",
    image: "./assets/color-warper.png",
    caption: "专业色彩分级：三维色度扭曲网格与实时 RGB 波形示波器协同工作",
    points: [
      "支持色度扭曲、色相-饱和度、色度-亮度三种分级模式",
      "自由拖动网格节点并支持相邻点平滑联动",
      "实时 RGB 波形示波器同步反馈色彩分布",
    ],
  },
  library: {
    badge: "素材管理",
    title: "高效图库与元数据整理",
    desc: "按本机文件夹与外接存储层级清晰浏览所有 RAW 照片，支持网格、放大与多图对比视图，内置评分、旗标、颜色标签与完整相机/镜头 EXIF 信息面板。",
    image: "./assets/library.png",
    caption: "图库管理：树状文件夹来源、网格/放大/对比视图、评分筛选与完整 EXIF 信息",
    points: [
      "支持多层级文件夹与外置硬盘来源直连管理",
      "一键按评分、旗标、颜色标签、关键字与元数据筛选",
      "底部胶片带与右侧完整 EXIF 面板实时联动",
    ],
  },
  import: {
    badge: "批量导入",
    title: "无负担批量导入工作流",
    desc: "支持复制、移动或原位置引用三种导入模式，自动扫描子文件夹并跳过疑似重复照片，按 RAW 与其他格式快速分类，轻松应对数千张、上百 GB 拍摄素材。",
    image: "./assets/import.png",
    caption: "批量导入：支持原位置引用、自动跳过疑似重复照片与 RAW 分类筛选",
    points: [
      "支持原位置引用，不额外占用双倍磁盘空间",
      "自动检测图库已有文件并跳过疑似重复照片",
      "实时统计已选数量、格式分布与预计总大小",
    ],
  },
};

function bindReleaseData() {
  const map = {
    heroVersion: `RawGlass ${RELEASE_CONFIG.version} · 公开测试版`,
    sizeTag: RELEASE_CONFIG.size,
    arch: RELEASE_CONFIG.arch,
    minOS: RELEASE_CONFIG.minOS,
    build: RELEASE_CONFIG.build,
    version: RELEASE_CONFIG.version,
    size: RELEASE_CONFIG.size,
    filename: RELEASE_CONFIG.filename,
    sha256: RELEASE_CONFIG.sha256,
    footerVersion: `v${RELEASE_CONFIG.version}`,
  };

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (key && map[key]) {
      el.textContent = map[key];
    }
  });

  const shaBox = document.querySelector(".sha-box");
  if (shaBox && !RELEASE_CONFIG.sha256) {
    shaBox.classList.add("hidden");
  }

  const primaryBtn = document.getElementById("primaryDownloadBtn");
  if (primaryBtn) {
    primaryBtn.href = RELEASE_CONFIG.downloadUrl;
    const isPlaceholder = RELEASE_CONFIG.downloadUrl.includes("你的用户名");
    if (isPlaceholder) {
      primaryBtn.addEventListener("click", (e) => {
        e.preventDefault();
        alert(
          "当前为本地预览占位链接。\n\n请在 website/main.js 顶部的 RELEASE_CONFIG.downloadUrl 中填入你上传后的 DMG 直链（如 GitHub Releases / 腾讯云 COS / Cloudflare R2 链接）。"
        );
      });
    }
  }
}

/* RawGlass 网页交互式程序演示器（纯功能展示，不做实际修图运算） */
function initHeroSimulator() {
  const app = document.getElementById("rgApp");
  if (!app) return;

  const photoKeys = Object.keys(RG_PHOTOS);
  let activePhoto = "sunset";
  let activeInspect = "off";
  let activeZoom = 1; // 1 = fit, 1.4 = 1:1, etc.
  let importMode = "引用";

  const fileNameEl = document.getElementById("rgFileName");
  const fileExifEl = document.getElementById("rgFileExif");
  const mainPhoto = document.getElementById("rgMainPhoto");
  const navImg = document.getElementById("rgNavImg");
  const photoWrap = document.getElementById("rgPhotoWrap");
  const navZoom = document.getElementById("rgNavZoom");
  const canvasStatus = document.getElementById("rgCanvasStatus");
  const historyList = document.getElementById("rgHistoryList");

  const scopeToggle = document.getElementById("rgScopeToggle");
  const scopeBox = document.getElementById("rgScopeBox");
  const inspectBtn = document.getElementById("rgInspectBtn");
  const inspectLabel = document.getElementById("rgInspectLabel");
  const inspectMenu = document.getElementById("rgInspectMenu");
  const originalBtn = document.getElementById("rgOriginalBtn");

  const maskHud = document.getElementById("rgMaskHud");
  const maskOverlay = document.getElementById("rgMaskOverlay");
  const maskActiveName = document.getElementById("rgMaskActiveName");
  const maskOpacity = document.getElementById("rgMaskOpacity");
  const maskOpacityVal = document.getElementById("rgMaskOpacityVal");
  const maskClearBtn = document.getElementById("rgMaskClearBtn");

  const exportBtn = document.getElementById("rgExportBtn");
  const exportModal = document.getElementById("rgExportModal");
  const exportClose = document.getElementById("rgExportClose");
  const exportDownload = document.getElementById("rgExportDownload");

  const inspectNames = {
    off: "观察图层",
    luminance: "观察：亮度",
    saturation: "观察：饱和度",
    banding: "观察：色阶断层",
  };

  function pushHistory(action) {
    if (!historyList) return;
    const now = new Date();
    const t = `${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    historyList.querySelectorAll(".rg-history-item").forEach((el) => el.classList.remove("active"));
    const item = document.createElement("div");
    item.className = "rg-history-item active";
    item.innerHTML = `<span>${action}</span><time>${t}</time>`;
    historyList.prepend(item);
    while (historyList.children.length > 10) {
      historyList.lastElementChild.remove();
    }
  }

  function setStatus(text) {
    if (canvasStatus) canvasStatus.textContent = text;
  }

  function renderPhoto() {
    const p = RG_PHOTOS[activePhoto] || RG_PHOTOS.sunset;
    fileNameEl.textContent = p.file;
    fileExifEl.textContent = p.exif;
    navImg.src = p.src;

    let displaySrc = p.src;
    if (activeInspect !== "off") {
      if (p.inspect && p.inspect[activeInspect]) {
        displaySrc = p.inspect[activeInspect];
      } else {
        // 其他示例图也支持切回日落真实观察图层演示
        displaySrc = RG_PHOTOS.sunset.inspect[activeInspect];
      }
    }
    mainPhoto.src = displaySrc;

    document.querySelectorAll("[data-rg-photo]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-rg-photo") === activePhoto);
    });
  }

  function setMode(mode) {
    document.querySelectorAll("[data-rg-workspace]").forEach((ws) => {
      ws.classList.toggle("hidden", ws.getAttribute("data-rg-workspace") !== mode);
    });
    document.querySelectorAll("[data-rg-mode]").forEach((btn) => {
      const match = btn.getAttribute("data-rg-mode") === mode;
      btn.classList.toggle("active", match);
      if (btn.getAttribute("role") === "tab") {
        btn.setAttribute("aria-selected", String(match));
      }
    });
  }

  // 顶部工作区切换（图库 / 编辑 / 导入）
  document.querySelectorAll("[data-rg-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setMode(btn.getAttribute("data-rg-mode"));
    });
  });

  // 导出弹窗
  exportBtn?.addEventListener("click", () => exportModal?.classList.remove("hidden"));
  exportClose?.addEventListener("click", () => exportModal?.classList.add("hidden"));
  exportDownload?.addEventListener("click", () => exportModal?.classList.add("hidden"));
  exportModal?.addEventListener("click", (e) => {
    if (e.target === exportModal) exportModal.classList.add("hidden");
  });

  // 示波器开关 & 类型切换
  scopeToggle?.addEventListener("click", () => {
    const active = scopeToggle.classList.toggle("active");
    scopeToggle.setAttribute("aria-pressed", String(active));
    scopeBox?.classList.toggle("hidden", !active);
  });

  document.querySelectorAll("[data-rg-scope]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-rg-scope");
      document.querySelectorAll("[data-rg-scope]").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll("[data-scope-svg]").forEach((svg) => {
        svg.classList.toggle("hidden", svg.getAttribute("data-scope-svg") !== key);
      });
    });
  });

  // 观察图层下拉菜单
  inspectBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = inspectMenu.classList.toggle("hidden");
    inspectBtn.setAttribute("aria-expanded", String(!isHidden));
  });

  document.querySelectorAll("[data-rg-inspect]").forEach((item) => {
    item.addEventListener("click", () => {
      activeInspect = item.getAttribute("data-rg-inspect");
      inspectMenu.classList.add("hidden");
      inspectBtn.setAttribute("aria-expanded", "false");
      inspectLabel.textContent = inspectNames[activeInspect] || "观察图层";
      inspectBtn.classList.toggle("active", activeInspect !== "off");

      document.querySelectorAll("[data-rg-inspect]").forEach((el) => {
        const match = el === item;
        el.classList.toggle("active", match);
        const raw = el.textContent.replace(/^✓\s*/, "");
        el.textContent = match ? `✓ ${raw}` : raw;
      });

      if (activeInspect !== "off" && activePhoto !== "sunset") {
        activePhoto = "sunset";
      }
      renderPhoto();
      const label = activeInspect === "off" ? "关闭观察图层" : `开启${inspectNames[activeInspect]}`;
      setStatus(`交互演示 · ${label}`);
      pushHistory(label);
    });
  });

  document.addEventListener("click", (e) => {
    if (inspectMenu && !inspectMenu.classList.contains("hidden") && !e.target.closest(".rg-dropdown-wrap")) {
      inspectMenu.classList.add("hidden");
      inspectBtn?.setAttribute("aria-expanded", "false");
    }
  });

  // 原图按钮
  originalBtn?.addEventListener("click", () => {
    const on = originalBtn.classList.toggle("active");
    originalBtn.setAttribute("aria-pressed", String(on));
    setStatus(on ? "对比原图视图（演示）" : "交互演示模式 · 可点击、滚动体验界面功能");
    pushHistory(on ? "切换查看原图" : "退出原图对比");
  });

  // 画布缩放
  function applyZoom(scale, label) {
    activeZoom = Math.max(0.7, Math.min(2, scale));
    photoWrap.style.transform = `scale(${activeZoom})`;
    navZoom.textContent = label || `${Math.round(activeZoom * 100)}%`;
  }

  document.querySelectorAll("[data-rg-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const act = btn.getAttribute("data-rg-zoom");
      document.querySelectorAll("[data-rg-zoom]").forEach((b) => b.classList.remove("active"));
      if (act === "fit") {
        btn.classList.add("active");
        applyZoom(1, "适合");
      } else if (act === "100") {
        btn.classList.add("active");
        applyZoom(1.45, "1:1");
      } else if (act === "in") {
        applyZoom(activeZoom + 0.2);
      } else if (act === "out") {
        applyZoom(activeZoom - 0.2);
      }
    });
  });

  // 右侧工具分页（调整 / 裁切 / 移去 / 蒙版）
  document.querySelectorAll("[data-rg-ttab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-rg-ttab");
      document.querySelectorAll("[data-rg-ttab]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll("[data-rg-tpane]").forEach((pane) => {
        pane.classList.toggle("hidden", pane.getAttribute("data-rg-tpane") !== tab);
      });
    });
  });

  // 调整分页子分类筛选（全部 / 基础 / 调色 / 光学）
  document.querySelectorAll("[data-rg-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-rg-cat");
      document.querySelectorAll("[data-rg-cat]").forEach((b) => b.classList.toggle("active", b === btn));
      app.querySelectorAll(".rg-mod[data-cat]").forEach((mod) => {
        const show = cat === "all" || mod.getAttribute("data-cat") === cat;
        mod.classList.toggle("hidden", !show);
      });
    });
  });

  // 所有演示滑块：实时更新数值与操作历史（不做实际图像处理）
  app.querySelectorAll(".rg-range[data-bind-val]").forEach((slider) => {
    const key = slider.getAttribute("data-bind-val");
    const scale = Number(slider.getAttribute("data-scale") || 1);
    const suffix = slider.getAttribute("data-suffix") || "";
    const signed = slider.getAttribute("data-signed") === "true";
    const readout = app.querySelector(`[data-val="${key}"]`);

    function formatVal(raw) {
      const num = Number(raw) * scale;
      const text = scale < 1 ? num.toFixed(1) : String(Math.round(num));
      const sign = signed && num > 0 ? "+" : "";
      return `${sign}${text}${suffix}`;
    }

    slider.addEventListener("input", () => {
      if (readout) readout.textContent = formatVal(slider.value);
    });

    slider.addEventListener("change", () => {
      const label = slider.getAttribute("data-label") || "调整参数";
      const valStr = formatVal(slider.value);
      setStatus(`界面演示 · ${label} ${valStr}（不改变画布原图）`);
      pushHistory(`${label} ${valStr}`);
    });
  });

  // 左侧预设 / 虚拟副本点击
  document.querySelectorAll("[data-rg-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-rg-preset]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        const name = b.getAttribute("data-rg-preset");
        b.textContent = active ? `✓ ${name}` : name;
      });
      const name = btn.getAttribute("data-rg-preset");
      setStatus(`界面演示 · 已选预设「${name}」`);
      pushHistory(`切换预设：${name}`);
    });
  });

  document.querySelectorAll("[data-rg-variant]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-rg-variant]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        const name = b.getAttribute("data-rg-variant");
        b.textContent = active ? `● ${name}` : name;
      });
      pushHistory(`切换副本：${btn.getAttribute("data-rg-variant")}`);
    });
  });

  // 颜色切片 / 色彩分级 / 裁切 / 移去 按钮组交互
  ["data-slice", "data-warper", "data-crop-ratio", "data-heal-mode"].forEach((attr) => {
    app.querySelectorAll(`[${attr}]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        app.querySelectorAll(`[${attr}]`).forEach((b) => b.classList.toggle("active", b === btn));
        const val = btn.getAttribute(attr);
        setStatus(`界面演示 · 已切换「${val}」`);
        pushHistory(`切换：${val}`);
      });
    });
  });

  // 13 种蒙版工具按钮交互
  app.querySelectorAll("[data-rg-mask]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-rg-mask");
      app.querySelectorAll("[data-rg-mask]").forEach((b) => b.classList.toggle("active", b === btn));
      maskActiveName.textContent = name;
      maskHud?.classList.remove("hidden");
      maskOverlay?.classList.remove("hidden");
      setStatus(`蒙版演示 · 已创建「${name}」蒙版图层`);
      pushHistory(`新建蒙版：${name}`);
    });
  });

  maskOpacity?.addEventListener("input", () => {
    const v = Number(maskOpacity.value);
    maskOpacityVal.textContent = `${v}%`;
    if (maskOverlay) maskOverlay.style.opacity = String(v / 100);
  });

  maskClearBtn?.addEventListener("click", () => {
    maskHud?.classList.add("hidden");
    maskOverlay?.classList.add("hidden");
    app.querySelectorAll("[data-rg-mask]").forEach((b) => b.classList.remove("active"));
    setStatus("交互演示模式 · 可点击、滚动体验界面功能");
  });

  // 底部胶片带 & 前一张 / 重制
  document.querySelectorAll("[data-rg-photo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePhoto = btn.getAttribute("data-rg-photo");
      activeInspect = "off";
      inspectLabel.textContent = "观察图层";
      inspectBtn?.classList.remove("active");
      renderPhoto();
      setStatus(`已切换示例照片：${RG_PHOTOS[activePhoto].file}`);
    });
  });

  document.getElementById("rgPrevPhotoBtn")?.addEventListener("click", () => {
    const idx = photoKeys.indexOf(activePhoto);
    activePhoto = photoKeys[(idx - 1 + photoKeys.length) % photoKeys.length];
    activeInspect = "off";
    inspectLabel.textContent = "观察图层";
    renderPhoto();
  });

  document.getElementById("rgResetBtn")?.addEventListener("click", () => {
    activeInspect = "off";
    inspectLabel.textContent = "观察图层";
    inspectBtn?.classList.remove("active");
    maskHud?.classList.add("hidden");
    maskOverlay?.classList.add("hidden");
    app.querySelectorAll("[data-rg-mask]").forEach((b) => b.classList.remove("active"));
    applyZoom(1, "适合");
    renderPhoto();
    setStatus("已重置演示状态");
    pushHistory("重置演示面板");
  });

  // ==================== 图库模式交互 ====================
  const libCards = document.getElementById("rgLibCards");
  const libInfoFile = document.getElementById("rgLibInfoFile");
  const libInfoCam = document.getElementById("rgLibInfoCam");
  const libInfoLens = document.getElementById("rgLibInfoLens");
  const libInfoExif = document.getElementById("rgLibInfoExif");
  const libInfoRes = document.getElementById("rgLibInfoRes");

  function selectLibPhoto(key) {
    const p = RG_PHOTOS[key];
    if (!p) return;
    activePhoto = key;
    document.querySelectorAll("[data-lib-select]").forEach((c) => {
      c.classList.toggle("active", c.getAttribute("data-lib-select") === key);
    });
    if (libInfoFile) libInfoFile.textContent = p.file;
    if (libInfoCam) libInfoCam.textContent = p.cam;
    if (libInfoLens) libInfoLens.textContent = p.lens;
    if (libInfoExif) libInfoExif.textContent = p.exif;
    if (libInfoRes) libInfoRes.textContent = p.res;
  }

  document.querySelectorAll("[data-lib-select]").forEach((card) => {
    card.addEventListener("click", () => selectLibPhoto(card.getAttribute("data-lib-select")));
    card.addEventListener("dblclick", () => {
      selectLibPhoto(card.getAttribute("data-lib-select"));
      renderPhoto();
      setMode("edit");
    });
  });

  document.querySelectorAll("[data-lib-folder]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const folder = btn.getAttribute("data-lib-folder");
      document.querySelectorAll("[data-lib-folder]").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll("[data-lib-select]").forEach((card) => {
        const tags = (card.getAttribute("data-folder") || "").split(" ");
        card.classList.toggle("hidden", !tags.includes(folder));
      });
    });
  });

  document.getElementById("rgLibSize")?.addEventListener("input", (e) => {
    libCards?.style.setProperty("--lib-card-w", `${e.target.value}px`);
  });

  const openEditFromLib = () => {
    renderPhoto();
    setMode("edit");
  };
  document.getElementById("rgLibOpenEditBtn")?.addEventListener("click", openEditFromLib);
  document.getElementById("rgLibEditCta")?.addEventListener("click", openEditFromLib);

  // ==================== 导入模式交互 ====================
  const impChecks = app.querySelectorAll(".rg-imp-check");
  const impCount = document.getElementById("rgImpCount");
  const impSize = document.getElementById("rgImpSize");
  const impConfirmBtn = document.getElementById("rgImpConfirmBtn");
  const impModeNote = document.getElementById("rgImpModeNote");

  function updateImportSummary() {
    let count = 0;
    let totalMb = 0;
    impChecks.forEach((chk) => {
      const card = chk.closest(".rg-imp-card");
      card?.classList.toggle("checked", chk.checked);
      if (chk.checked) {
        count += 1;
        totalMb += Number(chk.getAttribute("data-mb") || 0);
      }
    });
    if (impCount) impCount.textContent = `${count} / ${impChecks.length} 张`;
    if (impSize) impSize.textContent = `${totalMb.toFixed(1)} MB`;
    if (impConfirmBtn) impConfirmBtn.textContent = `${importMode}导入 ${count} 张`;
  }

  impChecks.forEach((chk) => chk.addEventListener("change", updateImportSummary));
  document.getElementById("rgImpAllBtn")?.addEventListener("click", () => {
    impChecks.forEach((c) => (c.checked = true));
    updateImportSummary();
  });
  document.getElementById("rgImpNoneBtn")?.addEventListener("click", () => {
    impChecks.forEach((c) => (c.checked = false));
    updateImportSummary();
  });

  const modeNotes = {
    复制: "将选中照片复制到图库指定目录，保留源盘原文件。",
    移动: "将选中照片移动到图库目录，减少重复占用。",
    引用: "直接引用当前位置的照片，不复制或移动。",
  };

  document.querySelectorAll("[data-imp-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      importMode = btn.getAttribute("data-imp-mode");
      document.querySelectorAll("[data-imp-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      if (impModeNote) impModeNote.textContent = modeNotes[importMode] || "";
      updateImportSummary();
    });
  });

  impConfirmBtn?.addEventListener("click", () => {
    setMode("library");
  });

  renderPhoto();
  updateImportSummary();
}

/* 可拖动前后对比组件（支持多个实例） */
const compareControllers = {};

function initCompareSliders() {
  document.querySelectorAll(".compare-container").forEach((container) => {
    const id = container.getAttribute("data-compare");
    const beforeWrap = container.querySelector(".compare-before-wrap");
    const divider = container.querySelector(".compare-divider");
    let current = Number(container.getAttribute("data-initial") || 50);

    function setPercent(pct) {
      current = Math.max(0, Math.min(100, pct));
      beforeWrap.style.clipPath = `inset(0 ${100 - current}% 0 0)`;
      divider.style.left = `${current}%`;
      container.setAttribute("aria-valuenow", String(Math.round(current)));
    }

    function updateFromClientX(clientX) {
      const rect = container.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setPercent(pct);
      updatePresetChips(id, null);
    }

    let dragging = false;

    container.addEventListener("pointerdown", (e) => {
      dragging = true;
      container.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    container.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    container.addEventListener("pointerup", (e) => {
      dragging = false;
      if (container.hasPointerCapture(e.pointerId)) {
        container.releasePointerCapture(e.pointerId);
      }
    });

    container.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setPercent(current - 5);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setPercent(current + 5);
      }
    });

    setPercent(current);
    if (id) {
      compareControllers[id] = { setPercent };
    }
  });

  document.querySelectorAll("[data-compare-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-compare-set");
      const val = Number(btn.getAttribute("data-value"));
      if (compareControllers[id]) {
        compareControllers[id].setPercent(val);
        updatePresetChips(id, val);
      }
    });
  });
}

function updatePresetChips(id, activeVal) {
  document.querySelectorAll(`[data-compare-set="${id}"]`).forEach((btn) => {
    const val = Number(btn.getAttribute("data-value"));
    btn.classList.toggle("active", activeVal !== null && val === activeVal);
  });
}

/* 观察图层专题区：亮度 / 饱和度 / 色阶断层 / 原片 + 对比原片开关 */
function initInspectionToggle() {
  const layerButtons = document.querySelectorAll("[data-inspect-layer]");
  const splitToggle = document.getElementById("inspectSplitToggle");
  const singleView = document.getElementById("inspectSingleView");
  const singleImg = document.getElementById("inspectSingleImg");
  const splitView = document.getElementById("inspectSplitView");
  const splitAfterImg = document.getElementById("inspectSplitAfterImg");
  const splitLabel = document.getElementById("inspectSplitLabel");

  let activeLayer = "luminance";
  let splitMode = false;

  function render() {
    const data = INSPECTION_LAYERS[activeLayer] || INSPECTION_LAYERS.luminance;

    layerButtons.forEach((btn) => {
      const match = btn.getAttribute("data-inspect-layer") === activeLayer;
      btn.classList.toggle("active", match);
      if (btn.getAttribute("role") === "tab") {
        btn.setAttribute("aria-selected", String(match));
      }
    });

    if (activeLayer === "original") {
      splitMode = false;
    }

    splitToggle.classList.toggle("active", splitMode);
    splitToggle.setAttribute("aria-pressed", String(splitMode));
    splitToggle.disabled = activeLayer === "original";
    splitToggle.style.opacity = activeLayer === "original" ? "0.45" : "1";

    if (splitMode) {
      singleView.classList.add("hidden");
      splitView.classList.remove("hidden");
      splitAfterImg.src = data.image;
      splitAfterImg.alt = data.alt;
      splitLabel.textContent = data.label;
      if (compareControllers.inspect) {
        compareControllers.inspect.setPercent(50);
      }
    } else {
      splitView.classList.add("hidden");
      singleView.classList.remove("hidden");
      singleImg.src = data.image;
      singleImg.alt = data.alt;
      singleImg.setAttribute("data-caption", data.caption);
    }
  }

  layerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLayer = btn.getAttribute("data-inspect-layer");
      render();
    });
  });

  splitToggle.addEventListener("click", () => {
    if (activeLayer === "original") return;
    splitMode = !splitMode;
    render();
  });

  render();
}

/* 核心功能切换 */
function initFeatureTabs() {
  const tabs = document.querySelectorAll("[data-feature]");
  const img = document.getElementById("featureImage");
  const badge = document.getElementById("featureBadge");
  const title = document.getElementById("featureTitle");
  const desc = document.getElementById("featureDesc");
  const points = document.getElementById("featurePoints");

  function selectFeature(key) {
    const item = FEATURES[key];
    if (!item) return;

    tabs.forEach((el) => {
      const active = el.getAttribute("data-feature") === key;
      el.classList.toggle("active", active);
      if (el.getAttribute("role") === "tab") {
        el.setAttribute("aria-selected", String(active));
      }
    });

    img.src = item.image;
    img.alt = item.title;
    img.setAttribute("data-caption", item.caption);
    badge.textContent = item.badge;
    title.textContent = item.title;
    desc.textContent = item.desc;
    points.innerHTML = item.points.map((p) => `<li>${p}</li>`).join("");
  }

  tabs.forEach((el) => {
    el.addEventListener("click", () => {
      selectFeature(el.getAttribute("data-feature"));
    });
  });
}

/* 一键复制 */
function initCopyButtons() {
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.getAttribute("data-copy-target");
      const target = document.getElementById(targetId);
      if (!target) return;
      const text = target.textContent.trim();
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "已复制";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(target);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        btn.textContent = "已选中";
        setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      }
    });
  });
}

/* 图片点击灯箱放大 */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");

  function close() {
    lightbox.classList.add("hidden");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const target = e.target.closest(".zoomable");
    if (!target) return;
    lbImg.src = target.src;
    lbImg.alt = target.alt || "";
    lbCaption.textContent = target.getAttribute("data-caption") || target.alt || "";
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });

  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.classList.contains("hidden")) {
      close();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindReleaseData();
  initHeroSimulator();
  initCompareSliders();
  initInspectionToggle();
  initFeatureTabs();
  initCopyButtons();
  initLightbox();
});
