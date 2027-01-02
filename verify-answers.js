'use strict';
// node verify-answers.js --make-key ../round1-key.json < correct.txt
// node verify-answers.js ../round1-key.json < answers.txt
const {createHash} = require('node:crypto');
const {readFileSync, writeFileSync} = require('node:fs');

function readPaper(text) {
  const rows = text.replace(/^\uFEFF/, '').split(/\r\n?|\n/);
  if (rows.length === 10 && rows[9] === '') rows.pop();
  if (rows.length !== 9) throw Error('Expected nine lines, one answer per question.');
  const numbered = rows.map(line => line.match(/^\s*(\d+)[.、)]\s*(.*)$/u));
  const hasNumbers = numbered.some(Boolean);
  return rows.map((line, i) => {
    if (hasNumbers && Number(numbered[i]?.[1]) !== i + 1) {
      throw Error('Number all nine lines in order, or omit all numbers.');
    }
    const answer = (hasNumbers ? numbered[i][2] : line).trim().normalize('NFC');
    return answer === '-' ? '' : answer;
  });
}

const digest = answer => createHash('sha256').update(answer, 'utf8').digest('hex');
function makeKey(answers) {
  if (answers.some(a => !a)) throw Error('The key must contain nine nonblank answers.');
  return {version:1, sha256:answers.map(digest)};
}

function grade(answers, key) {
  const hashes = key?.sha256;
  if (key?.version !== 1 || !Array.isArray(hashes) || hashes.length !== 9 ||
      !hashes.every(x => typeof x === 'string' && /^[a-f0-9]{64}$/.test(x))) {
    throw Error('Invalid answer key.');
  }
  const marks = answers.map((value,i) => !value ? '-' : digest(value) === hashes[i] ? '1' : '0');
  return {marks:marks.join(''), score:marks.filter(mark => mark === '1').length};
}

if (require.main === module) {
  try {
    const args = process.argv.slice(2);
    const create = args[0] === '--make-key';
    if (args.length !== (create ? 2 : 1) || args.at(-1).startsWith('-')) {
      throw Error('Usage: node verify-answers.js [--make-key] KEY.json < answers.txt');
    }
    const file = args.at(-1);
    const answers = readPaper(readFileSync(0, 'utf8'));
    if (create) {
      writeFileSync(file, JSON.stringify(makeKey(answers),null,2) + '\n', {flag:'wx', mode:0o600});
    } else {
      const key = JSON.parse(readFileSync(file, 'utf8'));
      const {marks, score} = grade(answers, key);
      console.log(marks, score + '/9');
    }
  } catch (err) {
    console.error(err instanceof SyntaxError ? 'Invalid key file. Expected JSON.' : err.message);
    process.exitCode = 1;
  }
}
module.exports = {readPaper, makeKey, grade};
