(function () {
  window.initShaderLab = function () {
    const canvas = document.getElementById("shader-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const params = {
      baseColor: "#e87d0d",
      metallic: 0.15,
      roughness: 0.28,
      coat: 0.35,
      keyAngle: 40,
      rimIntensity: 0.65
    };

    const anim = {
      playing: true,
      frame: 1,
      maxFrame: 120,
      interp: "bezier" // bezier | linear
    };

    const presets = {
      plastic: { baseColor: "#e87d0d", metallic: 0.0, roughness: 0.24, coat: 0.5, keyAngle: 40, rimIntensity: 0.55 },
      gold: { baseColor: "#f2c14e", metallic: 1.0, roughness: 0.18, coat: 0.1, keyAngle: 52, rimIntensity: 0.8 },
      copper: { baseColor: "#d97548", metallic: 1.0, roughness: 0.32, coat: 0.0, keyAngle: 35, rimIntensity: 0.7 },
      clay: { baseColor: "#b89f8d", metallic: 0.0, roughness: 0.85, coat: 0.0, keyAngle: 48, rimIntensity: 0.3 },
      glaze: { baseColor: "#f06292", metallic: 0.0, roughness: 0.14, coat: 0.9, keyAngle: 45, rimIntensity: 0.75 }
    };

    const inputs = {
      baseColor: document.getElementById("sh-color"),
      metallic: document.getElementById("sh-metallic"),
      roughness: document.getElementById("sh-roughness"),
      coat: document.getElementById("sh-coat"),
      keyAngle: document.getElementById("sh-angle"),
      rimIntensity: document.getElementById("sh-rim")
    };

    function hexToRgb(hex) {
      const n = parseInt(hex.replace("#", ""), 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }

    function syncReadouts() {
      const setTxt = (id, v) => {
        const el = document.getElementById(id);
        if (el) el.textContent = v;
      };
      setTxt("sh-metallic-val", params.metallic.toFixed(2));
      setTxt("sh-roughness-val", params.roughness.toFixed(2));
      setTxt("sh-coat-val", params.coat.toFixed(2));
      setTxt("sh-angle-val", Math.round(params.keyAngle) + "°");
      setTxt("sh-rim-val", params.rimIntensity.toFixed(2));
    }

    function easeT(t) {
      if (anim.interp === "linear") return t;
      // Smooth cubic Bezier ease-in-out
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    const size = 200;
    const offscreen = document.createElement("canvas");
    offscreen.width = size;
    offscreen.height = size;
    const octx = offscreen.getContext("2d");
    const imgData = octx.createImageData(size, size);

    function renderSphere() {
      const w = canvas.width;
      const h = canvas.height;
      const [br, bg, bb] = hexToRgb(params.baseColor);
      const rNorm = [br / 255, bg / 255, bb / 255];

      const t = (anim.frame - 1) / (anim.maxFrame - 1);
      const bobY = Math.sin(easeT(t) * Math.PI * 2) * 0.08;
      const orbitOffset = anim.playing ? easeT(t) * Math.PI * 2 : 0;

      const radAngle = ((params.keyAngle) * Math.PI) / 180 + orbitOffset * 0.25;
      const lx = Math.cos(radAngle) * 0.78;
      const ly = 0.55;
      const lz = Math.sin(radAngle) * 0.78 + 0.35;
      const lLen = Math.hypot(lx, ly, lz);
      const L = [lx / lLen, ly / lLen, lz / lLen];

      const RLen = Math.hypot(-0.7, 0.35, -0.5);
      const Rim = [-0.7 / RLen, 0.35 / RLen, -0.5 / RLen];

      const V = [0, 0, 1];
      const H = [L[0] + V[0], L[1] + V[1], L[2] + V[2]];
      const hLen = Math.hypot(H[0], H[1], H[2]) || 1;
      H[0] /= hLen; H[1] /= hLen; H[2] /= hLen;

      const rough = Math.max(0.05, params.roughness);
      const specPower = Math.pow(2, (1 - rough) * 9.5 + 1.5);
      const coatPower = 260;

      const data = imgData.data;
      const radius = 0.78;

      for (let py = 0; py < size; py++) {
        const ny = (1 - (py / size) * 2) - bobY;
        for (let px = 0; px < size; px++) {
          const nx = (px / size) * 2 - 1;
          const idx = (py * size + px) * 4;
          const dist2 = nx * nx + ny * ny;

          if (dist2 > radius * radius) {
            // Subtle studio backdrop gradient
            const grad = 18 + (1 - py / size) * 22;
            data[idx] = grad;
            data[idx + 1] = grad + 3;
            data[idx + 2] = grad + 8;
            data[idx + 3] = 255;
            continue;
          }

          const nz = Math.sqrt(Math.max(0, radius * radius - dist2));
          const N = [nx / radius, ny / radius, nz / radius];

          const ndl = Math.max(0, N[0] * L[0] + N[1] * L[1] + N[2] * L[2]);
          const ndv = Math.max(0.001, N[2]);
          const ndh = Math.max(0, N[0] * H[0] + N[1] * H[1] + N[2] * H[2]);
          const ndr = Math.max(0, N[0] * Rim[0] + N[1] * Rim[1] + N[2] * Rim[2]);

          const fresnel = Math.pow(1 - ndv, 4.2);
          const envBounce = Math.max(0, -N[1] * 0.5 + 0.5) * 0.14;

          const diffuseWeight = 1 - params.metallic * 0.88;
          const diff = (ndl * 0.9 + 0.08 + envBounce) * diffuseWeight;

          const specEnergy = (1 - rough * 0.65) * Math.pow(ndh, specPower) * (0.45 + params.metallic * 0.85);
          const coatSpec = params.coat * Math.pow(ndh, coatPower) * 1.15;
          const rimLight = params.rimIntensity * (fresnel * 0.65 + ndr * 0.45);

          // Metallic tints specular with base color; dielectric stays neutral white
          const specR = (1 - params.metallic) * 1.0 + params.metallic * rNorm[0];
          const specG = (1 - params.metallic) * 1.0 + params.metallic * rNorm[1];
          const specB = (1 - params.metallic) * 1.0 + params.metallic * rNorm[2];

          // AgX-inspired soft highlight rolloff
          let outR = rNorm[0] * diff + specR * specEnergy + coatSpec + 0.42 * rimLight;
          let outG = rNorm[1] * diff + specG * specEnergy + coatSpec + 0.65 * rimLight;
          let outB = rNorm[2] * diff + specB * specEnergy + coatSpec + 1.0 * rimLight;

          // Reinhard / AgX-like shoulder compression
          outR = outR / (1 + outR * 0.35);
          outG = outG / (1 + outG * 0.35);
          outB = outB / (1 + outB * 0.35);

          data[idx] = Math.min(255, Math.round(Math.pow(outR, 1 / 2.2) * 255));
          data[idx + 1] = Math.min(255, Math.round(Math.pow(outG, 1 / 2.2) * 255));
          data[idx + 2] = Math.min(255, Math.round(Math.pow(outB, 1 / 2.2) * 255));
          data[idx + 3] = 255;
        }
      }

      octx.putImageData(imgData, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(offscreen, 0, 0, w, h);
    }

    Object.entries(inputs).forEach(([key, el]) => {
      if (!el) return;
      el.addEventListener("input", () => {
        params[key] = key === "baseColor" ? el.value : parseFloat(el.value);
        syncReadouts();
        renderSphere();
      });
    });

    document.querySelectorAll("[data-sh-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        const p = presets[btn.dataset.shPreset];
        if (!p) return;
        Object.assign(params, p);
        Object.entries(inputs).forEach(([k, el]) => {
          if (el) el.value = params[k];
        });
        document.querySelectorAll("[data-sh-preset]").forEach(b => b.classList.toggle("is-active", b === btn));
        syncReadouts();
        renderSphere();
      });
    });

    const playBtn = document.getElementById("tl-play-btn");
    const scrubber = document.getElementById("tl-scrubber");
    const frameReadout = document.getElementById("tl-frame-readout");
    const interpSelect = document.getElementById("tl-interp");

    function updateTimelineUI() {
      if (scrubber) scrubber.value = anim.frame;
      if (frameReadout) frameReadout.textContent = `Frame ${String(anim.frame).padStart(3, "0")} / ${anim.maxFrame}`;
      if (playBtn) playBtn.textContent = anim.playing ? "⏸ Pause" : "▶ Play";
    }

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        anim.playing = !anim.playing;
        updateTimelineUI();
      });
    }
    if (scrubber) {
      scrubber.addEventListener("input", () => {
        anim.playing = false;
        anim.frame = parseInt(scrubber.value, 10);
        updateTimelineUI();
        renderSphere();
      });
    }
    if (interpSelect) {
      interpSelect.addEventListener("change", () => {
        anim.interp = interpSelect.value;
        renderSphere();
      });
    }

    let lastTick = 0;
    function loop(ts) {
      if (anim.playing && ts - lastTick > 42) {
        lastTick = ts;
        anim.frame = anim.frame >= anim.maxFrame ? 1 : anim.frame + 1;
        updateTimelineUI();
        renderSphere();
      }
      requestAnimationFrame(loop);
    }

    syncReadouts();
    updateTimelineUI();
    renderSphere();
    requestAnimationFrame(loop);
  };
})();
