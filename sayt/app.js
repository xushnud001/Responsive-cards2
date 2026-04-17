

const container = document.createElement("div");
container.style.display = "flex";
container.style.justifyContent = "center";
container.style.gap = "30px";
container.style.marginTop = "60px";
container.style.fontFamily = "Arial";
document.body.appendChild(container);


const card1 = document.createElement("div");
card1.style.width = "250px";
card1.style.padding = "20px";
card1.style.border = "2px solid black";
card1.style.textAlign = "center";
card1.style.borderRadius = "10px";

const img1 = document.createElement("img");
img1.src = "./twitter.svg";
img1.style.width = "50px";

const title1 = document.createElement("h2");
title1.innerText = "TWITTER";

const text1 = document.createElement("p");
text1.innerText = "Lorem ipsum dolor sit amet, consectetur adipisicing elit.";


const btn = document.createElement("button");
btn.textContent = "READ MORE";
btn.classList.add("read-more-btn");
btn.style.backgroundColor = "black";
btn.style.color = "white";
btn.style.border = "none";
btn.style.padding = "10px 20px";
btn.style.borderRadius = "5px";
btn.style.cursor = "pointer";

card1.appendChild(img1);
card1.appendChild(title1);
card1.appendChild(text1);
card1.appendChild(btn);


const card2 = document.createElement("div");
card2.style.width = "250px";
card2.style.padding = "20px";
card2.style.border = "2px solid black";
card2.style.textAlign = "center";
card2.style.borderRadius = "10px";

const img2 = document.createElement("img");
img2.src = "./instagram.svg";
img2.style.width = "50px";

const title2 = document.createElement("h2");
title2.innerText = "INSTAGRAM";

const text2 = document.createElement("p");
text2.innerText = "Lorem ipsum dolor sit amet, consectetur adipisicing elit.";

const btn2 = document.createElement("button");
btn2.textContent = "READ MORE";
btn2.classList.add("read-more-btn");
btn2.style.backgroundColor = "black";
btn2.style.color = "white";
btn2.style.border = "none";
btn2.style.padding = "10px 20px";
btn2.style.borderRadius = "5px";
btn2.style.cursor = "pointer";

card2.appendChild(img2);
card2.appendChild(title2);
card2.appendChild(text2);
card2.appendChild(btn2);


const card3 = document.createElement("div");
card3.style.width = "250px";
card3.style.padding = "20px";
card3.style.border = "2px solid black";
card3.style.textAlign = "center";
card3.style.borderRadius = "10px";

const img3 = document.createElement("img");
img3.src = "./youtube.svg";
img3.style.width = "50px";

const title3 = document.createElement("h2");
title3.innerText = "YOUTUBE";

const text3 = document.createElement("p");
text3.innerText = "Lorem ipsum dolor sit amet, consectetur adipisicing elit.";

const btn3 = document.createElement("button");
btn3.textContent = "READ MORE";
btn3.classList.add("read-more-btn");
btn3.style.backgroundColor = "black";
btn3.style.color = "white";
btn3.style.border = "none";
btn3.style.padding = "10px 20px";
btn3.style.borderRadius = "5px";
btn3.style.cursor = "pointer";

card3.appendChild(img3);
card3.appendChild(title3);
card3.appendChild(text3);
card3.appendChild(btn3);


container.appendChild(card1);
container.appendChild(card2);
container.appendChild(card3);