// const fs = require('fs');
// const path = require('path');

// function countFile(filePath) {
//   try {
//     const buffer = fs.readFileSync(filePath);
//     const content = buffer.toString('utf8');

//     const lines = (content.match(/\n/g) || []).length;
//     const words = (content.trim().split(/\s+/) || []).length;
//     const bytes = buffer.length;

//     return { lines, words, bytes };
//   } catch (err) {
//     console.error(`wc: ${filePath}: No such file`);
//     return null;
//   }
// }

// function formatOutput({ lines, words, bytes }, label) {
//   return `${lines.toString().padStart(7)}${words.toString().padStart(8)}${bytes.toString().padStart(8)} ${label}`;
// }

// function main() {
//   const files = process.argv.slice(2);

//   if (files.length === 0) {
//     console.error("Usage: node wc.js FILE...");
//     process.exit(1);
//   }

//   const total = { lines: 0, words: 0, bytes: 0 };

//   for (const filePath of files) {
//     const result = countFile(filePath);
//     if (result) {
//       total.lines += result.lines;
//       total.words += result.words;
//       total.bytes += result.bytes;
//       console.log(formatOutput(result, filePath));
//     }
//   }

//   if (files.length > 1) {
//     console.log(formatOutput(total, 'total'));
//   }
// }

// main();

//  --------------------------------------------------------------------------------------------

const fs = require('fs');

const path = require('path');

function countFile(filePath) {
  try {
    const buffer = fs.readFileSync(filePath);
    const content = buffer.toString('utf8');

    const lines = (content.match(/\n/g) || []).length;
    const words = (content.trim().split(/\s+/) || []).length;
    const bytes = buffer.length;

    return { lines, words, bytes };
  } catch (err) {
    console.error(`wc: ${filePath}: No such file`);
    return null;
  }
}

function formatOutput({ lines, words, bytes }, label) {
  return `${lines.toString().padStart(7)}${words.toString().padStart(8)}${bytes.toString().padStart(8)} ${label}`;
}

function main() {
  const files = process.argv.slice(2);

  if (files.length === 0) {
    console.error("Usage: node wc.js FILE...");
    process.exit(1);
  }

  const total = { lines: 0, words: 0, bytes: 0 };

  for (const filePath of files) {
    const result = countFile(filePath);
    if (result) {
      total.lines += result.lines;
      total.words += result.words;
      total.bytes += result.bytes;
      console.log(formatOutput(result, filePath));
    }
  }

  if (files.length > 1) {
    console.log(formatOutput(total, 'total'));
  }
}

main();


