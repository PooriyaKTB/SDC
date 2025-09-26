document.addEventListener("DOMContentLoaded", () => {
  const quotesDiv = document.getElementById("quotes");
  const randomBtn = document.getElementById("randomBtn");
  const randomQuoteP = document.getElementById("randomQuote");
  const form = document.getElementById("quoteForm");

  function loadQuotes() {
    fetch("/quotes")
      .then(res => res.json())
      .then(quotes => {
        quotesDiv.innerHTML = "";
        quotes.forEach(q => {
          const p = document.createElement("p");
          p.textContent = `"${q.quote}" — ${q.author}`;
          quotesDiv.appendChild(p);
        });
      });
  }

  function loadRandomQuote() {
    fetch("/random-quote")
      .then(res => res.json())
      .then(q => {
        randomQuoteP.textContent = `"${q.quote}" — ${q.author}`;
      });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = document.getElementById("author").value;
    const quote = document.getElementById("quote").value;

    fetch("/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ author, quote })
    })
    .then(() => {
      form.reset();
      loadQuotes();
    });
  });

  randomBtn.addEventListener("click", loadRandomQuote);

  loadQuotes();
});
