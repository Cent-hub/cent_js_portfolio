const fs = require('fs');
const path = require('path');

const destDir = 'C:\\Users\\marielle\\Downloads\\cent_js_portfolio\\public\\assets\\images';

// Assets from the original conversation
const srcDir1 = 'C:\\Users\\marielle\\.gemini\\antigravity\\brain\\1d81b170-6081-4e3a-b9f5-81b56d75695b';
const filesToCopy1 = {
  'bg_dark_pink_1779422507355.png': 'bg_dark_pink.png',
  'profile_placeholder_1779416889828.png': 'profile_placeholder.png',
  'skills_placeholder_1779417336934.png': 'skills_placeholder.png',
  'gallery_placeholder_1779417735686.png': 'gallery_placeholder.png',
  'placeholder_1779417268684.png': 'placeholder.png'
};

// Profile photo from current conversation
const srcDir2 = 'C:\\Users\\marielle\\.gemini\\antigravity\\brain\\00a6515b-1b12-4f85-9c29-6cf3d754e641';
const filesToCopy2 = {
  'media__1779425008028.jpg': 'profile.jpg'
};

const filesToCopy = {};
for (const [k, v] of Object.entries(filesToCopy1)) {
  filesToCopy[path.join(srcDir1, k)] = v;
}
for (const [k, v] of Object.entries(filesToCopy2)) {
  filesToCopy[path.join(srcDir2, k)] = v;
}

if (!fs.existsSync(destDir)){
    fs.mkdirSync(destDir, { recursive: true });
}

Object.entries(filesToCopy).forEach(([srcPath, destName]) => {
  const destPath = path.join(destDir, destName);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Successfully copied ${path.basename(srcPath)} to ${destName}`);
  } else {
    console.warn(`Source file not found: ${srcPath}`);
  }
});
