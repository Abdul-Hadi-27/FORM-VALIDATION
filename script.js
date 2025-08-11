const formpage=document.querySelector(".formValid")
const formcontent=document.querySelector(".form-head")
const form=document.querySelector(".form")
const btn=document.querySelector("button")
const username1=document.querySelector("#username")
const password=document.querySelector("#password")
let nm=document.querySelector(".hide")
let psw=document.querySelector(".hide2")
form.addEventListener("submit", function(e) {
  e.preventDefault();

  // reset previous errors
  nm.style.display = "none";
  psw.style.display = "none";

  const ulen = username1.value.trim().length;
  const plen = password.value.trim().length;

  let isValid = true;

  // Username validation
  if (ulen <= 2) {
    nm.style.display = "block"; // show username error
    isValid = false;
  }
   else if (!username1.value.includes("@")) {
    nm.textContent = "Username must contain '@'.";
    nm.style.display = "block";
    isValid = false;
  } 
  
  else {
    nm.style.display = "none";
  }

  // Password validation
  if (plen < 8) {
    psw.style.display = "block"; // show password error
    isValid = false;
  } else {
    psw.style.display = "none";
  }

  if (isValid) {
    // sab sahi ho to real submit kar do (ya aage ka logic)
   alert("Congratulations, your form is submitted successfully 🎉")
    form.submit();

  }
});