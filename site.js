// tablecli.github.io: keys like the app's, copy buttons, and the tabs.
(() => {
  const msg = document.getElementById("msg");
  const resting = msg ? msg.textContent : "";
  let timer;
  const say = (text) => {
    if (!msg) return;
    msg.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(() => (msg.textContent = resting), 2500);
  };

  // Copy buttons.
  for (const box of document.querySelectorAll(".cmd[data-copy]")) {
    const button = box.querySelector(".copy");
    if (!button) continue;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(box.dataset.copy);
        button.textContent = "copied";
        button.classList.add("done");
        say("Copied the command");
        setTimeout(() => {
          button.textContent = "copy";
          button.classList.remove("done");
        }, 1600);
      } catch {
        say("Select the command to copy it");
      }
    });
  }

  // A row of tabs: one selected, arrows move between them.
  const tabs = (row, pick) => {
    const all = [...row.querySelectorAll("[role=tab]")];
    const select = (tab, focus) => {
      for (const t of all) {
        t.setAttribute("aria-selected", String(t === tab));
        t.tabIndex = t === tab ? 0 : -1;
      }
      if (focus) tab.focus();
      pick(tab);
    };
    all.forEach((tab, i) => {
      tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;
      tab.addEventListener("click", () => select(tab, false));
      tab.addEventListener("keydown", (e) => {
        const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        select(all[(i + step + all.length) % all.length], true);
      });
    });
  };

  // The recordings.
  const clip = document.getElementById("clip");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (clip && calm) {
    clip.removeAttribute("autoplay");
    clip.pause();
    clip.controls = true;
  }
  const recordings = document.querySelector(".tabs");
  if (clip && recordings) {
    tabs(recordings, (tab) => {
      const name = tab.dataset.clip;
      clip.poster = `assets/${name}.jpg`;
      clip.src = `assets/${name}.mp4`;
      clip.setAttribute("aria-label", tab.dataset.label);
      if (!calm) clip.play().catch(() => {});
    });
  }

  // Ways to install.
  const ways = document.querySelector(".choose");
  if (ways) {
    tabs(ways, (tab) => {
      for (const way of document.querySelectorAll(".way")) {
        way.hidden = way.dataset.way !== tab.dataset.way;
      }
    });
  }

  // Keys: 1 to 4 focus a pane, 0 the top, g GitHub.
  const panes = ["install", "databases", "features", "start"];
  const focusPane = (id) => {
    for (const p of document.querySelectorAll(".pane")) p.classList.remove("focus");
    const pane = document.getElementById(id);
    if (!pane) return;
    pane.classList.add("focus");
    pane.scrollIntoView({ block: "start" });
    pane.focus({ preventScroll: true });
    history.replaceState(null, "", `#${id}`);
    say(pane.querySelector("h2").textContent.trim());
  };
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key >= "1" && e.key <= "4") {
      focusPane(panes[Number(e.key) - 1]);
    } else if (e.key === "0") {
      for (const p of document.querySelectorAll(".pane")) p.classList.remove("focus");
      history.replaceState(null, "", location.pathname);
      scrollTo({ top: 0 });
    } else if (e.key === "g") {
      location.href = "https://github.com/tablecli/tablecli";
    }
  });
})();
