const quoteText = document.getElementById("quote");
const authorName = document.getElementById("author");
const generateQuote = document.getElementById("generate-quote");

const newQuote = document.getElementById("quote-input");
const newAuthor = document.getElementById("author-input");
const submitQuote = document.getElementById("add-quote");

async function getData() {
  fetch("http://127.0.0.1:3000/")
  .then((response) => {
    if (!response.ok) throw new Error("Response not OK");
    return response.text();
  })
  .then((text) => {
    const quote = JSON.parse(text)
    document.getElementById("quote").innerText = quote.quote;
    document.getElementById("author").innerText = `Author: ${quote.author}`;
  })
  .catch((err) => {
    console.error("Fetch error:", err);
    document.getElementById("quote").innerText = "Fetch error";
  });
}
document.getElementById("generate-quote").addEventListener("click", getData);

window.onload = getData;