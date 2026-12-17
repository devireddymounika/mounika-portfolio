const fs = require('fs');
const s = fs.readFileSync('public/models/pc_desk.glb').toString('utf8');
const m = s.match(/"name":"([^"]+)"/g);
if (m) {
  const names = [...new Set(m.map(x => x.replace(/"name":"|"/g, '')))];
  console.log('Nodes in pc_desk.glb:', names);
}
