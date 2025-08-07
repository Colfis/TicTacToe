const rects = document.getElementsByClassName("rect");

const count = 2;
rects.addEventListener("click", imageMapClick, false);


function handleClick(areaPos) {
    const x = count % 2 === 0 ? "O.png" : "X.png";
    const player = count % 2 === 0 ? "p1" : "p2";
    switch (areaPos) {

    }
    if(areaPos === "Top Left"){
      const img = document.createElement("img");
      img.src = x;
      img.style.zIndex = "1";
      img.style.position = "relative";
      img.style.top = "-330px";
      img.style.left = "-115px";
      document.body.appendChild(img);
    }

    }
