import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9);
const r2 = v => Math.round(v * 100) / 100;
const fmt = (v, d = 2) => Number(v).toLocaleString('es-AR', { minimumFractionDigits: d, maximumFractionDigits: d });
const money = v => '$ ' + Number(v || 0).toLocaleString('es-AR', { maximumFractionDigits: 0 });
const DEG = Math.PI / 180;

/* ---------------- Catálogo ---------------- */
const WOOD = '#8a6a4f', DARK = '#2b2b2b', WHITE = '#f4f2ee', METAL = '#9aa0a6';
const CATALOG = [
 { g: 'Living', t: 'sofa', n: 'Sofá 3 cuerpos', w: 2.1, d: 0.9, h: 0.85, c: '#5b6b7a' },
 { g: 'Living', t: 'sofa2', n: 'Sofá 2 cuerpos', w: 1.6, d: 0.88, h: 0.85, c: '#7a6a5b' },
 { g: 'Living', t: 'armchair', n: 'Sillón', w: 0.85, d: 0.85, h: 0.85, c: '#b08a5a' },
 { g: 'Living', t: 'coffee', n: 'Mesa ratona', w: 1.1, d: 0.6, h: 0.42, c: '#a47b55' },
 { g: 'Living', t: 'tvstand', n: 'Mueble de TV', w: 1.6, d: 0.4, h: 0.5, c: '#e9e5de' },
 { g: 'Living', t: 'tv', n: 'Televisor 50"', w: 1.12, d: 0.08, h: 0.68, c: '#111111', y: 0.5 },
 { g: 'Living', t: 'shelf', n: 'Biblioteca', w: 0.8, d: 0.35, h: 1.8, c: '#c9a77c' },
 { g: 'Living', t: 'pouf', n: 'Puff', w: 0.5, d: 0.5, h: 0.42, c: '#c97b5b' },
 { g: 'Comedor', t: 'table', n: 'Mesa comedor', w: 1.4, d: 0.8, h: 0.75, c: '#a47b55' },
 { g: 'Comedor', t: 'tableR', n: 'Mesa redonda', w: 1.0, d: 1.0, h: 0.75, c: '#d8cbb8' },
 { g: 'Comedor', t: 'chair', n: 'Silla', w: 0.45, d: 0.5, h: 0.88, c: '#3c3c3c' },
 { g: 'Comedor', t: 'stool', n: 'Banqueta alta', w: 0.38, d: 0.38, h: 0.75, c: '#3c3c3c' },
 { g: 'Dormitorio', t: 'bed', n: 'Cama 2 plazas', w: 1.6, d: 2.0, h: 1.0, c: '#c9d3dc' },
 { g: 'Dormitorio', t: 'bed', n: 'Cama 1 plaza', w: 0.9, d: 1.9, h: 0.9, c: '#d9c9b6' },
 { g: 'Dormitorio', t: 'night', n: 'Mesa de luz', w: 0.45, d: 0.4, h: 0.55, c: '#e9e5de' },
 { g: 'Dormitorio', t: 'wardrobe', n: 'Placard', w: 1.8, d: 0.6, h: 2.2, c: '#e9e5de' },
 { g: 'Dormitorio', t: 'dresser', n: 'Cómoda', w: 1.0, d: 0.45, h: 0.8, c: '#c9a77c' },
 { g: 'Dormitorio', t: 'desk', n: 'Escritorio', w: 1.2, d: 0.6, h: 0.75, c: '#e9e5de' },
 { g: 'Dormitorio', t: 'chair', n: 'Silla de escritorio', w: 0.5, d: 0.5, h: 0.9, c: '#555555' },
 { g: 'Cocina', t: 'counter', n: 'Bajo mesada c/ pileta', w: 1.8, d: 0.6, h: 0.9, c: '#e9e5de' },
 { g: 'Cocina', t: 'upper', n: 'Alacena', w: 1.2, d: 0.35, h: 0.7, c: '#e9e5de', y: 1.45 },
 { g: 'Cocina', t: 'fridge', n: 'Heladera', w: 0.6, d: 0.65, h: 1.8, c: '#d6d9dc' },
 { g: 'Cocina', t: 'washer', n: 'Lavarropas', w: 0.6, d: 0.6, h: 0.85, c: '#f4f4f4' },
 { g: 'Baño', t: 'toilet', n: 'Inodoro', w: 0.4, d: 0.65, h: 0.78, c: '#ffffff' },
 { g: 'Baño', t: 'vanity', n: 'Vanitory', w: 0.6, d: 0.45, h: 0.85, c: '#c9a77c' },
 { g: 'Baño', t: 'shower', n: 'Ducha con mampara', w: 0.9, d: 0.9, h: 2.0, c: '#ffffff' },
 { g: 'Baño', t: 'mirror', n: 'Espejo', w: 0.6, d: 0.03, h: 0.8, c: '#cfd8dc', y: 1.1 },
 { g: 'Deco', t: 'rug', n: 'Alfombra', w: 2.0, d: 1.4, h: 0.012, c: '#cdb79e' },
 { g: 'Deco', t: 'plant', n: 'Planta', w: 0.5, d: 0.5, h: 1.2, c: '#4f7d4a' },
 { g: 'Deco', t: 'lamp', n: 'Lámpara de pie', w: 0.4, d: 0.4, h: 1.6, c: '#f3e3c3' },
 { g: 'Deco', t: 'lampS', n: 'Velador', w: 0.25, d: 0.25, h: 0.45, c: '#f3e3c3', y: 0.55 },
 { g: 'Deco', t: 'art', n: 'Cuadro', w: 0.8, d: 0.03, h: 0.6, c: '#c8371e', y: 1.3 },
 { g: 'Deco', t: 'curtain', n: 'Cortina', w: 1.8, d: 0.08, h: 2.3, c: '#e8e1d4' },
 { g: 'Deco', t: 'ac', n: 'Aire acondicionado', w: 0.85, d: 0.22, h: 0.29, c: '#ffffff', y: 2.15 },
 { g: 'Deco', t: 'box', n: 'Caja genérica', w: 0.6, d: 0.6, h: 0.6, c: '#b9b2a7' },
];
const NOCOLLIDE = new Set(['rug', 'curtain']);
const FLOORS = { madera: 'Madera', porcelanato: 'Porcelanato', ceramico: 'Cerámico chico', cemento: 'Cemento alisado', alfombra: 'Alfombra' };
const COLORS = ['#f4f2ee', '#e9e5de', '#c9a77c', '#a47b55', '#6b4f3a', '#2b2b2b', '#5b6b7a', '#38506b', '#7d8f6b', '#4f7d4a', '#c97b5b', '#c8371e', '#d9b44a', '#cdb79e'];
const WALLCOLORS = ['#f5f3ef', '#ece6dc', '#e3e8ea', '#dfe6dc', '#f1e1d6', '#d9d4cc', '#c7d3dd'];

/* ---------------- Estado ---------------- */
const it = (t, n, x, z, rot, extra = {}) => {
 const c = CATALOG.find(k => k.t === t && (!extra.n || k.n === extra.n)) || CATALOG.find(k => k.t === t);
 return { id: uid(), type: t, name: extra.n || c.n, x, z, rot, w: c.w, d: c.d, h: c.h, y: c.y || 0, color: c.c, price: 0, note: '', ...extra };
};
function sample() {
 return {
  wallH: 2.6, wallT: 0.15, wallColor: '#f5f3ef',
  rooms: [
   { id: uid(), name: 'Living comedor', x: 0, z: 0, w: 5, d: 4.4, floor: 'madera' },
   { id: uid(), name: 'Dormitorio', x: 5, z: 0, w: 3.4, d: 3.8, floor: 'madera' },
   { id: uid(), name: 'Cocina', x: 0, z: 4.4, w: 2.6, d: 2.4, floor: 'porcelanato' },
   { id: uid(), name: 'Hall', x: 2.6, z: 4.4, w: 2.4, d: 2.4, floor: 'porcelanato' },
   { id: uid(), name: 'Baño', x: 5, z: 3.8, w: 2.2, d: 2.2, floor: 'ceramico' },
  ],
  openings: [
   { id: uid(), type: 'ventana', axis: 'x', x: 2.5, z: 0, w: 2.4, sill: 0, head: 2.2, swing: 0 },
   { id: uid(), type: 'ventana', axis: 'x', x: 6.7, z: 0, w: 1.6, sill: 0.9, head: 2.1, swing: 0 },
   { id: uid(), type: 'ventana', axis: 'z', x: 0, z: 5.6, w: 1.0, sill: 1.0, head: 2.1, swing: 0 },
   { id: uid(), type: 'ventana', axis: 'z', x: 7.2, z: 4.9, w: 0.6, sill: 1.5, head: 2.1, swing: 0 },
   { id: uid(), type: 'puerta', axis: 'z', x: 5, z: 3.2, w: 0.8, sill: 0, head: 2.05, swing: 3 },
   { id: uid(), type: 'puerta', axis: 'z', x: 5, z: 5.2, w: 0.7, sill: 0, head: 2.05, swing: 2 },
   { id: uid(), type: 'puerta', axis: 'x', x: 3.8, z: 6.8, w: 0.9, sill: 0, head: 2.05, swing: 0 },
   { id: uid(), type: 'paso', axis: 'x', x: 1.3, z: 4.4, w: 1.6, sill: 0, head: 2.1, swing: 0 },
   { id: uid(), type: 'paso', axis: 'x', x: 3.8, z: 4.4, w: 0.9, sill: 0, head: 2.1, swing: 0 },
  ],
  items: [
   it('rug', 0, 1.5, 1.6, 90),
   it('sofa', 0, 0.53, 1.6, 270),
   it('coffee', 0, 1.6, 1.6, 90),
   it('tvstand', 0, 4.72, 1.6, 90),
   it('tv', 0, 4.75, 1.6, 90),
   it('table', 0, 2.6, 3.3, 0),
   it('chair', 0, 2.25, 2.72, 0), it('chair', 0, 2.95, 2.72, 0),
   it('chair', 0, 2.25, 3.88, 180), it('chair', 0, 2.95, 3.88, 180),
   it('plant', 0, 4.6, 0.45, 0),
   it('bed', 0, 7.32, 1.9, 90, { n: 'Cama 2 plazas' }),
   it('night', 0, 8.12, 0.85, 90), it('night', 0, 8.12, 2.95, 90),
   it('wardrobe', 0, 5.38, 1.1, 270),
   it('counter', 0, 1.0, 6.42, 180),
   it('upper', 0, 1.0, 6.55, 180),
   it('fridge', 0, 2.17, 6.4, 180),
   it('shower', 0, 6.67, 5.47, 0),
   it('toilet', 0, 6.55, 4.21, 0),
   it('vanity', 0, 5.75, 4.1, 0),
  ],
 };
}
function emptyFlat() {
 return { wallH: 2.6, wallT: 0.15, wallColor: '#f5f3ef', rooms: [{ id: uid(), name: 'Ambiente', x: 0, z: 0, w: 7, d: 7, floor: 'madera' }], openings: [{ id: uid(), type: 'puerta', axis: 'x', x: 3.5, z: 7, w: 0.9, sill: 0, head: 2.05, swing: 0 }], items: [] };
}

