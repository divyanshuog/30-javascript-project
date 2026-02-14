const passInput = document.querySelector(".passInput");
const passBtn = document.querySelector(".passBtn");
const copyBtn = document.querySelector(".copyBtn");
const copyMessage = document.getElementById("copyMessage");


const passwordLength = 18;
const upperCaseChar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCaseChar = "abcdefghijklmnopqrstuvwxyz";
const number = "123456789";
const symbol = "!@#$%^&*_+";
const allChars = upperCaseChar + lowerCaseChar + number + symbol;

const generatePassword = ()=> {
    let password = "";

    password += upperCaseChar[Math.round(Math.random() * upperCaseChar.length)];
    password += lowerCaseChar[Math.round(Math.random() * lowerCaseChar.length)];
    password += number[Math.round(Math.random() * number.length)];
    password += symbol[Math.round(Math.random() * symbol.length)];

    while(passwordLength > password.length){
        password += allChars[Math.round(Math.random() * allChars.length)]
    }

    passInput.value = password;
}

const copyPassword = ()=>{
    passInput.select();
    navigator.clipboard.writeText(passInput.value);
    copyMessage.style.display = "block";

    setTimeout(() => {
        copyMessage.style.display = "none";
    }, 2000);
}

passBtn.addEventListener("click",generatePassword);
copyBtn.addEventListener("click",copyPassword);



generatePassword();
