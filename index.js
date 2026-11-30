// Refactor the code so that it uses .addEventListener()
// when you click the SAVE INPUT button
let inputBtn = document.querySelector('#input-btn');
function saveLead() {
    console.log("Button clicked!")
}

inputBtn.addEventListener('click', saveLead);