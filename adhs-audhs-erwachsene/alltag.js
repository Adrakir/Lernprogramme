"use strict";
(() => {
 const key = "neurokompass.alltag.v1";
 const $ = id => document.getElementById(id);
 const questions = [
  "Wie oft fällt es dir schwer, bei einer Aufgabe zu bleiben?",
  "Wie oft ist es schwierig, eine Aufgabe zu beginnen oder abzuschließen?",
  "Wie oft gehen Termine, Absprachen oder Dinge im Alltag verloren?",
  "Wie oft fällt es schwer, mehrere Schritte zu planen?",
  "Wie oft bemerkst du innere Unruhe oder Bewegungsdrang?",
  "Wie oft reagierst du spontan, bevor du nachdenken konntest?",
  "Wie oft sind Geräusche, Licht oder andere Reize anstrengend?",
  "Wie oft kosten dich soziale Situationen besonders viel Kraft?",
  "Wie oft wirken sich Schlaf oder Stress auf deinen Alltag aus?",
  "Wie oft wünschst du dir Unterstützung bei Alltagsaufgaben?"
 ];
 const options = ["", "Nie oder selten", "Manchmal", "Oft", "Sehr oft", "Weiß ich nicht", "Möchte ich nicht beantworten"];
 const fields = [
  ["date", "dayDate", "Datum"], ["sleep", "daySleep", "Schlaf"],
  ["focus", "dayFocus", "Konzentration und Aufgaben"], ["sensory", "daySensory", "Reize und Erholung"],
  ["appointments", "dayAppointments", "Termine und Organisation"], ["impulse", "dayImpulse", "Impulse und innere Unruhe"],
  ["mood", "dayMood", "Stimmung und Belastung"], ["support", "daySupport", "Hilfreiche Bedingungen"]
 ];
 const blankDay = () => Object.fromEntries(fields.map(([name]) => [name, ""]));
 let data = {version:1, answers:Array(10).fill(""), note:"", days:Array.from({length:14}, blankDay), day:0};
 let saving = false;
 function valid(value) {
  return value && value.version === 1 && Array.isArray(value.answers) && value.answers.length === 10 &&
   value.answers.every(answer => options.includes(answer)) && typeof value.note === "string" && value.note.length <= 2000 &&
   Array.isArray(value.days) && value.days.length === 14 &&
   value.days.every(day => day && typeof day === "object" && fields.every(([name]) => typeof day[name] === "string" && day[name].length <= 500)) &&
   Number.isInteger(value.day) && value.day >= 0 && value.day < 14;
 }
 function addText(parent, tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  parent.appendChild(node);
  return node;
 }
 function persist() {
  if (!saving) return;
  try {
   localStorage.setItem(key, JSON.stringify(data));
   $("storageStatus").textContent = "Lokal gespeichert – nur in diesem Browser, einschließlich aller Notizen.";
  } catch (error) {
   saving = false;
   $("saveToggle").setAttribute("aria-pressed", "false");
   $("saveToggle").textContent = "Antworten nur in diesem Browser speichern";
   $("storageStatus").textContent = "Speichern fehlgeschlagen. Die aktuellen Angaben sind nur in dieser Sitzung vorhanden; eine ältere lokale Kopie kann weiterhin bestehen.";
  }
 }
 function setSaving(value) {
  saving = value;
  $("saveToggle").setAttribute("aria-pressed", String(value));
  $("saveToggle").textContent = value ? "Lokale Speicherung beenden und Kopie löschen" : "Antworten nur in diesem Browser speichern";
 }
 function updateSummary() {
  const shortCount = data.answers.filter(Boolean).length;
  const diaryCount = data.days.filter(day => fields.slice(1).some(([name]) => day[name].trim())).length;
  $("shortProgress").textContent = shortCount + " von 10 beantwortet";
  $("shortBar").value = shortCount;
  $("diaryProgress").textContent = diaryCount + " von 14 Tagen mit Notizen";
  $("diaryBar").value = diaryCount;
  renderReport();
 }
 function renderQuestions() {
  const root = $("shortQuestions");
  root.replaceChildren();
  questions.forEach((question, index) => {
   const row = addText(root, "div", "", "short-row");
   const label = addText(row, "label", (index + 1) + ". " + question);
   const select = document.createElement("select");
   select.id = "short" + index;
   label.htmlFor = select.id;
   options.forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value || "Offen lassen";
    select.appendChild(option);
   });
   select.value = data.answers[index];
   select.addEventListener("change", () => { data.answers[index] = select.value; updateSummary(); persist(); });
   row.appendChild(select);
  });
  $("shortNote").value = data.note;
 }
 function renderDay() {
  $("daySelect").value = String(data.day);
  fields.forEach(([name, id]) => { $(id).value = data.days[data.day][name]; });
  $("previousDay").disabled = data.day === 0;
  $("nextDay").disabled = data.day === 13;
 }
 function renderReport() {
  const root = $("reportContent");
  root.replaceChildren();
  addText(root, "h3", "10 Fragen – eigene Angaben");
  let any = false;
  data.answers.forEach((answer, index) => {
   if (!answer) return;
   any = true;
   const entry = addText(root, "div", "", "report-entry");
   addText(entry, "strong", (index + 1) + ". " + questions[index]);
   addText(entry, "p", answer);
  });
  if (!any) addText(root, "p", "Noch keine Fragen beantwortet.");
  if (data.note.trim()) {
   const entry = addText(root, "div", "", "report-entry");
   addText(entry, "strong", "Beispiel für das Gespräch");
   addText(entry, "p", data.note);
  }
  addText(root, "h3", "Tagebuch");
  let dayCount = 0;
  data.days.forEach((day, index) => {
   if (!fields.some(([name]) => day[name].trim())) return;
   dayCount++;
   const entry = addText(root, "div", "", "report-entry");
   addText(entry, "strong", "Tag " + (index + 1) + (day.date ? " · " + day.date : ""));
   fields.slice(1).forEach(([name, , label]) => {
    if (day[name].trim()) addText(entry, "p", label + ": " + day[name]);
   });
  });
  if (!dayCount) addText(root, "p", "Noch keine Tagebucheinträge.");
  addText(root, "p", "Diese Angaben sind nicht diagnostisch. Ergebnisse anderer Fragebögen müssen separat betrachtet werden.");
 }
 function changeDay(index) {
  data.day = Math.max(0, Math.min(13, index));
  renderDay();
  persist();
 }
 $("daySelect").replaceChildren(...Array.from({length:14}, (_, index) => {
  const option = document.createElement("option");
  option.value = String(index);
  option.textContent = "Tag " + (index + 1);
  return option;
 }));
 $("daySelect").addEventListener("change", event => changeDay(Number(event.target.value)));
 $("previousDay").addEventListener("click", () => changeDay(data.day - 1));
 $("nextDay").addEventListener("click", () => changeDay(data.day + 1));
 fields.forEach(([name, id]) => $(id).addEventListener("input", event => {
  data.days[data.day][name] = event.target.value;
  updateSummary();
  persist();
 }));
 $("shortNote").addEventListener("input", event => {
  data.note = event.target.value;
  updateSummary();
  persist();
 });
 $("saveToggle").addEventListener("click", () => {
  if (!saving) { setSaving(true); persist(); return; }
  try {
   localStorage.removeItem(key);
   setSaving(false);
   $("storageStatus").textContent = "Lokale Kopie gelöscht. Die aktuellen Angaben bleiben bis zum Neuladen sichtbar.";
  } catch (error) {
   $("storageStatus").textContent = "Die lokale Kopie konnte nicht gelöscht werden. Bitte entferne die Website-Daten in den Browser-Einstellungen.";
  }
 });
 $("deleteSaved").addEventListener("click", () => {
  if (!confirm("Die lokale Kopie dieser Seite löschen? Die aktuellen Angaben bleiben bis zum Neuladen sichtbar.")) return;
  try {
   localStorage.removeItem(key);
   setSaving(false);
   $("storageStatus").textContent = "Lokale Kopie gelöscht und Speicherung ausgeschaltet.";
  } catch (error) {
   $("storageStatus").textContent = "Die lokale Kopie konnte nicht gelöscht werden. Bitte entferne die Website-Daten in den Browser-Einstellungen.";
  }
 });
 $("clearAll").addEventListener("click", () => {
  if (!confirm("Alle Angaben dieser Seite und ihre lokale Kopie löschen?")) return;
  try {
   localStorage.removeItem(key);
   setSaving(false);
   data = {version:1, answers:Array(10).fill(""), note:"", days:Array.from({length:14}, blankDay), day:0};
   renderQuestions(); renderDay(); updateSummary();
   $("storageStatus").textContent = "Alle Angaben dieser Seite und die lokale Sicherung wurden gelöscht.";
  } catch (error) {
   $("storageStatus").textContent = "Die lokale Kopie konnte nicht gelöscht werden. Angaben bleiben unverändert.";
  }
 });
 $("importFile").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
   if (file.size > 262144) throw new Error("Die Datei ist größer als 256 KB.");
   const imported = JSON.parse(await file.text());
   if (!valid(imported)) throw new Error("Die Datei enthält keine gültige Alltagssicherung.");
   if (!confirm("Aktuelle Angaben dieser Seite durch die Daten aus der Datei ersetzen?")) return;
   data = imported;
   renderQuestions(); renderDay(); updateSummary(); persist();
   $("importStatus").textContent = "Sicherung eingelesen. Bitte Angaben kontrollieren.";
  } catch (error) {
   $("importStatus").textContent = "Import fehlgeschlagen: " + error.message;
  } finally {
   event.target.value = "";
  }
 });
 $("themeToggle").addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $("themeToggle").setAttribute("aria-pressed", String(dark));
  $("themeToggle").textContent = dark ? "Dunkle Darstellung: an" : "Dunkle Darstellung: aus";
 });
 $("printReport").addEventListener("click", () => { renderReport(); window.print(); });
 $("downloadReport").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = "neurokompass-alltag.json"; document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  $("reportStatus").textContent = "Download angestoßen. Bitte die Datei vertraulich aufbewahren.";
 });
 const explanations = [
  "Zuerst ansehen, was tatsächlich gezählt wurde: beim ASRS Antworten nach festen Regeln, bei Lernbögen nur die gewählten Antworten. Fehlende Antworten begrenzen die Aussage.",
  "Ein Screening kann Anlass für eine weitere Abklärung geben. Selbst formulierte Lernfragen beschreiben Erfahrungen. Keines dieser Ergebnisse allein beweist oder widerlegt eine Diagnose.",
  "Beispiele aus Kindheit und Gegenwart, Auswirkungen und offene Fragen sammeln. Bei Belastung mit einer Fachperson auch Schlaf, Stimmung, Stress und körperliche Ursachen besprechen."
 ];
 function showStep(index) {
  document.querySelectorAll("[data-step]").forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.step) === index)));
  const explanation = $("stepExplanation");
  explanation.style.animation = "none";
  explanation.textContent = explanations[index];
  void explanation.offsetWidth;
  explanation.style.animation = "";
 }
 document.querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => showStep(Number(button.dataset.step))));
 try {
  const stored = localStorage.getItem(key);
  if (stored) {
   const parsed = JSON.parse(stored);
   if (!valid(parsed)) throw new Error("Ungültiges Datenformat");
   data = parsed;
   setSaving(true);
   $("storageStatus").textContent = "Lokal gespeicherte Angaben wiederhergestellt.";
  }
 } catch (error) {
  $("storageStatus").textContent = "Lokale Angaben konnten nicht gelesen werden. Eine vorhandene Kopie wurde nicht gelöscht.";
 }
 renderQuestions(); renderDay(); updateSummary(); showStep(0);
})();
