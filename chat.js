const chatBox = document.getElementById("chat");
const ref = firebase.database().ref("chat");

function send() {
  const t = msg.value;
  if (!t) return;

  ref.push({ text: t });
  msg.value = "";
}

ref.on("child_added", snap => {
  const d = snap.val();
  const div = document.createElement("div");
  div.className = "msg me";
  div.innerText = d.text;

  div.onclick = () => {
    navigator.share({ text: d.text });
  };

  chatBox.appendChild(div);
});

function loginInstagram() {
  const clientId = "YOUR_INSTAGRAM_CLIENT_ID";
  const redirect = "YOUR_REDIRECT_URL";

  window.location.href =
    "https://api.instagram.com/oauth/authorize" +
    "?client_id=" + clientId +
    "&redirect_uri=" + redirect +
    "&scope=user_profile,user_media" +
    "&response_type=code";
}