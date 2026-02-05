
const fs = require("fs");
const process = require("process");
const axios = require("axios");

function isURL(str) {
  return str.startsWith("http://") || str.startsWith("https://");
}

// 1) Get content (single entry point)
async function getContent(input) {
  if (isURL(input)) {
    // URL case
    try {
      const resp = await axios.get(input);
      return resp.data;
    } catch (err) {
      console.error(`Error fetching ${input}:`);
      console.error(`  ${err}`);
      process.exit(1);
    }
  } else {
    // File case
    return new Promise((resolve) => {
      fs.readFile(input, "utf8", (err, data) => {
        if (err) {
          console.error(`Error reading ${input}:`);
          console.error(`  ${err}`);
          process.exit(1);
        }
        resolve(data);
      });
    });
  }
}

// 2) Output content (console OR file)
function outputContent(content, outPath) {
  if (!outPath) {
    console.log(content);
    return;
  }

  fs.writeFile(outPath, content, "utf8", (err) => {
    if (err) {
      console.error(`Couldn't write ${outPath}:`);
      console.error(`  ${err}`);
      process.exit(1);
    }
    // success: no output (per instructions)
  });
}

// 3) Parse args once (no duplicate parsing)
async function main() {
  const args = process.argv.slice(2);

  let outPath = null;
  let input = null;

  if (args[0] === "--out") {
    outPath = args[1];
    input = args[2];
  } else {
    input = args[0];
  }

  const content = await getContent(input);
  outputContent(content, outPath);
}

main();
