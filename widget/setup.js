const button = document.getElementById("copy-script");
const message = document.getElementById("copy-message");
const fallback = document.getElementById("script-fallback");
let source = "";

async function loadScript() {
  button.disabled = true;
  button.textContent = "Loading script…";
  try {
    const response = await fetch("./Bookhouse.js?v=4");
    if (!response.ok) throw new Error("The widget code could not load.");
    source = await response.text();
    if (!source.startsWith("// Variables used by Scriptable.")) throw new Error("Unexpected response.");
    button.textContent = "Copy Bookhouse script";
    message.textContent = "";
  } catch {
    source = "";
    button.textContent = "Try loading again";
    message.textContent = "The widget code could not load. Check your connection and try again.";
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", async () => {
  if (!source) {
    await loadScript();
    return;
  }
  try {
    await navigator.clipboard.writeText(source);
    button.textContent = "Copied";
    message.textContent = "Open Scriptable, tap +, and paste the code.";
    fallback.hidden = true;
  } catch {
    fallback.value = source;
    fallback.hidden = false;
    fallback.focus();
    fallback.select();
    message.textContent = "Touch and hold the selected code, then choose Copy.";
  }
});

void loadScript();
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("../sw.js").catch(() => {});
}
