const rects = document.getElementsByClassName("rect");

const count = 2;
rects.addEventListener("click", imageMapClick, false);
const whosTurn = 0;

function handleClick(areaPos) {
    const xo = count % 2 === 0 ? "O.png" : "X.png";
    const player = count % 2 === 0 ? "p1" : "p2";
    const img = document.createElement("img");
    switch (areaPos) {
        case "Top Left":
          img.src = xo;
          img.style.zIndex = "1";
          img.style.position = "absolute";
          img.style.left = "42.7%";
          img.style.bottom = "58%";
          document.body.appendChild(img);
          img.style.margin = "0px";
          img.style.padding = "0px";
          break;
        case "Top Middle":
          img.src = xo;
          img.style.zIndex = "2";
          img.style.position = "absolute";
          img.style.left = "50.7%";
          img.style.bottom = "58%";
          document.body.appendChild(img);
          break;
    } 

    }