const KEY = 'plano3d.v1';
let store;
try { store = JSON.parse(localStorage.getItem(KEY)); } catch (e) { store = null; }
if (!store || !store.layouts || !Object.keys(store.layouts).length) store = { current: 'Distribución 1', layouts: { 'Distribución 1': sample() }, opts: {} };
store.opts = { low: true, snap: true, labels: true, ...(store.opts || {}) };
const hot = window.claude?.hot?.data;
if (hot?.store) store = hot.store;
let S = store.layouts[store.current];
const O = store.opts;
function persist() { store.layouts[store.current] = S; try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { } }
window.claude?.hot?.snapshot?.(() => ({ store }));

let hist = [JSON.stringify(S)], hpos = 0;
function commit() {
 const s = JSON.stringify(S);
 if (s === hist[hpos]) return;
 hist = hist.slice(0, hpos + 1); hist.push(s); if (hist.length > 120) hist.shift(); hpos = hist.length - 1;
 persist();
}
function resetHist() { hist = [JSON.stringify(S)]; hpos = 0; }
function undo(dir) {
 const p = hpos + dir; if (p < 0 || p >= hist.length) return;
 hpos = p; S = JSON.parse(hist[p]); persist();
 if (sel && !findSel()) sel = null;
 rebuildAll(); renderPanels();
}

/* ---------------- Three ---------------- */
const stage = $('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
stage.prepend(renderer.domElement);

const scene = new THREE.Scene();
const persp = new THREE.PerspectiveCamera(50, 1, 0.05, 200);
const walkCam = new THREE.PerspectiveCamera(72, 1, 0.05, 200);
const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
ortho.up.set(0, 0, -1);

scene.add(new THREE.HemisphereLight(0xffffff, 0xb8a990, 1.1), new THREE.AmbientLight(0xffffff, 0.35));
const sun = new THREE.DirectionalLight(0xfff4e6, 1.6);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
scene.add(sun, sun.target);

const world = new THREE.Group(); scene.add(world);
const roomsG = new THREE.Group(), wallsG = new THREE.Group(), itemsG = new THREE.Group(), planG = new THREE.Group(), selG = new THREE.Group();
world.add(roomsG, wallsG, itemsG, planG, selG);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0xd9d5cd, roughness: 1 }));
ground.rotation.x = -Math.PI / 2; ground.position.y = -0.01; ground.receiveShadow = true; scene.add(ground);
const grid = new THREE.GridHelper(60, 120, 0xc9c3b9, 0xdcd7cf); grid.position.y = -0.005; scene.add(grid);

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 28);
const SPH = new THREE.IcosahedronGeometry(0.5, 2);
const mats = new Map();
function mat(c, o = {}) {
 const k = c + JSON.stringify(o);
 if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.75, metalness: o.m ?? 0, transparent: o.op != null, opacity: o.op ?? 1, emissive: o.e || 0x000000, emissiveIntensity: o.ei ?? 0 }));
 return mats.get(k);
}
function shade(c, f) { const col = new THREE.Color(c); col.offsetHSL(0, 0, f); return '#' + col.getHexString(); }

/* ---------------- Constructores de muebles ---------------- */
function mk(g, geo, c, sx, sy, sz, x, y, z, o) {
 const m = new THREE.Mesh(geo, mat(c, o)); m.scale.set(sx, sy, sz); m.position.set(x, y + (geo === SPH ? 0 : sy / 2), z);
 m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
}
const B = (g, w, h, d, c, x = 0, y = 0, z = 0, o) => mk(g, BOX, c, w, h, d, x, y, z, o);
const C = (g, r, h, c, x = 0, y = 0, z = 0, o) => mk(g, CYL, c, r * 2, h, r * 2, x, y, z, o);
function legs(g, w, d, h, t, c, inset = 0.03) {
 for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(g, t, h, t, c, sx * (w / 2 - inset - t / 2), 0, sz * (d / 2 - inset - t / 2));
}
function seams(g, w, h, d, n, c, y0 = 0) {
 for (let i = 1; i < n; i++) B(g, 0.008, h - 0.04, 0.006, c, -w / 2 + w * i / n, y0 + 0.02, d / 2);
}
function sofa(g, w, d, h, c) {
 const arm = 0.18, seatH = 0.42, n = w > 1.8 ? 3 : w > 1.1 ? 2 : 1;
 B(g, w, 0.08, d - 0.04, DARK, 0, 0, 0);
 B(g, w, seatH - 0.12, d, c, 0, 0.06, 0);
 B(g, w, h - 0.06, 0.2, c, 0, 0.06, -d / 2 + 0.1);
 B(g, arm, 0.62 - 0.06, d, c, -w / 2 + arm / 2, 0.06, 0); B(g, arm, 0.56, d, c, w / 2 - arm / 2, 0.06, 0);
 const cw = (w - arm * 2) / n;
 for (let i = 0; i < n; i++) {
  B(g, cw - 0.02, 0.13, d - 0.24, shade(c, 0.04), -w / 2 + arm + cw * (i + 0.5), seatH - 0.06, 0.1);
  B(g, cw - 0.04, h - seatH - 0.05, 0.14, shade(c, 0.06), -w / 2 + arm + cw * (i + 0.5), seatH + 0.05, -d / 2 + 0.25);
 }
}
const BUILD = {
 sofa, sofa2: sofa, armchair: sofa,
 coffee(g, w, d, h, c) { B(g, w, 0.04, d, c, 0, h - 0.04); B(g, w - 0.1, 0.02, d - 0.1, c, 0, 0.12); legs(g, w, d, h - 0.04, 0.04, DARK); },
 table(g, w, d, h, c) { B(g, w, 0.04, d, c, 0, h - 0.04); legs(g, w, d, h - 0.04, 0.05, shade(c, -0.12), 0.06); },
 tableR(g, w, d, h, c) { C(g, Math.min(w, d) / 2, 0.035, c, 0, h - 0.035); C(g, 0.04, h - 0.035, DARK); C(g, 0.25, 0.03, DARK); },
 desk(g, w, d, h, c) { B(g, w, 0.03, d, c, 0, h - 0.03); B(g, 0.02, h - 0.03, d, c, -w / 2 + 0.01); B(g, 0.02, h - 0.03, d, c, w / 2 - 0.01); B(g, 0.4, 0.14, d - 0.04, shade(c, -0.05), w / 2 - 0.22, h - 0.18); B(g, w - 0.04, 0.3, 0.015, c, 0, h - 0.33, -d / 2 + 0.02); },
 chair(g, w, d, h, c) { const s = 0.45; B(g, w, 0.04, d * 0.9, c, 0, s - 0.04, 0.02); legs(g, w, d * 0.9, s - 0.04, 0.03, DARK, 0.02); B(g, w, h - s, 0.03, c, 0, s, -d / 2 + 0.04); },
 stool(g, w, d, h, c) { C(g, w / 2, 0.04, c, 0, h - 0.04); legs(g, w * 0.8, d * 0.8, h - 0.04, 0.025, DARK, 0.02); B(g, w * 0.7, 0.02, 0.02, DARK, 0, h * 0.3, 0); },
 pouf(g, w, d, h, c) { C(g, Math.min(w, d) / 2, h, c); },
 tvstand(g, w, d, h, c) { B(g, w, h - 0.06, d, c, 0, 0.06); legs(g, w, d, 0.06, 0.03, DARK); seams(g, w, h - 0.06, d, 3, shade(c, -0.25), 0.06); },
 tv(g, w, d, h, c) { B(g, 0.3, 0.015, 0.2, DARK); B(g, 0.05, 0.06, 0.04, DARK); B(g, w, h, d * 0.5, c, 0, 0.06); B(g, w - 0.03, h - 0.03, 0.005, '#1c2a3a', 0, 0.075, d * 0.25, { r: 0.2, m: 0.3 }); },
 shelf(g, w, d, h, c) {
  B(g, 0.02, h, d, c, -w / 2 + 0.01); B(g, 0.02, h, d, c, w / 2 - 0.01); B(g, w, h, 0.01, shade(c, -0.08), 0, 0, -d / 2 + 0.005);
  const n = Math.max(2, Math.round(h / 0.36)), pal = ['#c8371e', '#38506b', '#d9b44a', '#7d8f6b', '#e9e5de', '#5b4a3c'];
  for (let i = 0; i <= n; i++) {
   const y = i * (h - 0.02) / n; B(g, w - 0.04, 0.02, d, c, 0, y);
   if (i < n && i % 2 === 0) { let x = -w / 2 + 0.04; let k = i; while (x < w / 2 - 0.2) { const bw = 0.03 + (k * 7 % 5) * 0.008, bh = 0.18 + (k * 3 % 4) * 0.025; B(g, bw, bh, d * 0.75, pal[k % pal.length], x + bw / 2, y + 0.02, 0); x += bw + 0.003; k++; } }
  }
 },
 bed(g, w, d, h, c) {
  B(g, w, 0.28, d, WOOD, 0, 0.05); legs(g, w, d, 0.05, 0.05, DARK, 0.04);
  B(g, w - 0.04, 0.22, d - 0.1, WHITE, 0, 0.33, 0.05);
  B(g, w - 0.02, 0.06, d * 0.62, c, 0, 0.53, d * 0.19 + 0.04);
  B(g, 0.02, 0.24, d * 0.62, c, -w / 2 + 0.01, 0.33, d * 0.19 + 0.04); B(g, 0.02, 0.24, d * 0.62, c, w / 2 - 0.01, 0.33, d * 0.19 + 0.04);
  B(g, w + 0.04, h, 0.07, WOOD, 0, 0, -d / 2 + 0.035);
  const np = w > 1.2 ? 2 : 1, pw = (w - 0.2) / np;
  for (let i = 0; i < np; i++) B(g, pw - 0.06, 0.12, 0.38, '#ffffff', -w / 2 + 0.1 + pw * (i + 0.5), 0.55, -d / 2 + 0.3);
 },
 night(g, w, d, h, c) { B(g, w, h - 0.05, d, c, 0, 0.05); legs(g, w, d, 0.05, 0.03, DARK); B(g, w - 0.04, 0.006, 0.004, shade(c, -0.3), 0, h * 0.55, d / 2); B(g, 0.08, 0.015, 0.02, METAL, 0, h * 0.72, d / 2 + 0.01, { m: 0.6, r: 0.3 }); },
 dresser(g, w, d, h, c) { B(g, w, h - 0.06, d, c, 0, 0.06); legs(g, w, d, 0.06, 0.03, DARK); for (let i = 1; i < 4; i++) B(g, w - 0.04, 0.006, 0.004, shade(c, -0.3), 0, 0.06 + (h - 0.06) * i / 4, d / 2); for (let i = 0; i < 4; i++) B(g, 0.12, 0.015, 0.02, METAL, 0, 0.06 + (h - 0.06) * (i + 0.5) / 4, d / 2 + 0.01, { m: 0.6, r: 0.3 }); },
 wardrobe(g, w, d, h, c) { const n = Math.max(2, Math.round(w / 0.5)); B(g, w, h, d, c); seams(g, w, h, d, n, shade(c, -0.25)); for (let i = 0; i < n; i++) { const x = -w / 2 + w * (i + 0.5) / n + (i % 2 ? -1 : 1) * (w / n / 2 - 0.05); B(g, 0.015, 0.3, 0.02, METAL, x, h * 0.45, d / 2 + 0.01, { m: 0.6, r: 0.3 }); } },
 counter(g, w, d, h, c) {
  B(g, w, 0.1, d - 0.06, DARK, 0, 0, -0.03); B(g, w, h - 0.14, d - 0.03, c, 0, 0.1, -0.015); seams(g, w, h - 0.14, d - 0.03, Math.max(1, Math.round(w / 0.6)), shade(c, -0.25), 0.1);
  B(g, w, 0.04, d, '#5f5a55', 0, h - 0.04, 0, { r: 0.4 });
  B(g, 0.5, 0.005, 0.38, '#b9bec3', w / 2 - 0.4, h, 0, { m: 0.7, r: 0.25 }); C(g, 0.015, 0.25, METAL, w / 2 - 0.4, h, -d / 2 + 0.06, { m: 0.7, r: 0.3 });
  if (w > 1.2) { B(g, 0.58, 0.008, 0.5, '#111111', -w / 2 + 0.45, h, 0, { r: 0.2 }); for (const [a, b] of [[-0.13, -0.11], [0.13, -0.11], [-0.13, 0.11], [0.13, 0.11]]) C(g, 0.08, 0.012, '#333333', -w / 2 + 0.45 + a, h, b); }
 },
 upper(g, w, d, h, c) { B(g, w, h, d, c); seams(g, w, h, d, Math.max(1, Math.round(w / 0.6)), shade(c, -0.25)); },
 fridge(g, w, d, h, c) { B(g, w, h, d, c, 0, 0, 0, { m: 0.3, r: 0.35 }); B(g, w - 0.02, 0.008, 0.004, '#7b8086', 0, h * 0.62, d / 2); B(g, 0.02, 0.35, 0.03, METAL, w / 2 - 0.06, h * 0.68, d / 2 + 0.015, { m: 0.6, r: 0.3 }); B(g, 0.02, 0.25, 0.03, METAL, w / 2 - 0.06, h * 0.36, d / 2 + 0.015, { m: 0.6, r: 0.3 }); },
 washer(g, w, d, h, c) { B(g, w, h, d, c); const m = C(g, w * 0.3, 0.03, '#2d3a46', 0, 0, 0, { r: 0.2, m: 0.3 }); m.rotation.x = Math.PI / 2; m.position.set(0, h * 0.45, d / 2); B(g, w - 0.04, 0.1, 0.005, '#d8dadc', 0, h - 0.14, d / 2); },
 toilet(g, w, d, h, c) { C(g, 0.13, 0.38, c, 0, 0, 0.05); C(g, w / 2 - 0.01, 0.06, c, 0, 0.36, 0.07); B(g, w, h - 0.38, 0.18, c, 0, 0.38, -d / 2 + 0.09); },
 vanity(g, w, d, h, c) { B(g, w, h - 0.14, d - 0.02, c, 0, 0.1, -0.01); B(g, w, 0.04, d, '#ffffff', 0, h - 0.04); B(g, w * 0.6, 0.03, d * 0.55, '#e6eaee', 0, h - 0.04, 0.02); C(g, 0.012, 0.2, METAL, 0, h, -d / 2 + 0.05, { m: 0.7, r: 0.3 }); },
 shower(g, w, d, h, c) {
  B(g, w, 0.05, d, c); const gl = { op: 0.25, r: 0.05 };
  B(g, w, h - 0.05, 0.01, '#bfe3ef', 0, 0.05, d / 2 - 0.01, gl); B(g, 0.01, h - 0.05, d, '#bfe3ef', -w / 2 + 0.01, 0.05, 0, gl);
  B(g, 0.02, 0.02, 0.3, METAL, w / 2 - 0.2, h - 0.15, -d / 2 + 0.15, { m: 0.7 }); C(g, 0.08, 0.02, METAL, w / 2 - 0.2, h - 0.17, -d / 2 + 0.28, { m: 0.7 });
 },
 mirror(g, w, d, h, c) { B(g, w, h, d, '#555555'); B(g, w - 0.03, h - 0.03, 0.005, c, 0, 0.015, d / 2, { m: 0.9, r: 0.05 }); },
 rug(g, w, d, h, c) { B(g, w, h, d, c, 0, 0, 0, { r: 1 }); B(g, w - 0.2, h + 0.001, d - 0.2, shade(c, -0.08), 0, 0, 0, { r: 1 }); },
 plant(g, w, d, h, c) {
  const r = Math.min(w, d) / 2; C(g, r * 0.6, h * 0.28, '#b6684a'); C(g, 0.01, h * 0.3, '#5b4a3c', 0, h * 0.28);
  [[0, 0.62, 0, 1], [0.35, 0.72, 0.2, 0.75], [-0.3, 0.8, -0.15, 0.8], [0.05, 0.9, -0.3, 0.7]].forEach(([a, b, e, s], i) => mk(g, SPH, i % 2 ? shade(c, 0.06) : c, r * 1.4 * s, h * 0.42 * s, r * 1.4 * s, a * r, h * b, e * r));
 },
 lamp(g, w, d, h, c) { C(g, w * 0.4, 0.03, DARK); C(g, 0.012, h - 0.3, DARK, 0, 0.03); const s = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.3, w * 0.5, 0.32, 28, 1, true), mat(c, { e: 0xffd9a0, ei: 0.6 })); s.material.side = THREE.DoubleSide; s.position.y = h - 0.16; g.add(s); },
 lampS(g, w, d, h, c) { C(g, w * 0.3, 0.2, '#d0c6b8'); const s = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.35, w * 0.5, h - 0.2, 24, 1, true), mat(c, { e: 0xffd9a0, ei: 0.6 })); s.material.side = THREE.DoubleSide; s.position.y = 0.2 + (h - 0.2) / 2; g.add(s); },
 art(g, w, d, h, c) { B(g, w, h, d, '#2b2b2b'); B(g, w - 0.08, h - 0.08, 0.004, '#f4f2ee', 0, 0.04, d / 2); B(g, (w - 0.08) * 0.5, (h - 0.08) * 0.55, 0.005, c, -w * 0.08, 0.1, d / 2 + 0.001); B(g, (w - 0.08) * 0.25, (h - 0.08) * 0.3, 0.006, '#38506b', w * 0.2, 0.22, d / 2 + 0.002); },
 curtain(g, w, d, h, c) { C(g, 0.012, w + 0.1, METAL, 0, 0, 0, { m: 0.6 }).rotation.z = Math.PI / 2; g.children.at(-1).position.y = h; const n = Math.max(4, Math.round(w / 0.12)); for (let i = 0; i < n; i++) B(g, w / n * 1.05, h - 0.05, d * (i % 2 ? 0.5 : 1), c, -w / 2 + w * (i + 0.5) / n, 0, 0, { r: 1 }); },
 ac(g, w, d, h, c) { B(g, w, h, d, c); B(g, w - 0.06, 0.03, 0.01, '#d4d4d4', 0, 0.04, d / 2); },
 box(g, w, d, h, c) { B(g, w, h, d, c); },
};
function buildItem(o) {
 const g = new THREE.Group();
 (BUILD[o.type] || BUILD.box)(g, o.w, o.d, o.h, o.color);
 g.position.set(o.x, o.y || 0, o.z); g.rotation.y = -o.rot * DEG;
 g.userData.id = o.id; g.traverse(m => m.userData.item = o.id);
 return g;
}

