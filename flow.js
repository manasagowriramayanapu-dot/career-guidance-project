document.addEventListener("DOMContentLoaded", () => {

  const data = JSON.parse(localStorage.getItem("userData"));

  if (data) {
    const resultBoxes = document.querySelectorAll(".branch .box");

    resultBoxes.forEach(box => {
      if (box.innerText.toLowerCase().includes(data.result)) {
        box.style.border = "2px solid #4ade80";
        box.style.boxShadow = "0 0 20px #4ade80";
      }
    });
  }

});