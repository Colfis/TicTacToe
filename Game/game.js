var count = 1;


function handleClick(areaPos) {
    const xo = count % 2 === 0 ? "O.png" : "X.png";
    const player = count % 2 === 0 ? "blue" : "red";
    const img = document.createElement("img");
    img.style.position = "absolute";
    img.src = xo;
    switch (areaPos) {
        case "Top Left":
          img.style.left = "45.1%";
          img.style.bottom = "72%";
          break;
        case "Top Middle":
          img.style.left = "48.4%";
          img.style.bottom = "72%";
          break;
        case "Top Right":
          img.style.left = "51.7%";
          img.style.bottom = "72%";
          break;
        case "Mid Left":
          img.style.left = "45.1%";
          img.style.bottom = "63.2%";
          break;
        case "Mid Middle":
          img.style.left = "48.4%";
          img.style.bottom = "63.2%";
          break;
        case "Mid Right":
          img.style.left = "51.7%";
          img.style.bottom = "63.2%";
          break;
        case "Bot Left":
          img.style.left = "45.1%";
          img.style.bottom = "54.4%";
          break;
        case "Bot Middle":
          img.style.left = "48.4%";
          img.style.bottom = "54.4%";
          break;
        case "Bot Right":
          img.style.left = "51.7%";
          img.style.bottom = "54.4%";
          break;
    } 
      count++;
      document.body.appendChild(img);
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
