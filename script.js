let themeToggleBtn = document.getElementById("themeToggle");
let liveClock = document.getElementById("liveClock");
let contactForm = document.getElementById("contactForm");
let messageArea = document.getElementById("messageArea");
let successMsg = document.getElementById("successMsg");

themeToggleBtn.addEventListener("click", function () {
  let body = document.body;

  if (body.classList.contains("light-mode")) {
    body.classList.remove("light-mode");
    themeToggleBtn.textContent = "🌙";
  } else {
    body.classList.add("light-mode");
    themeToggleBtn.textContent = "☀️";
  }
});

function updateClock() {
  let now = new Date();

  liveClock.textContent = now.toLocaleTimeString("en-US", { hour12: true });
}

updateClock();
setInterval(updateClock, 1000);



contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  let nameVal = document.getElementById("fullName").value.trim();
  let emailVal = document.getElementById("emailInput").value.trim();
  let msgVal = document.getElementById("messageArea").value.trim();
  let selectVal = document.getElementById("subjectSelect").value;
  let agreeVal = document.getElementById("agreeCheck").checked;

  let nameErr = document.getElementById("nameErr");
  let emailErr = document.getElementById("emailErr");
  let msgErr = document.getElementById("msgErr");
  let selectErr = document.getElementById("selectErr");
  let radioErr = document.getElementById("radioErr");
  let checkErr = document.getElementById("checkErr");

  nameErr.textContent = "";
  emailErr.textContent = "";
  msgErr.textContent = "";
  selectErr.textContent = "";
  radioErr.textContent = "";
  checkErr.textContent = "";
  successMsg.classList.add("hidden");

  if (nameVal === "") {
    nameErr.textContent = "Name is required.";
    isValid = false;
  } else if (nameVal.length < 3) {
    nameErr.textContent = "Name must be at least 3 characters.";
    isValid = false;
  }

  if (emailVal === "") {
    emailErr.textContent = "Email is required.";
    isValid = false;
  } else if (emailVal.indexOf("@") === -1 || emailVal.indexOf(".") === -1) {
    emailErr.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  let radios = document.querySelectorAll("input[name='inquiryType']");
  let radioChosen = false;
  let r = 0;
  for (r = 0; r < radios.length; r++) {
    if (radios[r].checked) {
      radioChosen = true;
    }
  }
  if (!radioChosen) {
    radioErr.textContent = "Please select an inquiry type.";
    isValid = false;
  }

  if (selectVal === "") {
    selectErr.textContent = "Please select a subject.";
    isValid = false;
  }

  if (!agreeVal) {
    checkErr.textContent = "You must agree to be contacted.";
    isValid = false;
  }

  if (msgVal === "") {
    msgErr.textContent = "Message cannot be empty.";
    isValid = false;
  }

  if (isValid) {
    successMsg.classList.remove("hidden");
    successMsg.textContent =
      "Message sent! I'll get back to you soon, " + nameVal + ".";
    contactForm.reset();
    // character counter removed
  }
});
