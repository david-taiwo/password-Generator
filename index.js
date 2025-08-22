const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let password1El = document.getElementById("password1-el")
let password2El = document.getElementById("password2-el")



function generatePassword() {
    let password1 = "";
    let password2 = "";
    for (let i = 0; i < 12; i++) {
        password1 += characters[Math.floor(Math.random() * characters.length)];
        password2 += characters[Math.floor(Math.random() * characters.length)];
    }
    document.getElementById("password1-el").textContent = password1;
    document.getElementById("password2-el").textContent = password2;
}

// function generatePassword() {
//     for (let i = 0; i < 16; i++) {
//         let randomIndex1 = Math.floor(Math.random() * characters.length)
//         let randomIndex2 = Math.floor(Math.random() * characters.length)
//         let randPass1 = characters[randomIndex1]
//         let randPass2 = characters[randomIndex2]
//         password1El.textContent += randPass1 
//         password2El.textContent += randPass2
//         console.log(randPass1)
//     }
// }

// console.log(generatePassword())



