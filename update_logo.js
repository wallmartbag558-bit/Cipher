const fs = require('fs');
const path = require('path');
const dir = '.';

const oldLogoPreloaderRegex = /<svg width="100" height="120" viewBox="0 0 100 120">\s*<path class="shield-path" d="M50 5 L90 20 L90 60 C90 90 50 115 50 115 C50 115 10 90 10 60 L10 20 Z" \/>\s*<\/svg>/g;

const oldLogoBrandRegex = /<svg viewBox="0 0 100 120" fill="none" stroke="currentColor" stroke-width="6">\s*<path d="M50 5 L90 20 L90 60 C90 90 50 115 50 115 C50 115 10 90 10 60 L10 20 Z" \/>\s*<\/svg>/g;

const newLogoPreloader = `<svg width="100" height="120" viewBox="0 0 100 120" fill="none">
        <defs>
          <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#00f5ff" stop-opacity="0.8" />
            <stop offset="100%" stop-color="#0099cc" stop-opacity="0.3" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <path class="shield-path" d="M50 5 L90 25 L90 70 L50 115 L10 70 L10 25 Z" fill="url(#shieldGrad)" stroke="#00f5ff" stroke-width="2" filter="url(#glow)"/>
        <path d="M40 50 V 40 C 40 34 60 34 60 40 V 50 H 65 V 80 H 35 V 50 Z" fill="#1a1f2e" stroke="#00f5ff" stroke-width="2"/>
      </svg>`;

const newLogoBrand = `<svg viewBox="0 0 100 120" fill="none">
        <defs>
          <linearGradient id="shieldGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#00f5ff" stop-opacity="0.8" />
            <stop offset="100%" stop-color="#0099cc" stop-opacity="0.3" />
          </linearGradient>
          <filter id="glow2">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <path d="M50 5 L90 25 L90 70 L50 115 L10 70 L10 25 Z" fill="url(#shieldGrad2)" stroke="#00f5ff" stroke-width="2" filter="url(#glow2)"/>
        <path d="M40 50 V 40 C 40 34 60 34 60 40 V 50 H 65 V 80 H 35 V 50 Z" fill="#1a1f2e" stroke="#00f5ff" stroke-width="2"/>
      </svg>`;

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(oldLogoPreloaderRegex, newLogoPreloader);
  content = content.replace(oldLogoBrandRegex, newLogoBrand);
  fs.writeFileSync(f, content);
  console.log('Updated ' + f);
});
