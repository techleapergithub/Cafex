import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const MODELS_DIR = path.resolve(__dirname, '../public/models');

// Polyfill minimal FileReader for GLTFExporter binary ArrayBuffer fallback if needed in Node
if (typeof globalThis.FileReader === 'undefined') {
  globalThis.FileReader = class FileReader {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buf) => {
        this.result = buf;
        if (typeof this.onloadend === 'function') {
          this.onloadend({ target: this });
        }
      });
    }
  };
}

function addVertexColors(geometry, colorFn) {
  const pos = geometry.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    colorFn(v, c, i);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry;
}

async function exportGLB(rootGroup, filename) {
  const exporter = new GLTFExporter();
  const arrayBuffer = await new Promise((resolve, reject) => {
    exporter.parse(
      rootGroup,
      (result) => {
        if (result instanceof ArrayBuffer) {
          resolve(result);
        } else {
          reject(new Error(`Expected ArrayBuffer for ${filename}`));
        }
      },
      (err) => reject(err),
      { binary: true }
    );
  });

  const outPath = path.join(MODELS_DIR, filename);
  await fs.writeFile(outPath, Buffer.from(arrayBuffer));
  const kb = (arrayBuffer.byteLength / 1024).toFixed(1);
  console.log(`Generated ${filename} (${kb} KB)`);
}

function buildCoffeeBean(scale = 1) {
  const geo = new THREE.SphereGeometry(0.11 * scale, 18, 14);
  geo.scale(1.35, 0.72, 0.92);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // Flatten underside and carve center crease on top
    if (v.y < 0) {
      v.y *= 0.48;
    } else if (Math.abs(v.z) < 0.025 * scale) {
      const wave = Math.sin(v.x * 16) * 0.008 * scale;
      if (Math.abs(v.z - wave) < 0.018 * scale) {
        v.y -= 0.024 * scale;
      }
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  addVertexColors(geo, (pt, color) => {
    if (pt.y > 0 && Math.abs(pt.z) < 0.02 * scale) {
      color.set('#2A1912');
    } else {
      color.set('#4B2D1E').lerp(new THREE.Color('#6A422D'), (pt.y + 0.05) * 3.5);
    }
  });
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.42,
    metalness: 0.05,
  });
  return new THREE.Mesh(geo, mat);
}

