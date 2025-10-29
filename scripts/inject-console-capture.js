const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, '..', '.next', 'server', 'app');
const scriptPath = path.join(__dirname, '..', 'public', 'dashboard-console-capture.js');

function injectScript(htmlPath) {
  try {
    let html = fs.readFileSync(htmlPath, 'utf8');
    const scriptContent = fs.readFileSync(scriptPath, 'utf8');
    const scriptTag = `<script>${scriptContent}</script>`;
    
    if (!html.includes('dashboard-console-capture') && !html.includes(scriptTag)) {
      html = html.replace('</head>', `${scriptTag}</head>`);
      fs.writeFileSync(htmlPath, html);
      console.log(`✓ Injected console capture into ${htmlPath}`);
    }
  } catch (err) {
    console.error(`Error processing ${htmlPath}:`, err);
  }
}

function walkDir(dir) {
  try {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        walkDir(filePath);
      } else if (file.endsWith('.html')) {
        injectScript(filePath);
      }
    });
  } catch (err) {
    console.error(`Error walking directory ${dir}:`, err);
  }
}

if (fs.existsSync(buildDir)) {
  console.log('Injecting console capture script into build...');
  walkDir(buildDir);
  console.log('Console capture injection complete!');
} else {
  console.log('Build directory not found. Skipping injection.');
}