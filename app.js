const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;


let i = 0;
document.querySelectorAll(".name .w").forEach(word => {
  const text = word.textContent;
  word.textContent = "";
  [...text].forEach(ch => {
    const s = document.createElement("span");
    s.className = "l";
    s.setAttribute("aria-hidden", "true");
    s.style.setProperty("--i", i++);
    s.textContent = ch;
    word.appendChild(s);
  });
});

const words = ["des sites web", "des bases de données", "des automatisations"];
const el = document.getElementById("word");
if (!reduce) {
  let n = 0;
  setInterval(() => {
    el.classList.add("out");
    setTimeout(() => {
      n = (n + 1) % words.length;
      el.textContent = words[n];
      el.classList.remove("out");
    }, 300);
  }, 2600);
} else {
  el.textContent = words.join(", ");
}


document.getElementById("theme").addEventListener("click", () => {
  const r = document.documentElement;
  const dark = r.dataset.theme
    ? r.dataset.theme === "dark"
    : !matchMedia("(prefers-color-scheme: light)").matches;
  r.dataset.theme = dark ? "light" : "dark";
});