/* -------------------------------------------------------------------------- */
/* 1. COFFEE CUP GLB                                                          */
/* -------------------------------------------------------------------------- */
function createCoffeeModel() {
  const root = new THREE.Group();
  root.name = 'cafex_coffee_scene';

  const ceramicMat = new THREE.MeshPhysicalMaterial({
    color: '#F6EFE4',
    roughness: 0.22,
    metalness: 0.02,
    clearcoat: 0.65,
    clearcoatRoughness: 0.18,
  });

  const caramelRimMat = new THREE.MeshStandardMaterial({
    color: '#C88A4A',
    roughness: 0.35,
    metalness: 0.15,
  });

  // Saucer
  const saucerPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.75, 0.0),
    new THREE.Vector2(1.22, 0.05),
    new THREE.Vector2(1.48, 0.14),
    new THREE.Vector2(1.45, 0.18),
    new THREE.Vector2(1.15, 0.1),
    new THREE.Vector2(0.65, 0.05),
    new THREE.Vector2(0.0, 0.05),
  ];
  const saucerGeo = new THREE.LatheGeometry(saucerPts, 48);
  const saucer = new THREE.Mesh(saucerGeo, ceramicMat);
  saucer.name = 'coffee_saucer';
  saucer.position.y = -0.62;
  root.add(saucer);

  // Ceramic Cup body
  const cupPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.54, 0.0),
    new THREE.Vector2(0.64, 0.12),
    new THREE.Vector2(0.84, 0.56),
    new THREE.Vector2(0.95, 1.02),
    new THREE.Vector2(0.96, 1.1),
    new THREE.Vector2(0.9, 1.11),
    new THREE.Vector2(0.85, 1.02),
    new THREE.Vector2(0.76, 0.55),
    new THREE.Vector2(0.56, 0.14),
    new THREE.Vector2(0.0, 0.12),
  ];
  const cupGeo = new THREE.LatheGeometry(cupPts, 52);
  const cup = new THREE.Mesh(cupGeo, ceramicMat);
  cup.name = 'coffee_cup';
  cup.position.y = -0.57;
  root.add(cup);

  // Subtle caramel accent ring around base
  const ringGeo = new THREE.TorusGeometry(0.62, 0.015, 12, 48);
  ringGeo.rotateX(Math.PI / 2);
  const ring = new THREE.Mesh(ringGeo, caramelRimMat);
  ring.position.y = -0.46;
  root.add(ring);

  // Cup Handle
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.88, 0.34, 0),
    new THREE.Vector3(1.26, 0.32, 0),
    new THREE.Vector3(1.32, -0.02, 0),
    new THREE.Vector3(1.14, -0.26, 0),
    new THREE.Vector3(0.74, -0.28, 0),
  ]);
  const handleGeo = new THREE.TubeGeometry(handleCurve, 28, 0.075, 14, false);
  const handle = new THREE.Mesh(handleGeo, ceramicMat);
  handle.name = 'coffee_handle';
  root.add(handle);

  // Coffee liquid & Latte Art surface (dense vertex-colored disc)
  const coffeeGeo = new THREE.CircleGeometry(0.87, 64, 0, Math.PI * 2);
  // Subdivide via Ring-like radial construction? CircleGeometry only has 1 ring; use Plane or custom radial disc:
  const radialDisc = new THREE.CylinderGeometry(0.87, 0.87, 0.04, 64, 1, false);
  // Better: Lathe top surface with 24 radial segments for crisp latte art!
  const lattePts = [];
  for (let i = 0; i <= 26; i++) {
    const r = (i / 26) * 0.87;
    const ripple = Math.sin(r * 14) * 0.005;
    lattePts.push(new THREE.Vector2(r, ripple));
  }
  const latteGeo = new THREE.LatheGeometry(lattePts, 64);
  addVertexColors(latteGeo, (v, color) => {
    const r = Math.hypot(v.x, v.z) / 0.87;
    const angle = Math.atan2(v.z, v.x);
    // Rosetta / heart-swirl crema pattern
    const cremaBase = new THREE.Color('#7B4729');
    const espressoRim = new THREE.Color('#4A2816');
    const milkFoam = new THREE.Color('#F5E8D5');
    color.copy(cremaBase).lerp(espressoRim, Math.pow(r, 2.5) * 0.75);

    const heartDist = Math.hypot(v.x * 1.1, v.z - 0.14 * Math.abs(v.x));
    const leaf = Math.sin(angle * 7 + r * 6) * 0.5 + 0.5;
    if (r < 0.68 && (heartDist < 0.34 || (r < 0.58 && leaf > 0.62 && Math.abs(v.z) < 0.45))) {
      const blend = THREE.MathUtils.clamp(1 - r * 1.15, 0.25, 0.95);
      color.lerp(milkFoam, blend);
    }
  });
  const latteMat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.26,
    clearcoat: 0.4,
    clearcoatRoughness: 0.2,
  });
  const coffeeSurface = new THREE.Mesh(latteGeo, latteMat);
  coffeeSurface.name = 'coffee_latte_art';
  coffeeSurface.position.y = 0.44;
  root.add(coffeeSurface);
  radialDisc.dispose();
  coffeeGeo.dispose();

  // Dynamic Coffee Splash Arc & Droplets
  const splashMat = new THREE.MeshPhysicalMaterial({
    color: '#4F2B18',
    roughness: 0.15,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08,
  });
  const splashGroup = new THREE.Group();
  splashGroup.name = 'coffee_splash';
  const splashCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.45, 0.44, 0.22),
    new THREE.Vector3(-0.62, 0.72, 0.28),
    new THREE.Vector3(-0.52, 0.96, 0.12),
    new THREE.Vector3(-0.26, 1.04, -0.05),
  ]);
  const splashArc = new THREE.Mesh(
    new THREE.TubeGeometry(splashCurve, 22, 0.032, 10, false),
    splashMat
  );
  splashGroup.add(splashArc);

  const droplets = [
    [-0.16, 1.12, -0.08, 0.048],
    [-0.68, 0.88, 0.34, 0.036],
    [0.54, 0.72, -0.26, 0.038],
    [0.64, 0.86, -0.18, 0.026],
  ];
  for (const [x, y, z, s] of droplets) {
    const drop = new THREE.Mesh(new THREE.SphereGeometry(s, 12, 10), splashMat);
    drop.position.set(x, y, z);
    drop.scale.set(0.9, 1.25, 0.9);
    splashGroup.add(drop);
  }
  root.add(splashGroup);

  // Floating & Saucer Coffee Beans
  const beansGroup = new THREE.Group();
  beansGroup.name = 'floating_beans';
  const beanPlacements = [
    [1.15, 0.82, 0.45, 0.5, 0.8, 0.3, 1.1],
    [-1.12, 0.64, -0.35, -0.4, 1.2, 0.5, 1.0],
    [0.85, -0.42, 0.78, 0.1, 0.4, 0.1, 0.95],
    [0.98, -0.42, 0.52, 0.2, 2.1, -0.1, 0.9],
    [-0.95, -0.43, 0.65, -0.1, 1.1, 0.2, 0.92],
    [0.18, 1.16, -0.78, 0.7, 0.3, -0.4, 1.05],
  ];
  beanPlacements.forEach(([x, y, z, rx, ry, rz, sc], idx) => {
    const bean = buildCoffeeBean(sc);
    bean.name = `bean_${idx}`;
    bean.position.set(x, y, z);
    bean.rotation.set(rx, ry, rz);
    beansGroup.add(bean);
  });
  root.add(beansGroup);

  return root;
}

