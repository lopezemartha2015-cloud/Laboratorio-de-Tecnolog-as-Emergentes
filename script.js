(() => {
  const poster = document.querySelector("#poster");
  const flowerStage = document.querySelector("#individualFlowers");
  const failureNotice = document.querySelector("#failureNotice");
  const clickFlash = document.querySelector("#clickFlash");
  const birdCursor = document.querySelector("#birdCursor");

  /*
    Placement is measured in percentages of the unchanged poster format.
    The original floral groups remain visible underneath so the composition
    does not shift; these individual transparent flowers provide the motion.
  */
  const flowers = [
    // Top left · peonies
    {
      file: "peonia-01.webp",
      label: "Peonía superior izquierda",
      x: 2.0,
      y: 1.4,
      w: 15.2,
      r: -8,
    },
    {
      file: "peonia-04.webp",
      label: "Peonía superior central",
      x: 19.0,
      y: 1.0,
      w: 15.6,
      r: -2,
    },
    {
      file: "peonia-03.webp",
      label: "Peonía rosa superior",
      x: 33.6,
      y: 2.5,
      w: 13.5,
      r: 4,
    },
    {
      file: "peonia-05.webp",
      label: "Peonía coral media",
      x: 9.2,
      y: 9.0,
      w: 16.0,
      r: -6,
    },
    {
      file: "peonia-02.webp",
      label: "Peonía rosa media",
      x: 26.2,
      y: 11.2,
      w: 13.9,
      r: 6,
    },
    {
      file: "peonia-06.webp",
      label: "Capullo de peonía",
      x: 39.8,
      y: 10.1,
      w: 7.4,
      r: 8,
    },

    // Top right · lilies
    {
      file: "lirio-03.webp",
      label: "Lirio blanco izquierdo",
      x: 54.0,
      y: 2.0,
      w: 14.0,
      r: -10,
    },
    {
      file: "lirio-04.webp",
      label: "Lirio blanco superior",
      x: 66.3,
      y: 0.7,
      w: 14.0,
      r: 0,
    },
    {
      file: "lirio-05.webp",
      label: "Lirio blanco derecho",
      right: 1.05,
      y: 2.7,
      w: 13.2,
      r: 5,
      edge: "right",
    },
    {
      file: "lirio-01.webp",
      label: "Lirio blanco inferior izquierdo",
      x: 58.3,
      y: 9.8,
      w: 13.0,
      r: -5,
    },
    {
      file: "lirio-07.webp",
      label: "Lirio blanco inferior derecho",
      x: 76.8,
      y: 8.9,
      w: 14.0,
      r: 2,
    },
    {
      file: "lirio-02.webp",
      label: "Capullo de lirio",
      x: 53.0,
      y: 9.4,
      w: 7.0,
      r: -18,
    },
    {
      file: "lirio-06.webp",
      label: "Lirio lateral derecho",
      right: 0.85,
      y: 10.5,
      w: 10.2,
      r: 9,
      edge: "right",
    },

    // Center top · orchids
    {
      file: "orquidea-01.webp",
      label: "Orquídea superior izquierda",
      x: 43.0,
      y: 10.2,
      w: 13.4,
      r: -2,
    },
    {
      file: "orquidea-02.webp",
      label: "Orquídea superior media",
      x: 59.5,
      y: 10.0,
      w: 12.1,
      r: 0,
    },
    {
      file: "orquidea-03.webp",
      label: "Orquídea superior derecha",
      x: 72.0,
      y: 12.0,
      w: 12.5,
      r: 4,
    },
    {
      file: "orquidea-04.webp",
      label: "Orquídea inferior izquierda",
      x: 31.2,
      y: 17.0,
      w: 12.8,
      r: -8,
    },
    {
      file: "orquidea-05.webp",
      label: "Orquídea inferior media",
      x: 49.7,
      y: 17.2,
      w: 13.0,
      r: 0,
    },
    {
      file: "orquidea-06.webp",
      label: "Orquídea inferior derecha",
      x: 66.4,
      y: 17.0,
      w: 13.0,
      r: 8,
    },

    // Bottom center · lotus flowers
    {
      file: "loto-01.webp",
      label: "Loto izquierdo",
      x: 32.8,
      y: 78.3,
      w: 11.4,
      r: -7,
    },
    {
      file: "loto-02.webp",
      label: "Loto superior izquierdo",
      x: 40.1,
      y: 75.8,
      w: 10.8,
      r: -2,
    },
    {
      file: "loto-03.webp",
      label: "Loto superior central",
      x: 48.8,
      y: 76.2,
      w: 11.7,
      r: 0,
    },
    {
      file: "loto-04.webp",
      label: "Loto superior derecho",
      x: 56.3,
      y: 77.0,
      w: 11.7,
      r: 5,
    },
    {
      file: "loto-05.webp",
      label: "Capullo de loto",
      x: 29.5,
      y: 82.2,
      w: 7.2,
      r: -16,
    },
    {
      file: "loto-06.webp",
      label: "Loto inferior medio",
      x: 41.0,
      y: 82.0,
      w: 11.2,
      r: -5,
    },
    {
      file: "loto-07.webp",
      label: "Loto inferior derecho",
      x: 52.0,
      y: 81.2,
      w: 12.1,
      r: 8,
    },

    // Bottom left · magnolias
    {
      file: "magnolia-01.webp",
      label: "Magnolia superior",
      x: 7.3,
      y: 79.4,
      w: 10.8,
      r: -8,
    },
    {
      file: "magnolia-02.webp",
      label: "Magnolia media",
      x: 7.0,
      y: 87.0,
      w: 12.3,
      r: -12,
    },
    {
      file: "magnolia-03.webp",
      label: "Magnolia abierta",
      x: 2.3,
      y: 93.0,
      w: 15.2,
      r: -4,
    },
    {
      file: "magnolia-04.webp",
      label: "Magnolia inferior media",
      x: 18.1,
      y: 91.7,
      w: 12.0,
      r: 7,
    },
    {
      file: "magnolia-05.webp",
      label: "Capullo de magnolia",
      x: 29.4,
      y: 93.5,
      w: 8.0,
      r: 13,
    },

    // Bottom right · anemones
    {
      file: "anemona-01.webp",
      label: "Anémona rosa superior",
      x: 59.0,
      y: 81.5,
      w: 12.4,
      r: -8,
    },
    {
      file: "anemona-02.webp",
      label: "Capullo de anémona",
      x: 51.2,
      y: 84.4,
      w: 7.3,
      r: -15,
    },
    {
      file: "anemona-03.webp",
      label: "Anémona coral del margen derecho",
      right: 2.35,
      y: 80.5,
      w: 13.5,
      r: 4,
      edge: "right",
    },
    {
      file: "anemona-05.webp",
      label: "Anémona rosa inferior",
      x: 54.0,
      y: 89.3,
      w: 13.6,
      r: -3,
    },
    {
      file: "anemona-04.webp",
      label: "Anémona coral inferior central",
      x: 69.1,
      y: 90.1,
      w: 13.8,
      r: 4,
    },
    {
      file: "anemona-06.webp",
      label: "Anémona coral inferior del borde",
      right: 2.25,
      y: 88.9,
      w: 13.4,
      r: 9,
      edge: "right",
    },
  ];

  const rapidClicks = new WeakMap();
  let interactive = [];
  let pointer = null;
  let frame = null;
  let birdTimer = null;
  let cursorFrame = null;
  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let cursorX = pointerX;
  let cursorY = pointerY;
  const canUseBirdCursor = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function createIndividualFlowers() {
    flowers.forEach((flower, index) => {
      const button = document.createElement("button");
      button.className =
        flower.edge === "right" ? "flower edge-right" : "flower";
      button.type = "button";
      button.dataset.interactive = "";
      button.dataset.flower = "";
      button.dataset.strength = "0.30";
      button.setAttribute("aria-label", flower.label);
      if (typeof flower.right === "number") {
        button.style.right = `${flower.right}%`;
      } else {
        button.style.left = `${flower.x}%`;
      }
      button.style.top = `${flower.y}%`;
      button.style.width = `${flower.w}%`;
      button.style.rotate = `${flower.r || 0}deg`;
      button.style.setProperty("--idle-delay", `${(index % 8) * -0.55}s`);
      button.style.setProperty("--duration", `${5.7 + (index % 7) * 0.32}s`);

      const reaction = document.createElement("span");
      reaction.className = "reaction";

      const image = document.createElement("img");
      image.className = "art flower-image pixel-source";
      image.src = `assets/flowers/${flower.file}`;
      image.alt = "";
      image.draggable = false;

      reaction.appendChild(image);
      button.appendChild(reaction);
      flowerStage.appendChild(button);
    });

    interactive = Array.from(document.querySelectorAll("[data-interactive]"));
    interactive.forEach(bindInteraction);
  }

  function updateDockMagnification() {
    frame = null;

    if (!pointer) return;

    const posterRect = poster.getBoundingClientRect();

    // Distancia de influencia tipo "dock"
    const flowerRadius = posterRect.width * 0.16;
    const softRadius = posterRect.width * 0.28;

    interactive.forEach((piece) => {
      const rect = piece.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distance = Math.hypot(pointer.x - centerX, pointer.y - centerY);

      let influence = 0;

      if (piece.dataset.flower) {
        // Curva suave tipo macOS dock
        const normalized = Math.max(0, 1 - distance / flowerRadius);
        influence = Math.pow(normalized, 1.8);
      } else {
        // Para título/lianas/etc. una reacción más suave
        const normalized = Math.max(0, 1 - distance / softRadius);
        influence = Math.pow(normalized, 2.2) * 0.45;
      }

      const strength = Number(
        piece.dataset.strength || (piece.dataset.flower ? 0.58 : 0.12),
      );

      // Escala principal
      const scale = 1 + influence * strength;

      // Pequeño levantamiento como dock
      const lift =
        -influence * posterRect.width * (piece.dataset.flower ? 0.022 : 0.01);

      piece.style.setProperty("--mag", scale.toFixed(3));
      piece.style.setProperty("--lift", `${lift.toFixed(2)}px`);
      piece.style.setProperty("--highlight", influence.toFixed(3));

      if (piece.dataset.flower) {
        piece.style.setProperty("--show", Math.max(0.12, influence).toFixed(3));
      }
    });
  }

  function requestUpdate() {
    if (!frame) frame = requestAnimationFrame(updateDockMagnification);
  }

  function resetMagnification() {
    pointer = null;
    interactive.forEach((piece) => {
      piece.style.setProperty("--mag", "1");
      piece.style.setProperty("--lift", "0px");
      piece.style.setProperty("--highlight", "0");
      if (piece.dataset.flower) piece.style.setProperty("--show", "0");
    });
  }

  function playTapReaction(piece) {
    const reaction = piece.querySelector(".reaction");
    if (!reaction) return;
    reaction.classList.remove("is-tapped");
    void reaction.offsetWidth;
    reaction.classList.add("is-tapped");
    reaction.addEventListener(
      "animationend",
      () => reaction.classList.remove("is-tapped"),
      { once: true },
    );
  }

  function showFlash(event, piece) {
    const rect = poster.getBoundingClientRect();
    const point =
      event && typeof event.clientX === "number"
        ? { x: event.clientX - rect.left, y: event.clientY - rect.top }
        : (() => {
            const pieceRect = piece.getBoundingClientRect();
            return {
              x: pieceRect.left + pieceRect.width / 2 - rect.left,
              y: pieceRect.top + pieceRect.height / 2 - rect.top,
            };
          })();

    clickFlash.style.left = `${point.x}px`;
    clickFlash.style.top = `${point.y}px`;
    clickFlash.classList.remove("visible");
    void clickFlash.offsetWidth;
    clickFlash.classList.add("visible");
  }

  async function pixelGlitch(piece) {
    const image = piece.querySelector(".pixel-source");
    const reaction = piece.querySelector(".reaction") || piece;
    if (!image || !reaction) return;

    try {
      if (!image.complete) await image.decode();
    } catch (_) {
      return;
    }

    reaction
      .querySelectorAll("[data-glitch-layer]")
      .forEach((layer) => layer.remove());
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(4, Math.round(reaction.clientWidth * ratio));
    const height = Math.max(4, Math.round(reaction.clientHeight * ratio));
    const pixelScale = piece.dataset.flower ? 8 : 15;

    const tiny = document.createElement("canvas");
    tiny.width = Math.max(8, Math.round(width / pixelScale));
    tiny.height = Math.max(8, Math.round(height / pixelScale));
    const tinyCtx = tiny.getContext("2d");
    tinyCtx.imageSmoothingEnabled = true;
    tinyCtx.drawImage(image, 0, 0, tiny.width, tiny.height);

    function buildPixelCanvas(className, distort = false) {
      const canvas = document.createElement("canvas");
      canvas.className = `pixel-overlay ${className}`;
      canvas.dataset.glitchLayer = "";
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(tiny, 0, 0, width, height);
      if (distort) {
        const bandCount = piece.dataset.flower ? 4 : 7;
        for (let band = 0; band < bandCount; band += 1) {
          const bandY = Math.floor(
            (height / bandCount) * band + Math.random() * height * 0.05,
          );
          const bandHeight = Math.max(
            2,
            Math.floor(height * (0.04 + Math.random() * 0.08)),
          );
          const displacement = Math.round((Math.random() - 0.5) * width * 0.15);
          ctx.drawImage(
            canvas,
            0,
            bandY,
            width,
            bandHeight,
            displacement,
            bandY,
            width,
            bandHeight,
          );
        }
      }
      return canvas;
    }

    const mainPixels = buildPixelCanvas("pixel-main", true);
    const shiftedPixels = buildPixelCanvas("pixel-shift", true);
    const scanlines = document.createElement("span");
    scanlines.className = "glitch-scanlines";
    scanlines.dataset.glitchLayer = "";
    reaction.append(mainPixels, shiftedPixels, scanlines);

    for (let i = 0; i < 3; i += 1) {
      const block = document.createElement("span");
      block.className = "glitch-block";
      block.dataset.glitchLayer = "";
      block.style.setProperty(
        "--block-top",
        `${18 + i * 25 + Math.random() * 10}%`,
      );
      block.style.setProperty("--block-height", `${6 + Math.random() * 9}%`);
      block.style.setProperty(
        "--block-shift",
        `${(Math.random() > 0.5 ? 1 : -1) * (5 + Math.random() * 10)}px`,
      );
      reaction.appendChild(block);
    }

    piece.classList.remove("is-glitching");
    void piece.offsetWidth;
    piece.classList.add("is-glitching");

    window.setTimeout(() => {
      piece.classList.remove("is-glitching");
      reaction
        .querySelectorAll("[data-glitch-layer]")
        .forEach((layer) => layer.remove());
    }, 1290);
  }

  function triggerSystemFailure() {
    window.clearTimeout(birdTimer);
    poster.classList.remove("system-failure");
    failureNotice.classList.remove("visible");
    void poster.offsetWidth;

    poster.classList.add("system-failure");
    failureNotice.classList.add("visible");

    if (birdCursor) {
      birdCursor.classList.remove("is-dead", "is-returning");
      void birdCursor.offsetWidth;
      pixelGlitch(birdCursor);
      birdCursor.classList.add("is-dead");
    }

    birdTimer = window.setTimeout(() => {
      if (birdCursor) {
        birdCursor.classList.remove("is-dead");
        cursorX = pointerX;
        cursorY = pointerY;
        birdCursor.classList.add("is-returning");
        window.setTimeout(
          () => birdCursor.classList.remove("is-returning"),
          760,
        );
      }
      poster.classList.remove("system-failure");
      failureNotice.classList.remove("visible");
    }, 2500);
  }

  function rapidClick(piece, event) {
    const now = performance.now();
    const previous = rapidClicks.get(piece) || { count: 0, last: 0 };
    const next = now - previous.last < 370 ? previous.count + 1 : 1;
    rapidClicks.set(piece, { count: next, last: now });

    playTapReaction(piece);
    showFlash(event, piece);

    if (next >= 3) {
      rapidClicks.set(piece, { count: 0, last: 0 });
      pixelGlitch(piece);
      triggerSystemFailure();
    }
  }

  function bindInteraction(piece) {
    piece.tabIndex = 0;
    piece.addEventListener("pointerdown", (event) => {
      event.stopPropagation();
      rapidClick(piece, event);
    });
    piece.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        playTapReaction(piece);
        pixelGlitch(piece);
        triggerSystemFailure();
      }
    });
  }

  function animateBirdCursor() {
    const dying = birdCursor && birdCursor.classList.contains("is-dead");
    if (!dying) {
      cursorX += (pointerX - cursorX) * 0.24;
      cursorY += (pointerY - cursorY) * 0.24;
    }
    if (birdCursor) {
      birdCursor.style.left = `${cursorX}px`;
      birdCursor.style.top = `${cursorY}px`;
      if (!dying)
        birdCursor.classList.toggle(
          "near-right",
          pointerX > window.innerWidth - 175,
        );
    }
    cursorFrame = requestAnimationFrame(animateBirdCursor);
  }

  function enableBirdCursor() {
    if (!canUseBirdCursor || !birdCursor) return;
    document.body.classList.add("cursor-bird-enabled");
    birdCursor.classList.add("visible");
    if (!cursorFrame) cursorFrame = requestAnimationFrame(animateBirdCursor);
  }

  if (canUseBirdCursor && birdCursor) {
    document.addEventListener(
      "pointermove",
      (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        enableBirdCursor();
      },
      { passive: true },
    );
    document.addEventListener(
      "pointerdown",
      () => {
        birdCursor.classList.add("is-pecking");
        window.setTimeout(() => birdCursor.classList.remove("is-pecking"), 150);
      },
      { passive: true },
    );
    document.addEventListener("mouseleave", () =>
      birdCursor.classList.remove("visible"),
    );
    document.addEventListener("mouseenter", enableBirdCursor);
  }

  poster.addEventListener("pointermove", (event) => {
    pointer = { x: event.clientX, y: event.clientY };
    requestUpdate();
  });

  poster.addEventListener("pointerleave", resetMagnification);

  createIndividualFlowers();
})();

