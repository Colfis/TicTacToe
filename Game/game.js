var count = 1;
var redLog = [];
var blueLog = [];

function handleClick(areaPos) {
  const xo = count % 2 === 0 ? "url(O.png)" : "url(X.png)";

  const clickedArea = document.getElementById(areaPos);
  clickedArea.style.backgroundImage = xo;
  clickedArea.removeAttribute("onclick");
  clickedArea.style.cursor = "auto";

  const img = document.createElement("img");
  img.style.position = "absolute";
  img.src = xo;
  count++;
  NextTurn();
  if (WinCheck(areaPos)) {
    const board = document.getElementsByClassName("cell");
    for (let i = 0; i < board.length; i++) {
      board[i].removeAttribute("onclick");
      board[i].style.cursor = "auto";
    }
    const resetBtn = document.createElement("button");
    resetBtn.id = "resetBtn";
    resetBtn.value = "Reset";
    resetBtn.addEventListener("click", () => {})
    document.getElementById("resetBtn").appendChild(resetBtn);
  }
}

const NextTurn = () => {
  var turn = document.getElementById("turn");
  if (count % 2 == 0) {
    turn.innerText = `Opponents Turn #${count}`;
    turn.style.color = "blue";
    return;
  } else {
    turn.innerText = `Your Turn #${count}`;
    turn.style.color = "red";
  }
};

//Checking win based on log where all positions are addet to
const WinCheck = (areaPos) => {
  //Draw Condition
  if (count === 10) {
    turn.innerText = "Draw";
    turn.style.color = "purple";
  }

  //Deciding on Which count to use based on count modulo
  const isRedTurn = count % 2 === 0;
  const playerLog = isRedTurn ? redLog : blueLog;

  playerLog.push(areaPos);

  const winningCombs = [
    ["TopLeft", "TopMiddle", "TopRight"],
    ["MidLeft", "MidMiddle", "MidRight"],
    ["BotLeft", "BotMiddle", "BotRight"],
    ["TopLeft", "MidLeft", "BotLeft"],
    ["TopMiddle", "MidMiddle", "BotMiddle"],
    ["TopRight", "MidRight", "BotRight"],
    ["TopLeft", "MidMiddle", "BotRight"],
    ["BotLeft", "MidMiddle", "TopRight"],
  ];

  //Checking if player won with log
  for (const combo of winningCombs) {
    if (combo.every((pos) => playerLog.includes(pos))) {
      turn.innerText = `${isRedTurn ? "Red" : "Blue"} Won`;
      turn.style.color = `${isRedTurn ? "red" : "blue"}`;
      return true;
    }
  }
};