/* -------------------------------------------------------------------------- */
/* 2. STEAMED MOMOS PLATE GLB                                                 */
/* -------------------------------------------------------------------------- */
function buildSingleMomo() {
  const geo = new THREE.SphereGeometry(0.32, 28, 20);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const angle = Math.atan2(v.z, v.x);
    const r = Math.hypot(v.x, v.z);
    // Flatten bottom, pinch top into pleated dumpling spiral
    if (v.y < 0) {
      v.y *= 0.38;
    } else {
      const heightFactor = v.y / 0.32;
      const pleat = Math.sin(angle * 11 + heightFactor * 2.1) * 0.032 * (1 - heightFactor * 0.4);
      const scaleR = 1 - heightFactor * 0.58 + pleat;
      v.x = Math.cos(angle) * r * scaleR;
      v.z = Math.sin(angle) * r * scaleR;
      v.y *= 0.92;
      if (heightFactor > 0.82) {
        v.y += 0.04;
      }
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  addVertexColors(geo, (pt, color) => {
    const doughLight = new THREE.Color('#FAF1E1');
    const doughFold = new THREE.Color('#E8D5B7');
    const t = THREE.MathUtils.clamp((pt.y + 0.1) / 0.4, 0, 1);
    color.copy(doughFold).lerp(doughLight, t);
  });
  const mat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.42,
    clearcoat: 0.18,
    clearcoatRoughness: 0.4,
  });
  return new THREE.Mesh(geo, mat);
}

