import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/<script type="module">([\s\S]*?)<\/script>/);
assert.ok(match, 'module script exists');
const script = match[1].replace(/^\s*import\s+\{createClient\}[^\n]*\n/, '');
new vm.Script(script, {filename: 'coachcreator-browser.js'});
for (const [label, pattern] of [
  ['email login', 'signInWithPassword'],
  ['save brand', 'Save brand'],
  ['brand color selection', 'data-palette'],
  ['assessment choices', "multi?'checkbox':'radio'"],
  ['Groq Edge function call', "functions.invoke('coachcreator-ai'"],
  ['review status controls', 'needs_revision'],
  ['AI live diagnostic button', 'testGroq'],
  ['CSV export', 'coachcreator-content.csv']
]) assert.ok(html.includes(pattern), label);
assert.ok(!/sb_secret_[A-Za-z0-9_-]+/.test(html), 'no Supabase secret key');
assert.ok(!/gsk_[A-Za-z0-9_-]+/.test(html), 'no Groq API secret key');
console.log('PASS: website script syntax, features, secret-key checks');
