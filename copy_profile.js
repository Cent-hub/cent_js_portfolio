const fs = require('fs');
const path = require('path');

const src = path.join(
  'C:', 'Users', 'marielle', '.gemini', 'antigravity', 'brain',
  '00a6515b-1b12-4f85-9c29-6cf3d754e641', 'media__1779425008028.jpg'
);
const dest = path.join(__dirname, 'public', 'assets', 'images', 'profile.jpg');

try {
  fs.copyFileSync(src, dest);
  console.log('Profile photo copied successfully to:', dest);
} catch (err) {
  console.error('Error:', err.message);
}
