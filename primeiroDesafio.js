let nome = "Kraus"
let xp = 10005

if (xp <= 1000) {
    console.log ("Seu nível é Ferro")
}
else if (xp >= 1001 && xp <= 2000) {
    console.log ("Seu nível é Bronze")
}
else if (xp >= 2001 && xp <= 5000) {
    console.log ("Seu nível é Prata")
}
else if (xp >= 5001 && xp <= 7000) {
    console.log ("Seu nível é Ouro")
}
else if (xp >= 7001 && xp <= 8000) {
    console.log ("Seu nível é Platina")
}
else if (xp >= 8001 && xp <= 9000) {
    console.log ("Seu nível é Ascendente")
}
else if (xp >= 9001 && xp <= 10000) {
    console.log ("Seu nível é Imortal")
}
else {
    console.log ("Seu nível é Radiante")
}

console.log ("O Heroi de nome " + nome + " esta no nivel de " + xp)
