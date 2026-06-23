// ===== Terminal boot sequence =====
const bootLines = [
  { text: "$ whoami", type: "prompt" },
  { text: "vikramadithya_k", type: "ok" },
  { text: "", type: "comment" },
  { text: "$ cat role.txt", type: "prompt" },
  { text: "Software Engineer II — Backend", type: "ok" },
  { text: "Oracle Financial Services Software", type: "comment" },
  { text: "", type: "comment" },
  { text: "$ uptime", type: "prompt" },
  { text: "99.99% — 100M+ req/month", type: "ok" },
  { text: "", type: "comment" },
  { text: "$ status --availability", type: "prompt" },
  { text: "open_to_sde2_roles: true ●", type: "ok" },
];

function typeBoot() {
  const container = document.getElementById("terminalBody");
  if (!container) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    // Render instantly, no animation
    container.innerHTML = bootLines
      .map(l => `<div class="line ${l.type}">${l.text || "&nbsp;"}</div>`)
      .join("");
    return;
  }

  let lineIndex = 0;

  function renderNextLine() {
    if (lineIndex >= bootLines.length) {
      const cursorLine = document.createElement("div");
      cursorLine.className = "line";
      cursorLine.innerHTML = '<span class="prompt">$</span> <span class="cursor"></span>';
      container.appendChild(cursorLine);
      return;
    }

    const lineData = bootLines[lineIndex];
    const lineEl = document.createElement("div");
    lineEl.className = `line ${lineData.type}`;
    container.appendChild(lineEl);

    if (!lineData.text) {
      lineEl.innerHTML = "&nbsp;";
      lineIndex++;
      setTimeout(renderNextLine, 120);
      return;
    }

    let charIndex = 0;
    const speed = lineData.type === "prompt" ? 28 : 14;

    function typeChar() {
      if (charIndex <= lineData.text.length) {
        lineEl.textContent = lineData.text.slice(0, charIndex);
        charIndex++;
        setTimeout(typeChar, speed);
      } else {
        lineIndex++;
        setTimeout(renderNextLine, lineData.type === "prompt" ? 200 : 320);
      }
    }
    typeChar();
  }

  renderNextLine();
}

document.addEventListener("DOMContentLoaded", typeBoot);

// ===== Placeholder links =====
// NOTE: Replace these with real profile URLs once available.
const linkedinLink = document.getElementById("linkedinLink");
const leetcodeLink = document.getElementById("leetcodeLink");

if (linkedinLink) {
  linkedinLink.href = "https://www.linkedin.com/in/REPLACE_ME";
}
if (leetcodeLink) {
  leetcodeLink.href = "https://leetcode.com/REPLACE_ME";
}
