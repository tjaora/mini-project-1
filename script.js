let name = "Niha";
let age = 26;
let favoriteColor = "black";

function updateProfile() {
  document.getElementById("personName").textContent = `Name: ${name}`;
  document.getElementById("personAge").textContent = `Age: ${age}`;
  document.getElementById("personColor").textContent = `Favorite Color: ${favoriteColor}`;
}

updateProfile();
