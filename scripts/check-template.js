var fs = require('fs');

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

function fail(message) {
  console.error('FAIL ' + message);
  process.exitCode = 1;
}

function pass(message) {
  console.log('PASS ' + message);
}

var html = read('index.html');
var css = read('styles.css');
var js = read('app.js');
var gitignore = read('.gitignore');

if (/width=600,\s*height=600/.test(html)) pass('viewport is fixed at 600x600');
else fail('viewport must be width=600, height=600');

if (/\.focusable/.test(css) && /focusable/.test(html)) pass('focusable styling and elements exist');
else fail('interactive elements need .focusable and visible focus styling');

if (/ArrowUp/.test(js) && /ArrowDown/.test(js) && /ArrowLeft/.test(js) && /ArrowRight/.test(js)) {
  pass('D-pad arrow handling exists');
} else {
  fail('app.js must handle all arrow keys');
}

if (/case 'Enter'/.test(js)) pass('Enter activation exists');
else fail('app.js must activate focused controls with Enter');

if (/Escape/.test(js) && /Backspace/.test(js)) pass('Back navigation exists');
else fail('app.js must support Escape and Backspace navigation');

if (/background:\s*var\(--transparent-black\)/.test(css) || /#000000/.test(css)) {
  pass('transparent black canvas is declared');
} else {
  fail('CSS should declare #000000 for the transparent page canvas');
}

if (/\.agents/.test(gitignore) || /\.vscode/.test(gitignore) || /plugins/.test(gitignore)) {
  fail('.agents, .vscode, and plugins must stay committed');
} else {
  pass('agent and editor tooling are not ignored');
}

if (process.exitCode) {
  console.error('Template check failed.');
} else {
  console.log('Template check passed.');
}
