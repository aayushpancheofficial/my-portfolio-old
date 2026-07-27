const fs = require('fs');
let c = fs.readFileSync('public/js/home.js', 'utf8');
c = c.replace(/\}\)\(\);/g, '}');
c += '\n\n// Added by React Integration\n';
const fns = ['initRain', 'initSnow', 'handleDailyTasks', 'handleFooterWidget', 'handleQuoteRotation', 'handleVisitorCounter', 'initLatestBlogs', 'initHologramCode', 'initStickyBoard'];
fns.forEach(fn => {
  c += `document.addEventListener('app-ready', ${fn});\n`;
});
fs.writeFileSync('public/js/home.js', c);
console.log('Fixed home.js');