/* =========================================================
   DOCK MACOS FINAL · FLOR POR FLOR
   Pegar hasta el final del JS
========================================================= */

(() => {
  const poster =
    document.querySelector("#poster") ||
    document.querySelector("#posterStage") ||
    document.querySelector(".poster") ||
    document.querySelector(".poster-stage");

  if (!poster) return;

  let pointer = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  };

  let raf = null;

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function smootherStep(value) {
    const x = clamp(value, 0, 1);
    return x * x * x * (x * (x * 6 - 15) + 10);
  }

  function getFlowers() {
    return Array.from(document.querySelectorAll(".flower"));
  }

  function getFlowerCenter(flower) {
    const rect = flower.getBoundingClientRect();

    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      width: rect.width,
      height: rect.height,
    };
  }

  function applyFlowerByFlowerDock() {
    raf = null;

    const flowers = getFlowers();
    if (!flowers.length) return;

    const posterRect = poster.getBoundingClientRect();

    /*
      RADIO DEL DOCK:
      Más grande = más flores reaccionan alrededor.
      Más chico = solo reacciona la flor exacta.
    */
    const radius = posterRect.width * 0.24;

    /*
      RADIO DE LA FLOR PRINCIPAL:
      Este decide cuál flor se considera "la principal".
    */
    const mainRadius = posterRect.width * 0.095;

    let mainFlower = null;
    let mainDistance = Infinity;

    flowers.forEach((flower) => {
      const center = getFlowerCenter(flower);
      const distance = Math.hypot(pointer.x - center.x, pointer.y - center.y);

      if (distance < mainDistance) {
        mainDistance = distance;
        mainFlower = flower;
      }
    });

    flowers.forEach((flower) => {
      const center = getFlowerCenter(flower);
      const distance = Math.hypot(pointer.x - center.x, pointer.y - center.y);

      /*
        Cada flor calcula su propio zoom.
        No se agrupan: cada una responde individualmente según su distancia.
      */
      const raw = clamp(1 - distance / radius, 0, 1);
      const power = smootherStep(raw);

      /*
        Escala tipo Dock:
        1 = tamaño normal
        2.25 = flor principal muy grande
      */
      const scale = 1 + power * 1.25;

      /*
        Subida tipo Dock.
      */
      const lift = -power * posterRect.width * 0.06;

      /*
        Pequeño empuje lateral para que se sienta como ola.
      */
      const direction = pointer.x < center.x ? 1 : -1;
      const pushX = direction * power * posterRect.width * 0.01;

      /*
        Mantiene las flores visibles pero destaca la cercana.
        Si quieres que las lejanas se vean menos, baja 0.72 a 0.45.
      */
      const opacity = 0.72 + power * 0.28;

      const isMain = flower === mainFlower && mainDistance < mainRadius;
      const isNeighbor = !isMain && power > 0.08;

      flower.classList.toggle("is-dock-main", isMain);
      flower.classList.toggle("is-dock-neighbor", isNeighbor);
      flower.classList.toggle("is-dock-idle", !isMain && !isNeighbor);

      flower.style.setProperty("--dock-scale", scale.toFixed(3));
      flower.style.setProperty("--dock-y", `${lift.toFixed(2)}px`);
      flower.style.setProperty("--dock-x", `${pushX.toFixed(2)}px`);
      flower.style.setProperty("--dock-power", power.toFixed(3));
      flower.style.setProperty("--dock-opacity", opacity.toFixed(3));
      flower.style.setProperty(
        "--dock-z",
        isMain ? "999" : isNeighbor ? "800" : "24",
      );

      /*
        Compatibilidad con versiones anteriores de tu código.
      */
      flower.style.setProperty("--mag", scale.toFixed(3));
      flower.style.setProperty("--lift", `${lift.toFixed(2)}px`);
      flower.style.setProperty("--show", power.toFixed(3));
      flower.style.setProperty("--scale", scale.toFixed(3));
      flower.style.setProperty("--opacity", opacity.toFixed(3));
      flower.style.setProperty("--rise", `${lift.toFixed(2)}px`);
    });
  }

  function requestDockUpdate() {
    if (!raf) {
      raf = requestAnimationFrame(applyFlowerByFlowerDock);
    }
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      pointer = {
        x: event.clientX,
        y: event.clientY,
      };

      requestDockUpdate();
    },
    { passive: true },
  );

  poster.addEventListener("pointermove", requestDockUpdate);

  poster.addEventListener("pointerleave", () => {
    getFlowers().forEach((flower) => {
      flower.classList.remove(
        "is-dock-main",
        "is-dock-neighbor",
        "is-dock-idle",
      );

      flower.style.removeProperty("--dock-scale");
      flower.style.removeProperty("--dock-y");
      flower.style.removeProperty("--dock-x");
      flower.style.removeProperty("--dock-power");
      flower.style.removeProperty("--dock-opacity");
      flower.style.removeProperty("--dock-z");

      flower.style.setProperty("--mag", "1");
      flower.style.setProperty("--lift", "0px");
      flower.style.setProperty("--show", "0");
      flower.style.setProperty("--scale", ".84");
      flower.style.setProperty("--opacity", ".001");
      flower.style.setProperty("--rise", "0px");
    });
  });

  window.addEventListener("resize", requestDockUpdate);
})();

