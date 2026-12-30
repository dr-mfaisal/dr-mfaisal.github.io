"use strict";
const printCv = document.getElementById("print-cv");
if (printCv) {
  printCv.hidden = false;
  printCv.addEventListener("click", () => window.print());
}

