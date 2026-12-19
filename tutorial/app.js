{
  const $$ = (s, r = document) => [...r.querySelectorAll(s)], KEY = "sankey-tutorial-v1";
  const text = JSON.parse(document.getElementById("texts").textContent);
  let store = {};
  try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} };
  const marks = { yes: "✓", partly: "≈", no: "✗" };
  const names = $$(".view").map((v) => v.id);

  function paint() {
    let seen = 0, solved = 0;
    $$(".case").forEach((c) => {
      const grade = (store[c.id] || {}).grade;
      if (grade) seen++;
      if (grade === "yes") solved++;
      document.querySelector(`[data-mark="${c.id}"]`).textContent = marks[grade] || "";
      $$("[data-grade]", c).forEach((b) => {
        b.classList.toggle("active", b.dataset.grade === grade);
        b.setAttribute("aria-pressed", String(b.dataset.grade === grade));
      });
    });
    const total = $$(".case").length;
    document.getElementById("score").textContent = text.score
      .replace("{seen}", seen).replace("{total}", total).replace("{solved}", solved);
    document.getElementById("score-bar").style.width = (100 * seen) / total + "%";
  }
  function show() {
    const id = names.includes(location.hash.slice(1)) ? location.hash.slice(1) : names[0];
    $$(".view").forEach((v) => v.classList.toggle("is-hidden", v.id !== id));
    $$("#menu a").forEach((a) => {
      const on = a.hash === "#" + id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    // Switching language keeps the current case.
    $$("[data-language]").forEach((a) => { a.hash = id; });
    window.scrollTo(0, 0);
  }
  function reveal(c, open) {
    c.querySelector(".solution").classList.toggle("is-hidden", !open);
    const b = c.querySelector("[data-solution]");
    b.textContent = open ? text.hideSolution : text.showSolution;
    b.setAttribute("aria-expanded", String(open));
  }
  $$(".case").forEach((c) => {
    const area = c.querySelector("textarea");
    area.value = (store[c.id] || {}).answer || "";
    area.addEventListener("input", () => { store[c.id] = { ...store[c.id], answer: area.value }; save(); });
    reveal(c, false);
    c.querySelector("[data-solution]").addEventListener("click", () => {
      const open = c.querySelector(".solution").classList.contains("is-hidden");
      reveal(c, open);
      if (open) c.querySelector(".solution").scrollIntoView({ block: "start" });
    });
    $$("[data-grade]", c).forEach((b) => b.addEventListener("click", () => {
      store[c.id] = { ...store[c.id], grade: b.dataset.grade };
      save(); paint();
    }));
  });
  document.getElementById("print").addEventListener("click", () => window.print());
  document.getElementById("clear").addEventListener("click", () => {
    if (!confirm(text.confirmClear)) return;
    store = {}; save();
    $$(".case").forEach((c) => { c.querySelector("textarea").value = ""; reveal(c, false); });
    paint();
  });
  const tip = document.getElementById("tip");
  $$("path[data-tip]").forEach((p) => {
    p.addEventListener("pointermove", (e) => {
      tip.textContent = p.dataset.tip;
      tip.hidden = false;
      tip.style.left = Math.max(8, Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8)) + "px";
      tip.style.top = e.clientY + 18 + "px";
    });
    p.addEventListener("pointerleave", () => { tip.hidden = true; });
  });
  addEventListener("hashchange", show);
  show(); paint();
}
