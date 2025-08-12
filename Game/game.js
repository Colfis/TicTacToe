var count = 1;
var round = document.getElementById("title");
var roundCount = 1;
var redLog = [];
var blueLog = [];
var turn = document.getElementById("turn");
var TOP_LEFT = "TopLeft";
var TOP_MIDDLE = "TopMiddle";
var TOP_RIGHT = "TopRight";
var MID_LEFT = "MidLeft";
var MID_MIDDLE = "MidMiddle";
var BOT_LEFT = "BotLeft";
var MID_RIGHT = "MidRight";
var BOT_MIDDLE = "BotMiddle";
var BOT_RIGHT = "BotRight";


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
  //Checking if Won
  if (WinCheck(areaPos)) {
    //Removing onclick attributes
    const board = document.getElementsByClassName("cell");
    for (let i = 0; i < board.length; i++) {
      board[i].removeAttribute("onclick");
      board[i].style.cursor = "auto";
    }
    //Making Play Again Button visible
    document.getElementById("resetBtn").style.visibility = "visible";
  }
}

const NextTurn = () => {
  if (count % 2 === 0) {
    turn.innerText = `Opponents Turn #${count}`;
    turn.style.color = "blue";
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
    document.getElementById("resetBtn").style.visibility = "visible";
  }

  //Deciding on Which count to use based on count modulo
  const isRedTurn = count % 2 === 0;
  const playerLog = isRedTurn ? redLog : blueLog;

  playerLog.push(areaPos);

  const winningCombs = [
    [TOP_LEFT, TOP_MIDDLE, TOP_RIGHT],
    [MID_LEFT, MID_MIDDLE, MID_RIGHT],
    [BOT_LEFT, BOT_MIDDLE, BOT_RIGHT],
    [TOP_LEFT, MID_LEFT, BOT_LEFT],
    [TOP_MIDDLE, MID_MIDDLE, BOT_MIDDLE],
    [TOP_RIGHT, MID_RIGHT, BOT_RIGHT],
    [TOP_LEFT, MID_MIDDLE, BOT_RIGHT],
    [BOT_LEFT, MID_MIDDLE, TOP_RIGHT],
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

//Resetting function resetting values and cells
function resetGame() {
  const board = document.getElementsByClassName("cell");
  redLog = [];
  blueLog = [];
  count = 1;
  roundCount++;
  round.innerHTML = `Round ${roundCount}`;
  const boardLayout = [
    TOP_LEFT,
    TOP_MIDDLE,
    TOP_RIGHT,
    MID_LEFT,
    MID_MIDDLE,
    MID_RIGHT,
    BOT_LEFT,
    BOT_MIDDLE,
    BOT_RIGHT,
  ];
  for (let i = 0; i < board.length; i++) {
    board[i].setAttribute("onclick", `handleClick('${boardLayout[i]}')`);
    board[i].style.backgroundImage = "none";
    board[i].style.cursor = "pointer";
    document.getElementById("resetBtn").style.visibility = "hidden";
    turn.innerText = `Your Turn #${count}`;
    turn.style.color = "red";

  }
}
