let palindromeInputEl = document.querySelector("#inputEL");
let buttonEl = document.querySelector("#submitBtn");
let resultEL = document.querySelector("#resultEL");

buttonEl.addEventListener('click', ()=> {
resultEL.innerHTML = palindromeInputEl.value;
})