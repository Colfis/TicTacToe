const rects = document.getElementsByClassName("rect");

rects.addEventListener("click", imageMapClick, false);

function handleClick(areaPos) {
    if(areaPos === "0,0,108,108"){
      const img = document.createElement("img");
      img.src = "x.png";
      img.zindex = "1";
      document.body.appendChild(img);
    }
      // You can replace this with any logic you want
    }
