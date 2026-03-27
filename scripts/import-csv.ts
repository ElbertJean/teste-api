import * as fs from 'fs';
import * as path from 'path';

const root = process.cwd();
const csvDir = path.join(root, 'csv_fatec');
const outputFile = path.join(root, 'src/data/dbGenerated.ts');

const tableMappings: Record<string, string> = {
  'dim_programa': 'programas.csv',
  'dim_projeto': 'projetos.csv',
  'dim_tarefa': 'tarefas_projeto.csv',
  'dim_solicitacao': 'solicitacoes_compra.csv',
  'dim_material': 'materiais.csv',
  'dim_fornecedor': 'fornecedores.csv',
  'fato_tarefa': 'tempo_tarefas.csv',
  'fato_empenho': 'empenho_materiais.csv',
  'fato_compra': 'pedidos_compra.csv',
  'ext_compras_projeto': 'compras_projeto.csv',
  'ext_estoque_materiais_projeto': 'estoque_materiais_projeto.csv',
};

const dateFields: Record<string, string[]> = {
  'dim_programa': ['data_inicio', 'data_fim_prevista'],
  'dim_projeto': ['data_inicio', 'data_fim_prevista'],
  'dim_tarefa': ['data_inicio', 'data_fim_prevista'],
  'dim_solicitacao': ['data_solicitacao'],
  'fato_tarefa': ['data'],
  'fato_empenho': ['data_empenho'],
  'fato_compra': ['data_pedido', 'data_previsao_entrega'],
};

function parseCSV(filePath: string) {
  if (!fs.existsSync(filePath)) {
    console.warn(`Aviso: Arquivo não encontrado: ${filePath}`);
    return [];
  }
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split(/\r?\n/).filter(line => line.trim());
  if (lines.length === 0) return [];

  const headers = lines[0].split(',').map(h => h.trim());
  return lines.slice(1).map(line => {
    const values = line.split(',').map(v => v.trim());
    const obj: any = {};
    headers.forEach((header, index) => {
      let val: any = values[index];
      if (val === undefined || val === '') {
        obj[header] = null;
      } else if (!isNaN(Number(val)) && val.toLowerCase() !== 'true' && val.toLowerCase() !== 'false' && !val.includes('-')) {
        obj[header] = Number(val);
      } else {
        obj[header] = val;
      }
    });
    return obj;
  });
}

function formatDateToId(dateStr: string | null): number | null {
  if (!dateStr || typeof dateStr !== 'string' || !dateStr.includes('-')) return null;
  const parts = dateStr.split('-');
  if (parts.length !== 3) return null;
  return Number(parts.join('')); // YYYYMMDD
}

const allData: Record<string, any[]> = {};
const uniqueDates = new Set<string>();

for (const [tableName, fileName] of Object.entries(tableMappings)) {
  const filePath = path.join(csvDir, fileName);
  const data = parseCSV(filePath);
  allData[tableName] = data;

  const fields = dateFields[tableName] || [];
  data.forEach(row => {
    fields.forEach(field => {
      const val = row[field];
      if (val && typeof val === 'string' && val.includes('-')) {
        uniqueDates.add(val);
      }
    });
  });
}

const dim_data = Array.from(uniqueDates).sort().map(dateStr => {
  const [ano, mes, dia] = dateStr.split('-').map(Number);
  return {
    id: Number(dateStr.replace(/-/g, '')),
    dia,
    mes,
    ano
  };
});

for (const [tableName, data] of Object.entries(allData)) {
  const fields = dateFields[tableName] || [];
  data.forEach(row => {
    fields.forEach(field => {
      const dateId = formatDateToId(row[field]);
      if (dateId) {
        row[field] = dateId;
      }
    });
  });
}

let tsContent = `// Arquivo gerado automaticamente a partir dos CSVs.
// NÃO EDITE MANUALMENTE!

export interface dim_dataType {
  id: number;
  dia: number;
  mes: number;
  ano: number;
}

export const dim_data: dim_dataType[] = ${JSON.stringify(dim_data, null, 2)};

`;

for (const [tableName, data] of Object.entries(allData)) {
  const interfaceName = `${tableName}Type`;
  const headers = data.length > 0 ? Object.keys(data[0]) : [];
  
  tsContent += `export interface ${interfaceName} {\n`;
  headers.forEach(h => {
    const val = data[0][h];
    const type = typeof val === 'number' ? 'number | null' : 'string | null';
    tsContent += `  ${h}: ${type};\n`;
  });
  tsContent += `}\n\n`;
  
  tsContent += `export const ${tableName}: ${interfaceName}[] = ${JSON.stringify(data, null, 2)};\n\n`;
}

fs.writeFileSync(outputFile, tsContent);
console.log(`Sucesso: ${outputFile} gerado com ${dim_data.length} datas e ${Object.keys(allData).length} tabelas!`);
