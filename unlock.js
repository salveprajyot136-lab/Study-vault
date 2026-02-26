let timer;

document.getElementById("screen").addEventListener("touchstart", () => {
  timer = setTimeout(openVault, 5000);
});

document.getElementById("screen").addEventListener("touchend", () => {
  clearTimeout(timer);
});

function openVault() {

  if (!localStorage.getItem("p1")) {
    setupPasswords();
    return;
  }

  const input = prompt("Enter password");
  if (!input) return;

  const h = hash(input);

  if (h === localStorage.p1 || h === localStorage.p2) {
    window.location.href = "secret.html";
  }
}

function setupPasswords() {
  const a = prompt("Set YOUR password (anything)");
  const b = prompt("Set THEIR password (anything)");

  localStorage.p1 = hash(a);
  localStorage.p2 = hash(b);

  alert("Study vault ready");
}

function hash(text) {
  let h = 0;
  for (let i = 0; i < text.length; i++) {
    h = (h << 5) - h + text.charCodeAt(i);
  }
  return h.toString();
}