/* =========================================================
   ANIMACIÓN COQUETA EXTREMA · MÁS PÉTALOS Y BRILLOS
   Pegar hasta el final del JS
========================================================= */

(() => {
  const poster =
    document.querySelector("#poster") ||
    document.querySelector("#posterStage") ||
    document.querySelector(".poster") ||
    document.querySelector(".poster-stage");

  if (!poster || poster.dataset.coquetteExtremeReady === "true") return;

  poster.dataset.coquetteExtremeReady = "true";

  function random(min, max) {
    return min + Math.random() * (max - min);
  }

  function exaggerateExistingAnimationTimes() {
    const animatedGroups = [
      ".top-peonies",
      ".top-lilies",
      ".top-orchids",
      ".bottom-left",
      ".bottom-lotus",
      ".bottom-right",
      ".oval",
      ".vine-left",
      ".vine-right",
      ".title",
    ];

    animatedGroups.forEach((selector, index) => {
      const element = document.querySelector(selector);
      if (!element) return;

      element.style.setProperty("--coquette-delay", `${index * -0.72}s`);
      element.style.setProperty(
        "--coquette-dur",
        `${4.2 + (index % 5) * 0.38}s`,
      );
    });

    const flowers = Array.from(document.querySelectorAll(".flower"));

    flowers.forEach((flower, index) => {
      flower.style.setProperty("--coquette-delay", `${-index * 0.17}s`);
      flower.style.setProperty(
        "--coquette-dur",
        `${3.8 + (index % 9) * 0.19}s`,
      );
    });
  }

  function createExtraPetals() {
    const total = 54;

    for (let i = 0; i < total; i += 1) {
      const petal = document.createElement("span");
      petal.className = "coquette-petal-xl";

      petal.style.setProperty("--x", `${random(-8, 108)}%`);
      petal.style.setProperty("--petal-size", `${random(7, 18)}px`);
      petal.style.setProperty("--r", `${random(0, 360)}deg`);
      petal.style.setProperty("--drift-x", `${random(-210, 210)}px`);
      petal.style.setProperty("--fall-dur", `${random(8, 18)}s`);
      petal.style.setProperty("--fall-delay", `${random(-18, 1)}s`);

      poster.appendChild(petal);
    }
  }

  function createExtraSparkles() {
    const total = 34;

    for (let i = 0; i < total; i += 1) {
      const sparkle = document.createElement("span");
      sparkle.className = "coquette-sparkle-xl";

      sparkle.style.setProperty("--x", `${random(8, 92)}%`);
      sparkle.style.setProperty("--y", `${random(8, 92)}%`);
      sparkle.style.setProperty("--spark-size", `${random(3.5, 8)}px`);
      sparkle.style.setProperty("--spark-dur", `${random(1.6, 3.8)}s`);
      sparkle.style.setProperty("--spark-delay", `${random(-4, 1)}s`);

      poster.appendChild(sparkle);
    }
  }

  exaggerateExistingAnimationTimes();
  createExtraPetals();
  createExtraSparkles();

  setTimeout(exaggerateExistingAnimationTimes, 600);
  setTimeout(exaggerateExistingAnimationTimes, 1300);
})();

