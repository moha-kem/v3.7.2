// Runs automatically after "npx cap sync" (see package.json): puts the Kebena logo on the Android app icon.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, 'android-res'), dst = path.join(__dirname, 'android', 'app', 'src', 'main', 'res');
function copy(a, b) {
  fs.mkdirSync(b, { recursive: true });
  for (const f of fs.readdirSync(a)) {
    const x = path.join(a, f), y = path.join(b, f);
    if (fs.statSync(x).isDirectory()) copy(x, y); else fs.copyFileSync(x, y);
  }
}
if (fs.existsSync(src) && fs.existsSync(dst)) { copy(src, dst); console.log('Kebena app icon applied.'); }
