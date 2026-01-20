[...q("body").children].forEach((ele) => {
  let classname = [...ele.classList];

  let color = classname.find((i) => i.startsWith("c"));
  if (color) ele.style.color = color.replace("c-", "");

  let bg = classname.find((i) => i.startsWith("bg"));
  if (bg) ele.style.backgroundColor = bg.replace("bg-", "");

  let height = classname.find((i) => i.startsWith("ht"));
  if (height) ele.style.height = height.replace("ht", "") + "px";

  let width = classname.find((i) => i.startsWith("wd"));
  if (width) ele.style.width = width.replace("wd", "") + "px";

  let px = classname.find((i) => i.startsWith("px"));
  if (px) ele.style.fontSize = px.replace("px", "") + "px";

  let border = classname.find((i) => i.startsWith("br"));
  if (border) ele.style.border = "1px solid black";
});