/* =========================================================
   FINAL REAL · INTRO CAPULLOS CON IMAGEN
   3s capullos → 3s florece → interacción realista
   PEGAR HASTA EL FINAL DEL JS
========================================================= */

(() => {
  const poster =
    document.querySelector("#poster") ||
    document.querySelector("#posterStage") ||
    document.querySelector(".poster") ||
    document.querySelector(".poster-stage");

  if (!poster || poster.dataset.finalBudImageReady === "true") return;
  poster.dataset.finalBudImageReady = "true";

  const HOLD_TIME = 3000;
  const BLOOM_TIME = 3000;

  const BUD_IMAGE_PRIMARY =
    "assets/Gemini_Generated_Image_9nb5uo9nb5uo9nb5.png";
  const BUD_IMAGE_FALLBACK =
    "assets/Gemini_Generated_Image_9nb5uo9nb5uo9nb5.png";

  let introActive = true;

  function cleanupOldIntros() {
    poster.classList.remove(
      "nouveau-bud-intro",
      "nouveau-blooming",
      "nouveau-ready",
      "bud-css-intro",
      "bud-css-blooming",
      "bud-css-ready",
      "bud-intro-active",
      "bud-blooming",
      "experience-ready",
      "nouveau-sketch-intro",
      "nouveau-sketch-blooming",
      "nouveau-sketch-ready",
      "v3-nouveau-intro",
      "v3-nouveau-blooming",
      "v3-nouveau-ready",
      "v4-nouveau-intro",
      "v4-nouveau-blooming",
      "v4-nouveau-ready",
    );

    poster
      .querySelectorAll(
        ".nouveau-bud-layer, .nouveau-bloom-flash, .nouveau-bud-blocker, .css-bud-layer, .css-bloom-flash, .bud-intro-overlay, .nouveau-realism-flash, .nouveau-sketch-blocker, .v3-bud-layer, .v3-realism-flash, .v3-nouveau-blocker, .v4-bud-layer, .v4-realism-flash, .v4-nouveau-blocker",
      )
      .forEach((node) => node.remove());
  }

  function blockIntroInteraction(event) {
    if (!introActive) return;

    event.preventDefault();
    event.stopImmediatePropagation();
  }

  function applyBloomDelays() {
    const elements = Array.from(
      poster.querySelectorAll(".base-layer, .main-piece, .flower"),
    );

    elements.forEach((element, index) => {
      element.style.setProperty(
        "--final-bloom-delay",
        `${(index % 18) * 0.035}s`,
      );
    });
  }

  function initFinalBudImageIntro() {
    cleanupOldIntros();

    const overlay = document.createElement("div");
    overlay.className = "final-bud-image-overlay";

    const img = document.createElement("img");
    img.src = BUD_IMAGE_PRIMARY;
    img.alt = "Art Nouveau flower buds poster";
    img.draggable = false;

    img.addEventListener("error", () => {
      if (img.src.includes("/base/")) {
        img.src = BUD_IMAGE_FALLBACK;
      }
    });

    overlay.appendChild(img);

    const flash = document.createElement("div");
    flash.className = "final-bloom-flash";

    const blocker = document.createElement("div");
    blocker.className = "final-bud-blocker";

    poster.appendChild(flash);
    poster.appendChild(overlay);
    poster.appendChild(blocker);

    applyBloomDelays();

    poster.classList.add("final-bud-intro");

    poster.addEventListener("pointerdown", blockIntroInteraction, true);
    poster.addEventListener("click", blockIntroInteraction, true);
    poster.addEventListener("keydown", blockIntroInteraction, true);

    window.setTimeout(() => {
      poster.classList.add("final-bud-blooming");
    }, HOLD_TIME);

    window.setTimeout(() => {
      introActive = false;

      poster.classList.remove("final-bud-intro");
      poster.classList.remove("final-bud-blooming");
      poster.classList.add("final-bud-ready");

      overlay.remove();
      flash.remove();
      blocker.remove();

      poster.removeEventListener("pointerdown", blockIntroInteraction, true);
      poster.removeEventListener("click", blockIntroInteraction, true);
      poster.removeEventListener("keydown", blockIntroInteraction, true);
    }, HOLD_TIME + BLOOM_TIME);
  }

  const cleanupInterval = window.setInterval(cleanupOldIntros, 400);

  window.setTimeout(
    () => {
      window.clearInterval(cleanupInterval);
    },
    HOLD_TIME + BLOOM_TIME + 1000,
  );

  window.setTimeout(initFinalBudImageIntro, 350);
})();

