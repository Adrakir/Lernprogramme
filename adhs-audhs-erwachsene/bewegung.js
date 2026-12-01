"use strict";
(() => {
 const key = "neurokompass.motion.v1";
 window.neurokompassScrollBehavior = () => document.documentElement.dataset.reduceMotion === "true" || document.documentElement.dataset.calm === "true" || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
 const style = document.createElement("style");
 style.textContent = 'html[data-reduce-motion="true"],html[data-reduce-motion="true"] *,html[data-reduce-motion="true"] *::before,html[data-reduce-motion="true"] *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}@media(prefers-reduced-motion:reduce){html,html *,html *::before,html *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}@media print{#globalMotionControl{display:none!important}}';
 document.head.appendChild(style);
 const container = document.querySelector("#motionControls, header .topactions, header .tools, header .actions, header .controls") || document.querySelector("header > div:last-child") || document.querySelector("header");
 if (!container) return;
 const button = document.createElement("button");
 button.type = "button";
 button.id = "globalMotionControl";
 button.style.cssText = "background:#243950;color:#fff;border:1px solid #9db3ca;border-radius:10px;padding:8px 11px;min-height:44px;font:inherit;cursor:pointer";
 const status = document.createElement("span");
 status.setAttribute("role", "status");
 status.style.cssText = "display:block;color:inherit;font-size:13px";
 container.append(button, status);
 let reduced = false;
 function apply(value) {
  reduced = value;
  document.documentElement.dataset.reduceMotion = String(value);
  button.setAttribute("aria-pressed", String(value));
  button.textContent = value ? "Animationen reduzieren: an" : "Animationen reduzieren: aus";
 }
 try {
  const saved = localStorage.getItem(key);
  apply(saved === "true");
 } catch (error) {
  apply(false);
  status.textContent = "Bewegungseinstellung konnte nicht geladen werden; Systemeinstellungen bleiben wirksam.";
 }
 button.addEventListener("click", () => {
  apply(!reduced);
  try {
   localStorage.setItem(key, String(reduced));
   status.textContent = "Die Einstellung gilt auf den NeuroKompass-Seiten in diesem Browser.";
  } catch (error) {
   status.textContent = "Die Einstellung gilt nur auf dieser Seite; sie konnte nicht gespeichert werden.";
  }
 });
 window.addEventListener("storage", event => { if (event.key === key) apply(event.newValue === "true"); });
})();
