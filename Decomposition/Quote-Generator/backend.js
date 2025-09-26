import express from "express";
import cors from "cors";
import fs from 'fs';

let quotes = loadData('data.json');

function loadData (fileName){

  const quoteData = fs.readFileSync(fileName, 'utf-8');
  return JSON.parse(quoteData);
};

const app = express();
const port = 3000;

app.use(cors());

function randomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  // console.log(quotes)
  return quotes[index];
}

app.get("/", (req, res) => {
  const quote = randomQuote();
  // console.log(quote)
  // console.log('hello')
  res.send(JSON.stringify(quote))
});


app.post("/", (req, res) => {
  const bodyBytes = [];
  req.on("data", chunk => bodyBytes.push(...chunk));
  req.on("end", () => {
    const bodyString = String.fromCharCode(...bodyBytes);
    let body;
    try {
      body = JSON.parse(bodyString);
    } catch (error) {
      console.error(`Failed to parse body ${bodyString} as JSON: ${error}`);
      res.status(400).send("Expected body to be JSON.");
      return;
    }
    if (typeof body != "object" || !("quote" in body) || !("author" in body)) {
      console.error(`Failed to extract quote and author from post body: ${bodyString}`);
      res.status(400).send("Expected body to be a JSON object containing keys quote and author.");
      return;
    }
    quotes.push({
      quote: body.quote,
      author: body.author,
    });
    res.send("ok");
  });
});

app.listen(port, () => {
  console.error(`Quote server listening on port ${port}`);
});