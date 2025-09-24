// your JavaScript file
const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

const paragraphOne = document.createElement("p");
paragraphOne.textContent = "Hey I'm red!";
paragraphOne.style.color = "red";

const headingThree = document.createElement("h3");
headingThree.textContent = "I'm a blue h3!";
headingThree.style.color = "blue";

const divTag = document.createElement("div");
divTag.style.border ="2px solid black";
divTag.style.backgroundColor = "pink";

const h1Tag = document.createElement("h1");
h1Tag.textContent = "I'm in a div";

const pTag = document.createElement("p");
pTag.textContent = "ME TOO!";

container.appendChild(content);
container.appendChild(paragraphOne);
container.appendChild(headingThree);

divTag.appendChild(h1Tag);
divTag.appendChild(pTag);
container.appendChild(divTag);
