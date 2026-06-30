const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Replace CSS
const demoModalCss = `    /* Modal */
    .modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.8); z-index: 10000; display: none; justify-content: center; align-items: center; opacity: 0; transition: 0.3s; }
    .modal-content { background: var(--base); padding: 20px; border-radius: 12px; border: 1px solid var(--cyan); width: 80%; max-width: 800px; position: relative; box-shadow: 0 0 30px rgba(0,245,255,0.2); }
    .modal-close { position: absolute; top: 10px; right: 15px; color: #fff; cursor: pointer; font-size: 1.5rem; }`;

const passGenCss = `    /* Modal & PassGen */
    .modal-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.8); z-index: 10000; display: none; justify-content: center; align-items: center; opacity: 0; transition: 0.3s; }
    .modal-content { background: var(--base); padding: 20px; border-radius: 12px; border: 1px solid var(--cyan); width: 90%; max-width: 800px; position: relative; box-shadow: 0 0 30px rgba(0,245,255,0.2); }
    .modal-close { position: absolute; top: 10px; right: 15px; color: #fff; cursor: pointer; font-size: 1.5rem; }
    
    .pg-output-box { display: flex; justify-content: space-between; align-items: center; padding: 15px; margin-bottom: 20px; border: 1px solid rgba(0,245,255,0.2); border-radius: 8px; }
    .pg-output-text { font-family: 'Fira Code', monospace; font-size: 1.2rem; color: #fff; word-break: break-all; flex: 1; padding-right: 15px; }
    .pg-copy-btn { padding: 5px 15px; font-size: 0.8rem; }
    
    .pg-strength-meter { height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden; margin-bottom: 5px; }
    .pg-strength-bar { height: 100%; width: 0%; background: var(--red); transition: width 0.3s, background 0.3s; }
    .pg-entropy-text { font-size: 0.8rem; color: #aaa; text-align: right; margin-bottom: 20px; font-family: 'Fira Code', monospace; }
    
    .pg-controls { background: rgba(0,0,0,0.2); padding: 15px; border-radius: 8px; margin-bottom: 20px; border: 1px solid rgba(255,255,255,0.05); }
    .pg-control-group { margin-bottom: 15px; }
    .pg-control-group label { display: block; margin-bottom: 10px; font-family: 'Fira Code', monospace; color: var(--cyan); }
    .pg-control-group input[type="range"] { width: 100%; accent-color: var(--cyan); cursor: pointer; }
    
    .pg-toggles-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .pg-toggle { display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 0.9rem; color: #ccc; }
    .pg-toggle input { accent-color: var(--cyan); width: 16px; height: 16px; cursor: pointer; }
    
    .pg-history { max-height: 100px; overflow-y: auto; }
    .pg-history ul { list-style: none; padding: 0; }
    .pg-history li { font-family: 'Fira Code', monospace; font-size: 0.8rem; color: #888; padding: 4px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
    .pg-history li:hover { color: #fff; cursor: pointer; }`;

html = html.replace(demoModalCss, passGenCss);

// 2. Replace Button
html = html.replace('<button class="btn-demo" onclick="openDemo()">Watch Demo</button>', '<button class="btn-demo" onclick="openPassGen()">Password Generator</button>');

// 3. Replace Modal HTML
const demoModalHtmlRegex = /<!-- Video Modal -->[\s\S]*?<\/div>\s*<\/div>/;
const passGenHtml = `<!-- Password Generator Modal -->
  <div class="modal-overlay" id="passgen-modal">
    <div class="modal-content" style="max-width: 600px;">
      <span class="modal-close" onclick="closePassGen()">&times;</span>
      <h3 style="color:var(--cyan); margin-bottom:20px; font-family:'Fira Code';">Advanced Password Generator</h3>
      
      <div class="pg-output-box neu-pressed">
        <div id="pg-output" class="pg-output-text">Select options and generate</div>
        <button class="btn-glow pg-copy-btn" onclick="copyPassword()">Copy</button>
      </div>
      
      <div class="pg-strength-meter">
        <div class="pg-strength-bar" id="pg-strength-bar"></div>
      </div>
      <div class="pg-entropy-text" id="pg-entropy-text">Strength: 0 bits (Weak)</div>
      
      <div class="pg-controls">
        <div class="pg-control-group">
          <label>Length: <span id="pg-length-val">32</span></label>
          <input type="range" id="pg-length" min="8" max="128" value="32" oninput="updatePassGenUI()">
        </div>
        
        <div class="pg-toggles-grid">
          <label class="pg-toggle"><input type="checkbox" id="pg-upper" checked onchange="updatePassGenUI()"> <span>Uppercase (A-Z)</span></label>
          <label class="pg-toggle"><input type="checkbox" id="pg-lower" checked onchange="updatePassGenUI()"> <span>Lowercase (a-z)</span></label>
          <label class="pg-toggle"><input type="checkbox" id="pg-numbers" checked onchange="updatePassGenUI()"> <span>Numbers (0-9)</span></label>
          <label class="pg-toggle"><input type="checkbox" id="pg-symbols" checked onchange="updatePassGenUI()"> <span>Symbols (!@#$)</span></label>
          <label class="pg-toggle" style="grid-column: span 2;"><input type="checkbox" id="pg-ambiguous" onchange="updatePassGenUI()"> <span>Exclude Ambiguous (Il1O0)</span></label>
        </div>
      </div>
      
      <div class="pg-history">
        <div style="font-family:'Fira Code'; color:#aaa; font-size:0.8rem; margin-bottom:5px;">Recent Passwords</div>
        <ul id="pg-history-list"></ul>
      </div>
      
      <button class="btn-glow" style="width:100%; margin-top:20px;" onclick="generatePassword()">Generate New Password</button>
    </div>
  </div>`;
