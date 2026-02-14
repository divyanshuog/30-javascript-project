const length1 = 20;
const num = "abcdefghijklmnopqrst47320914823"
let char = "";

while(length1 > char.length){
    char += Math.round(Math.random() * num.length);
}

console.log(char);