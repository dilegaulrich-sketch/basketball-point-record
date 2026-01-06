
let score1 = 0
let score2 = 0
document.getElementById("score_1").textContent = score1
document.getElementById("score_2").textContent = score2

let scoreA = document.getElementById("score_1")
let scoreB = document.getElementById("score_2")

function number1() {
    score1 += 1
    scoreA.textContent = score1
}
function number2() {
    score1 += 2
    scoreA.textContent = score1
}
function number3() {
    score1 += 3
    scoreA.textContent = score1
}

function number() {
    score2 += 1
    scoreB.textContent = score2
}
function numberZ() {
    score2 += 2
    scoreB.textContent = score2
}
function numberZZ() {
    score2 += 3
    scoreB.textContent = score2
}




