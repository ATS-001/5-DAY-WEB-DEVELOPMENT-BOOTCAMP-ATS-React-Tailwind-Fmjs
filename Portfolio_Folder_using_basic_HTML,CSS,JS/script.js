let card = document.getElementsByClassName("card");

function vis() {
  if (card[0].style.display === "none") {
    card[0].style.display = "block";
  } else {
    card[0].style.display = "none";
  }
}

function FillForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  console.log("Name: " + name);
  console.log("Email: " + email);

  alert("Form Submitted successfully for: " + name);
}

function modeChange() {
  // Toggles the dark text state class on and off each time you click the button
  document.body.classList.toggle("dark-text-mode");
}

function toggleMenu() {
  let navLinks = document.getElementById("navLinks");
  if (window.innerWidth <= 768) {
    navLinks.classList.toggle("active");
  }
}
