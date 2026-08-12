const fs = require('fs');
const content = fs.readFileSync('landingpage/assets/background/MobileBanner.svg', 'utf8');

// Just parse the first few lines up to <defs>
const head = content.substring(0, content.indexOf('<defs>'));
console.log(head);
