const fs = require('fs');
const path = require('path');

// --- CONFIGURATION ---
const OUTPUT_DIR = path.join(__dirname, 'src');
const TOTAL_FILES = 1000;         // Scale this up to 5000+ for extreme tests
const MAX_IMPORTS_PER_FILE = 15;  // Creates the "Spaghetti Mesh"
const CHAIN_DEPTH = 50;           // Creates the "Mariana Trench" (1 -> 2 -> 3...)

// Ensure clean directory
if (fs.existsSync(OUTPUT_DIR)) {
    fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
}
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

console.log('🚀 Initializing Synthetic Graph Generation...');

const files = [];

// 1. Create file paths in simulated modules
for (let i = 0; i < TOTAL_FILES; i++) {
    const moduleName = `module_${Math.floor(i / 50)}`; // Group 50 files per folder
    const dirPath = path.join(OUTPUT_DIR, moduleName);
    if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });

    files.push({
        id: i,
        filename: `file_${i}.js`,
        absolutePath: path.join(dirPath, `file_${i}.js`),
        importPath: `../${moduleName}/file_${i}.js`,
        funcName: `executeAction_${i}`
    });
}

// 2. Create the "God Node" (Utility file imported by ALMOST EVERYONE)
const godNodePath = path.join(OUTPUT_DIR, 'core_utils.js');
const godNodeContent = `export function logCoreMetrics() { return "Core running"; }\n`;
fs.writeFileSync(godNodePath, godNodeContent);

// 3. Generate content for each file
files.forEach((currentFile, index) => {
    let content = '';
    const importedFunctions = [];

    // Topology A: The God Node (80% of files import this)
    if (Math.random() > 0.2) {
        content += `import { logCoreMetrics } from '../core_utils.js';\n`;
        importedFunctions.push('logCoreMetrics()');
    }

    // Topology B: The Mariana Trench (Deep Chain)
    // File N imports File N+1, up to CHAIN_DEPTH
    if (index < CHAIN_DEPTH) {
        const nextFile = files[index + 1];
        content += `import { ${nextFile.funcName} } from '${nextFile.importPath}';\n`;
        importedFunctions.push(`${nextFile.funcName}()`);
    }

    // Topology C: Spaghetti Mesh (Random Imports)
    const numRandomImports = Math.floor(Math.random() * MAX_IMPORTS_PER_FILE);
    for (let j = 0; j < numRandomImports; j++) {
        const randomTarget = files[Math.floor(Math.random() * TOTAL_FILES)];

        // Prevent self-imports and duplicate imports
        if (randomTarget.id !== currentFile.id && !content.includes(randomTarget.importPath)) {
            content += `import { ${randomTarget.funcName} } from '${randomTarget.importPath}';\n`;
            importedFunctions.push(`${randomTarget.funcName}()`);
        }
    }

    // Generate the actual function body
    content += `\nexport function ${currentFile.funcName}() {\n`;
    importedFunctions.forEach(func => {
        content += `    ${func};\n`;
    });
    content += `    console.log("Executing ${currentFile.funcName}");\n`;
    content += `}\n`;

    fs.writeFileSync(currentFile.absolutePath, content);
});

console.log(`✅ Successfully generated ${TOTAL_FILES} deeply interconnected files in ./src`);
console.log(`📊 Run ButterflyEffect on this folder to test AST parsing and Neo4j ingestion!`);