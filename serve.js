// Serves only the game files, on this PC only.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
const js = 'text/javascript', files = { '/': ['index.html', 'text/html'], '/hand.js': ['hand.js', js], '/animals.js': ['animals.js', js] };
createServer((q, s) => {
  const f = files[q.url.split('?')[0]];
  if (!f) return s.writeHead(404).end();
  s.writeHead(200, { 'content-type': f[1] + '; charset=utf-8', 'cache-control': 'no-store' });
  s.end(readFileSync(new URL(f[0], import.meta.url)));
}).listen(8139, '127.0.0.1', () => console.log('http://localhost:8139'));
