const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
let lastScript = scriptMatches[scriptMatches.length - 1][1];

// Evaluate last script to see if it throws a syntax error
try {
  new Function(lastScript);
  console.log("No syntax error in last script.");
} catch (e) {
  console.log("Syntax error in last script:", e.message);
  
}