function createMomosModel() {
  const root = new THREE.Group();
  root.name = 'cafex_momos_scene';

  const plateMat = new THREE.MeshPhysicalMaterial({
    color: '#F3ECE0',
    roughness: 0.28,
    clearcoat: 0.55,
    clearcoatRoughness: 0.22,
  });

  // Stoneware Platter
  const platePts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(1.05, 0.0),
    new THREE.Vector2(1.42, 0.08),
    new THREE.Vector2(1.52, 0.18),
    new THREE.Vector2(1.46, 0.21),
    new THREE.Vector2(1.18, 0.11),
    new THREE.Vector2(0.0, 0.08),
  ];
  const plate = new THREE.Mesh(new THREE.LatheGeometry(platePts, 52), plateMat);
  plate.name = 'momos_plate';
  plate.position.y = -0.35;
  root.add(plate);

  // Dark espresso dipping bowl in center
  const bowlMat = new THREE.MeshPhysicalMaterial({
    color: '#34241C',
    roughness: 0.25,
    clearcoat: 0.65,
  });
  const bowlPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.28, 0.0),
    new THREE.Vector2(0.38, 0.24),
    new THREE.Vector2(0.35, 0.26),
    new THREE.Vector2(0.26, 0.06),
    new THREE.Vector2(0.0, 0.05),
  ];
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlPts, 36), bowlMat);
  bowl.name = 'dipping_bowl';
  bowl.position.y = -0.27;
  root.add(bowl);

  // Red chili-garlic dipping sauce
  const sauceGeo = new THREE.CylinderGeometry(0.32, 0.3, 0.04, 32);
  const sauceMat = new THREE.MeshPhysicalMaterial({
    color: '#B52B1D',
    roughness: 0.14,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08,
  });
  const sauce = new THREE.Mesh(sauceGeo, sauceMat);
  sauce.name = 'chili_sauce';
  sauce.position.y = -0.09;
  root.add(sauce);

  // 6 Hand-pleated Momos arranged cleanly around the sauce bowl
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 + 0.2;
    const radius = 0.86;
    const momo = buildSingleMomo();
    momo.name = `momo_${i + 1}`;
    momo.position.set(Math.cos(angle) * radius, -0.14, Math.sin(angle) * radius);
    momo.rotation.y = -angle;
    root.add(momo);
  }

  // Microgreen garnish sprigs
  const herbMat = new THREE.MeshStandardMaterial({ color: '#4E7A3E', roughness: 0.55 });
  for (let i = 0; i < 5; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), herbMat);
    leaf.scale.set(1.8, 0.25, 0.8);
    const a = (i / 5) * Math.PI * 2;
    leaf.position.set(Math.cos(a) * 0.48, -0.23, Math.sin(a) * 0.48);
    leaf.rotation.set(0.2, a, 0.15);
    root.add(leaf);
  }

  return root;
}

/* -------------------------------------------------------------------------- */
/* 3. LAYERED GRILLED SANDWICH GLB (EXPLODED-VIEW READY)                      */
/* -------------------------------------------------------------------------- */
function buildBreadSlice(isTop) {
  const geo = new THREE.BoxGeometry(1.52, 0.19, 1.38, 16, 4, 16);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // Gentle rounded loaf crown
    const edge = Math.max(Math.abs(v.x) / 0.76, Math.abs(v.z) / 0.69);
    if (edge > 0.85) {
      v.y *= 0.88;
    }
    if (isTop && v.y > 0) {
      v.y += Math.cos(v.x * 1.4) * 0.03;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  addVertexColors(geo, (pt, color) => {
    const crumb = new THREE.Color('#F3DEC0');
    const crust = new THREE.Color('#9A5B2C');
    const grill = new THREE.Color('#472814');
    const isCrust =
      Math.abs(pt.x) > 0.67 || Math.abs(pt.z) > 0.6 || (isTop ? pt.y > 0.07 : pt.y < -0.07);
    color.copy(isCrust ? crust : crumb);
    // Diagonal grill marks on outer faces
    if ((isTop && pt.y > 0.06) || (!isTop && pt.y < -0.06)) {
      const stripe = Math.sin((pt.x + pt.z) * 14);
      if (stripe > 0.65) {
        color.lerp(grill, 0.85);
      }
    }
  });
  return new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 })
  );
}