/* =========================================================
   FINAL · MP3 AUTOPLAY + SUBIR VOLUMEN → 1s DESPUÉS MUERE COLIBRÍ
   PEGAR HASTA EL FINAL DEL JS
========================================================= */

(() => {
  const poster =
    document.querySelector("#poster") ||
    document.querySelector("#posterStage") ||
    document.querySelector(".poster") ||
    document.querySelector(".poster-stage");

  const birdCursor =
    document.querySelector("#birdCursor") ||
    document.querySelector(".bird-cursor");

  if (!poster || !birdCursor) {
    console.warn("No encontré poster o birdCursor.");
    return;
  }

  const MP3_PATH = "assets/audio/Fantaisie%20in%20A%20Minor%2C%20Op.%2095.mp3";

  const DEATH_DELAY = 1000; // 1 segundo después de subir volumen

  let lastVolume = 35;
  let glitchLocked = false;
  let deathTimer = null;
  let autoplayTried = false;

  /* Borra paneles anteriores para que no se duplique nada */
  document
    .querySelectorAll(
      ".local-mp3-panel, .mp3-final-panel, .mp3-hard-message, .mp3-volume-message",
    )
    .forEach((el) => el.remove());

  function createPanel() {
    const panel = document.createElement("div");
    panel.className = "mp3-final-panel";

    panel.innerHTML = `
      <p class="mp3-final-title">Música ambiental</p>

      <audio
        class="mp3-final-audio"
        id="bgMusic"
        src="${MP3_PATH}"
        controls
        loop
        preload="auto"
        autoplay
      ></audio>

      <div class="mp3-final-row">
        <label for="mp3FinalVolume">Vol.</label>
        <input
          id="mp3FinalVolume"
          class="mp3-final-volume"
          type="range"
          min="0"
          max="100"
          value="35"
          aria-label="Volumen del audio"
        />
        <span class="mp3-final-value">35%</span>
      </div>

      <p class="mp3-final-note">
        Sube el volumen y espera 1 segundo
      </p>
    `;

    document.body.appendChild(panel);

    return {
      audio: panel.querySelector("#bgMusic"),
      slider: panel.querySelector("#mp3FinalVolume"),
      value: panel.querySelector(".mp3-final-value"),
      note: panel.querySelector(".mp3-final-note"),
    };
  }

  function createMessage() {
    let message = document.querySelector(".mp3-hard-message");

    if (!message) {
      message = document.createElement("div");
      message.className = "mp3-hard-message";
      message.textContent = "VOLUME OVERLOAD · HUMMINGBIRD DOWN";
      document.body.appendChild(message);
    }

    return message;
  }

  function addPixelToBird() {
    const container =
      birdCursor.querySelector(".cursor-reaction") || birdCursor;

    if (!container) return;

    container
      .querySelectorAll(".mp3-hard-pixel")
      .forEach((node) => node.remove());

    const pixel = document.createElement("span");
    pixel.className = "mp3-hard-pixel";
    container.appendChild(pixel);

    window.setTimeout(() => {
      pixel.remove();
    }, 1100);
  }

  function forceBirdVisibleAtPointer() {
    const rect = birdCursor.getBoundingClientRect();

    if (rect.width < 5 || rect.height < 5) {
      birdCursor.style.left = `${window.innerWidth / 2}px`;
      birdCursor.style.top = `${window.innerHeight / 2}px`;
    }

    birdCursor.classList.add("visible");
  }

  function triggerVolumeDeath() {
    if (glitchLocked) return;

    glitchLocked = true;

    const message = createMessage();

    forceBirdVisibleAtPointer();

    poster.classList.remove("mp3-hard-glitch");
    birdCursor.classList.remove("mp3-force-dead");
    message.classList.remove("is-visible");

    void poster.offsetWidth;
    void birdCursor.offsetWidth;
    void message.offsetWidth;

    poster.classList.add("mp3-hard-glitch");
    birdCursor.classList.add("mp3-force-dead");
    message.classList.add("is-visible");

    addPixelToBird();

    window.setTimeout(() => {
      poster.classList.remove("mp3-hard-glitch");
    }, 1300);

    window.setTimeout(() => {
      birdCursor.classList.remove("mp3-force-dead");
      glitchLocked = false;
    }, 2700);
  }

  function scheduleDeathAfterVolumeUp() {
    window.clearTimeout(deathTimer);

    deathTimer = window.setTimeout(() => {
      triggerVolumeDeath();
    }, DEATH_DELAY);
  }

  const { audio, slider, value, note } = createPanel();

  audio.volume = lastVolume / 100;
  audio.muted = false;

  function tryAutoplay() {
    if (autoplayTried) return;
    autoplayTried = true;

    const playPromise = audio.play();

    if (playPromise && typeof playPromise.catch === "function") {
      playPromise
        .then(() => {
          note.textContent =
            "Música reproduciéndose · sube volumen y espera 1 segundo";
        })
        .catch(() => {
          note.textContent =
            "Autoplay bloqueado · haz clic para iniciar música";

          const startOnFirstInteraction = () => {
            audio
              .play()
              .then(() => {
                note.textContent =
                  "Música reproduciéndose · sube volumen y espera 1 segundo";
              })
              .catch(() => {
                note.textContent = "Presiona play y sube volumen";
              });

            window.removeEventListener("pointerdown", startOnFirstInteraction);
            window.removeEventListener("keydown", startOnFirstInteraction);
          };

          window.addEventListener("pointerdown", startOnFirstInteraction, {
            once: true,
          });
          window.addEventListener("keydown", startOnFirstInteraction, {
            once: true,
          });
        });
    }
  }

  function setVolumeFromSlider() {
    const current = Number(slider.value);

    value.textContent = `${current}%`;
    audio.volume = current / 100;

    if (current > lastVolume) {
      scheduleDeathAfterVolumeUp();
    }

    lastVolume = current;
  }

  slider.addEventListener("input", setVolumeFromSlider);

  audio.addEventListener("volumechange", () => {
    const current = Math.round(audio.volume * 100);

    slider.value = String(current);
    value.textContent = `${current}%`;

    if (current > lastVolume) {
      scheduleDeathAfterVolumeUp();
    }

    lastVolume = current;
  });

  audio.addEventListener("loadedmetadata", () => {
    lastVolume = Math.round(audio.volume * 100);
    slider.value = String(lastVolume);
    value.textContent = `${lastVolume}%`;
    tryAutoplay();
  });

  audio.addEventListener("canplay", tryAutoplay);

  window.setTimeout(tryAutoplay, 500);

  window.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === "v") {
      window.clearTimeout(deathTimer);
      triggerVolumeDeath();
    }
  });

  console.log(
    "MP3 listo: autoplay intentado. Sube volumen, espera 1 segundo y muere el colibrí.",
  );
})();

