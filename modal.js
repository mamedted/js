function alert2(a = "Alert", b = "green") {
  let div = create("div");
  div.style.top = "-40px";
  div.classList.add(
    "p-abs",
    "wd350",
    `bg-${b}`,
    "brr8",
    "flex",
    "fcx",
    "padtb10",
    "op0",
    "white",
    "transition"
  );
  div.innerHTML = `<p>${a}</p>`;

  setTimeout(() => {
    div.style.top = "10px";
    div.style.opacity = "1";

    setTimeout(() => {
      div.style.opacity = 0;
    }, 1500);
  }, 250);
  q("body").append(div);
}

function prompt2(a = "Enter value", b = "") {
  let div = create("div");
  div.classList.add(
    "wd350",
    "p-abs",
    "tp10",
    "flex",
    "fcy",
    "column",
    "bg-gray",
    "padb10"
  );
  div.innerHTML = `
        <p class="white mb5 mt10">${a}</p>
        <input class="inp" value=${b}>
        <div class="flex gap25">
          <button class="mt10 padtb4 padrl10 bg-green white bn saveBtn">Save</button>
          <button class="mt10 padtb4 padrl10 bg-gray  white  br1 solid br-white cancelBtn">Cancel</button>
          </div>
        `;

  setTimeout(() => {
    div.style.display = "flex";
  }, 250);

  let saveBtn = div.querySelector(".saveBtn");
  let cancelBtn = div.querySelector(".cancelBtn");
  saveBtn.onclick = () => {
    let input = div.querySelector(".inp").value;
    return input;
  };
  cancelBtn.onclick = () => {
    div.remove();
  };

  q("body").append(div);
}
