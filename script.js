let rock = document.getElementById("Rock");
let paper = document.getElementById("Paper");
let scissors = document.getElementById("Scissors");
let selected = null;
let result = document.getElementById("Result");
let possible = ["Rock","Paper","Scissors"];
function select(n) {
    let index = possible.indexOf(selected)
    selected = n;
    let selected2 = possible[Math.floor(Math.random()*2.95)];
    let index2 = possible.indexOf(selected2)
    if (selected2 == selected) {
        result.innerHTML = "Tie";
    } else if ((index2-1)%possible.length == index) {
        result.innerHTML = "Loss"
    } else {
        result.innerHTML = "Win"
    }
}
rock.addEventListener("click",function(){select("Rock")})
paper.addEventListener("click",function(){select("Paper")})
scissors.addEventListener("click",function(){select("Scissors")})
