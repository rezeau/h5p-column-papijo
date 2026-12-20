'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const baseline = 'v1.22.0';

const files = execFileSync('git', ['ls-tree', '-r', '--name-only', baseline], {cwd:root,encoding:'utf8'}).trim().split(/\r?\n/).filter(f => /^(presave.js|semantics.json|scripts\/|styles\/|language\/|icon.svg)/.test(f));
const expectedLanguages=files.filter(f=>f.startsWith('language/')).sort();
const actualLanguages=fs.readdirSync(path.join(root,'language')).filter(f=>f.endsWith('.json')).map(f=>'language/'+f).sort();
if(JSON.stringify(expectedLanguages)!==JSON.stringify(actualLanguages)) throw Error('Language file set changed');
for (const file of files) {
 let expected = execFileSync('git',['show',baseline+':'+file],{cwd:root});
 if(file === 'semantics.json') expected = Buffer.from(expected.toString().replace('H5P.Row 1.3','H5P.RowPapiJo 1.0'));
 if(file === 'scripts/h5p-column.js') expected = Buffer.from(expected.toString().replaceAll("H5P.Row'", "H5P.RowPapiJo'").replace('For H5P.Row,','For H5P.RowPapiJo,'));
 if(!fs.readFileSync(path.join(root,file)).equals(expected)) throw Error('Unapproved production change: '+file);
}
console.log('Production preservation passed against '+baseline+' with approved Row substitutions.');
