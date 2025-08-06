const rects = document.getElementsByClassName("rect");




rects.addEventListener("click", imageMapClick, false);

const imageMapClick = (event) => {
  const warn = "preventDefault() won't let you check this!\n";
  document.getElementById("title").innerText += warn;
  event.preventDefault();
}
