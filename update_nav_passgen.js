const fs = require('fs');
const path = require('path');

const dir = '.';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

// Link to inject
const toolLinkTarget = `<li><a href="tools.html" class="dropdown-item">Security Tools</a></li>`;
const toolLinkReplacement = `<li><a href="tools.html" class="dropdown-item">Security Tools</a></li>\n            <li><a href="generator.html" class="dropdown-item">Password Generator</a></li>`;

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  
  // Inject into dropdown if not already there
  if (!content.includes('href="generator.html"')) {
    content = content.replace(toolLinkTarget, toolLinkReplacement);
  }
  
  // Specific index.html cleanup
  if (f === 'index.html') {
    // 1. Change button
    content = content.replace('<button class="btn-demo" onclick="openPassGen()">Password Generator</button>', '<a href="generator.html" class="btn-glow" style="border-color: var(--cyan); color: var(--cyan);">Password Generator</a>');
    
    // 2. Remove CSS for passgen
    const cssStart = content.indexOf('/* Modal & PassGen */');
    if (cssStart !== -1) {
      const cssEnd = content.indexOf('</style>', cssStart);
      content = content.substring(0, cssStart) + content.substring(cssEnd);
    }
    
    // 3. Remove HTML for passgen modal
    const modalStart = content.indexOf('<!-- Password Generator Modal -->');
    if (modalStart !== -1) {
      const modalEnd = content.indexOf('</div>\n  </div>', modalStart) + 15;
      content = content.substring(0, modalStart) + content.substring(modalEnd);
    }
    
    // 4. Remove JS for passgen
    const jsStart = content.indexOf('// Password Generator');
    if (jsStart !== -1) {
      const jsEnd = content.indexOf('// Three.js Hero Scene', jsStart);
      if(jsEnd !== -1) {
        content = content.substring(0, jsStart) + content.substring(jsEnd);
      }
    }
  }
  
  fs.writeFileSync(f, content);
  console.log('Updated ' + f);
});
