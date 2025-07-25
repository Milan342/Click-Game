let score = document.querySelector(".score");
let btn = document.querySelector("button");
let timer = document.querySelector("#timerP")
let btnClicked = 0;
let gameStarted = false;
let body = document.querySelector("body");
const endGameOverlay= document.querySelector("#endGame")
const restartBtn= document.getElementById('restartBtn')
restartBtn.addEventListener("click",()=>{
    location.reload();
})
function generateRandomPercentage() {
    return Math.floor(Math.random() * 90) + 1;
}
let position_top = 0, position_left = 0;

function checkRadio() {
    const radios = document.getElementsByName("timer");

    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            return radios[i].value;
        }
    }

    alert("No option selected.");
}
function endTheGame(score){
    const finalScore=document.querySelector("#finalScore")
    finalScore.innerText= score;
    endGameOverlay.style.display="flex"
}

btn.addEventListener("click", () => {
    btnClicked++;

    let sec = checkRadio();

    score.innerText = `Score: ${btnClicked}`
    position_top = generateRandomPercentage();
    position_left = generateRandomPercentage();

    btn.style.top = `${position_top}%`;
    btn.style.left = `${position_left}%`;




    //Timer functions
    if (!gameStarted) {
        gameStarted = true;
        timer.innerText = `${sec}s`

        intervalId = setInterval(() => {
            sec--;
            timer.innerText = `${sec}s`
            if (sec == 0) {

                clearInterval(intervalId);
                endTheGame(btnClicked)
            }

        }, 1000);
    }
})


