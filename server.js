// server.js - Express server to serve portfolio static files
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// Route for the résumé PDF (placeholder)
app.get('/resume.pdf', (req, res) => {
  const filePath = path.join(__dirname, 'public', 'resume.pdf');
  res.sendFile(filePath);
});

// Automatically copy generated assets from brain directory on startup
const fs = require('fs');
const srcDir = 'C:\\Users\\marielle\\.gemini\\antigravity\\brain\\1d81b170-6081-4e3a-b9f5-81b56d75695b';
const destDir = path.join(__dirname, 'public', 'assets', 'images');

const filesToCopy = {
  'bg_dark_pink_1779422507355.png': 'bg_dark_pink.png',
  'profile_placeholder_1779416889828.png': 'profile_placeholder.png',
  'skills_placeholder_1779417336934.png': 'skills_placeholder.png',
  'gallery_placeholder_1779417735686.png': 'gallery_placeholder.png',
  'placeholder_1779417268684.png': 'placeholder.png'
};

try {
  if (!fs.existsSync(destDir)){
    fs.mkdirSync(destDir, { recursive: true });
  }

  Object.entries(filesToCopy).forEach(([srcName, destName]) => {
    const srcPath = path.join(srcDir, srcName);
    const destPath = path.join(destDir, destName);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`[Asset Loader] Successfully copied ${srcName} -> ${destName}`);
    } else {
      console.log(`[Asset Loader] Source file not found: ${srcName}`);
    }
  });
} catch (err) {
  console.error('[Asset Loader] Error copying assets:', err);
}

// Automatically delete legacy static HTML files from public directory on startup
try {
  const publicDir = path.join(__dirname, 'public');
  if (fs.existsSync(publicDir)) {
    const files = fs.readdirSync(publicDir);
    const htmlFiles = files.filter(file => file.endsWith('.html'));
    
    htmlFiles.forEach(file => {
      const filePath = path.join(publicDir, file);
      fs.unlinkSync(filePath);
      console.log(`[Clean Up] Legacy HTML file deleted: ${file}`);
    });
  }
} catch (err) {
  console.error('[Clean Up] Error deleting HTML files:', err);
}

app.listen(PORT, () => {
  console.log(`Portfolio server running on http://localhost:${PORT}`);
});

