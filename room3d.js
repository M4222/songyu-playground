window.createLab3d = function createLab3d(stage, items, isPaused) {
  const T = window.LabThree;
  const scene = new T.Scene();
  scene.background = new T.Color("#26362f");
  const renderer = new T.WebGLRenderer({ antialias: true });
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

  const eyes = new T.PerspectiveCamera(68, 1, .06, 65);
  eyes.position.set(0, 1.64, 3.85);

  scene.add(new T.HemisphereLight("#fff4dc", "#6c624d", 2.3));
  const sun = new T.DirectionalLight("#ffe7bc", 2.1);
  sun.position.set(-5, 8, 7);
  scene.add(sun);

  const materials = new Map();
  function mesh(parent, geometry, color, x, y, z) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color, roughness: .82 }));
    const object = new T.Mesh(geometry, materials.get(color));
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  }
  function box(parent, x, y, z, w, h, d, color) {
    return mesh(parent, new T.BoxGeometry(w, h, d), color, x, y, z);
  }
  function cylinder(parent, x, y, z, radius, height, color) {
    return mesh(parent, new T.CylinderGeometry(radius, radius, height, 16), color, x, y, z);
  }
  function table(group, w, d) {
    box(group, 0, .92, 0, w, .15, d, "#a97649");
    for (const x of [-w / 2 + .14, w / 2 - .14]) {
      for (const z of [-d / 2 + .14, d / 2 - .14]) box(group, x, .43, z, .16, .86, .16, "#584637");
    }
  }
  function panel(group, w, h, x, y, z, color) {
    box(group, x, y, z, w, h, .14, "#36453b");
    box(group, x, y, z + .08, w - .14, h - .14, .03, color);
  }

  box(scene, 0, -.18, 0, 14.2, .36, 9.4, "#614a38");
  const wood = ["#ad8962", "#bc9a72", "#b59168", "#a9835c"];
  for (let row = 0; row < 15; row++) {
    for (let column = 0; column < 7; column++) {
      box(scene, -6 + column * 2, .008, -4.34 + row * .62, 1.98, .02, .60, wood[(row * 3 + column) % wood.length]);
    }
  }
  box(scene, 0, 1.27, -4.67, 14.2, 2.55, .17, "#697e6c");
  box(scene, -7.06, .59, 0, .16, 1.18, 9.35, "#627365");
  box(scene, 0, .14, -4.55, 14, .22, .10, "#344d42");
  box(scene, 0, .026, 4.03, 2.2, .025, .8, "#557e68");

  const fixtures = {
    screening: [-4.75, -3.95, 2.48, group => {
      panel(group, 3.15, 1.58, 0, 1.55, -.32, "#dfeadb");
      box(group, 0, .68, -.25, 3.18, .07, .23, "#53685c");
      for (let i = 0; i < 3; i++) box(group, -.49, 1.79 - i * .17, -.23, 1.39 - i * .18, .045, .025, "#8cae9c");
    }],
    board: [-.15, -3.95, 2.42, group => {
      panel(group, 2.9, 1.48, 0, 1.55, -.32, "#f3edda");
      for (let i = 0; i < 3; i++) box(group, -.34, 1.88 - i * .22, -.23, 1.1 + i * .17, .05, .022, "#81998a");
      box(group, .7, 1.43, -.22, .48, .27, .025, "#dfab62");
    }],
    robot: [4.65, -3.03, 2.28, group => {
      table(group, 2.9, 1.48);
      cylinder(group, -.30, 1.08, 0, .36, .17, "#526c5c");
      box(group, -.30, 1.37, 0, .2, .48, .21, "#e8c688").rotation.z = -.32;
      box(group, -.08, 1.64, 0, .52, .17, .19, "#e8c688").rotation.z = .35;
      box(group, .85, 1.09, -.07, .72, .16, .52, "#4c6d60");
    }],
    camera: [-4.8, -.13, 1.87, group => {
      table(group, 2.40, 1.54);
      box(group, -.15, 1.33, .08, .95, .38, .55, "#333f3d");
      const lens = cylinder(group, -.15, 1.33, .46, .24, .30, "#5b817c");
      lens.rotation.x = Math.PI / 2;
      box(group, -.15, 1.10, .08, .25, .19, .24, "#3a4a43");
      box(group, .70, 1.04, -.28, .46, .10, .36, "#deae73");
    }],
    model: [0, .33, 1.90, group => {
      table(group, 3.78, 2.18);
      box(group, 0, 1.08, 0, 3.48, .18, 1.92, "#729477");
      box(group, 0, 1.18, 0, 3.42, .025, .25, "#e8d3a9");
      box(group, .27, 1.18, 0, .25, .025, 1.89, "#e8d3a9");
      for (const [x, z, h] of [[-.95, -.54, .35], [-.75, .56, .22], [.98, -.55, .43], [1.09, .53, .28]]) {
        box(group, x, 1.18 + h / 2, z, .71, h, .48, "#e5ddc8");
      }
    }],
    terminal: [4.8, -.05, 1.9, group => {
      table(group, 2.42, 1.60);
      box(group, 0, 1.12, -.26, .2, .30, .24, "#2f433c");
      panel(group, 1.42, .76, 0, 1.55, -.27, "#659480");
      box(group, 0, 1.03, .28, .91, .055, .34, "#354c43");
    }],
    files: [-4.48, 3.01, 1.84, group => {
      box(group, 0, .73, 0, 1.95, 1.46, 1.08, "#738976");
      for (let i = 0; i < 3; i++) {
        box(group, 0, .27 + i * .44, .55, 1.76, .35, .075, "#a7b6a0");
        box(group, 0, .27 + i * .44, .61, .48, .07, .065, "#43564b");
      }
    }],
    notice: [4.45, 3.04, 1.84, group => {
      table(group, 2.12, 1.12);
      box(group, 0, 1.04, 0, 1.88, .10, .97, "#ac7854");
      for (let i = 0; i < 3; i++) {
        box(group, -.59 + i * .54, 1.105, .02, .42, .026, .59, i === 1 ? "#dfbb76" : "#f1e3c0").rotation.y = (i - 1) * .18;
      }
    }]
  };

  const pickable = items.map(({ id, label }) => {
    const [x, z, height, build] = fixtures[id];
    const group = new T.Group();
    group.position.set(x, 0, z);
    group.userData.label = label;
    build(group);
    scene.add(group);
    return { group, label, anchor: new T.Vector3(x, height, z) };
  });

  let active = false;
  let width;
  let height;
  const projected = new T.Vector3();
  function render() {
    if (!active || !width || !height) return;
    renderer.render(scene, eyes);
    for (const { label, anchor } of pickable) {
      projected.copy(anchor).project(eyes);
      label.hidden = Math.abs(projected.x) > 1.05 || Math.abs(projected.y) > 1.05 ||
        projected.z > 1 || projected.z < -1 || eyes.position.distanceTo(anchor) > 5.5;
      label.style.left = width * (projected.x + 1) / 2 + "px";
      label.style.top = height * (1 - projected.y) / 2 + "px";
    }
  }

  function resize() {
    if (!active || !stage.clientWidth || !stage.clientHeight) return;
    width = stage.clientWidth;
    height = stage.clientHeight;
    eyes.aspect = width / height;
    eyes.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  }

  const ray = new T.Raycaster();
  const cursor = new T.Vector2();
  const groups = pickable.map(item => item.group);
  const walking = document.querySelector("#lab-three-walk");
  const target = new T.Vector3();
  const keys = new Set();
  const arrows = { ArrowUp: "w", ArrowDown: "s", ArrowLeft: "a", ArrowRight: "d" };
  const footprint = [
    [4.65, -3.03, 2.9, 1.48], [-4.8, -.13, 2.4, 1.54], [0, .33, 3.78, 2.18],
    [4.8, -.05, 2.42, 1.6], [-4.48, 3.01, 1.95, 1.08], [4.45, 3.04, 2.12, 1.12]
  ];
  let yaw = 0;
  let pitch = -.06;
  let frame = 0;
  let lastTime = 0;
  let pressed;

  function aim() {
    target.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
    eyes.lookAt(target.add(eyes.position));
    render();
  }

  function walkable(x, z) {
    return Math.abs(x) < 6.7 && Math.abs(z) < 4.37 && !footprint.some(([cx, cz, w, d]) =>
      Math.abs(x - cx) < w / 2 + .24 && Math.abs(z - cz) < d / 2 + .24);
  }

  function tick(time) {
    frame = 0;
    if (!active || isPaused() || !keys.size) {
      keys.clear();
      lastTime = 0;
      return;
    }
    const forward = Number(keys.has("w")) - Number(keys.has("s"));
    const sideways = Number(keys.has("d")) - Number(keys.has("a"));
    const speed = 3.1 * Math.min(lastTime ? (time - lastTime) / 1000 : .016, .04) / (Math.hypot(forward, sideways) || 1);
    lastTime = time;
    const x = eyes.position.x + speed * (Math.sin(yaw) * forward + Math.cos(yaw) * sideways);
    const z = eyes.position.z + speed * (-Math.cos(yaw) * forward + Math.sin(yaw) * sideways);
    if (walkable(x, eyes.position.z)) eyes.position.x = x;
    if (walkable(eyes.position.x, z)) eyes.position.z = z;
    aim();
    frame = requestAnimationFrame(tick);
  }

  function startWalking(key) {
    keys.add(key);
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function clearWalking() {
    keys.clear();
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
  }

  function selectObject(x, y) {
    cursor.set(x, y);
    ray.setFromCamera(cursor, eyes);
    const hit = ray.intersectObjects(groups)[0];
    if (!hit || hit.distance > 5.5) return;
    let object = hit.object;
    while (object && !object.userData.label) object = object.parent;
    object?.userData.label?.click();
  }

  document.addEventListener("keydown", event => {
    if (!active || isPaused() || event.altKey || event.ctrlKey || event.metaKey) return;
    const key = arrows[event.key] || event.key.toLowerCase();
    if (key === "e" && !event.repeat) {
      event.preventDefault();
      clearWalking();
      selectObject(0, 0);
    } else if ("wasd".includes(key) && key.length === 1) {
      event.preventDefault();
      startWalking(key);
    }
  });
  document.addEventListener("keyup", event => keys.delete(arrows[event.key] || event.key.toLowerCase()));
  window.addEventListener("blur", clearWalking);
  for (const button of walking.querySelectorAll("[data-walk]")) {
    button.addEventListener("pointerdown", event => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      startWalking(button.dataset.walk);
    });
    button.addEventListener("lostpointercapture", () => keys.delete(button.dataset.walk));
  }
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    pressed = { x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY, dragged: false };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", event => {
    if (!pressed || !event.isPrimary) return;
    if (Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) > 5) pressed.dragged = true;
    if (pressed.dragged) {
      yaw += (event.clientX - pressed.lastX) * .005;
      pitch = Math.max(-1.25, Math.min(1.25, pitch - (event.clientY - pressed.lastY) * .005));
      aim();
    }
    pressed.lastX = event.clientX;
    pressed.lastY = event.clientY;
  });
  canvas.addEventListener("pointercancel", () => { pressed = undefined; });
  canvas.addEventListener("pointerup", event => {
    const start = pressed;
    pressed = undefined;
    if (!start || start.dragged || !event.isPrimary || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5) return;
    const rect = canvas.getBoundingClientRect();
    selectObject(2 * (event.clientX - rect.left) / rect.width - 1, 1 - 2 * (event.clientY - rect.top) / rect.height);
  });
  aim();
  new ResizeObserver(resize).observe(stage);
  stage.prepend(canvas);
  stage.classList.add("lab-three-ready");

  return { setActive(value) {
    active = value;
    if (active) resize();
    else clearWalking();
  } };
};