function createSandwichModel() {
  const root = new THREE.Group();
  root.name = 'cafex_sandwich_scene';

  const bottomBreadGroup = new THREE.Group();
  bottomBreadGroup.name = 'layer_bottom_bread';
  bottomBreadGroup.position.y = -0.34;
  bottomBreadGroup.add(buildBreadSlice(false));
  root.add(bottomBreadGroup);

  const sauceBottomGroup = new THREE.Group();
  sauceBottomGroup.name = 'layer_sauce_bottom';
  sauceBottomGroup.position.y = -0.21;
  const aioli = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.58, 0.04, 24),
    new THREE.MeshPhysicalMaterial({ color: '#F6E4B8', roughness: 0.3, clearcoat: 0.4 })
  );
  sauceBottomGroup.add(aioli);
  root.add(sauceBottomGroup);

  const lettuceGroup = new THREE.Group();
  lettuceGroup.name = 'layer_lettuce';
  lettuceGroup.position.y = -0.12;
  const lettuceGeo = new THREE.BoxGeometry(1.48, 0.05, 1.34, 16, 1, 16);
  const lPos = lettuceGeo.attributes.position;
  for (let i = 0; i < lPos.count; i++) {
    const x = lPos.getX(i);
    const z = lPos.getZ(i);
    const edge = Math.max(Math.abs(x) / 0.74, Math.abs(z) / 0.67);
    const wave = Math.sin(x * 11 + z * 9) * 0.045 * edge;
    lPos.setY(i, lPos.getY(i) + wave);
  }
  lettuceGeo.computeVertexNormals();
  lettuceGroup.add(
    new THREE.Mesh(
      lettuceGeo,
      new THREE.MeshStandardMaterial({ color: '#5D9C42', roughness: 0.55 })
    )
  );
  root.add(lettuceGroup);

  const tomatoGroup = new THREE.Group();
  tomatoGroup.name = 'layer_tomato';
  tomatoGroup.position.y = -0.01;
  const tomatoMat = new THREE.MeshPhysicalMaterial({
    color: '#D03528',
    roughness: 0.25,
    clearcoat: 0.7,
  });
  for (const [tx, tz] of [
    [-0.32, -0.22],
    [0.32, 0.22],
    [-0.25, 0.28],
    [0.28, -0.26],
  ]) {
    const slice = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.065, 24), tomatoMat);
    slice.position.set(tx, 0, tz);
    tomatoGroup.add(slice);
  }
  root.add(tomatoGroup);

  const cheeseGroup = new THREE.Group();
  cheeseGroup.name = 'layer_cheese';
  cheeseGroup.position.y = 0.09;
  const cheeseGeo = new THREE.BoxGeometry(1.42, 0.045, 1.32, 10, 1, 10);
  const cPos = cheeseGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    const x = cPos.getX(i);
    const z = cPos.getZ(i);
    const corner = Math.max(0, Math.abs(x) + Math.abs(z) - 1.05);
    cPos.setY(i, cPos.getY(i) - corner * 0.14);
  }
  cheeseGeo.computeVertexNormals();
  const cheeseMesh = new THREE.Mesh(
    cheeseGeo,
    new THREE.MeshStandardMaterial({ color: '#F2AE30', roughness: 0.42 })
  );
  cheeseMesh.rotation.y = 0.16;
  cheeseGroup.add(cheeseMesh);
  root.add(cheeseGroup);

  const sauceTopGroup = new THREE.Group();
  sauceTopGroup.name = 'layer_sauce_top';
  sauceTopGroup.position.y = 0.17;
  const pesto = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.52, 0.035, 22),
    new THREE.MeshPhysicalMaterial({ color: '#4B7832', roughness: 0.35, clearcoat: 0.35 })
  );
  sauceTopGroup.add(pesto);
  root.add(sauceTopGroup);

  const topBreadGroup = new THREE.Group();
  topBreadGroup.name = 'layer_top_bread';
  topBreadGroup.position.y = 0.31;
  topBreadGroup.add(buildBreadSlice(true));
  root.add(topBreadGroup);

  return root;
}

