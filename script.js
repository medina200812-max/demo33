let authorInput = document.querySelector(".authorInput");
let blogInput = document.querySelector(".blogInput");
let dateInput = document.querySelector(".dateInput");
let actionInput = document.querySelector(".actionInput");
let imageInput = document.querySelector(".imageInput");
let button = document.querySelector("button");
button.addEventListener("click", function () {
  let file = imageInput.files[0];
  let imageURL = URL.createObjectURL(file);
  let table = document.querySelector(".table");
  let box = document.createElement("div");
  box.innerHTML = `<div style = " display: flex;
        flex-direction: row;
        width: 1000px;
        justify-content: space-between;
        padding: 10px;"  class="info">
         <img src="${imageURL}" width="50">
            <p><b>${authorInput.value}</b></p>
            <p><b>${blogInput.value}</b></p>
            <p><b>${actionInput.value}</b></p>
            <p><b>${actionInput.value}</b></p>
          </div>`;
  table.appendChild(box);
  authorInput.value = "";
  blogInput.value = "";
  dateInput.value = "";
  actionInput.value = "";
});

let menu = document.querySelector(".menu");
let bl = document.querySelector(".bl");
bl.addEventListener("click", function () {
  menu.classList.toggle("lo");
});