import fs from 'node:fs';
import path from 'node:path';

const labels = process.argv.slice(2);
if (labels.length === 0) {
    console.error('Usage: node scripts/write-coverage-summary.mjs <label> [label2 ...]');
    process.exit(2);
}

const summaries = labels.map((label) => {
    const summaryPath = path.resolve('coverage', label, 'coverage-summary.json');
    return { label, data: JSON.parse(fs.readFileSync(summaryPath, 'utf8')) };
});

const pct = (value) => `${value.toFixed(2)}%`;

console.log('## Coverage');
console.log('');
console.log('| Suite | Lines | Statements | Functions | Branches |');
console.log('|---|---:|---:|---:|---:|');

for (const { label, data } of summaries) {
    const total = data.total;
    console.log(
        `| ${label} | ${pct(total.lines.pct)} | ${pct(total.statements.pct)} | ${pct(total.functions.pct)} | ${pct(total.branches.pct)} |`,
    );
}

console.log('');
console.log('Artifacts: download HTML report from the workflow run.');
