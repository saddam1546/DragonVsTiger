
function loginAdmin() {
  const password = document.getElementById("password").value;

  if (password === "admin123") {
    document.getElementById("login").hidden = true;
    document.getElementById("dashboard").hidden = false;
  } else {
    document.getElementById("loginMessage").textContent =
      "Incorrect password!";
  }
}

function saveSettings() {
  const settings = {
    gameName: document.getElementById("gameName").value,
    gameTimer: document.getElementById("gameTimer").value,
    startingPoints: document.getElementById("startingPoints").value,
    sound: document.getElementById("sound").value
  };

  localStorage.setItem(
    "dragonTigerSettings",
    JSON.stringify(settings)
  );

  document.getElementById("saveMessage").textContent =
    "Settings saved on this device!";
}

function logoutAdmin() {
  document.getElementById("dashboard").hidden = true;
  document.getElementById("login").hidden = false;
  document.getElementById("password").value = "";
}
