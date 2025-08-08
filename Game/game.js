var count = 1;
var redLog = [];
var blueLog = [];

function handleClick(areaPos) {
    const xo = count % 2 === 0 ? "url(O.png)" : "url(X.png)";

    clickedArea = document.getElementById(areaPos);
    clickedArea.style.backgroundImage = xo;
    clickedArea.removeAttribute("onclick");
    clickedArea.style.cursor = "auto";

    const img = document.createElement("img");
    img.style.position = "absolute";
    img.src = xo;
      count++;
      NextTurn();
      WinCheck(areaPos);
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


const WinCheck = (areaPos) => {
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
      ["BotLeft", "MidMiddle", "TopRight"]
    ];

    for (const combo of winningCombs) {
        if (combo.every(pos => playerLog.includes(pos))) {
            turn.innerText = `${isRedTurn ? "Red" : "Blue"} Won`; 
            turn.style.color = `${isRedTurn ? "red" : "blue"}`;
            return;
        }
    }
};