/* =========================================================
   POLINIZACIÓN DEL COLIBRÍ · FLORES ACTIVADAS + ESTELA
   Pegar hasta el final del JS
========================================================= */

(() => {
  const poster =
    document.querySelector("#poster") ||
    document.querySelector("#posterStage") ||
    document.querySelector(".poster") ||
    document.querySelector(".poster-stage");

  if (!poster || poster.dataset.pollinationReady === "true") return;
  poster.dataset.pollinationReady = "true";

  const REQUIRED_FLOWERS = 6;
  const FLOWER_TOUCH_RADIUS = 95;
  const PARTICLE_COOLDOWN = 70;

  const pollinated = new Set();
  const visited = [];

  let pointer = { x: 0, y: 0 };
  let lastParticleTime = 0;
  let rewardLocked = false;
  let raf = null;

  function createLayer() {
    const layer = document.createElement("div");
    layer.className = "pollination-layer";

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("pollination-svg");

    const glowPath = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "path",
    );
    glowPath.classList.add("pollination-path-glow");

    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.classList.add("pollination-path");

    svg.appendChild(glowPath);
    svg.appendChild(path);

    const flash = document.createElement("div");
    flash.className = "pollination-bloom-flash";

    const counter = document.createElement("div");
    counter.className = "pollination-counter";

    layer.appendChild(svg);
    layer.appendChild(flash);
    layer.appendChild(counter);

    poster.appendChild(layer);

    return { layer, path, glowPath, flash, counter };
  }

  const ui = createLayer();

  function isIntroActive() {
    return [
      "final-bud-intro",
      "final-bud-blooming",
      "v4-nouveau-intro",
      "v4-nouveau-blooming",
      "v3-nouveau-intro",
      "v3-nouveau-blooming",
      "nouveau-bud-intro",
      "nouveau-blooming",
      "bud-css-intro",
      "bud-css-blooming",
    ].some((className) => poster.classList.contains(className));
  }

  function getFlowers() {
    return Array.from(poster.querySelectorAll(".flower"));
  }

  function getPosterPoint(clientX, clientY) {
    const rect = poster.getBoundingClientRect();

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
      rect,
    };
  }

  function getFlowerCenter(flower) {
    const posterRect = poster.getBoundingClientRect();
    const rect = flower.getBoundingClientRect();

    return {
      x: rect.left + rect.width / 2 - posterRect.left,
      y: rect.top + rect.height / 2 - posterRect.top,
      width: rect.width,
      height: rect.height,
    };
  }

  function random(min, max) {
    return min + Math.random() * (max - min);
  }

  function createPollenParticle(x, y, strong = false) {
    const particle = document.createElement("span");
    particle.className =
      Math.random() > 0.76 ? "pollen-spark" : "pollen-particle";

    const size = strong ? random(5, 10) : random(3, 7);
    const spread = strong ? 74 : 42;

    particle.style.setProperty("--x", `${x}px`);
    particle.style.setProperty("--y", `${y}px`);
    particle.style.setProperty("--size", `${size}px`);
    particle.style.setProperty("--dx", `${random(-spread, spread)}px`);
    particle.style.setProperty("--dy", `${random(-spread * 1.15, -12)}px`);
    particle.style.setProperty("--dur", `${random(0.85, 1.75)}s`);
    particle.style.setProperty("--end-scale", `${random(0.75, 1.65)}`);

    ui.layer.appendChild(particle);

    window.setTimeout(() => {
      particle.remove();
    }, 1900);
  }

  function pollenBurst(x, y, amount = 14) {
    for (let i = 0; i < amount; i += 1) {
      window.setTimeout(() => {
        createPollenParticle(x + random(-12, 12), y + random(-12, 12), true);
      }, i * 18);
    }
  }

  function pollenTrail(x, y) {
    const now = performance.now();

    if (now - lastParticleTime < PARTICLE_COOLDOWN) return;
    lastParticleTime = now;

    createPollenParticle(x + random(-8, 8), y + random(-8, 8), false);
  }

  function buildOrganicPath(points) {
    if (points.length < 2) return "";

    let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

    for (let i = 1; i < points.length; i += 1) {
      const prev = points[i - 1];
      const curr = points[i];

      const midX = (prev.x + curr.x) / 2;
      const midY = (prev.y + curr.y) / 2;

      const wobble = i % 2 === 0 ? -26 : 26;
      const ctrlX = midX + wobble;
      const ctrlY = midY - 18;

      d += ` Q ${ctrlX.toFixed(2)} ${ctrlY.toFixed(2)} ${curr.x.toFixed(2)} ${curr.y.toFixed(2)}`;
    }

    return d;
  }

  function updatePollinationPath() {
    const pathData = buildOrganicPath(visited);

    ui.path.setAttribute("d", pathData);
    ui.glowPath.setAttribute("d", pathData);
  }

  function showCounter() {
    ui.counter.textContent = `POLLEN MEMORY ${pollinated.size}/${REQUIRED_FLOWERS}`;
    ui.counter.classList.remove("is-visible");
    void ui.counter.offsetWidth;
    ui.counter.classList.add("is-visible");
  }

  function triggerPollinationReward() {
    if (rewardLocked) return;

    rewardLocked = true;

    poster.classList.remove("pollination-complete");
    void poster.offsetWidth;
    poster.classList.add("pollination-complete");

    pollenBurst(
      poster.getBoundingClientRect().width / 2,
      poster.getBoundingClientRect().height * 0.42,
      34,
    );

    window.setTimeout(() => {
      poster.classList.remove("pollination-complete");
      rewardLocked = false;
    }, 1900);
  }

  function activateFlower(flower) {
    if (pollinated.has(flower)) return;

    const center = getFlowerCenter(flower);

    pollinated.add(flower);
    flower.classList.add("pollinated");

    visited.push({
      flower,
      x: center.x,
      y: center.y,
    });

    pollenBurst(center.x, center.y, 18);
    updatePollinationPath();
    showCounter();

    if (pollinated.size >= REQUIRED_FLOWERS) {
      triggerPollinationReward();
    }
  }

  function findClosestFlower(clientX, clientY) {
    const flowers = getFlowers();
    let closest = null;
    let closestDistance = Infinity;

    flowers.forEach((flower) => {
      const rect = flower.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const distance = Math.hypot(clientX - cx, clientY - cy);

      if (distance < closestDistance) {
        closestDistance = distance;
        closest = flower;
      }
    });

    const posterRect = poster.getBoundingClientRect();
    const dynamicRadius = Math.max(
      FLOWER_TOUCH_RADIUS,
      posterRect.width * 0.085,
    );

    return closestDistance <= dynamicRadius ? closest : null;
  }

  function handlePointerMove() {
    raf = null;

    if (isIntroActive()) return;

    const point = getPosterPoint(pointer.x, pointer.y);

    const inside =
      point.x >= 0 &&
      point.y >= 0 &&
      point.x <= point.rect.width &&
      point.y <= point.rect.height;

    if (!inside) return;

    pollenTrail(point.x, point.y);

    const flower = findClosestFlower(pointer.x, pointer.y);

    if (flower) {
      activateFlower(flower);
    }
  }

  function requestPollinationUpdate() {
    if (!raf) {
      raf = requestAnimationFrame(handlePointerMove);
    }
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      pointer = {
        x: event.clientX,
        y: event.clientY,
      };

      requestPollinationUpdate();
    },
    { passive: true },
  );

  window.addEventListener("resize", () => {
    visited.forEach((entry) => {
      const center = getFlowerCenter(entry.flower);
      entry.x = center.x;
      entry.y = center.y;
    });

    updatePollinationPath();
  });

  /*
    Extra coqueto:
    Presiona P para reiniciar la memoria de polen.
  */
  window.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() !== "p") return;

    pollinated.forEach((flower) => {
      flower.classList.remove("pollinated");
    });

    pollinated.clear();
    visited.length = 0;
    updatePollinationPath();

    ui.counter.textContent = "POLLEN MEMORY RESET";
    ui.counter.classList.remove("is-visible");
    void ui.counter.offsetWidth;
    ui.counter.classList.add("is-visible");
  });
})();

