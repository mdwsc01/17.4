const mainContainer = document.getElementById("mainContainer");
const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {
  box.addEventListener("mouseover", () => {
    const color = box.getAttribute("data-color");
    mainContainer.style.backgroundColor = color;
  });

  box.addEventListener("mouseout", () => {
    mainContainer.style.backgroundColor = "#ffffff";
  });
});
