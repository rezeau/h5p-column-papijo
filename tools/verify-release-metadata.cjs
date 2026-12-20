'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const baseline = 'v1.22.0';

const library = JSON.parse(fs.readFileSync(path.join(root,'library.json')));
const previous = JSON.parse(execFileSync('git',['show',baseline+':library.json'],{cwd:root}));
const expected = {...previous, minorVersion:23, patchVersion:0};
if(JSON.stringify(library)!==JSON.stringify(expected)) throw Error('Unexpected release manifest');
const version='1.23.0';
if(JSON.parse(fs.readFileSync(path.join(root,'package.json'))).private!==true) throw Error('Package must remain private');
if(fs.existsSync(path.join(root,'upgrades.js'))) throw Error('Unexpected custom upgrades.js');
if(JSON.parse(fs.readFileSync(path.join(root,'package.json'))).version!==version) throw Error('Package version mismatch');
if(!fs.readFileSync(path.join(root,'README.md'),'utf8').includes('Current release: **'+version+'**')) throw Error('README version mismatch');
if(!fs.readFileSync(path.join(root,'CHANGELOG.md'),'utf8').includes('## '+version+' - ')) throw Error('Missing changelog');
require('./verify-production-immutability.cjs');
console.log('Release metadata passed for '+version);
