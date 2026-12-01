const test=require('node:test');const assert=require('node:assert/strict');const {resources,categories,filterResources}=require('../website/script.js');
test('catalogue contains 15 unique HTTPS links and six categories',()=>{assert.equal(resources.length,15);assert.equal(new Set(resources.map(r=>r[3])).size,15);assert.equal(categories.length,6);assert.ok(resources.every(r=>r[3].startsWith('https://')&&categories.includes(r[0])));});
test('empty search returns all',()=>assert.equal(filterResources(resources).length,15));
test('case insensitive title search',()=>assert.equal(filterResources(resources,' GOOGLE SCHOLAR ').length,1));
test('description search',()=>assert.ok(filterResources(resources,'preprints').some(r=>r[1]==='arXiv')));
test('category filter',()=>assert.equal(filterResources(resources,'','Programming').length,3));
test('combined search and filter',()=>assert.equal(filterResources(resources,'web','Programming').length,1));
test('no matching resource',()=>assert.equal(filterResources(resources,'xyz123').length,0));
test('reset returns full catalogue',()=>assert.equal(filterResources(resources,'','All').length,15));