/* -------------------------------------------------------------------------- */
/* 4. FRENCH FRIES GLB                                                        */
/* -------------------------------------------------------------------------- */
function createFriesModel() {
  const root = new THREE.Group();
  root.name = 'cafex_fries_scene';

  // Kraft paper sleeve cup (open top cone/box silhouette)
  const sleevePts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.48, 0.0),
    new THREE.Vector2(0.68, 1.05),
    new THREE.Vector2(0.64, 1.06),
    new THREE.Vector2(0.45, 0.04),
    new THREE.Vector2(0.0, 0.04),
  ];
  const sleeveGeo = new THREE.LatheGeometry(sleevePts, 24);
  sleeveGeo.scale(1.18, 1, 0.72);
  addVertexColors(sleeveGeo, (pt, color) => {
    const kraft = new THREE.Color('#D3B084');
    const band = new THREE.Color('#593B2C');
    color.copy(pt.y > 0.52 && pt.y < 0.74 ? band : kraft);
  });
  const sleeve = new THREE.Mesh(
    sleeveGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 })
  );
  sleeve.name = 'kraft_packaging';
  sleeve.position.y = -0.62;
  root.add(sleeve);

  // 26 Golden hand-cut fries packed organically
  const friesGroup = new THREE.Group();
  friesGroup.name = 'golden_fries';
  for (let i = 0; i < 26; i++) {
    const row = Math.floor(i / 7);
    const col = i % 7;
    const height = 1.05 + ((i * 37) % 10) * 0.055;
    const fryGeo = new THREE.BoxGeometry(0.115, height, 0.115, 2, 6, 2);
    addVertexColors(fryGeo, (pt, color) => {
      const golden = new THREE.Color('#E8B145');
      const crispTip = new THREE.Color('#BA7128');
      const tipFactor = THREE.MathUtils.clamp((pt.y + height * 0.5) / height, 0, 1);
      color.copy(golden).lerp(crispTip, tipFactor > 0.82 ? 0.65 : 0.12);
    });
    const fry = new THREE.Mesh(
      fryGeo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.58 })
    );
    const x = (col - 3) * 0.16 + ((row % 2) - 0.5) * 0.06;
    const z = (row - 1.5) * 0.16;
    fry.position.set(x, 0.1 + (height - 1.1) * 0.35, z);
    fry.rotation.set(
      (((i * 19) % 10) - 5) * 0.032,
      (i * 0.4) % Math.PI,
      -x * 0.28 + (((i * 13) % 7) - 3) * 0.025
    );
    friesGroup.add(fry);
  }
  root.add(friesGroup);

  return root;
}