/* =========================================================
   INTERACCIÓN FINAL · ALETEO BRUSCO + 3 MUERTES = GORE RESET
   Pegar hasta el final del JS
========================================================= */

(() => {
  const poster =
    document.querySelector("#poster") ||
    document.querySelector("#posterStage") ||
    document.querySelector(".poster") ||
    document.querySelector(".poster-stage");

  const birdCursor =
    document.querySelector("#birdCursor") ||
    document.querySelector(".bird-cursor");

  if (!poster || !birdCursor || document.body.dataset.gustGoreReady === "true")
    return;
  document.body.dataset.gustGoreReady = "true";

  const GUST_SPEED = 2.45; // velocidad para ráfaga
  const DEATH_SPEED = 3.65; // velocidad para matar colibrí
  const GUST_COOLDOWN = 620;
  const DEATH_COOLDOWN = 2400;
  const MAX_DEATHS = 3;

  let lastPoint = null;
  let lastGustAt = 0;
  let lastDeathAt = 0;
  let deaths = 0;
  let goreActive = false;

  function isIntroActive() {
    return [
      "final-bud-intro",
      "final-bud-blooming",
      "v4-nouveau-intro",
      "v4-nouveau-blooming",
      "v3-nouveau-intro",
      "v3-nouveau-blooming",
      "nouveau-bud-intro",
      "nouveau-blooming",
      "bud-css-intro",
      "bud-css-blooming",
    ].some((className) => poster.classList.contains(className));
  }

  function createGustLayer() {
    let layer = poster.querySelector(".gust-layer");

    if (!layer) {
      layer = document.createElement("div");
      layer.className = "gust-layer";
      poster.appendChild(layer);
    }

    return layer;
  }

  function createDeathCounter() {
    let badge = document.querySelector(".death-counter-badge");

    if (!badge) {
      badge = document.createElement("div");
      badge.className = "death-counter-badge";
      document.body.appendChild(badge);
    }

    return badge;
  }

  function createGoreMessage() {
    let message = document.querySelector(".gore-reset-message");

    if (!message) {
      message = document.createElement("div");
      message.className = "gore-reset-message";
      message.textContent = "SYSTEM BLOOM CORRUPTED · RESETTING";
      document.body.appendChild(message);
    }

    return message;
  }

  function showDeathCounter() {
    const badge = createDeathCounter();
    badge.textContent = `HUMMINGBIRD DEATH ${deaths}/${MAX_DEATHS}`;

    badge.classList.remove("is-visible");
    void badge.offsetWidth;
    badge.classList.add("is-visible");
  }

  function random(min, max) {
    return min + Math.random() * (max - min);
  }

  function spawnGustParticles(x, y, dx, dy, amount = 28) {
    const layer = createGustLayer();
    const angle = Math.atan2(dy, dx);

    for (let i = 0; i < amount; i += 1) {
      const particle = document.createElement("span");
      particle.className = "gust-particle";

      const speed = random(70, 190);
      const spread = random(-0.75, 0.75);
      const finalAngle = angle + spread;

      particle.style.setProperty("--x", `${x}px`);
      particle.style.setProperty("--y", `${y}px`);
      particle.style.setProperty("--size", `${random(5, 12)}px`);
      particle.style.setProperty("--r", `${random(0, 360)}deg`);
      particle.style.setProperty("--dx", `${Math.cos(finalAngle) * speed}px`);
      particle.style.setProperty("--dy", `${Math.sin(finalAngle) * speed}px`);
      particle.style.setProperty("--dur", `${random(0.65, 1.25)}s`);
      particle.style.setProperty("--end-scale", `${random(0.7, 1.45)}`);

      layer.appendChild(particle);

      window.setTimeout(() => {
        particle.remove();
      }, 1400);
    }
  }

  function triggerGust(x, y, dx, dy, speed) {
    const now = performance.now();

    if (now - lastGustAt < GUST_COOLDOWN) return;
    lastGustAt = now;

    const posterRect = poster.getBoundingClientRect();
    const normalizedX = Math.max(-1, Math.min(1, dx / 120));
    const normalizedY = Math.max(-1, Math.min(1, dy / 120));

    poster.style.setProperty("--gust-x", normalizedX.toFixed(3));
    poster.style.setProperty("--gust-y", normalizedY.toFixed(3));

    poster.classList.remove("gust-surge");
    void poster.offsetWidth;
    poster.classList.add("gust-surge");

    spawnGustParticles(
      x - posterRect.left,
      y - posterRect.top,
      dx,
      dy,
      Math.min(44, Math.round(16 + speed * 7)),
    );

    window.setTimeout(() => {
      poster.classList.remove("gust-surge");
    }, 950);
  }

  function forceBirdVisible(x, y) {
    birdCursor.style.left = `${x}px`;
    birdCursor.style.top = `${y}px`;
    birdCursor.classList.add("visible");
  }

  function addBirdPixel() {
    const container =
      birdCursor.querySelector(".cursor-reaction") || birdCursor;

    container
      .querySelectorAll(".gust-bird-pixel")
      .forEach((node) => node.remove());

    const pixel = document.createElement("span");
    pixel.className = "gust-bird-pixel";
    container.appendChild(pixel);

    window.setTimeout(() => {
      pixel.remove();
    }, 1100);
  }

  function registerDeath() {
    const now = performance.now();

    if (now - lastDeathAt < DEATH_COOLDOWN) return;
    lastDeathAt = now;

    deaths += 1;
    showDeathCounter();

    if (deaths >= MAX_DEATHS) {
      triggerGoreReset();
    }
  }

  function triggerBirdDeath(x, y) {
    const now = performance.now();

    if (goreActive || now - lastDeathAt < DEATH_COOLDOWN) return;

    forceBirdVisible(x, y);

    birdCursor.classList.remove("gust-bird-dead");
    void birdCursor.offsetWidth;
    birdCursor.classList.add("gust-bird-dead");

    addBirdPixel();
    registerDeath();

    window.setTimeout(() => {
      birdCursor.classList.remove("gust-bird-dead");
    }, 2650);
  }

  function triggerGoreReset() {
    if (goreActive) return;

    goreActive = true;

    const message = createGoreMessage();

    document.body.classList.add("gore-reset-mode");
    poster.classList.add("gore-reset-mode");

    message.classList.remove("is-visible");
    void message.offsetWidth;
    message.classList.add("is-visible");

    const audio =
      document.querySelector("#bgMusic") || document.querySelector("audio");

    if (audio) {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (_) {}
    }

    window.setTimeout(() => {
      window.location.reload();
    }, 3000);
  }

  /*
    También cuenta muertes que ya tienes por otras interacciones:
    volumen, glitch por click, etc.
  */
  const deathObserver = new MutationObserver(() => {
    if (goreActive) return;

    const deathClasses = [
      "mp3-force-dead",
      "mp3-bird-dead",
      "volume-bird-dead",
      "youtube-bird-dead",
      "gust-bird-dead",
      "is-dead",
    ];

    const hasDeathClass = deathClasses.some((className) =>
      birdCursor.classList.contains(className),
    );

    if (hasDeathClass) {
      registerDeath();
    }
  });

  deathObserver.observe(birdCursor, {
    attributes: true,
    attributeFilter: ["class"],
  });

  window.addEventListener(
    "pointermove",
    (event) => {
      if (goreActive || isIntroActive()) {
        lastPoint = {
          x: event.clientX,
          y: event.clientY,
          time: performance.now(),
        };
        return;
      }

      const now = performance.now();

      if (!lastPoint) {
        lastPoint = {
          x: event.clientX,
          y: event.clientY,
          time: now,
        };
        return;
      }

      const dx = event.clientX - lastPoint.x;
      const dy = event.clientY - lastPoint.y;
      const dt = Math.max(8, now - lastPoint.time);
      const distance = Math.hypot(dx, dy);
      const speed = distance / dt;

      if (speed >= GUST_SPEED) {
        triggerGust(event.clientX, event.clientY, dx, dy, speed);
      }

      if (speed >= DEATH_SPEED) {
        triggerBirdDeath(event.clientX, event.clientY);
      }

      lastPoint = {
        x: event.clientX,
        y: event.clientY,
        time: now,
      };
    },
    { passive: true },
  );

  /*
    Pruebas:
    - Presiona G para activar modo gore directo.
    - Presiona B para simular muerte del colibrí.
  */
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();

    if (key === "b") {
      triggerBirdDeath(window.innerWidth / 2, window.innerHeight / 2);
    }

    if (key === "g") {
      deaths = MAX_DEATHS;
      triggerGoreReset();
    }
  });

  console.log(
    "Aleteo brusco listo: mueve rápido el cursor. 3 muertes = gore reset.",
  );
})();
