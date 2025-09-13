const clickMe = document.getElementById('clickMe');
const reset = document.getElementById('reset');
const panel__content = document.getElementById('panel__button');
const body = document.getElementById('main');
clickMe.onclick = function () {
    // The maximum value: FFFFFF 
    //In JavaScript, add 0x before a hexadecimal number
    var maxVal = 0xFFFFFF; // 16777215

    var randomNumber = Math.random() * maxVal;
    // convert the floating number to an integer 
    randomNumber = Math.floor(randomNumber);

    //convert integer to hex
    var randomColor = randomNumber.toString(16);
    body.style.backgroundColor = "#" + randomColor;
    body.style.transition = '1s'
    panel__content.classList.remove('justify-center');
    panel__content.classList.add('justify-between');
    reset.classList.remove('hidden');
    console.log(123);
}

reset.onclick = function () {
    reset.classList.add('hidden')
    panel__content.classList.add('justify-center');
    body.style.backgroundColor = "#000000";
}