console.log("cheking for connection");

const title = document.querySelector("#title");
title.classList.add("title")
const message = document.querySelector("#message");
message.textContent = "Hello world"

console.log(title.textContent);
console.log(document);
console.log(title+message);