/* ---------------- Pisos (texturas procedurales) ---------------- */
const texCache = {};
function floorTex(kind) {
 if (texCache[kind]) return texCache[kind];
 const cv = document.createElement('canvas'), N = 512; cv.width = cv.height = N; const x = cv.getContext('2d');
 let size = 1;
 const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);
 if (kind === 'madera') {
  size = 1.2; const pw = N / 8;
  for (let i = 0; i < 8; i++) {
   let y = 0; const off = rnd() * N;
   for (let k = -1; k < 3; k++) {
    const len = N * 0.55 + rnd() * N * 0.3, l = 52 + rnd() * 10;
    x.fillStyle = `hsl(30 ${38 + rnd() * 10}% ${l}%)`; x.fillRect(i * pw, (off + k * len) % N, pw, len);
    if ((off + k * len) % N + len > N) x.fillRect(i * pw, (off + k * len) % N - N, pw, len);
    x.fillStyle = 'rgba(60,35,15,.35)'; x.fillRect(i * pw, (off + k * len) % N, pw, 2);
   }
   for (let s = 0; s < 40; s++) { x.fillStyle = `rgba(70,40,20,${0.04 + rnd() * 0.05})`; x.fillRect(i * pw + rnd() * pw, 0, 1 + rnd() * 2, N); }
   x.fillStyle = 'rgba(60,35,15,.45)'; x.fillRect(i * pw, 0, 2, N);
  }
 } else if (kind === 'porcelanato' || kind === 'ceramico') {
  size = kind === 'porcelanato' ? 1.2 : 0.6; const n = 2 + (kind === 'ceramico');
  x.fillStyle = kind === 'porcelanato' ? '#dedad3' : '#eef1f2'; x.fillRect(0, 0, N, N);
  for (let s = 0; s < 3000; s++) { x.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '120,110,100'},.05)`; x.fillRect(rnd() * N, rnd() * N, 3, 3); }
  x.strokeStyle = kind === 'porcelanato' ? '#b9b3a8' : '#c3cacc'; x.lineWidth = 4;
  for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * N / n, 0); x.lineTo(i * N / n, N); x.moveTo(0, i * N / n); x.lineTo(N, i * N / n); x.stroke(); }
 } else if (kind === 'cemento') {
  size = 2; x.fillStyle = '#b8b5b0'; x.fillRect(0, 0, N, N);
  for (let s = 0; s < 6000; s++) { x.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '60,60,60'},${rnd() * 0.06})`; const r = rnd() * 14; x.beginPath(); x.arc(rnd() * N, rnd() * N, r, 0, 7); x.fill(); }
 } else {
  size = 0.5; x.fillStyle = '#cbbfae'; x.fillRect(0, 0, N, N);
  for (let s = 0; s < 20000; s++) { x.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '90,70,50'},.08)`; x.fillRect(rnd() * N, rnd() * N, 2, 2); }
 }
 const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
 return texCache[kind] = { t, size };
}

/* ---------------- Paredes ---------------- */
let SEGS = [], PIECES = [];
function computeSegs() {
 const L = new Map(), k = v => Math.round(v * 1000) / 1000;
 const add = (axis, c, a, b) => { const key = axis + k(c); if (!L.has(key)) L.set(key, { axis, c: k(c), iv: [] }); L.get(key).iv.push([Math.min(a, b), Math.max(a, b)]); };
 for (const r of S.rooms) { add('x', r.z, r.x, r.x + r.w); add('x', r.z + r.d, r.x, r.x + r.w); add('z', r.x, r.z, r.z + r.d); add('z', r.x + r.w, r.z, r.z + r.d); }
 const out = [];
 for (const { axis, c, iv } of L.values()) {
  iv.sort((p, q) => p[0] - q[0]); let cur = [...iv[0]];
  for (const p of iv.slice(1)) { if (p[0] <= cur[1] + 1e-3) cur[1] = Math.max(cur[1], p[1]); else { out.push({ axis, c, a: cur[0], b: cur[1] }); cur = [...p]; } }
  out.push({ axis, c, a: cur[0], b: cur[1] });
 }
 return out;
}
const along = o => o.axis === 'x' ? o.x : o.z, across = o => o.axis === 'x' ? o.z : o.x;
function segOf(o) { return SEGS.find(s => s.axis === o.axis && Math.abs(s.c - across(o)) < 0.02 && along(o) - o.w / 2 >= s.a - 0.01 && along(o) + o.w / 2 <= s.b + 0.01); }
function wpt(axis, u, n) { return axis === 'x' ? [u, n] : [n, u]; }
function piece(seg, u0, u1, y0, y1, color) {
 if (u1 - u0 < 0.002 || y1 - y0 < 0.002) return;
 const t = S.wallT, [cx, cz] = wpt(seg.axis, (u0 + u1) / 2, seg.c);
 const m = new THREE.Mesh(BOX, wallMat); m.scale.set(seg.axis === 'x' ? u1 - u0 : t, y1 - y0, seg.axis === 'x' ? t : u1 - u0);
 m.position.set(cx, (y0 + y1) / 2, cz); m.castShadow = m.receiveShadow = true; m.userData.wall = true; wallsG.add(m);
 const hx = seg.axis === 'x' ? (u1 - u0) / 2 : t / 2, hz = seg.axis === 'x' ? t / 2 : (u1 - u0) / 2;
 PIECES.push({ x0: cx - hx, x1: cx + hx, z0: cz - hz, z1: cz + hz, y0, y1 });
}
const wallMat = new THREE.MeshStandardMaterial({ roughness: 0.9 });
const wallMatPlan = new THREE.MeshBasicMaterial({ color: 0x2b2a28 });
function buildWalls() {
 clear(wallsG); PIECES = []; SEGS = computeSegs();
 wallMat.color.set(S.wallColor);
 const H = mode === '3d' && O.low ? Math.min(1.05, S.wallH) : S.wallH, t = S.wallT;
 for (const s of SEGS) {
  const ops = S.openings.filter(o => segOf(o) === s).sort((p, q) => along(p) - along(q));
  let u = s.a - t / 2;
  for (const o of ops) {
   const a = Math.max(s.a, along(o) - o.w / 2), b = Math.min(s.b, along(o) + o.w / 2);
   piece(s, u, a, 0, H);
   if (mode !== 'plan') { piece(s, a, b, 0, Math.min(H, o.sill)); piece(s, a, b, Math.min(H, o.head), H); }
   addOpening(o, s, H);
   u = b;
  }
  piece(s, u, s.b + t / 2, 0, H);
 }
 for (const o of S.openings) if (!segOf(o)) addOpening(o, null, H);
 if (mode === 'walk') for (const r of S.rooms) { const c = new THREE.Mesh(new THREE.PlaneGeometry(r.w, r.d), mat('#fbfaf7', { r: 1 })); c.rotation.x = Math.PI / 2; c.position.set(r.x + r.w / 2, S.wallH, r.z + r.d / 2); wallsG.add(c); }
 wallsG.traverse(m => { if (m.isMesh && m.userData.wall) m.material = mode === 'plan' ? wallMatPlan : wallMat; });
}
function addOpening(o, seg, H) {
 const g = new THREE.Group(); g.userData.opening = o.id; wallsG.add(g);
 const t = S.wallT, ax = o.axis === 'x', u = along(o), n = across(o), w = o.w;
 const put = (lu, ln, y, su, sy, sn, c, op) => { const m = new THREE.Mesh(BOX, mat(c, op)); m.scale.set(ax ? su : sn, sy, ax ? sn : su); const [px, pz] = wpt(o.axis, u + lu, n + ln); m.position.set(px, y + sy / 2, pz); m.castShadow = !op?.op; g.add(m); return m; };
 if (!seg) { put(0, 0, 0, w, 0.05, t + 0.06, '#c8371e'); }
 else if (o.type === 'ventana') {
  const hh = Math.min(H, o.head) - o.sill; if (hh > 0.02) {
   put(0, 0, o.sill, w, hh, 0.012, '#bfe3ef', { op: 0.3, r: 0.05 });
   for (const s of [-1, 1]) put(s * (w / 2 - 0.025), 0, o.sill, 0.05, hh, 0.07, '#fafafa');
   put(0, 0, o.sill, w, 0.05, 0.07, '#fafafa'); if (o.head <= H) put(0, 0, o.head - 0.05, w, 0.05, 0.07, '#fafafa');
   if (o.sill > 0.05) put(0, 0, o.sill - 0.03, w + 0.06, 0.03, t + 0.06, '#d8d2c8');
  }
 } else if (o.type === 'puerta') {
  const side = o.swing & 1 ? 1 : -1, dir = o.swing & 2 ? 1 : -1, hh = Math.min(H, o.head);
  for (const s of [-1, 1]) put(s * (w / 2 - 0.02), 0, 0, 0.04, hh, t + 0.03, '#fafafa');
  if (o.head <= H) put(0, 0, o.head - 0.04, w, 0.04, t + 0.03, '#fafafa');
  const L = w - 0.06;
  put(side * (w / 2 - 0.05), dir * (L / 2 + t / 2), 0, 0.04, hh - 0.05, L, '#e3dccf');
  if (mode === 'plan') {
   const pts = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI / 2; const [px, pz] = wpt(o.axis, u + side * (w / 2 - 0.05) - side * L * Math.cos(a), n + dir * (t / 2 + L * Math.sin(a))); pts.push(new THREE.Vector3(px, S.wallH + 0.02, pz)); }
   g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x8a847a })));
  }
 }
 // zona de clic
 const hit = put(0, 0, 0, Math.max(w, 0.2), S.wallH + 0.05, t + 0.12, '#000', { op: 0 }); hit.userData.hit = true; hit.material.depthWrite = false;
 g.traverse(m => m.userData.opening = o.id);
}
function clear(g) { while (g.children.length) { const c = g.children.pop(); c.traverse(m => { if (m.geometry && m.geometry !== BOX && m.geometry !== CYL && m.geometry !== SPH) m.geometry.dispose(); }); } }

/* ---------------- Ambientes ---------------- */
function buildRooms() {
 clear(roomsG);
 for (const r of S.rooms) {
  const { t: tex, size } = floorTex(r.floor);
  const tt = tex.clone(); tt.needsUpdate = true; tt.repeat.set(r.w / size, r.d / size);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(r.w, r.d), new THREE.MeshStandardMaterial({ map: tt, roughness: r.floor === 'porcelanato' ? 0.45 : 0.8 }));
  m.rotation.x = -Math.PI / 2; m.position.set(r.x + r.w / 2, 0.001, r.z + r.d / 2); m.receiveShadow = true; m.userData.room = r.id; roomsG.add(m);
 }
}
function bounds() {
 if (!S.rooms.length) return { x0: 0, z0: 0, x1: 6, z1: 6 };
 return { x0: Math.min(...S.rooms.map(r => r.x)), z0: Math.min(...S.rooms.map(r => r.z)), x1: Math.max(...S.rooms.map(r => r.x + r.w)), z1: Math.max(...S.rooms.map(r => r.z + r.d)) };
}

/* ---------------- Colisiones ---------------- */
function corners(o) {
 const a = -o.rot * DEG, c = Math.cos(a), s = Math.sin(a);
 return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => { const lx = i * o.w / 2, lz = j * o.d / 2; return [o.x + lx * c + lz * s, o.z - lx * s + lz * c]; });
}
function sat(P, Q) {
 for (const poly of [P, Q]) for (let i = 0; i < poly.length; i++) {
  const [x1, z1] = poly[i], [x2, z2] = poly[(i + 1) % poly.length], nx = z1 - z2, nz = x2 - x1;
  const pr = p => p.map(([x, z]) => x * nx + z * nz);
  const a = pr(P), b = pr(Q);
  if (Math.max(...a) <= Math.min(...b) + 1e-4 || Math.max(...b) <= Math.min(...a) + 1e-4) return false;
 }
 return true;
}
function problems(o) {
 const out = []; if (NOCOLLIDE.has(o.type)) return out;
 const P = corners(o), y0 = o.y || 0, y1 = y0 + o.h;
 for (const q of S.items) if (q !== o && !NOCOLLIDE.has(q.type) && y0 < (q.y || 0) + q.h - 0.005 && (q.y || 0) < y1 - 0.005 && sat(P, corners(q))) out.push(q.name);
 const wall = PIECES.some(p => y0 < p.y1 - 0.005 && p.y0 < y1 - 0.005 && sat(P, [[p.x0, p.z0], [p.x1, p.z0], [p.x1, p.z1], [p.x0, p.z1]]));
 const inside = S.rooms.some(r => o.x >= r.x && o.x <= r.x + r.w && o.z >= r.z && o.z <= r.z + r.d);
 return { items: out, wall, out: !inside };
}

/* ---------------- Muebles en escena ---------------- */
function buildItems() { clear(itemsG); for (const o of S.items) itemsG.add(buildItem(o)); }
function updateItem(o) { const g = itemsG.children.find(c => c.userData.id === o.id); if (g) g.position.set(o.x, o.y || 0, o.z), g.rotation.y = -o.rot * DEG; }
function rebuildItem(o) { const i = itemsG.children.findIndex(c => c.userData.id === o.id); if (i >= 0) { const old = itemsG.children[i]; itemsG.remove(old); } itemsG.add(buildItem(o)); }

/* ---------------- Selección ---------------- */
let sel = null; // {kind:'item'|'room'|'opening', id}
const findSel = () => sel && (sel.kind === 'item' ? S.items : sel.kind === 'room' ? S.rooms : S.openings).find(o => o.id === sel.id);
const ACC = 0x2546d6;
function drawSel() {
 clear(selG); planG.visible = mode === 'plan';
 const o = findSel(); if (!o) return;
 const lm = new THREE.LineBasicMaterial({ color: ACC, depthTest: false });
 if (sel.kind === 'item') {
  const p = problems(o), bad = p.items?.length || p.wall;
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(o.w + 0.02, o.h + 0.02, o.d + 0.02)), new THREE.LineBasicMaterial({ color: bad ? 0xff2d2d : ACC, depthTest: false }));
  e.position.set(o.x, (o.y || 0) + o.h / 2, o.z); e.rotation.y = -o.rot * DEG; e.renderOrder = 9; selG.add(e);
  const ring = new THREE.Mesh(new THREE.PlaneGeometry(o.w, o.d), new THREE.MeshBasicMaterial({ color: bad ? 0xff2d2d : ACC, transparent: true, opacity: 0.18, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.rotation.z = -o.rot * DEG; ring.position.set(o.x, 0.015, o.z); selG.add(ring);
 } else if (sel.kind === 'room') {
  const y = (mode === 'plan' ? S.wallH : 0) + 0.03;
  const pts = [[o.x, o.z], [o.x + o.w, o.z], [o.x + o.w, o.z + o.d], [o.x, o.z + o.d], [o.x, o.z]].map(([x, z]) => new THREE.Vector3(x, y, z));
  const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lm); l.renderOrder = 9; selG.add(l);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(o.w, o.d), new THREE.MeshBasicMaterial({ color: ACC, transparent: true, opacity: 0.08, depthWrite: false }));
  f.rotation.x = -Math.PI / 2; f.position.set(o.x + o.w / 2, y - 0.01, o.z + o.d / 2); selG.add(f);
 } else {
  const ax = o.axis === 'x', m = new THREE.Mesh(BOX, new THREE.MeshBasicMaterial({ color: ACC, transparent: true, opacity: 0.45, depthTest: false }));
  m.scale.set(ax ? o.w : S.wallT + 0.1, S.wallH + 0.04, ax ? S.wallT + 0.1 : o.w); m.position.set(o.x, S.wallH / 2, o.z); m.renderOrder = 9; selG.add(m);
 }
}
function select(s) { sel = s; drawSel(); if (s) showTab('prop'); renderPanels(); }

/* ---------------- Vistas ---------------- */
let mode = 'plan';
const plan = { cx: 4, cz: 3.4, s: 60 };
const controls = (() => { stage.addEventListener('pointerdown', onDown, { capture: true }); return new OrbitControls(persp, renderer.domElement); })();
controls.enableDamping = true; controls.maxPolarAngle = Math.PI / 2 - 0.03; controls.minDistance = 1; controls.maxDistance = 40; controls.screenSpacePanning = true;
const walk = { yaw: 0, pitch: -0.05, keys: new Set() };
function fitPlan() {
 const b = bounds(), W = stage.clientWidth, H = stage.clientHeight;
 plan.cx = (b.x0 + b.x1) / 2; plan.cz = (b.z0 + b.z1) / 2;
 plan.s = Math.max(10, Math.min((W - 60) / (b.x1 - b.x0 + 1), (H - 110) / (b.z1 - b.z0 + 1))); plan.fitted = W > 0;
}
function fit3d() {
 const b = bounds(), cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, r = Math.max(b.x1 - b.x0, b.z1 - b.z0);
 controls.target.set(cx, 0.6, cz); persp.position.set(cx - r * 0.25, r * 1.05, cz + r * 1.05); controls.update();
}
function startWalk() {
 const b = bounds(), inside = (x, z) => S.rooms.some(r => x > r.x && x < r.x + r.w && z > r.z && z < r.z + r.d);
 const sides = o => [1, -1].filter(sg => inside(...wpt(o.axis, along(o), across(o) + sg * 0.7))).length;
 const doors = S.openings.filter(o => o.type === 'puerta' && segOf(o)), door = doors.find(o => sides(o) === 1) || doors[0];
 let px = (b.x0 + b.x1) / 2, pz = (b.z0 + b.z1) / 2, yaw = 0;
 if (door) {
  for (const sg of [1, -1]) { const [x, z] = wpt(door.axis, along(door), across(door) + sg * 0.7); if (inside(x, z)) { px = x; pz = z; const dx = x - wpt(door.axis, along(door), across(door))[0], dz = z - wpt(door.axis, along(door), across(door))[1]; yaw = Math.atan2(-dx, -dz); break; } }
 }
 walkCam.position.set(px, 1.6, pz); walk.yaw = yaw; walk.pitch = -0.08;
}
function setMode(m) {
 mode = m;
 for (const [id, k] of [['vPlan', 'plan'], ['v3d', '3d'], ['vWalk', 'walk']]) $(id).classList.toggle('on', k === m);
 controls.enabled = m === '3d'; grid.visible = m === 'plan'; ground.visible = m !== 'plan';
 scene.background = new THREE.Color(m === 'plan' ? 0xf3f1ec : 0xe9e5de);
 $('walkpad').style.display = m === 'walk' ? 'grid' : 'none';
 tool = null;
 if (m === 'walk') startWalk();
 if (m === 'plan' && !plan.fitted) fitPlan();
 buildWalls(); drawSel(); drawToolbar(); setHint(); resize();
}
function cam() { return mode === 'plan' ? ortho : mode === 'walk' ? walkCam : persp; }
function resize() {
 const W = stage.clientWidth, H = stage.clientHeight; if (!W || !H) return;
 renderer.setSize(W, H, false);
 persp.aspect = walkCam.aspect = W / H; persp.updateProjectionMatrix(); walkCam.updateProjectionMatrix();
 updateOrtho();
}
function updateOrtho() {
 const W = stage.clientWidth, H = stage.clientHeight, hw = W / 2 / plan.s, hh = H / 2 / plan.s;
 ortho.left = -hw; ortho.right = hw; ortho.top = hh; ortho.bottom = -hh; ortho.updateProjectionMatrix();
 ortho.position.set(plan.cx, 50, plan.cz); ortho.lookAt(plan.cx, 0, plan.cz);
}
new ResizeObserver(resize).observe(stage);

/* ---------------- Luz y sombras ---------------- */
function placeSun() {
 const b = bounds(), cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, r = Math.max(b.x1 - b.x0, b.z1 - b.z0) / 2 + 2;
 sun.position.set(cx - r * 0.6, 12, cz - r * 0.9); sun.target.position.set(cx, 0, cz);
 Object.assign(sun.shadow.camera, { left: -r * 1.4, right: r * 1.4, top: r * 1.4, bottom: -r * 1.4, near: 1, far: 40 }); sun.shadow.camera.updateProjectionMatrix();
}

/* ---------------- Puntero ---------------- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), floorPl = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
let drag = null, tool = null;
const pointers = new Map();
function setNdc(e) { const r = renderer.domElement.getBoundingClientRect(); ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ndc, cam()); }
function floorAt(e, y = 0) { setNdc(e); floorPl.constant = -y; const p = new THREE.Vector3(); return ray.ray.intersectPlane(floorPl, p) ? p : null; }
const snapV = v => O.snap ? Math.round(v * 20) / 20 : v;
function hitTest(e) {
 setNdc(e);
 const hits = ray.intersectObjects([itemsG, wallsG, roomsG], true);
 for (const h of hits) {
  if (h.object.userData.item) return { kind: 'item', id: h.object.userData.item, p: h.point };
  if (h.object.userData.opening) { if (mode === 'plan') return { kind: 'opening', id: h.object.userData.opening, p: h.point }; if (h.object.userData.hit) continue; return null; }
  if (h.object.userData.wall && mode !== 'plan') return null;
  if (h.object.userData.room) return { kind: 'room', id: h.object.userData.room, p: h.point };
 }
 return null;
}
function edgeAt(e) {
 if (mode !== 'plan' || sel?.kind !== 'room') return null;
 const r = findSel(), p = floorAt(e); if (!r || !p) return null;
 const tol = 10 / plan.s, inZ = p.z > r.z - tol && p.z < r.z + r.d + tol, inX = p.x > r.x - tol && p.x < r.x + r.w + tol;
 if (inZ && Math.abs(p.x - r.x) < tol) return 'l'; if (inZ && Math.abs(p.x - r.x - r.w) < tol) return 'r';
 if (inX && Math.abs(p.z - r.z) < tol) return 't'; if (inX && Math.abs(p.z - r.z - r.d) < tol) return 'b';
 return null;
}
function nearestSeg(p) {
 let best = null, bd = 0.5;
 for (const s of SEGS) { const u = s.axis === 'x' ? p.x : p.z, n = s.axis === 'x' ? p.z : p.x; const cu = Math.max(s.a, Math.min(s.b, u)), d = Math.hypot(u - cu, n - s.c); if (d < bd) { bd = d; best = { s, u: cu }; } }
 return best;
}
function onDown(e) {
 pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
 if (e.target !== renderer.domElement) return;
 if (mode === 'walk') { drag = { kind: 'look', x: e.clientX, y: e.clientY }; renderer.domElement.setPointerCapture(e.pointerId); return; }
 if (pointers.size > 1) { if (drag?.kind === 'pan' || mode === 'plan') drag = { kind: 'pinch', d: pdist(), s: plan.s }; return; }
 if (e.button === 2 && mode === 'plan') { drag = { kind: 'pan', x: e.clientX, y: e.clientY, cx: plan.cx, cz: plan.cz }; return; }
 if (e.button !== 0) return;
 const p = floorAt(e);
 if (tool && p) { placeOpening(p); e.stopPropagation(); return; }
 const edge = edgeAt(e);
 if (edge) { const r = findSel(); drag = { kind: 'edge', edge, r, moved: false }; controls.enabled = false; renderer.domElement.setPointerCapture(e.pointerId); return; }
 const h = hitTest(e);
 const start = { x: e.clientX, y: e.clientY };
 if (h?.kind === 'item') {
  const o = S.items.find(i => i.id === h.id); const fp = floorAt(e, 0) || h.p;
  if (!sel || sel.id !== o.id) select({ kind: 'item', id: o.id });
  drag = { kind: 'item', o, dx: o.x - fp.x, dz: o.z - fp.z, start, moved: false }; controls.enabled = false;
 } else if (h?.kind === 'opening') {
  const o = S.openings.find(i => i.id === h.id);
  if (!sel || sel.id !== o.id) select({ kind: 'opening', id: o.id });
  drag = { kind: 'opening', o, start, moved: false }; controls.enabled = false;
 } else if (h?.kind === 'room' && mode === 'plan') {
  const r = S.rooms.find(i => i.id === h.id);
  if (!sel || sel.id !== r.id) select({ kind: 'room', id: r.id });
  drag = { kind: 'room', r, dx: r.x - p.x, dz: r.z - p.z, r0x: r.x, r0z: r.z, start, moved: false, ops: S.openings.map(o => ({ o, x: o.x, z: o.z })) };
 } else if (mode === 'plan') {
  drag = { kind: 'pan', x: e.clientX, y: e.clientY, cx: plan.cx, cz: plan.cz, start, click: true };
 } else {
  drag = { kind: 'click3d', start, h };
 }
 renderer.domElement.setPointerCapture(e.pointerId);
}
function pdist() { const [a, b] = [...pointers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }
function snapRoom(v, len, own, axis) {
 if (!O.snap) return v; const tol = 0.15; let best = Math.round(v * 20) / 20, bd = tol;
 for (const r of S.rooms) if (r !== own) for (const e of axis === 'x' ? [r.x, r.x + r.w] : [r.z, r.z + r.d]) {
  if (Math.abs(v - e) < bd) { bd = Math.abs(v - e); best = e; } if (Math.abs(v + len - e) < bd) { bd = Math.abs(v + len - e); best = e - len; }
 }
 return best;
}
function snapItem(o) {
 if (!O.snap) return;
 o.x = snapV(o.x); o.z = snapV(o.z);
 const a = o.rot * DEG, hw = Math.abs(Math.cos(a)) * o.w / 2 + Math.abs(Math.sin(a)) * o.d / 2, hd = Math.abs(Math.sin(a)) * o.w / 2 + Math.abs(Math.cos(a)) * o.d / 2;
 const r = S.rooms.find(r => o.x > r.x && o.x < r.x + r.w && o.z > r.z && o.z < r.z + r.d); if (!r) return;
 const t = S.wallT / 2, tol = 0.12;
 if (Math.abs(o.x - hw - (r.x + t)) < tol) o.x = r.x + t + hw; else if (Math.abs(o.x + hw - (r.x + r.w - t)) < tol) o.x = r.x + r.w - t - hw;
 if (Math.abs(o.z - hd - (r.z + t)) < tol) o.z = r.z + t + hd; else if (Math.abs(o.z + hd - (r.z + r.d - t)) < tol) o.z = r.z + r.d - t - hd;
 o.x = r2(o.x * 10) / 10; o.z = r2(o.z * 10) / 10;
}
stage.addEventListener('pointermove', e => {
 if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
 if (!drag) { if (mode === 'plan') { const ed = edgeAt(e); renderer.domElement.style.cursor = tool ? 'crosshair' : ed ? (ed === 'l' || ed === 'r' ? 'ew-resize' : 'ns-resize') : ''; } return; }
 if (drag.start && Math.hypot(e.clientX - drag.start.x, e.clientY - drag.start.y) > 4) drag.moved = true;
 if (drag.kind === 'look') { walk.yaw -= (e.clientX - drag.x) * 0.005; walk.pitch = Math.max(-1.2, Math.min(1.2, walk.pitch - (e.clientY - drag.y) * 0.005)); drag.x = e.clientX; drag.y = e.clientY; return; }
 if (drag.kind === 'pinch') { if (pointers.size > 1) { plan.s = Math.max(8, Math.min(400, drag.s * pdist() / drag.d)); updateOrtho(); } return; }
 if (drag.kind === 'pan') { plan.cx = drag.cx - (e.clientX - drag.x) / plan.s; plan.cz = drag.cz - (e.clientY - drag.y) / plan.s; updateOrtho(); return; }
 if (!drag.moved) return;
 const p = floorAt(e); if (!p) return;
 if (drag.kind === 'item') { const o = drag.o; o.x = p.x + drag.dx; o.z = p.z + drag.dz; snapItem(o); updateItem(o); drawSel(); }
 else if (drag.kind === 'room') {
  const r = drag.r; r.x = r2(snapRoom(p.x + drag.dx, r.w, r, 'x')); r.z = r2(snapRoom(p.z + drag.dz, r.d, r, 'z'));
  // las aberturas sobre el perímetro del ambiente se mueven con él
  for (const q of drag.ops) { const x0 = drag.r0x, z0 = drag.r0z, on = q.o.axis === 'x' ? (Math.abs(q.z - z0) < 0.02 || Math.abs(q.z - z0 - r.d) < 0.02) && q.x >= x0 - 0.01 && q.x <= x0 + r.w + 0.01 : (Math.abs(q.x - x0) < 0.02 || Math.abs(q.x - x0 - r.w) < 0.02) && q.z >= z0 - 0.01 && q.z <= z0 + r.d + 0.01; if (on) { q.o.x = r2(q.x + r.x - x0); q.o.z = r2(q.z + r.z - z0); } }
  buildRooms(); buildWalls(); drawSel();
 } else if (drag.kind === 'edge') {
  const r = drag.r, m = 0.6;
  if (drag.edge === 'l') { const nx = Math.min(snapRoom(p.x, 0, r, 'x'), r.x + r.w - m); r.w = r2(r.x + r.w - nx); r.x = r2(nx); }
  if (drag.edge === 'r') { r.w = r2(Math.max(m, snapRoom(p.x, 0, r, 'x') - r.x)); }
  if (drag.edge === 't') { const nz = Math.min(snapRoom(p.z, 0, r, 'z'), r.z + r.d - m); r.d = r2(r.z + r.d - nz); r.z = r2(nz); }
  if (drag.edge === 'b') { r.d = r2(Math.max(m, snapRoom(p.z, 0, r, 'z') - r.z)); }
  buildRooms(); buildWalls(); drawSel();
 } else if (drag.kind === 'opening') {
  const o = drag.o, ns = nearestSeg(p); if (!ns) return;
  const half = o.w / 2; o.axis = ns.s.axis; let u = Math.max(ns.s.a + half, Math.min(ns.s.b - half, ns.u)); u = r2(snapV(u));
  [o.x, o.z] = wpt(o.axis, u, ns.s.c); buildWalls(); drawSel();
 }
});
function endDrag(e) {
 pointers.delete(e.pointerId);
 if (!drag) return;
 const d = drag; drag = null; controls.enabled = mode === '3d';
 if (d.kind === 'pinch') return;
 if (d.kind === 'pan' && d.click && !d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 4) select(null);
 if (d.kind === 'click3d' && !d.moved && Math.hypot(e.clientX - d.start.x, e.clientY - d.start.y) < 4) select(null);
 if (d.moved && ['item', 'room', 'edge', 'opening'].includes(d.kind)) { commit(); placeSun(); renderPanels(); }
 if (d.kind === 'edge') { commit(); renderPanels(); }
}
stage.addEventListener('pointerup', endDrag); stage.addEventListener('pointercancel', endDrag);
stage.addEventListener('contextmenu', e => e.preventDefault());
stage.addEventListener('wheel', e => {
 if (mode !== 'plan') return; e.preventDefault();
 const r = renderer.domElement.getBoundingClientRect(), mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2;
 const wx = plan.cx + mx / plan.s, wz = plan.cz + my / plan.s;
 plan.s = Math.max(8, Math.min(400, plan.s * Math.exp(-e.deltaY * 0.0015)));
 plan.cx = wx - mx / plan.s; plan.cz = wz - my / plan.s; updateOrtho();
}, { passive: false });

function placeOpening(p) {
 const ns = nearestSeg(p); if (!ns) { setHint('Hacé clic más cerca de una pared.'); return; }
 const w = tool === 'ventana' ? 1.2 : tool === 'paso' ? 1.0 : 0.8, half = w / 2;
 const u = r2(snapV(Math.max(ns.s.a + half, Math.min(ns.s.b - half, ns.u))));
 const [x, z] = wpt(ns.s.axis, u, ns.s.c);
 const o = { id: uid(), type: tool, axis: ns.s.axis, x, z, w, sill: tool === 'ventana' ? 0.9 : 0, head: tool === 'puerta' ? 2.05 : 2.1, swing: 0 };
 S.openings.push(o); tool = null; buildWalls(); commit(); drawToolbar(); setHint(); select({ kind: 'opening', id: o.id });
}

/* ---------------- Teclado y recorrido ---------------- */
addEventListener('keydown', e => {
 if (e.target.closest('input,textarea,select,dialog')) return;
 const k = e.key.toLowerCase();
 if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); undo(e.shiftKey ? 1 : -1); return; }
 if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); undo(1); return; }
 if (mode === 'walk' && ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) { walk.keys.add(k); e.preventDefault(); return; }
 if (k === 'escape') { tool = null; drawToolbar(); setHint(); select(null); return; }
 const o = findSel(); if (!o) return;
 if (k === 'delete' || k === 'backspace') { e.preventDefault(); removeSel(); return; }
 if (sel.kind !== 'item') return;
 if ((e.ctrlKey || e.metaKey) && k === 'd') { e.preventDefault(); duplicate(); return; }
 if (k === 'r') rotate(90); else if (k === 'q') rotate(-15); else if (k === 'e') rotate(15);
 else if (k.startsWith('arrow')) { e.preventDefault(); const st = e.shiftKey ? 0.1 : 0.01; if (k === 'arrowleft') o.x -= st; if (k === 'arrowright') o.x += st; if (k === 'arrowup') o.z -= st; if (k === 'arrowdown') o.z += st; o.x = r2(o.x); o.z = r2(o.z); updateItem(o); drawSel(); commit(); renderPanels(); }
});
addEventListener('keyup', e => walk.keys.delete(e.key.toLowerCase()));
for (const b of $('walkpad').querySelectorAll('button')) {
 const k = { f: 'w', b: 's', l: 'a', r: 'd' }[b.dataset.k];
 b.addEventListener('pointerdown', e => { e.preventDefault(); walk.keys.add(k); });
 for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => walk.keys.delete(k));
}
function stepWalk(dt) {
 const f = (walk.keys.has('w') || walk.keys.has('arrowup') ? 1 : 0) - (walk.keys.has('s') || walk.keys.has('arrowdown') ? 1 : 0);
 const sd = (walk.keys.has('d') ? 1 : 0) - (walk.keys.has('a') ? 1 : 0), turn = (walk.keys.has('arrowleft') ? 1 : 0) - (walk.keys.has('arrowright') ? 1 : 0);
 walk.yaw += turn * dt * 1.6;
 if (f || sd) {
  const sp = 1.4 * dt, fx = -Math.sin(walk.yaw), fz = -Math.cos(walk.yaw);
  const nx = walkCam.position.x + (fx * f - fz * sd) * sp, nz = walkCam.position.z + (fz * f + fx * sd) * sp, rr = 0.18;
  const blocked = (x, z) => PIECES.some(p => p.y1 > 1.0 && p.y0 < 1.0 && x > p.x0 - rr && x < p.x1 + rr && z > p.z0 - rr && z < p.z1 + rr);
  if (!blocked(nx, walkCam.position.z)) walkCam.position.x = nx;
  if (!blocked(walkCam.position.x, nz)) walkCam.position.z = nz;
 }
 walkCam.rotation.set(walk.pitch, walk.yaw, 0, 'YXZ');
}

/* ---------------- Etiquetas ---------------- */
const labelsEl = $('labels');
function drawLabels() {
 if (!O.labels || mode !== 'plan') { if (labelsEl.innerHTML) labelsEl.innerHTML = ''; return; }
 const c = cam(), W = stage.clientWidth, H = stage.clientHeight, out = [];
 const proj = (x, y, z) => { const v = new THREE.Vector3(x, y, z).project(c); return v.z > 1 ? null : [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
 const y = mode === 'plan' ? S.wallH + 0.1 : 0.05;
 for (const r of S.rooms) {
  const p = proj(r.x + r.w / 2, y, r.z + r.d / 2); if (!p) continue;
  const small = mode === 'plan' && r.w * plan.s < 70;
  out.push(`<div class="lbl" style="left:${p[0]}px;top:${p[1]}px"><b>${esc(r.name)}</b>${small ? '' : fmt(r.w * r.d, 1) + ' m²'}</div>`);
 }
 if (mode === 'plan') {
  const o = findSel();
  if (sel?.kind === 'room' && o) {
   const a = proj(o.x + o.w / 2, y, o.z), b = proj(o.x, y, o.z + o.d / 2);
   out.push(`<div class="dim" style="left:${a[0]}px;top:${a[1] - 14}px">${fmt(o.w)} m</div><div class="dim" style="left:${b[0] - 26}px;top:${b[1]}px">${fmt(o.d)} m</div>`);
  }
  if (sel?.kind === 'opening' && o) { const a = proj(o.x, y, o.z); out.push(`<div class="dim" style="left:${a[0]}px;top:${a[1] - 18}px">${Math.round(o.w * 100)} cm</div>`); }
  if (sel?.kind === 'item' && o) { const a = proj(o.x, y, o.z); out.push(`<div class="dim" style="left:${a[0]}px;top:${a[1]}px">${Math.round(o.w * 100)} × ${Math.round(o.d * 100)}</div>`); }
 }
 const html = out.join(''); if (html !== labelsEl.innerHTML) labelsEl.innerHTML = html;
}

/* ---------------- Loop ---------------- */
let last = performance.now();
function loop(now) {
 const dt = Math.min(0.05, (now - last) / 1000); last = now;
 if (mode === '3d') controls.update();
 if (mode === 'walk') stepWalk(dt);
 renderer.render(scene, cam());
 drawLabels();
 requestAnimationFrame(loop);
}

/* ---------------- Acciones ---------------- */
function addItem(c) {
 let x, z;
 if (mode === 'plan') { x = plan.cx; z = plan.cz; }
 else if (mode === 'walk') { x = walkCam.position.x - Math.sin(walk.yaw) * 1.5; z = walkCam.position.z - Math.cos(walk.yaw) * 1.5; }
 else { x = controls.target.x; z = controls.target.z; }
 const o = { id: uid(), type: c.t, name: c.n, x: r2(x), z: r2(z), rot: 0, w: c.w, d: c.d, h: c.h, y: c.y || 0, color: c.c, price: 0, note: '' };
 S.items.push(o); itemsG.add(buildItem(o)); commit(); select({ kind: 'item', id: o.id });
}
function rotate(a) { const o = findSel(); if (!o || sel.kind !== 'item') return; o.rot = ((o.rot + a) % 360 + 360) % 360; snapItem(o); updateItem(o); drawSel(); commit(); renderPanels(); }
function duplicate() { const o = findSel(); if (!o || sel.kind !== 'item') return; const n = { ...o, id: uid(), x: r2(o.x + 0.3), z: r2(o.z + 0.3) }; S.items.push(n); itemsG.add(buildItem(n)); commit(); select({ kind: 'item', id: n.id }); }
function removeSel() {
 if (!sel) return;
 if (sel.kind === 'item') S.items = S.items.filter(o => o.id !== sel.id);
 if (sel.kind === 'opening') S.openings = S.openings.filter(o => o.id !== sel.id);
 if (sel.kind === 'room') S.rooms = S.rooms.filter(o => o.id !== sel.id);
 sel = null; rebuildAll(); commit(); renderPanels();
}
function rebuildAll() { buildRooms(); buildWalls(); buildItems(); placeSun(); drawSel(); }
function addRoom() {
 const b = bounds(); const r = { id: uid(), name: 'Ambiente nuevo', x: r2(b.x1), z: r2(b.z0), w: 3, d: 3, floor: 'madera' };
 S.rooms.push(r); rebuildAll(); commit(); select({ kind: 'room', id: r.id });
}

/* ---------------- Interfaz ---------------- */
function drawToolbar() {
 const tb = $('toolbar');
 if (mode === 'plan') {
  tb.innerHTML = `<button id="tRoom">+ Ambiente</button><button id="tDoor" class="${tool === 'puerta' ? 'on' : ''}">+ Puerta</button><button id="tWin" class="${tool === 'ventana' ? 'on' : ''}">+ Ventana</button><button id="tPass" class="${tool === 'paso' ? 'on' : ''}">+ Abertura</button><button id="tFit">Centrar</button>`;
  $('tRoom').onclick = addRoom; $('tFit').onclick = () => { fitPlan(); updateOrtho(); };
  for (const [id, t] of [['tDoor', 'puerta'], ['tWin', 'ventana'], ['tPass', 'paso']]) $(id).onclick = () => { tool = tool === t ? null : t; drawToolbar(); setHint(); };
 } else if (mode === '3d') {
  tb.innerHTML = `<button id="tLow" class="${O.low ? 'on' : ''}">Paredes recortadas</button><button id="tFit">Centrar</button>`;
  $('tLow').onclick = () => { O.low = !O.low; $('sLow').checked = O.low; persist(); buildWalls(); drawToolbar(); };
  $('tFit').onclick = fit3d;
 } else tb.innerHTML = `<button id="tStart">Volver a la entrada</button>`, $('tStart').onclick = startWalk;
}
function setHint(t) {
 const m = t || (tool ? `Hacé clic sobre una pared para poner la ${tool === 'paso' ? 'abertura' : tool}. Esc cancela.`
  : mode === 'plan' ? 'Arrastrá ambientes, bordes, puertas y muebles. Rueda o pellizco para zoom; arrastrá el fondo para moverte.'
   : mode === '3d' ? 'Arrastrá para girar, clic derecho o dos dedos para desplazar, rueda para acercar. Los muebles se arrastran.'
    : 'W A S D o los botones para caminar, arrastrá para mirar.');
 $('hintText').textContent = m;
}
function showTab(t) { document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === t)); document.querySelectorAll('.pane').forEach(p => p.classList.toggle('on', p.id === 'p-' + t)); }
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { showTab(b.dataset.tab); renderPanels(); });

function renderCatalog() {
 const groups = [...new Set(CATALOG.map(c => c.g))];
 $('p-cat').innerHTML = `<p class="muted" style="margin-top:0">Tocá un mueble para agregarlo al centro de la vista, después arrastralo a su lugar.</p>` + groups.map(g => `<h2>${g}</h2><div class="cat">${CATALOG.map((c, i) => c.g === g ? `<button data-i="${i}">${esc(c.n)}<small>${Math.round(c.w * 100)} × ${Math.round(c.d * 100)} cm</small></button>` : '').join('')}</div>`).join('');
 $('p-cat').querySelectorAll('button[data-i]').forEach(b => b.onclick = () => addItem(CATALOG[+b.dataset.i]));
}
const numIn = (id, label, v, step = 1, extra = '') => `<label>${label}<input id="${id}" type="number" step="${step}" value="${v}" ${extra}></label>`;
function renderProps() {
 const p = $('p-prop'), o = findSel();
 if (!o) { p.innerHTML = `<p class="empty">Seleccioná un mueble, un ambiente o una abertura para ver y cambiar sus medidas.</p>`; return; }
 if (sel.kind === 'item') {
  const pr = problems(o);
  const warn = [pr.items?.length ? 'Se superpone con: ' + esc(pr.items.join(', ')) : '', pr.wall ? 'Choca con una pared.' : '', pr.out ? 'Quedó fuera del departamento.' : ''].filter(Boolean);
  p.innerHTML = `<h2>${esc(o.name)}</h2>
  <label>Nombre<input id="fName" value="${esc(o.name)}"></label>
  <div class="row three" style="margin-top:8px">${numIn('fW', 'Ancho (cm)', Math.round(o.w * 100), 1, 'min="1"')}${numIn('fD', 'Prof. (cm)', Math.round(o.d * 100), 1, 'min="1"')}${numIn('fH', 'Alto (cm)', Math.round(o.h * 100), 1, 'min="1"')}</div>
  <div class="row">${numIn('fY', 'Altura del piso (cm)', Math.round((o.y || 0) * 100), 1, 'min="0"')}${numIn('fR', 'Giro (°)', o.rot, 15)}</div>
  <div class="btns"><button id="r-90">−90°</button><button id="r-15">−15°</button><button id="r15">+15°</button><button id="r90">+90°</button></div>
  ${warn.map(w => `<div class="warn">${w}</div>`).join('')}
  <label>Color</label>
  <div class="swatches">${COLORS.map(c => `<button data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}<input type="color" id="fC" value="${o.color}"></div>
  <div class="row">${numIn('fP', 'Precio estimado', o.price || 0, 1, 'min="0"')}<label>Nota o link<input id="fN" value="${esc(o.note)}" placeholder="Tienda, modelo…"></label></div>
  <div class="btns"><button id="fDup">Duplicar</button><button id="fDel" class="danger">Eliminar</button></div>`;
  const num = (id, f) => $(id).onchange = e => { const v = parseFloat(e.target.value); if (!isFinite(v)) return; f(v); rebuildItem(o); drawSel(); commit(); renderPanels(); };
  $('fName').onchange = e => { o.name = e.target.value || o.name; commit(); renderPanels(); };
  num('fW', v => o.w = Math.max(0.01, v / 100)); num('fD', v => o.d = Math.max(0.01, v / 100)); num('fH', v => o.h = Math.max(0.005, v / 100)); num('fY', v => o.y = Math.max(0, v / 100)); num('fR', v => o.rot = ((v % 360) + 360) % 360);
  num('fP', v => o.price = Math.max(0, v));
  $('fN').onchange = e => { o.note = e.target.value; commit(); };
  for (const a of [-90, -15, 15, 90]) $('r' + a).onclick = () => rotate(a);
  p.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { o.color = b.dataset.c; rebuildItem(o); commit(); renderPanels(); });
  $('fC').oninput = e => { o.color = e.target.value; rebuildItem(o); }; $('fC').onchange = () => { commit(); };
  $('fDup').onclick = duplicate; $('fDel').onclick = removeSel;
 } else if (sel.kind === 'room') {
  p.innerHTML = `<h2>${esc(o.name)} · ${fmt(o.w * o.d, 1)} m²</h2>
  <label>Nombre<input id="fName" value="${esc(o.name)}"></label>
  <div class="row" style="margin-top:8px">${numIn('fW', 'Ancho (m)', o.w, 0.05, 'min="0.6"')}${numIn('fD', 'Largo (m)', o.d, 0.05, 'min="0.6"')}</div>
  <div class="row">${numIn('fX', 'Posición X (m)', o.x, 0.05)}${numIn('fZ', 'Posición Y (m)', o.z, 0.05)}</div>
  <label>Piso<select id="fF">${Object.entries(FLOORS).map(([k, v]) => `<option value="${k}" ${k === o.floor ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
  <p class="muted">Medí de pared a pared por dentro. Los ambientes que se tocan comparten pared; para unir dos sin pared, agregá una abertura grande entre ellos.</p>
  <div class="btns"><button id="fDel" class="danger">Eliminar ambiente</button></div>`;
  const num = (id, f) => $(id).onchange = e => { const v = parseFloat(e.target.value); if (!isFinite(v)) return; f(r2(v)); rebuildAll(); commit(); renderPanels(); };
  $('fName').onchange = e => { o.name = e.target.value || o.name; commit(); renderPanels(); };
  num('fW', v => o.w = Math.max(0.6, v)); num('fD', v => o.d = Math.max(0.6, v)); num('fX', v => o.x = v); num('fZ', v => o.z = v);
  $('fF').onchange = e => { o.floor = e.target.value; buildRooms(); commit(); };
  $('fDel').onclick = removeSel;
 } else {
  const T = { puerta: 'Puerta', ventana: 'Ventana', paso: 'Abertura sin puerta' };
  p.innerHTML = `<h2>${T[o.type]}</h2>
  <label>Tipo<select id="fT">${Object.entries(T).map(([k, v]) => `<option value="${k}" ${k === o.type ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
  <div class="row" style="margin-top:8px">${numIn('fW', 'Ancho (cm)', Math.round(o.w * 100), 1, 'min="30"')}${numIn('fHd', 'Altura (cm)', Math.round(o.head * 100), 1)}</div>
  ${o.type === 'ventana' ? `<div class="row">${numIn('fS', 'Antepecho (cm)', Math.round(o.sill * 100), 1, 'min="0"')}<span></span></div><p class="muted">Antepecho 0 = puerta-ventana o ventanal a balcón.</p>` : ''}
  ${o.type === 'puerta' ? `<div class="btns"><button id="fSw">Cambiar apertura</button></div>` : ''}
  ${segOf(o) ? '' : '<div class="warn">No está sobre ninguna pared: arrastrala hasta una.</div>'}
  <div class="btns"><button id="fDel" class="danger">Eliminar</button></div>`;
  const num = (id, f) => $(id) && ($(id).onchange = e => { const v = parseFloat(e.target.value); if (!isFinite(v)) return; f(v / 100); buildWalls(); drawSel(); commit(); renderPanels(); });
  num('fW', v => o.w = Math.max(0.3, v)); num('fHd', v => o.head = Math.max(0.3, Math.min(S.wallH, v))); num('fS', v => o.sill = Math.max(0, Math.min(o.head - 0.1, v)));
  $('fT').onchange = e => { o.type = e.target.value; if (o.type === 'ventana' && !o.sill) o.sill = 0.9; if (o.type !== 'ventana') o.sill = 0; buildWalls(); drawSel(); commit(); renderPanels(); };
  if ($('fSw')) $('fSw').onclick = () => { o.swing = (o.swing + 1) % 4; buildWalls(); commit(); };
  $('fDel').onclick = removeSel;
 }
}
function renderList() {
 const p = $('p-list'), area = S.rooms.reduce((a, r) => a + r.w * r.d, 0), total = S.items.reduce((a, o) => a + (+o.price || 0), 0);
 const groups = {}; for (const o of S.items) (groups[o.name] ||= []).push(o);
 const rows = Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0]));
 const issues = S.items.filter(o => { const q = problems(o); return q.items?.length || q.wall || q.out; });
 p.innerHTML = `<div class="row"><div><div class="muted">Superficie</div><div class="total">${fmt(area, 1)} m²</div></div><div><div class="muted">Presupuesto cargado</div><div class="total">${money(total)}</div></div></div>
 ${issues.length ? `<div class="warn">${issues.length} ${issues.length === 1 ? 'mueble choca' : 'muebles chocan'} con otro o con una pared: ${esc(issues.map(o => o.name).join(', '))}.</div>` : ''}
 ${rows.length ? `<table><thead><tr><th>Mueble</th><th class="n">Cant.</th><th class="n">Subtotal</th></tr></thead><tbody>${rows.map(([n, l]) => `<tr class="pick" data-id="${l[0].id}"><td>${esc(n)}${l[0].note ? `<br><span class="muted">${esc(l[0].note)}</span>` : ''}</td><td class="n">${l.length}</td><td class="n">${money(l.reduce((a, o) => a + (+o.price || 0), 0))}</td></tr>`).join('')}</tbody></table>` : '<p class="empty">Todavía no hay muebles.</p>'}
 <h2>Ambientes</h2>
 <table><tbody>${S.rooms.map(r => `<tr class="pick" data-room="${r.id}"><td>${esc(r.name)}</td><td class="n">${fmt(r.w)} × ${fmt(r.d)} m</td><td class="n">${fmt(r.w * r.d, 1)} m²</td></tr>`).join('')}</tbody></table>
 <p class="muted">Cargá el precio de cada mueble en Propiedades para armar el presupuesto.</p>`;
 p.querySelectorAll('tr[data-id]').forEach(t => t.onclick = () => select({ kind: 'item', id: t.dataset.id }));
 p.querySelectorAll('tr[data-room]').forEach(t => t.onclick = () => select({ kind: 'room', id: t.dataset.room }));
}
function renderProj() {
 $('sWallH').value = S.wallH; $('sWallT').value = Math.round(S.wallT * 100);
 $('sLow').checked = O.low; $('sSnap').checked = O.snap; $('sLbl').checked = O.labels;
 $('wallSw').innerHTML = WALLCOLORS.map(c => `<button data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('') + `<input type="color" id="wallC" value="${S.wallColor}">`;
 $('wallSw').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { S.wallColor = b.dataset.c; buildWalls(); commit(); renderProj(); });
 $('wallC').oninput = e => { S.wallColor = e.target.value; buildWalls(); }; $('wallC').onchange = commit;
}
function renderLayouts() {
 $('layoutSel').innerHTML = Object.keys(store.layouts).map(n => `<option ${n === store.current ? 'selected' : ''}>${esc(n)}</option>`).join('');
}
function renderPanels() {
 renderLayouts();
 const on = document.querySelector('.tabs button.on')?.dataset.tab;
 if (on === 'prop') renderProps(); if (on === 'list') renderList(); if (on === 'proj') renderProj();
}
$('sWallH').onchange = e => { const v = parseFloat(e.target.value); if (v >= 2 && v <= 4) { S.wallH = v; buildWalls(); commit(); } };
$('sWallT').onchange = e => { const v = parseFloat(e.target.value); if (v >= 5 && v <= 40) { S.wallT = v / 100; buildWalls(); commit(); } };
$('sLow').onchange = e => { O.low = e.target.checked; persist(); buildWalls(); drawToolbar(); };
$('sSnap').onchange = e => { O.snap = e.target.checked; persist(); };
$('sLbl').onchange = e => { O.labels = e.target.checked; persist(); };

/* ---------------- Diálogos ---------------- */
const dlg = $('dlg'), form = $('dlgForm');
function dialog(html, onOk) {
 form.innerHTML = html + `<div class="btns" style="justify-content:flex-end;margin-top:14px"><button value="cancel">Cancelar</button>${onOk ? '<button value="ok" class="pri">Aceptar</button>' : ''}</div>`;
 dlg.onclose = () => { if (dlg.returnValue === 'ok' && onOk) onOk(); };
 dlg.returnValue = ''; dlg.showModal();
}
function askName(title, val, cb) { dialog(`<h3>${title}</h3><input id="dName" value="${esc(val)}">`, () => { const v = $('dName').value.trim(); if (v) cb(v); }); setTimeout(() => $('dName')?.select(), 30); }
function switchTo(name) { store.current = name; S = store.layouts[name]; sel = null; resetHist(); persist(); rebuildAll(); renderPanels(); if (mode === 'plan') { fitPlan(); updateOrtho(); } }
function uniq(base) { let n = base, i = 2; while (store.layouts[n]) n = `${base} (${i++})`; return n; }
$('layoutSel').onchange = e => switchTo(e.target.value);
$('lDup').onclick = () => askName('Nombre de la nueva distribución', uniq('Distribución ' + (Object.keys(store.layouts).length + 1)), n => { n = uniq(n); store.layouts[n] = JSON.parse(JSON.stringify(S)); switchTo(n); });
$('lRen').onclick = () => askName('Renombrar distribución', store.current, n => { if (n === store.current) return; n = uniq(n); store.layouts[n] = S; delete store.layouts[store.current]; store.current = n; persist(); renderLayouts(); });
$('lDel').onclick = () => {
 if (Object.keys(store.layouts).length < 2) { dialog('<h3>No se puede borrar</h3><p>Es la única distribución. Creá otra antes de borrar esta.</p>'); return; }
 dialog(`<h3>¿Borrar “${esc(store.current)}”?</h3><p class="muted">Esta acción no se puede deshacer.</p>`, () => { delete store.layouts[store.current]; switchTo(Object.keys(store.layouts)[0]); });
};
$('lNewEmpty').onclick = () => askName('Nombre del nuevo proyecto', uniq('Mi depto'), n => { n = uniq(n); store.layouts[n] = emptyFlat(); switchTo(n); select({ kind: 'room', id: S.rooms[0].id }); setMode('plan'); });
$('lSample').onclick = () => askName('Nombre', uniq('Ejemplo 52 m²'), n => { n = uniq(n); store.layouts[n] = sample(); switchTo(n); });
$('exp').onclick = () => {
 const txt = JSON.stringify({ app: 'plano3d', v: 1, name: store.current, layout: S });
 dialog(`<h3>Exportar “${esc(store.current)}”</h3><textarea id="dTxt" readonly></textarea><div class="btns"><button type="button" id="dCopy">Copiar</button><button type="button" id="dDown">Descargar archivo</button><span id="dMsg" class="muted"></span></div>`);
 $('dTxt').value = txt;
 $('dCopy').onclick = async () => { try { await navigator.clipboard.writeText(txt); $('dMsg').textContent = 'Copiado.'; } catch (e) { $('dTxt').select(); $('dMsg').textContent = 'Seleccionado: copialo con Ctrl+C.'; } };
 $('dDown').onclick = () => { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = store.current.replace(/[^\w\- ]+/g, '') + '.json'; a.click(); } catch (e) { $('dMsg').textContent = 'No se pudo descargar: usá Copiar.'; } };
};
$('imp').onclick = () => {
 dialog(`<h3>Importar</h3><p class="muted">Pegá el texto exportado o elegí el archivo .json.</p><textarea id="dTxt"></textarea><input type="file" id="dFile" accept=".json,application/json" style="margin-top:8px"><p id="dMsg" class="warn" hidden></p>`, () => {
  try {
   const j = JSON.parse($('dTxt').value), L = j.layout || j;
   if (!Array.isArray(L.rooms) || !Array.isArray(L.items)) throw 0;
   L.openings ||= []; L.wallH ||= 2.6; L.wallT ||= 0.15; L.wallColor ||= '#f5f3ef';
   const n = uniq(j.name || 'Importado'); store.layouts[n] = L; switchTo(n);
  } catch (e) { setTimeout(() => dialog('<h3>No se pudo importar</h3><p>El texto no es un proyecto válido.</p>'), 50); }
 });
 $('dFile').onchange = async e => { const f = e.target.files[0]; if (f) $('dTxt').value = await f.text(); };
};
$('shot').onclick = () => {
 renderer.render(scene, cam()); const url = renderer.domElement.toDataURL('image/png');
 dialog(`<h3>Foto de la vista</h3><img src="${url}" alt="Captura de la vista actual"><p class="muted">Mantené presionada la imagen o hacé clic derecho para guardarla.</p><div class="btns"><button type="button" id="dDown">Descargar</button></div>`);
 $('dDown').onclick = () => { const a = document.createElement('a'); a.href = url; a.download = store.current + '.png'; a.click(); };
};
$('undo').onclick = () => undo(-1); $('redo').onclick = () => undo(1);
$('vPlan').onclick = () => setMode('plan'); $('v3d').onclick = () => setMode('3d'); $('vWalk').onclick = () => setMode('walk');

/* ---------------- Inicio ---------------- */
renderCatalog(); renderPanels();
rebuildAll();
resize(); fitPlan(); fit3d();
setMode('3d');
requestAnimationFrame(loop);
}
