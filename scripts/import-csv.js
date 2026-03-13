import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import Papa from 'papaparse';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const csvDir = path.resolve(__dirname, '../DadosFatec5BD');
const outputFile = path.resolve(__dirname, '../src/data/dbGenerated.ts');

const tableNames = [
    'programas_empresa',
    'projetos_programas',
    'tarefas_projeto',
    'tempo_tarefas',
    'fornecedores',
    'materiais_engenharia_eletronica',
    'solicitacoes_compra',
    'pedidos_compra',
    'compras_projeto',
    'empenho_materiais',
    'estoque_materiais_projeto'
];

let generatedCode = `// Arquivo gerado automaticamente a partir dos CSVs.\n// NÃO EDITE MANUALMENTE!\n\n`;

tableNames.forEach((tableName) => {
    const csvPath = path.join(csvDir, `${tableName}.csv`);
    if (fs.existsSync(csvPath)) {
        const fileContent = fs.readFileSync(csvPath, 'utf-8');
        const parsed = Papa.parse(fileContent, {
            header: true,
            dynamicTyping: true,
            skipEmptyLines: true,
        });

        if (parsed.data.length > 0) {
            const firstRow = parsed.data[0];
            let interfaceCode = `export interface ${tableName}Type {\n`;
            for (const key of Object.keys(firstRow)) {
                let typeOfVal = typeof firstRow[key];
                if (firstRow[key] === null || firstRow[key] === undefined) typeOfVal = 'any';
                interfaceCode += `  ${key}: ${typeOfVal} | null;\n`;
            }
            interfaceCode += `}\n\n`;
            generatedCode += interfaceCode;

            generatedCode += `export const ${tableName}: ${tableName}Type[] = ${JSON.stringify(parsed.data, null, 2)};\n\n`;
        } else {
            generatedCode += `export const ${tableName}: any[] = [];\n\n`;
        }
    } else {
        console.warn(`Arquivo não encontrado: ${csvPath}`);
        generatedCode += `export const ${tableName}: any[] = [];\n\n`;
    }
});

fs.writeFileSync(outputFile, generatedCode, 'utf-8');
console.log(`Arquivo Typescript gerado em: ${outputFile}`);