/* -------------------------------------------------------------------------- */
/* 5. ARTISAN BURGER GLB                                                      */
/* -------------------------------------------------------------------------- */
function createBurgerModel() {
  const root = new THREE.Group();
  root.name = 'cafex_burger_scene';

  const bunMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.68 });

  // Bottom Bun
  const bottomBunGroup = new THREE.Group();
  bottomBunGroup.name = 'layer_bottom_bun';
  bottomBunGroup.position.y = -0.38;
  const bBunGeo = new THREE.CylinderGeometry(0.84, 0.76, 0.24, 36);
  addVertexColors(bBunGeo, (pt, color) => {
    color.set(Math.abs(pt.y) > 0.09 ? '#F2D6AE' : '#C98443');
  });
  bottomBunGroup.add(new THREE.Mesh(bBunGeo, bunMat));
  root.add(bottomBunGroup);

  // Burger Sauce Layer
  const sauceGroup = new THREE.Group();
  sauceGroup.name = 'layer_sauce';
  sauceGroup.position.y = -0.24;
  sauceGroup.add(
    new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.78, 0.045, 28),
      new THREE.MeshPhysicalMaterial({ color: '#E38E54', roughness: 0.28, clearcoat: 0.45 })
    )
  );
  root.add(sauceGroup);

  // Crisp Lettuce Layer
  const lettuceGroup = new THREE.Group();
  lettuceGroup.name = 'layer_lettuce';
  lettuceGroup.position.y = -0.16;
  const lettuceGeo = new THREE.CylinderGeometry(0.92, 0.92, 0.05, 36, 1);
  const lp = lettuceGeo.attributes.position;
  for (let i = 0; i < lp.count; i++) {
    const x = lp.getX(i);
    const z = lp.getZ(i);
    const a = Math.atan2(z, x);
    lp.setY(i, lp.getY(i) + Math.sin(a * 9) * 0.045);
  }
  lettuceGeo.computeVertexNormals();
  lettuceGroup.add(
    new THREE.Mesh(
      lettuceGeo,
      new THREE.MeshStandardMaterial({ color: '#58983E', roughness: 0.55 })
    )
  );
  root.add(lettuceGroup);

  // Seared Patty Layer
  const pattyGroup = new THREE.Group();
  pattyGroup.name = 'layer_patty';
  pattyGroup.position.y = -0.02;
  const pattyGeo = new THREE.CylinderGeometry(0.84, 0.85, 0.22, 36, 3);
  const pp = pattyGeo.attributes.position;
  for (let i = 0; i < pp.count; i++) {
    const x = pp.getX(i);
    const y = pp.getY(i);
    const z = pp.getZ(i);
    const bump = Math.sin(x * 18) * Math.cos(z * 18) * 0.015;
    pp.setXYZ(i, x + bump, y + bump * 0.4, z + bump);
  }
  pattyGeo.computeVertexNormals();
  pattyGroup.add(
    new THREE.Mesh(
      pattyGeo,
      new THREE.MeshStandardMaterial({ color: '#4B2A1A', roughness: 0.84 })
    )
  );
  root.add(pattyGroup);

  // Melted Cheddar Layer
  const cheeseGroup = new THREE.Group();
  cheeseGroup.name = 'layer_cheese';
  cheeseGroup.position.y = 0.11;
  const cheeseGeo = new THREE.BoxGeometry(1.38, 0.045, 1.38, 12, 1, 12);
  const cp = cheeseGeo.attributes.position;
  for (let i = 0; i < cp.count; i++) {
    const x = cp.getX(i);
    const z = cp.getZ(i);
    const droop = Math.max(0, Math.abs(x) + Math.abs(z) - 1.05);
    cp.setY(i, cp.getY(i) - droop * 0.22);
  }
  cheeseGeo.computeVertexNormals();
  const cheeseMesh = new THREE.Mesh(
    cheeseGeo,
    new THREE.MeshStandardMaterial({ color: '#F4AE2B', roughness: 0.38 })
  );
  cheeseMesh.rotation.y = Math.PI / 4;
  cheeseGroup.add(cheeseMesh);
  root.add(cheeseGroup);

  // Tomato Slices Layer
  const tomatoGroup = new THREE.Group();
  tomatoGroup.name = 'layer_tomato';
  tomatoGroup.position.y = 0.19;
  const tomMat = new THREE.MeshPhysicalMaterial({
    color: '#CD3025',
    roughness: 0.22,
    clearcoat: 0.75,
  });
  for (const [tx, tz] of [
    [-0.28, -0.14],
    [0.26, 0.16],
  ]) {
    const tSlice = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 24), tomMat);
    tSlice.position.set(tx, 0, tz);
    tomatoGroup.add(tSlice);
  }
  root.add(tomatoGroup);

  // Top Brioche Bun + Sesame Seeds
  const topBunGroup = new THREE.Group();
  topBunGroup.name = 'layer_top_bun';
  topBunGroup.position.y = 0.25;
  const tBunGeo = new THREE.SphereGeometry(0.86, 36, 22, 0, Math.PI * 2, 0, Math.PI * 0.52);
  tBunGeo.scale(1, 0.58, 1);
  addVertexColors(tBunGeo, (pt, color) => {
    const crustTop = new THREE.Color('#C47735');
    const crustRim = new THREE.Color('#E3A663');
    color.copy(crustRim).lerp(crustTop, THREE.MathUtils.clamp(pt.y / 0.48, 0, 1));
  });
  topBunGroup.add(new THREE.Mesh(tBunGeo, bunMat));

  // Sesame Seeds
  const seedMat = new THREE.MeshStandardMaterial({ color: '#FAF0D9', roughness: 0.6 });
  for (let i = 0; i < 28; i++) {
    const phi = 0.22 + ((i * 17) % 10) * 0.08;
    const theta = i * 2.39996;
    const r = 0.855 * Math.sin(phi);
    const y = 0.855 * 0.58 * Math.cos(phi) + 0.008;
    const seed = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 5), seedMat);
    seed.scale.set(1.5, 0.45, 0.85);
    seed.position.set(r * Math.cos(theta), y, r * Math.sin(theta));
    seed.lookAt(r * Math.cos(theta) * 2, y * 2, r * Math.sin(theta) * 2);
    topBunGroup.add(seed);
  }
  root.add(topBunGroup);

  return root;
}

async function main() {
  await fs.mkdir(MODELS_DIR, { recursive: true });
  await exportGLB(createCoffeeModel(), 'coffee-cup.glb');
  await exportGLB(createMomosModel(), 'momos-plate.glb');
  await exportGLB(createSandwichModel(), 'club-sandwich.glb');
  await exportGLB(createFriesModel(), 'french-fries.glb');
  await exportGLB(createBurgerModel(), 'artisan-burger.glb');
  console.log('All CAFEX 3D GLB assets generated successfully.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
