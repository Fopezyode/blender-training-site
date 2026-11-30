(function () {
  function createCube() {
    const v = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ];
    const f = [
      [0, 3, 2, 1], [4, 5, 6, 7],
      [0, 1, 5, 4], [2, 3, 7, 6],
      [1, 2, 6, 5], [3, 0, 4, 7]
    ];
    return { verts: v, faces: f };
  }

  function createCylinder(segs = 14) {
    const v = [];
    const f = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      v.push([Math.cos(a), Math.sin(a), -1]);
    }
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      v.push([Math.cos(a), Math.sin(a), 1]);
    }
    const bottom = [];
    const top = [];
    for (let i = 0; i < segs; i++) {
      bottom.push(segs - 1 - i);
      top.push(segs + i);
      const next = (i + 1) % segs;
      f.push([i, next, segs + next, segs + i]);
    }
    f.push(bottom);
    f.push(top);
    return { verts: v, faces: f };
  }

  function createTorus(majorSegs = 18, minorSegs = 10, R = 1.1, r = 0.44) {
    const v = [];
    const f = [];
    for (let i = 0; i < majorSegs; i++) {
      const u = (i / majorSegs) * Math.PI * 2;
      const cu = Math.cos(u), su = Math.sin(u);
      for (let j = 0; j < minorSegs; j++) {
        const w = (j / minorSegs) * Math.PI * 2;
        const cw = Math.cos(w), sw = Math.sin(w);
        v.push([(R + r * cw) * cu, (R + r * cw) * su, r * sw]);
      }
    }
    for (let i = 0; i < majorSegs; i++) {
      const ni = (i + 1) % majorSegs;
      for (let j = 0; j < minorSegs; j++) {
        const nj = (j + 1) % minorSegs;
        const a = i * minorSegs + j;
        const b = ni * minorSegs + j;
        const c = ni * minorSegs + nj;
        const d = i * minorSegs + nj;
        f.push([a, b, c, d]);
      }
    }
    return { verts: v, faces: f };
  }

  function createDiamondPyramid() {
    const v = [
      [0, 0, 1.4],
      [1.1, 0, 0], [0, 1.1, 0], [-1.1, 0, 0], [0, -1.1, 0],
      [0, 0, -1.4]
    ];
    const f = [
      [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
      [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4]
    ];
    return { verts: v, faces: f };
  }

  const MESHES = {
    cube: createCube,
    cylinder: createCylinder,
    torus: createTorus,
    octa: createDiamondPyramid
  };

  window.initViewportLab = function () {
    const canvas = document.getElementById("viewport-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const state = {
      yaw: -0.72,
      pitch: 0.48,
      dist: 6.2,
      panX: 0,
      panY: 0,
      meshType: "cube",
      mesh: MESHES.cube(),
      editMode: false,
      extrudeOffset: 0,
      shading: "solid", // wireframe | solid | rendered
      pos: [0, 0, 0],
      rot: [0, 0, 0],
      scale: [1, 1, 1],
      modal: null, // { type: 'G'|'R'|'S', axis: null|'X'|'Y'|'Z', startMouse: [x,y], snapshot: ... }
      mouse: { down: false, shift: false, lastX: 0, lastY: 0, button: 0 },
      focused: false
    };

    const statusModeEl = document.getElementById("vp-mode-badge");
    const statusOpEl = document.getElementById("vp-op-status");
    const coordsEl = document.getElementById("vp-coords");

    function updateStatus() {
      if (statusModeEl) {
        statusModeEl.textContent = state.editMode ? "Edit Mode" : "Object Mode";
        statusModeEl.classList.toggle("is-edit", state.editMode);
      }
      if (statusOpEl) {
        if (state.modal) {
          const axisLabel = state.modal.axis ? `Locked: ${state.modal.axis}` : "Free";
          const names = { G: "Grab (G)", R: "Rotate (R)", S: "Scale (S)" };
          statusOpEl.textContent = `${names[state.modal.type]} • ${axisLabel} — Click/Enter to confirm, Esc to cancel`;
        } else {
          statusOpEl.textContent = `Shading: ${state.shading.toUpperCase()} • Drag to Orbit • Shift+Drag Pan • Keys: G / R / S / Tab / Z`;
        }
      }
      if (coordsEl) {
        coordsEl.textContent =
          `Loc (${state.pos.map(n => n.toFixed(2)).join(", ")})  ` +
          `Rot (${state.rot.map(n => Math.round((n * 180) / Math.PI) + "°").join(", ")})  ` +
          `Scale (${state.scale.map(n => n.toFixed(2)).join(", ")})`;
      }
      document.querySelectorAll("[data-vp-shading]").forEach(btn => {
        btn.classList.toggle("is-active", btn.dataset.vpShading === state.shading);
      });
      const tabBtn = document.getElementById("vp-btn-tab");
      if (tabBtn) tabBtn.classList.toggle("is-active", state.editMode);
      document.querySelectorAll("[data-vp-modal]").forEach(btn => {
        const op = btn.dataset.vpModal;
        if (op === "G" || op === "R" || op === "S") {
          btn.classList.toggle("is-active", !!(state.modal && state.modal.type === op));
        }
      });
      document.querySelectorAll("[data-vp-axis]").forEach(btn => {
        btn.classList.toggle("is-active", !!(state.modal && state.modal.axis === btn.dataset.vpAxis));
      });
      const confirmBtn = document.getElementById("vp-btn-confirm");
      const cancelBtn = document.getElementById("vp-btn-cancel");
      if (confirmBtn) confirmBtn.hidden = !state.modal;
      if (cancelBtn) cancelBtn.hidden = !state.modal;
    }

    function applyObjectTransform(p) {
      let x = p[0] * state.scale[0];
      let y = p[1] * state.scale[1];
      let z = p[2] * state.scale[2];

      // Rotate X, Y, Z
      const [rx, ry, rz] = state.rot;
      let y1 = y * Math.cos(rx) - z * Math.sin(rx);
      let z1 = y * Math.sin(rx) + z * Math.cos(rx);
      y = y1; z = z1;

      let x2 = x * Math.cos(ry) + z * Math.sin(ry);
      let z2 = -x * Math.sin(ry) + z * Math.cos(ry);
      x = x2; z = z2;

      let x3 = x * Math.cos(rz) - y * Math.sin(rz);
      let y3 = x * Math.sin(rz) + y * Math.cos(rz);
      x = x3; y = y3;

      return [x + state.pos[0], y + state.pos[1], z + state.pos[2]];
    }

    // Blender Z-up to screen space
    function toCameraSpace(p) {
      const cy = Math.cos(state.yaw), sy = Math.sin(state.yaw);
      const cp = Math.cos(state.pitch), sp = Math.sin(state.pitch);
      const x1 = p[0] * cy - p[1] * sy;
      const y1 = p[0] * sy + p[1] * cy;
      const z1 = p[2];

      // Pitch around screen horizontal
      const camX = x1 - state.panX;
      const camY = z1 * cp - y1 * sp - state.panY;
      const camZ = y1 * cp + z1 * sp; // depth into screen
      return [camX, camY, camZ];
    }

    function project(camP, w, h) {
      const fov = 480;
      const depth = state.dist + camP[2];
      if (depth <= 0.2) return null;
      const scale = fov / depth;
      return [w / 2 + camP[0] * scale, h / 2 - camP[1] * scale, depth];
    }

    function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function cross(a, b) {
      return [
        a[1] * b[2] - a[2] * b[1],
        a[2] * b[0] - a[0] * b[2],
        a[0] * b[1] - a[1] * b[0]
      ];
    }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function norm(a) {
      const l = Math.hypot(a[0], a[1], a[2]) || 1;
      return [a[0] / l, a[1] / l, a[2] / l];
    }

    function drawLine3D(a, b, w, h, color, width = 1) {
      const ca = toCameraSpace(a);
      const cb = toCameraSpace(b);
      const pa = project(ca, w, h);
      const pb = project(cb, w, h);
      if (!pa || !pb) return;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(pa[0], pa[1]);
      ctx.lineTo(pb[0], pb[1]);
      ctx.stroke();
    }

    function drawAxisGizmo(w) {
      const cx = w - 48;
      const cy = 48;
      const r = 24;
      const axes = [
        { label: "X", vec: [1, 0, 0], color: "#ef5350" },
        { label: "Y", vec: [0, 1, 0], color: "#7cb342" },
        { label: "Z", vec: [0, 0, 1], color: "#42a5f5" }
      ];
      const cyaw = Math.cos(state.yaw), syaw = Math.sin(state.yaw);
      const cp = Math.cos(state.pitch), sp = Math.sin(state.pitch);

      const projected = axes.map(ax => {
        const [x, y, z] = ax.vec;
        const x1 = x * cyaw - y * syaw;
        const y1 = x * syaw + y * cyaw;
        const camX = x1;
        const camY = z * cp - y1 * sp;
        const camZ = y1 * cp + z * sp;
        return { ...ax, sx: cx + camX * r, sy: cy - camY * r, depth: camZ };
      }).sort((a, b) => b.depth - a.depth);

      ctx.fillStyle = "rgba(20, 22, 26, 0.72)";
      ctx.beginPath();
      ctx.arc(cx, cy, r + 10, 0, Math.PI * 2);
      ctx.fill();

      projected.forEach(ax => {
        ctx.strokeStyle = ax.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(ax.sx, ax.sy);
        ctx.stroke();

        ctx.fillStyle = ax.color;
        ctx.beginPath();
        ctx.arc(ax.sx, ax.sy, 7.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#111";
        ctx.font = "bold 9px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ax.label, ax.sx, ax.sy + 0.5);
      });
    }

    function render() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width));
      const h = Math.max(240, Math.round(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Blender viewport background
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 40, w * 0.5, h * 0.5, w * 0.75);
      bg.addColorStop(0, state.shading === "rendered" ? "#262b36" : "#3a3a3a");
      bg.addColorStop(1, state.shading === "rendered" ? "#101319" : "#252525");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Floor Grid
      const gridSize = 6;
      for (let i = -gridSize; i <= gridSize; i++) {
        if (i === 0) continue;
        drawLine3D([i, -gridSize, 0], [i, gridSize, 0], w, h, "rgba(255,255,255,0.08)", 1);
        drawLine3D([-gridSize, i, 0], [gridSize, i, 0], w, h, "rgba(255,255,255,0.08)", 1);
      }
      // X (red) and Y (green) main axes
      drawLine3D([-gridSize, 0, 0], [gridSize, 0, 0], w, h, "rgba(235, 87, 87, 0.72)", 1.5);
      drawLine3D([0, -gridSize, 0], [0, gridSize, 0], w, h, "rgba(111, 207, 151, 0.72)", 1.5);

      // Active modal axis guide line
      if (state.modal && state.modal.axis) {
        const len = 10;
        if (state.modal.axis === "X") {
          drawLine3D([state.pos[0] - len, state.pos[1], state.pos[2]], [state.pos[0] + len, state.pos[1], state.pos[2]], w, h, "#ff5c5c", 1.8);
        } else if (state.modal.axis === "Y") {
          drawLine3D([state.pos[0], state.pos[1] - len, state.pos[2]], [state.pos[0], state.pos[1] + len, state.pos[2]], w, h, "#7be05a", 1.8);
        } else if (state.modal.axis === "Z") {
          drawLine3D([state.pos[0], state.pos[1], state.pos[2] - len], [state.pos[0], state.pos[1], state.pos[2] + len], w, h, "#4da6ff", 1.8);
        }
      }

      // Compute world & camera verts (with optional cube edit-extrude demo)
      const worldVerts = state.mesh.verts.map((v, idx) => {
        const local = [v[0], v[1], v[2]];
        if (state.meshType === "cube" && state.extrudeOffset > 0 && idx >= 4) {
          local[2] += state.extrudeOffset;
        }
        return applyObjectTransform(local);
      });
      const camVerts = worldVerts.map(toCameraSpace);
      const projVerts = camVerts.map(cp => project(cp, w, h));

      const lightDir = norm([0.55, -0.45, 0.72]);
      const rimDir = norm([-0.7, 0.6, 0.3]);

      const faceList = state.mesh.faces.map((indices, fi) => {
        const pts = indices.map(idx => projVerts[idx]);
        if (pts.some(p => !p)) return null;
        const avgDepth = pts.reduce((acc, p) => acc + p[2], 0) / pts.length;
        const a = worldVerts[indices[0]];
        const b = worldVerts[indices[1]];
        const c = worldVerts[indices[2]];
        const normal = norm(cross(sub(b, a), sub(c, a)));
        const camA = camVerts[indices[0]];
        const camB = camVerts[indices[1]];
        const camC = camVerts[indices[2]];
        const camNormal = cross(sub(camB, camA), sub(camC, camA));
        return { indices, pts, avgDepth, normal, camNormalZ: camNormal[2], fi };
      }).filter(Boolean).sort((a, b) => b.avgDepth - a.avgDepth);

      faceList.forEach(face => {
        if (state.shading !== "wireframe" && face.camNormalZ > 0) return;

        ctx.beginPath();
        face.pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p[0], p[1]);
          else ctx.lineTo(p[0], p[1]);
        });
        ctx.closePath();

        if (state.shading === "wireframe") {
          ctx.strokeStyle = state.editMode ? "#ff9f43" : "#f5a623";
          ctx.lineWidth = 1.25;
          ctx.stroke();
        } else {
          const ndl = Math.max(0, dot(face.normal, lightDir));
          const rim = Math.max(0, dot(face.normal, rimDir));
          if (state.shading === "rendered") {
            const baseR = 232, baseG = 125, baseB = 13;
            const r = Math.min(255, Math.round(30 + baseR * (0.18 + 0.82 * ndl) + 45 * rim));
            const g = Math.min(255, Math.round(28 + baseG * (0.18 + 0.82 * ndl) + 60 * rim));
            const b = Math.min(255, Math.round(36 + baseB * (0.18 + 0.82 * ndl) + 110 * rim));
            ctx.fillStyle = `rgb(${r},${g},${b})`;
            ctx.fill();
            ctx.strokeStyle = state.editMode ? "rgba(255,165,64,0.85)" : "rgba(255,255,255,0.06)";
            ctx.lineWidth = state.editMode ? 1.2 : 0.7;
            ctx.stroke();
          } else {
            const shade = Math.round(78 + ndl * 118 + rim * 22);
            ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 5})`;
            ctx.fill();
            ctx.strokeStyle = state.editMode ? "#ff922b" : "rgba(240, 147, 43, 0.55)";
            ctx.lineWidth = state.editMode ? 1.3 : 1;
            ctx.stroke();
          }
        }
      });

      // Origin orange dot (Blender signature!)
      const originProj = project(toCameraSpace(state.pos), w, h);
      if (originProj) {
        ctx.fillStyle = "#ff9f43";
        ctx.beginPath();
        ctx.arc(originProj[0], originProj[1], 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#181818";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Edit mode vertices
      if (state.editMode) {
        projVerts.forEach(p => {
          if (!p) return;
          ctx.fillStyle = "#ff9f43";
          ctx.fillRect(p[0] - 2.5, p[1] - 2.5, 5, 5);
        });
      }

      drawAxisGizmo(w);
    }

    function beginModal(type) {
      state.modal = {
        type,
        axis: null,
        startX: state.mouse.lastX || canvas.clientWidth / 2,
        startY: state.mouse.lastY || canvas.clientHeight / 2,
        pos: [...state.pos],
        rot: [...state.rot],
        scale: [...state.scale]
      };
      updateStatus();
      render();
    }

    function confirmModal() {
      state.modal = null;
      updateStatus();
      render();
    }

    function cancelModal() {
      if (!state.modal) return;
      state.pos = [...state.modal.pos];
      state.rot = [...state.modal.rot];
      state.scale = [...state.modal.scale];
      state.modal = null;
      updateStatus();
      render();
    }

    canvas.addEventListener("pointerdown", e => {
      canvas.focus();
      state.focused = true;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      if (state.modal) {
        if (e.pointerType === "touch") {
          // On touch, dragging moves the transform; use ✓ Apply or tap Confirm to lock in
          state.modal.startX = mx - (state.modal.lastDx || 0);
          state.modal.startY = my - (state.modal.lastDy || 0);
          state.mouse.down = true;
          return;
        }
        if (e.button === 0) confirmModal();
        else cancelModal();
        return;
      }

      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
      state.mouse.down = true;
      state.mouse.button = e.button;
      state.mouse.shift = e.shiftKey;
      state.mouse.lastX = mx;
      state.mouse.lastY = my;
    });

    canvas.addEventListener("contextmenu", e => {
      if (state.modal) {
        e.preventDefault();
        cancelModal();
      }
    });

    window.addEventListener("pointerup", () => {
      state.mouse.down = false;
    });

    window.addEventListener("pointercancel", () => {
      state.mouse.down = false;
    });

    window.addEventListener("pointermove", e => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      if (state.modal) {
        if (e.pointerType === "touch" && !state.mouse.down) return;
        state.modal.lastDx = mx - state.modal.startX;
        state.modal.lastDy = my - state.modal.startY;
        const dx = state.modal.lastDx * 0.015;
        const dy = state.modal.lastDy * 0.015;
        const axis = state.modal.axis;

        if (state.modal.type === "G") {
          state.pos = [...state.modal.pos];
          if (axis === "X") state.pos[0] += dx;
          else if (axis === "Y") state.pos[1] -= dy;
          else if (axis === "Z") state.pos[2] -= dy;
          else {
            state.pos[0] += dx * Math.cos(state.yaw);
            state.pos[1] += dx * Math.sin(state.yaw);
            state.pos[2] -= dy;
          }
        } else if (state.modal.type === "R") {
          state.rot = [...state.modal.rot];
          const ang = dx * 1.4;
          if (axis === "X") state.rot[0] += ang;
          else if (axis === "Y") state.rot[1] += ang;
          else state.rot[2] += ang;
        } else if (state.modal.type === "S") {
          const factor = Math.max(0.15, 1 + dx * 0.8 - dy * 0.5);
          state.scale = [...state.modal.scale];
          if (axis === "X") state.scale[0] *= factor;
          else if (axis === "Y") state.scale[1] *= factor;
          else if (axis === "Z") state.scale[2] *= factor;
          else {
            state.scale[0] *= factor;
            state.scale[1] *= factor;
            state.scale[2] *= factor;
          }
        }
        updateStatus();
        render();
        return;
      }

      if (!state.mouse.down) return;
      const ddx = mx - state.mouse.lastX;
      const ddy = my - state.mouse.lastY;
      state.mouse.lastX = mx;
      state.mouse.lastY = my;

      if (state.mouse.shift || state.mouse.button === 2) {
        state.panX -= ddx * 0.01;
        state.panY += ddy * 0.01;
      } else {
        state.yaw -= ddx * 0.01;
        state.pitch = Math.max(-1.45, Math.min(1.45, state.pitch + ddy * 0.01));
      }
      render();
    });

    canvas.addEventListener("wheel", e => {
      e.preventDefault();
      state.dist = Math.max(2.6, Math.min(16, state.dist + e.deltaY * 0.005));
      render();
    }, { passive: false });

    canvas.addEventListener("keydown", e => {
      const k = e.key.toLowerCase();
      if (k === "tab") {
        e.preventDefault();
        state.editMode = !state.editMode;
        updateStatus();
        render();
        return;
      }
      if (k === "escape" && state.modal) {
        cancelModal();
        return;
      }
      if (k === "enter" && state.modal) {
        confirmModal();
        return;
      }
      if (k === "g" || k === "r" || k === "s") {
        beginModal(k.toUpperCase());
        return;
      }
      if (state.modal && (k === "x" || k === "y" || k === "z")) {
        state.modal.axis = state.modal.axis === k.toUpperCase() ? null : k.toUpperCase();
        updateStatus();
        render();
        return;
      }
      if (!state.modal && k === "z") {
        const order = ["solid", "wireframe", "rendered"];
        state.shading = order[(order.indexOf(state.shading) + 1) % order.length];
        updateStatus();
        render();
        return;
      }
      if (k === "e" && state.editMode && state.meshType === "cube") {
        state.extrudeOffset = state.extrudeOffset > 0.1 ? 0 : 0.9;
        render();
        return;
      }
      if (e.key === "." || e.code === "NumpadDecimal") {
        state.panX = 0; state.panY = 0; state.dist = 6.2;
        render();
      }
    });

    // Toolbar UI bindings
    document.querySelectorAll("[data-vp-mesh]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.meshType = btn.dataset.vpMesh;
        state.mesh = MESHES[state.meshType]();
        state.extrudeOffset = 0;
        document.querySelectorAll("[data-vp-mesh]").forEach(b => b.classList.toggle("is-active", b === btn));
        render();
      });
    });

    document.querySelectorAll("[data-vp-shading]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.shading = btn.dataset.vpShading;
        updateStatus();
        render();
      });
    });

    document.querySelectorAll("[data-vp-view]").forEach(btn => {
      btn.addEventListener("click", () => {
        const v = btn.dataset.vpView;
        if (v === "front") { state.yaw = 0; state.pitch = 0; }
        if (v === "right") { state.yaw = -Math.PI / 2; state.pitch = 0; }
        if (v === "top") { state.yaw = 0; state.pitch = 1.52; }
        if (v === "frame") { state.panX = 0; state.panY = 0; state.dist = 6.2; }
        if (v === "reset") {
          state.pos = [0, 0, 0];
          state.rot = [0, 0, 0];
          state.scale = [1, 1, 1];
          state.extrudeOffset = 0;
          state.panX = 0; state.panY = 0;
          state.yaw = -0.72; state.pitch = 0.48; state.dist = 6.2;
        }
        updateStatus();
        render();
      });
    });

    document.querySelectorAll("[data-vp-modal]").forEach(btn => {
      btn.addEventListener("click", () => {
        const op = btn.dataset.vpModal;
        if (op === "TAB") {
          state.editMode = !state.editMode;
          updateStatus();
          render();
        } else if (op === "E") {
          state.editMode = true;
          if (state.meshType !== "cube") {
            state.meshType = "cube";
            state.mesh = MESHES.cube();
            document.querySelectorAll("[data-vp-mesh]").forEach(b => b.classList.toggle("is-active", b.dataset.vpMesh === "cube"));
          }
          state.extrudeOffset = state.extrudeOffset > 0.1 ? 0 : 0.9;
          updateStatus();
          render();
        } else {
          canvas.focus();
          beginModal(op);
        }
      });
    });

    document.querySelectorAll("[data-vp-axis]").forEach(btn => {
      btn.addEventListener("click", () => {
        const ax = btn.dataset.vpAxis;
        if (!state.modal) {
          beginModal("G");
        }
        state.modal.axis = state.modal.axis === ax ? null : ax;
        updateStatus();
        render();
      });
    });

    const confirmBtn = document.getElementById("vp-btn-confirm");
    const cancelBtn = document.getElementById("vp-btn-cancel");
    if (confirmBtn) confirmBtn.addEventListener("click", confirmModal);
    if (cancelBtn) cancelBtn.addEventListener("click", cancelModal);

    window.addEventListener("resize", render);
    updateStatus();
    render();
  };
})();