html = html.replace(demoModalHtmlRegex, passGenHtml);

// 4. Replace JS
const demoJsRegex = /\/\/ Modal[\s\S]*?function closeDemo\(\) \{[\s\S]*?setTimeout\(\(\) => modal\.style\.display = 'none', 300\);\n    \}/;
const passGenJs = `// Password Generator
    const pgHistory = [];
    function openPassGen() {
      const modal = document.getElementById('passgen-modal');
      modal.style.display = 'flex';
      setTimeout(() => modal.style.opacity = '1', 10);
      if(document.getElementById('pg-output').innerText === 'Select options and generate') {
        generatePassword();
      }
    }
    function closePassGen() {
      const modal = document.getElementById('passgen-modal');
      modal.style.opacity = '0';
      setTimeout(() => modal.style.display = 'none', 300);
    }
    
    function updatePassGenUI() {
      document.getElementById('pg-length-val').innerText = document.getElementById('pg-length').value;
      generatePassword();
    }
    
    function generatePassword() {
      const length = parseInt(document.getElementById('pg-length').value);
      const useUpper = document.getElementById('pg-upper').checked;
      const useLower = document.getElementById('pg-lower').checked;
      const useNum = document.getElementById('pg-numbers').checked;
      const useSym = document.getElementById('pg-symbols').checked;
      const excAmb = document.getElementById('pg-ambiguous').checked;
      
      let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      let lower = "abcdefghijklmnopqrstuvwxyz";
      let num = "0123456789";
      let sym = "!@#$%^&*()_+~\\\`|}{[]:;?><,./-=";
      
      if(excAmb) {
        upper = upper.replace(/[IO]/g, '');
        lower = lower.replace(/[l]/g, '');
        num = num.replace(/[10]/g, '');
      }
      
      let pool = "";
      if(useUpper) pool += upper;
      if(useLower) pool += lower;
      if(useNum) pool += num;
      if(useSym) pool += sym;
      
      const out = document.getElementById('pg-output');
      if(pool.length === 0) {
        out.innerText = "Select at least one character set!";
        updateEntropy(0, 0);
        return;
      }
      
      let password = "";
      const array = new Uint32Array(length);
      window.crypto.getRandomValues(array);
      
      let mandatory = [];
      if(useUpper) mandatory.push(upper[array[0] % upper.length]);
      if(useLower) mandatory.push(lower[array[1] % lower.length]);
      if(useNum) mandatory.push(num[array[2] % num.length]);
      if(useSym) mandatory.push(sym[array[3] % sym.length]);
      
      for(let i = mandatory.length; i < length; i++) {
        password += pool[array[i] % pool.length];
      }
      
      let finalPass = password.split('');
      for(let i=0; i<mandatory.length; i++) {
        const randIndex = array[length - 1 - i] % (finalPass.length + 1);
        finalPass.splice(randIndex, 0, mandatory[i]);
      }
      password = finalPass.join('');
      
      out.innerText = password;
      updateEntropy(pool.length, length);
      
      if(!pgHistory.includes(password)) {
        pgHistory.unshift(password);
        if(pgHistory.length > 5) pgHistory.pop();
        renderHistory();
      }
    }
    
    function updateEntropy(poolSize, length) {
      const entropy = poolSize > 0 ? Math.floor(length * Math.log2(poolSize)) : 0;
      const bar = document.getElementById('pg-strength-bar');
      const txt = document.getElementById('pg-entropy-text');
      
      let color = "var(--red)";
      let label = "Weak";
      let pct = (entropy / 128) * 100;
      
      if(entropy >= 100) { color = "var(--purple)"; label = "Unbreakable"; }
      else if(entropy >= 70) { color = "var(--cyan)"; label = "Strong"; }
      else if(entropy >= 40) { color = "var(--green)"; label = "Moderate"; }
      
      if(pct > 100) pct = 100;
      
      bar.style.width = pct + "%";
      bar.style.background = color;
      txt.innerText = \`Strength: ~\${entropy} bits (\${label})\`;
    }
    
    function renderHistory() {
      const list = document.getElementById('pg-history-list');
      list.innerHTML = "";
      pgHistory.forEach(p => {
        const li = document.createElement('li');
        li.innerText = p.substring(0,20) + (p.length>20?"...":"");
        li.onclick = () => { document.getElementById('pg-output').innerText = p; };
        list.appendChild(li);
      });
    }
    
    function copyPassword() {
      const text = document.getElementById('pg-output').innerText;
      if(text && text !== "Select options and generate" && text !== "Select at least one character set!") {
        if(navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text);
        } else {
            const textArea = document.createElement("textarea");
            textArea.value = text;
            textArea.style.position = "fixed";
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try { document.execCommand('copy'); } catch (err) { }
            document.body.removeChild(textArea);
        }
        
        const btn = document.querySelector('.pg-copy-btn');
        const oldTxt = btn.innerText;
        btn.innerText = "Copied!";
        btn.style.background = "var(--green)";
        btn.style.color = "var(--base)";
        setTimeout(() => {
          btn.innerText = "Copy";
          btn.style.background = "transparent";
          btn.style.color = "var(--cyan)";
        }, 2000);
      }
    }`;
html = html.replace(demoJsRegex, passGenJs);

fs.writeFileSync('index.html', html);
console.log('Successfully updated index.html with Password Generator');
