import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('public');
const oldUrl = 'https://www.facebook.com/Inksoftproductsuploadstoremanagementfreelancer';
const newUrl = 'https://www.facebook.com/freelancerecomwebonlinestoremangerVA';
let updatedFiles = 0;

function walk(directory) {
  if (!fs.existsSync(directory)) return;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walk(filePath);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      const original = fs.readFileSync(filePath, 'utf8');
      if (original.includes(oldUrl)) {
        fs.writeFileSync(filePath, original.split(oldUrl).join(newUrl));
        updatedFiles += 1;
      }
    }
  }
}

walk(root);
console.log(`Updated Facebook profile URL in ${updatedFiles} generated public HTML file(s).`);
