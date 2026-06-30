const fs = require('fs');
const path = require('path');
const dir = '.';

const scrollProgressRegex = /<div id="scroll-progress"><\/div>\s*/g;
const orbitronRegex = /'Orbitron'/g;
const orbitronBareRegex = /Orbitron/g;
const rajdhaniRegex = /'Rajdhani'/g;
const rajdhaniBareRegex = /Rajdhani/g;

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(scrollProgressRegex, '');
  content = content.replace(orbitronRegex, "'Fira Code'");
  content = content.replace(orbitronBareRegex, "Fira Code");
  content = content.replace(rajdhaniRegex, "'Inter'");
  content = content.replace(rajdhaniBareRegex, "Inter");
  fs.writeFileSync(f, content);
  console.log('Updated ' + f);
});
