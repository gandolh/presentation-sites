import * as THREE from "three";

export type Scene = {
  render: (t: number, dt?: number) => void;
  resize: (w: number, h: number) => void;
  dispose: () => void;
  renderer: THREE.WebGLRenderer;
};

const AMBER = 0xf5a623;
const ORANGE = 0xff6b2b;
const HEADLIGHT = 0xdfeeff;

function roadX(z: number): number {
  return Math.sin(z * 0.045) * 2.1 + Math.sin(z * 0.017 + 1.3) * 1.2;
}

export function createScene(canvas: HTMLCanvasElement, dpr: number): Scene {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x14171f, 0.011);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 400);

  scene.add(new THREE.HemisphereLight(0x6f86a8, 0x10131a, 1.25));
  const moon = new THREE.DirectionalLight(0xcfe0f5, 1.1);
  moon.position.set(-7, 12, 6);
  scene.add(moon);
  const rim = new THREE.DirectionalLight(0xffb066, 0.5);
  rim.position.set(4, 6, -10);
  scene.add(rim);
  const truckFill = new THREE.PointLight(0xbcd2f0, 12, 22, 2);
  truckFill.position.set(0, 6, -4);
  scene.add(truckFill);

  const ROAD_LEN = 260;
  const ROAD_SEG = 200;
  const ROAD_W = 11;
  const roadShape = new THREE.BufferGeometry();
  const roadPos = new Float32Array(ROAD_SEG * 6 * 3);
  const roadZ: number[] = [];
  for (let i = 0; i <= ROAD_SEG; i++) roadZ[i] = -i * (ROAD_LEN / ROAD_SEG);
  {
    const uvs: number[] = [];
    for (let i = 0; i < ROAD_SEG; i++) {
      const v0 = i,
        v1 = i + 1;
      uvs.push(0, v0, 1, v0, 0, v1, 0, v1, 1, v0, 1, v1);
    }
    roadShape.setAttribute("position", new THREE.BufferAttribute(roadPos, 3));
    roadShape.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    const normals = new Float32Array(ROAD_SEG * 6 * 3);
    for (let i = 1; i < normals.length; i += 3) normals[i] = 1;
    roadShape.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  }
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x222732, roughness: 0.82, metalness: 0.1 });
  const roadMesh = new THREE.Mesh(roadShape, roadMat);
  scene.add(roadMesh);
  let updateRoad: (travel: number) => void = () => {};

  const dashGeo = new THREE.BoxGeometry(0.16, 0.02, 1.8);
  const dashMat = new THREE.MeshStandardMaterial({
    color: AMBER,
    emissive: AMBER,
    emissiveIntensity: 1.5,
    roughness: 0.6,
  });
  const DASHES = 70;
  const dashes = new THREE.InstancedMesh(dashGeo, dashMat, DASHES);
  const dummy = new THREE.Object3D();
  const VIS_BEHIND = 18;
  const DASH_SPACING = 3.5;
  function wrapZ(raw: number): number {
    const span = ROAD_LEN;
    let z = ((raw % span) + span) % span;
    z = z - (span - VIS_BEHIND);
    return z;
  }
  function curveX(zWorld: number, travel: number): number {
    return roadX(zWorld + travel);
  }
  updateRoad = (travel: number) => {
    let p = 0;
    for (let i = 0; i < ROAD_SEG; i++) {
      const z0 = roadZ[i] ?? 0,
        z1 = roadZ[i + 1] ?? 0;
      const c0 = curveX(z0, travel),
        c1 = curveX(z1, travel);
      const hw = ROAD_W / 2;
      roadPos[p++] = c0 - hw;
      roadPos[p++] = 0;
      roadPos[p++] = z0;
      roadPos[p++] = c0 + hw;
      roadPos[p++] = 0;
      roadPos[p++] = z0;
      roadPos[p++] = c1 - hw;
      roadPos[p++] = 0;
      roadPos[p++] = z1;
      roadPos[p++] = c1 - hw;
      roadPos[p++] = 0;
      roadPos[p++] = z1;
      roadPos[p++] = c0 + hw;
      roadPos[p++] = 0;
      roadPos[p++] = z0;
      roadPos[p++] = c1 + hw;
      roadPos[p++] = 0;
      roadPos[p++] = z1;
    }
    roadShape.attributes.position.needsUpdate = true;
  };
  updateRoad(0);
  function layoutDashes(travel: number) {
    for (let i = 0; i < DASHES; i++) {
      const z = wrapZ(i * DASH_SPACING + travel);
      const x = curveX(z, travel);
      const xAhead = curveX(z - 0.5, travel);
      dummy.position.set(x, 0.02, z);
      dummy.rotation.set(0, Math.atan2(x - xAhead, 0.5), 0);
      dummy.updateMatrix();
      dashes.setMatrixAt(i, dummy.matrix);
    }
    dashes.instanceMatrix.needsUpdate = true;
  }
  layoutDashes(0);
  scene.add(dashes);

  const postGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.9, 6);
  const postMat = new THREE.MeshStandardMaterial({ color: 0x222a35, roughness: 0.8 });
  const reflMat = new THREE.MeshStandardMaterial({ color: ORANGE, emissive: ORANGE, emissiveIntensity: 1.6 });
  const POSTS = 40;
  const posts = new THREE.InstancedMesh(postGeo, postMat, POSTS * 2);
  const reflectors = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 6, 6), reflMat, POSTS * 2);
  const POST_SPACING = 6.5;
  function layoutPosts(travel: number) {
    let k = 0;
    for (let i = 0; i < POSTS; i++) {
      const z = wrapZ(i * POST_SPACING + travel);
      const x = curveX(z, travel);
      for (const side of [-1, 1]) {
        dummy.position.set(x + side * (ROAD_W / 2 + 0.5), 0.45, z);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        posts.setMatrixAt(k, dummy.matrix);
        dummy.position.y = 0.8;
        dummy.updateMatrix();
        reflectors.setMatrixAt(k, dummy.matrix);
        k++;
      }
    }
    posts.instanceMatrix.needsUpdate = true;
    reflectors.instanceMatrix.needsUpdate = true;
  }
  layoutPosts(0);
  scene.add(posts, reflectors);

  const truck = new THREE.Group();

  const paint = new THREE.MeshStandardMaterial({ color: 0x3a4150, roughness: 0.4, metalness: 0.55 });
  const amberPaint = new THREE.MeshStandardMaterial({
    color: AMBER,
    roughness: 0.4,
    metalness: 0.35,
    emissive: AMBER,
    emissiveIntensity: 0.18,
  });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x4a525d, roughness: 0.55, metalness: 0.5 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x0a1825, roughness: 0.12, metalness: 0.9 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0x8893a0, roughness: 0.25, metalness: 0.95 });

  const body = new THREE.Group();
  body.rotation.y = Math.PI;
  truck.add(body);

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.4, 5.4), paint);
  chassis.position.y = 0.62;
  body.add(chassis);

  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.74, 1.05, 1.7), paint);
  cab.position.set(0, 1.4, 1.65);
  body.add(cab);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 1.4), paint);
  roof.position.set(0, 2.05, 1.7);
  body.add(roof);
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.6, 0.1), glass);
  windshield.position.set(0, 1.75, 0.86);
  body.add(windshield);
  const rearGlass = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.45, 0.08), glass);
  rearGlass.position.set(0, 1.78, 2.45);
  body.add(rearGlass);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.16, 1.72), amberPaint);
  stripe.position.set(0, 1.0, 1.65);
  body.add(stripe);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.12, 3.0), deckMat);
  deck.position.set(0, 0.92, -1.1);
  body.add(deck);
  for (const x of [-0.85, 0.85]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 3.0), paint);
    rail.position.set(x, 1.02, -1.1);
    body.add(rail);
  }
  const ribMat = new THREE.MeshStandardMaterial({ color: 0x363c46, roughness: 0.5, metalness: 0.6 });
  for (let i = 0; i < 7; i++) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.02, 0.06), ribMat);
    rib.position.set(0, 0.99, -2.5 + i * 0.46);
    body.add(rib);
  }
  const rack = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.9, 0.12), chrome);
  rack.position.set(0, 1.5, 0.45);
  body.add(rack);

  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.45, 0.7), paint);
  hood.position.set(0, 1.05, 2.55);
  body.add(hood);
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 0.1), chrome);
  grille.position.set(0, 0.95, 2.92);
  body.add(grille);
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.3, 0.25), chrome);
  bumper.position.set(0, 0.62, 2.98);
  body.add(bumper);
  for (const x of [0.98, -0.98]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.05), chrome);
    arm.position.set(x, 1.55, 2.2);
    body.add(arm);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.32, 0.18), paint);
    mirror.position.set(x + 0.14, 1.5, 2.2);
    body.add(mirror);
  }
  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 10), chrome);
  exhaust.position.set(-0.92, 1.5, 0.7);
  body.add(exhaust);
  const fenderMat = new THREE.MeshStandardMaterial({ color: 0x1b1f27, roughness: 0.6, metalness: 0.4 });
  const fenderSpots: [number, number][] = [
    [0.95, 1.7],
    [-0.95, 1.7],
    [0.95, -1.45],
    [-0.95, -1.45],
  ];
  for (const [x, z] of fenderSpots) {
    const fender = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 1.4), fenderMat);
    fender.position.set(x, 1.0, z);
    body.add(fender);
  }

  const wheelGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.34, 20);
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0d, roughness: 0.85 });
  const hubMat = new THREE.MeshStandardMaterial({ color: 0x60686f, roughness: 0.4, metalness: 0.8 });
  const wheels: THREE.Group[] = [];
  const wheelSpots: [number, number][] = [
    [0.95, 1.7],
    [-0.95, 1.7],
    [0.95, -1.9],
    [-0.95, -1.9],
    [0.95, -1.0],
    [-0.95, -1.0],
  ];
  for (const [x, z] of wheelSpots) {
    const wg = new THREE.Group();
    const tire = new THREE.Mesh(wheelGeo, tireMat);
    tire.rotation.z = Math.PI / 2;
    wg.add(tire);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.36, 12), hubMat);
    hub.rotation.z = Math.PI / 2;
    wg.add(hub);
    wg.position.set(x, 0.46, z);
    wheels.push(wg);
    body.add(wg);
  }

  const headMat = new THREE.MeshStandardMaterial({ color: HEADLIGHT, emissive: HEADLIGHT, emissiveIntensity: 4 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xff2a2a, emissive: 0xff2a2a, emissiveIntensity: 2.2 });
  for (const x of [0.6, -0.6]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, 0.08), headMat);
    lamp.position.set(x, 1.0, 0.86);
    body.add(lamp);
    const spot = new THREE.SpotLight(HEADLIGHT, 40, 60, 0.42, 0.6, 1.2);
    spot.position.set(x, 1.0, 0.9);
    const tgt = new THREE.Object3D();
    tgt.position.set(x, 0, 30);
    body.add(tgt);
    spot.target = tgt;
    body.add(spot);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.06), tailMat);
    tail.position.set(x, 0.95, -2.72);
    body.add(tail);
  }

  {
    const pc = document.createElement("canvas");
    pc.width = 256;
    pc.height = 64;
    const ctx = pc.getContext("2d");
    if (!ctx) throw new Error("The licence plate needs a 2D canvas context.");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = "#003399";
    ctx.fillRect(0, 0, 34, 64);
    ctx.fillStyle = "#ffcc00";
    ctx.font = "bold 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("RO", 17, 42);
    ctx.fillStyle = "#111317";
    ctx.font = "bold 40px 'Arial Narrow', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("GJ 01 AAV", 46, 47);
    ctx.strokeStyle = "#111317";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 60);
    const plateTex = new THREE.CanvasTexture(pc);
    plateTex.colorSpace = THREE.SRGBColorSpace;
    const plateMat = new THREE.MeshStandardMaterial({
      map: plateTex,
      roughness: 0.5,
      emissive: 0xffffff,
      emissiveMap: plateTex,
      emissiveIntensity: 0.25,
    });
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.225), plateMat);
    plate.position.set(0, 0.7, -2.79);
    plate.rotation.y = Math.PI;
    body.add(plate);
  }

  const beacon = new THREE.Group();
  const beaconBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.12, 0.22),
    new THREE.MeshStandardMaterial({ color: ORANGE, emissive: ORANGE, emissiveIntensity: 2.4, roughness: 0.4 }),
  );
  beacon.add(beaconBar);
  const beaconLight = new THREE.PointLight(ORANGE, 5, 12, 2);
  beaconLight.position.y = 0.2;
  beacon.add(beaconLight);
  beacon.position.set(0, 2.34, 1.7);
  body.add(beacon);

  scene.add(truck);

  let scroll = 0;
  const SPEED = 14;

  const TRUCK_Z = -12;
  let camXSmooth = 0;

  function render(t: number, dtArg?: number) {
    const dt = dtArg ?? 0.016;
    scroll += SPEED * dt;

    updateRoad(scroll);
    layoutDashes(scroll);
    layoutPosts(scroll);

    const curveAt = (zWorld: number) => curveX(zWorld, scroll);
    const centreTruck = curveAt(TRUCK_Z);
    const xAhead = curveAt(TRUCK_Z - 3);
    const heading = Math.atan2(centreTruck - xAhead, 3);

    const LANE = ROAD_W / 4;
    const xTruck = centreTruck + Math.cos(heading) * LANE;

    truck.position.set(xTruck, Math.sin(t * 3) * 0.02, TRUCK_Z);
    truck.rotation.y = heading;
    truck.rotation.z = -heading * 0.35;

    const spin = scroll * 1.5;
    for (const w of wheels) w.rotation.x = spin;

    beacon.rotation.y = t * 3.2;
    beaconLight.intensity = 3.5 + Math.sin(t * 7) * 2;

    const camXTarget = curveAt(TRUCK_Z + 3) + LANE;
    camXSmooth += (camXTarget - camXSmooth) * Math.min(1, dt * 3);
    camera.position.set(camXSmooth, 3.6, TRUCK_Z + 8.5);
    const lookX = curveAt(TRUCK_Z - 10) + LANE;
    camera.lookAt(lookX, 1.1, TRUCK_Z - 14);

    renderer.render(scene, camera);
  }

  function resize(w: number, h: number) {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.setViewOffset(w, h, 0, Math.round(h * 0.25), w, h);
    camera.updateProjectionMatrix();
  }

  function dispose() {
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((mm) => mm.dispose());
      else if (mat) mat.dispose();
    });
    renderer.dispose();
  }

  return { render, resize, dispose, renderer };
}
