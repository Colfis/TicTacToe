var count = 1;


function handleClick(areaPos) {
    const xo = count % 2 === 0 ? "O.png" : "X.png";
    const player = count % 2 === 0 ? "blue" : "red";
    const img = document.createElement("img");
    img.style.position = "absolute";
    img.src = xo;
      count++;
      NextTurn();
    }

const NextTurn = () => {
    const turn = document.getElementById("turn");
    if (count % 2 == 0) {
      turn.innerText = `Opponents Turn #${count}`;
      turn.style.color = "blue";
      return;
    } else {
      turn.innerText = `Your Turn #${count}`;
      turn.style.color = "red";
    }
};
