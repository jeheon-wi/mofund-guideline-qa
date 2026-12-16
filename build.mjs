// 빌드: src/template.html + src/knowledge.js + data/guideline_pages.json → index.html (단일 파일)
// 사용법: node build.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const tpl = await readFile(join(root, 'src', 'template.html'), 'utf8');
const kb = await readFile(join(root, 'src', 'knowledge.js'), 'utf8');
const pages = JSON.parse(await readFile(join(root, 'data', 'guideline_pages.json'), 'utf8'));

const safe = s => s.replace(/<\/(script)/gi, '<\\/$1');
const out = tpl
  .replace('/*__KNOWLEDGE__*/', () => safe(kb))
  .replace('/*__PAGES__*/', () => safe(JSON.stringify(pages)));

await writeFile(join(root, 'index.html'), out, 'utf8');
console.log(`index.html 생성 완료 (${(out.length / 1024).toFixed(0)} KB, 원문 ${pages.length}쪽)`);
