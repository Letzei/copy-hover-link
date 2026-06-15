let lastHref = null;

document.addEventListener("mouseover", (event) => {
  const link = event.target.closest?.("a[href]");
  if (link) lastHref = link.href;
}, true);

document.addEventListener("keydown", async (event) => {
  // Shortcut: Ctrl+Y
  const wanted =
    event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey &&
    !event.metaKey &&
    event.key.toLowerCase() === "y";

  if (!wanted || !lastHref) return;

  event.preventDefault();
  event.stopPropagation();

  try {
    await navigator.clipboard.writeText(lastHref);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = lastHref;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
}, true);
