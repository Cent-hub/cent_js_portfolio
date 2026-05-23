const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');

try {
  const files = fs.readdirSync(publicDir);
  const htmlFiles = files.filter(file => file.endsWith('.html'));

  if (htmlFiles.length === 0) {
    console.log('No HTML files found to delete.');
  } else {
    htmlFiles.forEach(file => {
      const filePath = path.join(publicDir, file);
      fs.unlinkSync(filePath);
      console.log(`Deleted: ${file}`);
    });
    console.log(`Successfully cleaned up ${htmlFiles.length} HTML files.`);
  }
} catch (err) {
  console.error('Error during cleanup:', err.message);
}
