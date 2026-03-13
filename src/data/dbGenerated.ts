// Arquivo gerado automaticamente a partir dos CSVs.
// NÃO EDITE MANUALMENTE!

export interface programas_empresaType {
  id: number | null;
  codigo_programa: string | null;
  nome_programa: string | null;
  gerente_programa: string | null;
  data_inicio: string | null;
  status: string | null;
}

export const programas_empresa: programas_empresaType[] = [
  {
    "id": 1,
    "codigo_programa": "PGM001",
    "nome_programa": "Programa de Engenharia 1",
    "gerente_programa": "Juliana Costa",
    "data_inicio": "2024-09-09",
    "status": "Encerrado"
  },
  {
    "id": 2,
    "codigo_programa": "PGM002",
    "nome_programa": "Programa de Engenharia 2",
    "gerente_programa": "Rafael Alves",
    "data_inicio": "2024-11-19",
    "status": "Ativo"
  },
  {
    "id": 3,
    "codigo_programa": "PGM003",
    "nome_programa": "Programa de Engenharia 3",
    "gerente_programa": "Rafael Alves",
    "data_inicio": "2024-07-09",
    "status": "Encerrado"
  },
  {
    "id": 4,
    "codigo_programa": "PGM004",
    "nome_programa": "Programa de Engenharia 4",
    "gerente_programa": "Juliana Costa",
    "data_inicio": "2024-12-03",
    "status": "Planejamento"
  },
  {
    "id": 5,
    "codigo_programa": "PGM005",
    "nome_programa": "Programa de Engenharia 5",
    "gerente_programa": "Carlos Mendes",
    "data_inicio": "2025-02-22",
    "status": "Planejamento"
  },
  {
    "id": 6,
    "codigo_programa": "PGM006",
    "nome_programa": "Programa de Engenharia 6",
    "gerente_programa": "Juliana Costa",
    "data_inicio": "2024-09-09",
    "status": "Encerrado"
  },
  {
    "id": 7,
    "codigo_programa": "PGM007",
    "nome_programa": "Programa de Engenharia 7",
    "gerente_programa": "Rafael Alves",
    "data_inicio": "2025-05-28",
    "status": "Encerrado"
  },
  {
    "id": 8,
    "codigo_programa": "PGM008",
    "nome_programa": "Programa de Engenharia 8",
    "gerente_programa": "Juliana Costa",
    "data_inicio": "2025-05-15",
    "status": "Ativo"
  },
  {
    "id": 9,
    "codigo_programa": "PGM009",
    "nome_programa": "Programa de Engenharia 9",
    "gerente_programa": "Ana Silva",
    "data_inicio": "2024-10-30",
    "status": "Ativo"
  },
  {
    "id": 10,
    "codigo_programa": "PGM010",
    "nome_programa": "Programa de Engenharia 10",
    "gerente_programa": "Rafael Alves",
    "data_inicio": "2023-12-31",
    "status": "Planejamento"
  }
];

export interface projetos_programasType {
  id: number | null;
  codigo_projeto: string | null;
  nome_projeto: string | null;
  programa_id: number | null;
  responsavel: string | null;
  data_inicio: string | null;
  status: string | null;
}

export const projetos_programas: projetos_programasType[] = [
  {
    "id": 1,
    "codigo_projeto": "PRJ0001",
    "nome_projeto": "Projeto Eletrônico 1",
    "programa_id": 9,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-01-20",
    "status": "Em testes"
  },
  {
    "id": 2,
    "codigo_projeto": "PRJ0002",
    "nome_projeto": "Projeto Eletrônico 2",
    "programa_id": 4,
    "responsavel": "Juliana Costa",
    "data_inicio": "2026-01-14",
    "status": "Em desenvolvimento"
  },
  {
    "id": 3,
    "codigo_projeto": "PRJ0003",
    "nome_projeto": "Projeto Eletrônico 3",
    "programa_id": 2,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-02-21",
    "status": "Em desenvolvimento"
  },
  {
    "id": 4,
    "codigo_projeto": "PRJ0004",
    "nome_projeto": "Projeto Eletrônico 4",
    "programa_id": 1,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2024-11-13",
    "status": "Planejamento"
  },
  {
    "id": 5,
    "codigo_projeto": "PRJ0005",
    "nome_projeto": "Projeto Eletrônico 5",
    "programa_id": 10,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-01-21",
    "status": "Em desenvolvimento"
  },
  {
    "id": 6,
    "codigo_projeto": "PRJ0006",
    "nome_projeto": "Projeto Eletrônico 6",
    "programa_id": 1,
    "responsavel": "Juliana Costa",
    "data_inicio": "2024-11-15",
    "status": "Concluído"
  },
  {
    "id": 7,
    "codigo_projeto": "PRJ0007",
    "nome_projeto": "Projeto Eletrônico 7",
    "programa_id": 2,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-01-10",
    "status": "Em testes"
  },
  {
    "id": 8,
    "codigo_projeto": "PRJ0008",
    "nome_projeto": "Projeto Eletrônico 8",
    "programa_id": 4,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-02-15",
    "status": "Em testes"
  },
  {
    "id": 9,
    "codigo_projeto": "PRJ0009",
    "nome_projeto": "Projeto Eletrônico 9",
    "programa_id": 2,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-10-08",
    "status": "Em testes"
  },
  {
    "id": 10,
    "codigo_projeto": "PRJ0010",
    "nome_projeto": "Projeto Eletrônico 10",
    "programa_id": 4,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-08-28",
    "status": "Em desenvolvimento"
  },
  {
    "id": 11,
    "codigo_projeto": "PRJ0011",
    "nome_projeto": "Projeto Eletrônico 11",
    "programa_id": 9,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-03-22",
    "status": "Planejamento"
  },
  {
    "id": 12,
    "codigo_projeto": "PRJ0012",
    "nome_projeto": "Projeto Eletrônico 12",
    "programa_id": 10,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-11-17",
    "status": "Em testes"
  },
  {
    "id": 13,
    "codigo_projeto": "PRJ0013",
    "nome_projeto": "Projeto Eletrônico 13",
    "programa_id": 9,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-03-13",
    "status": "Concluído"
  },
  {
    "id": 14,
    "codigo_projeto": "PRJ0014",
    "nome_projeto": "Projeto Eletrônico 14",
    "programa_id": 3,
    "responsavel": "Rafael Alves",
    "data_inicio": "2026-01-04",
    "status": "Em desenvolvimento"
  },
  {
    "id": 15,
    "codigo_projeto": "PRJ0015",
    "nome_projeto": "Projeto Eletrônico 15",
    "programa_id": 10,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-06-05",
    "status": "Em testes"
  },
  {
    "id": 16,
    "codigo_projeto": "PRJ0016",
    "nome_projeto": "Projeto Eletrônico 16",
    "programa_id": 3,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-08-26",
    "status": "Em desenvolvimento"
  },
  {
    "id": 17,
    "codigo_projeto": "PRJ0017",
    "nome_projeto": "Projeto Eletrônico 17",
    "programa_id": 3,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2024-11-25",
    "status": "Em desenvolvimento"
  },
  {
    "id": 18,
    "codigo_projeto": "PRJ0018",
    "nome_projeto": "Projeto Eletrônico 18",
    "programa_id": 2,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2025-11-18",
    "status": "Em testes"
  },
  {
    "id": 19,
    "codigo_projeto": "PRJ0019",
    "nome_projeto": "Projeto Eletrônico 19",
    "programa_id": 7,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-02-01",
    "status": "Em desenvolvimento"
  },
  {
    "id": 20,
    "codigo_projeto": "PRJ0020",
    "nome_projeto": "Projeto Eletrônico 20",
    "programa_id": 9,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2025-08-06",
    "status": "Em desenvolvimento"
  },
  {
    "id": 21,
    "codigo_projeto": "PRJ0021",
    "nome_projeto": "Projeto Eletrônico 21",
    "programa_id": 9,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2025-03-05",
    "status": "Em desenvolvimento"
  },
  {
    "id": 22,
    "codigo_projeto": "PRJ0022",
    "nome_projeto": "Projeto Eletrônico 22",
    "programa_id": 1,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-09-18",
    "status": "Concluído"
  },
  {
    "id": 23,
    "codigo_projeto": "PRJ0023",
    "nome_projeto": "Projeto Eletrônico 23",
    "programa_id": 1,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-02-14",
    "status": "Em desenvolvimento"
  },
  {
    "id": 24,
    "codigo_projeto": "PRJ0024",
    "nome_projeto": "Projeto Eletrônico 24",
    "programa_id": 6,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2024-11-04",
    "status": "Concluído"
  },
  {
    "id": 25,
    "codigo_projeto": "PRJ0025",
    "nome_projeto": "Projeto Eletrônico 25",
    "programa_id": 5,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2024-12-12",
    "status": "Planejamento"
  },
  {
    "id": 26,
    "codigo_projeto": "PRJ0026",
    "nome_projeto": "Projeto Eletrônico 26",
    "programa_id": 3,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-02-23",
    "status": "Concluído"
  },
  {
    "id": 27,
    "codigo_projeto": "PRJ0027",
    "nome_projeto": "Projeto Eletrônico 27",
    "programa_id": 8,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-06-02",
    "status": "Em desenvolvimento"
  },
  {
    "id": 28,
    "codigo_projeto": "PRJ0028",
    "nome_projeto": "Projeto Eletrônico 28",
    "programa_id": 9,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-02-06",
    "status": "Em desenvolvimento"
  },
  {
    "id": 29,
    "codigo_projeto": "PRJ0029",
    "nome_projeto": "Projeto Eletrônico 29",
    "programa_id": 8,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-09-19",
    "status": "Concluído"
  },
  {
    "id": 30,
    "codigo_projeto": "PRJ0030",
    "nome_projeto": "Projeto Eletrônico 30",
    "programa_id": 1,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-11-14",
    "status": "Concluído"
  },
  {
    "id": 31,
    "codigo_projeto": "PRJ0031",
    "nome_projeto": "Projeto Eletrônico 31",
    "programa_id": 3,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-08-09",
    "status": "Em testes"
  },
  {
    "id": 32,
    "codigo_projeto": "PRJ0032",
    "nome_projeto": "Projeto Eletrônico 32",
    "programa_id": 3,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-06-13",
    "status": "Em desenvolvimento"
  },
  {
    "id": 33,
    "codigo_projeto": "PRJ0033",
    "nome_projeto": "Projeto Eletrônico 33",
    "programa_id": 5,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-04-24",
    "status": "Planejamento"
  },
  {
    "id": 34,
    "codigo_projeto": "PRJ0034",
    "nome_projeto": "Projeto Eletrônico 34",
    "programa_id": 6,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-05-29",
    "status": "Em desenvolvimento"
  },
  {
    "id": 35,
    "codigo_projeto": "PRJ0035",
    "nome_projeto": "Projeto Eletrônico 35",
    "programa_id": 7,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-10-02",
    "status": "Concluído"
  },
  {
    "id": 36,
    "codigo_projeto": "PRJ0036",
    "nome_projeto": "Projeto Eletrônico 36",
    "programa_id": 8,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-05-08",
    "status": "Em testes"
  },
  {
    "id": 37,
    "codigo_projeto": "PRJ0037",
    "nome_projeto": "Projeto Eletrônico 37",
    "programa_id": 10,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-10-14",
    "status": "Planejamento"
  },
  {
    "id": 38,
    "codigo_projeto": "PRJ0038",
    "nome_projeto": "Projeto Eletrônico 38",
    "programa_id": 2,
    "responsavel": "Rafael Alves",
    "data_inicio": "2024-10-26",
    "status": "Em testes"
  },
  {
    "id": 39,
    "codigo_projeto": "PRJ0039",
    "nome_projeto": "Projeto Eletrônico 39",
    "programa_id": 5,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-10-08",
    "status": "Em testes"
  },
  {
    "id": 40,
    "codigo_projeto": "PRJ0040",
    "nome_projeto": "Projeto Eletrônico 40",
    "programa_id": 4,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-11-10",
    "status": "Planejamento"
  },
  {
    "id": 41,
    "codigo_projeto": "PRJ0041",
    "nome_projeto": "Projeto Eletrônico 41",
    "programa_id": 8,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-09-08",
    "status": "Concluído"
  },
  {
    "id": 42,
    "codigo_projeto": "PRJ0042",
    "nome_projeto": "Projeto Eletrônico 42",
    "programa_id": 5,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-03-16",
    "status": "Em desenvolvimento"
  },
  {
    "id": 43,
    "codigo_projeto": "PRJ0043",
    "nome_projeto": "Projeto Eletrônico 43",
    "programa_id": 8,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-08-01",
    "status": "Planejamento"
  },
  {
    "id": 44,
    "codigo_projeto": "PRJ0044",
    "nome_projeto": "Projeto Eletrônico 44",
    "programa_id": 3,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-05-09",
    "status": "Planejamento"
  },
  {
    "id": 45,
    "codigo_projeto": "PRJ0045",
    "nome_projeto": "Projeto Eletrônico 45",
    "programa_id": 3,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-03-28",
    "status": "Em desenvolvimento"
  },
  {
    "id": 46,
    "codigo_projeto": "PRJ0046",
    "nome_projeto": "Projeto Eletrônico 46",
    "programa_id": 5,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-07-18",
    "status": "Em testes"
  },
  {
    "id": 47,
    "codigo_projeto": "PRJ0047",
    "nome_projeto": "Projeto Eletrônico 47",
    "programa_id": 5,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-07-26",
    "status": "Em desenvolvimento"
  },
  {
    "id": 48,
    "codigo_projeto": "PRJ0048",
    "nome_projeto": "Projeto Eletrônico 48",
    "programa_id": 4,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-03-09",
    "status": "Planejamento"
  },
  {
    "id": 49,
    "codigo_projeto": "PRJ0049",
    "nome_projeto": "Projeto Eletrônico 49",
    "programa_id": 5,
    "responsavel": "Ana Silva",
    "data_inicio": "2024-10-29",
    "status": "Em desenvolvimento"
  },
  {
    "id": 50,
    "codigo_projeto": "PRJ0050",
    "nome_projeto": "Projeto Eletrônico 50",
    "programa_id": 5,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-08-23",
    "status": "Em testes"
  },
  {
    "id": 51,
    "codigo_projeto": "PRJ0051",
    "nome_projeto": "Projeto Eletrônico 51",
    "programa_id": 5,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2025-02-28",
    "status": "Planejamento"
  },
  {
    "id": 52,
    "codigo_projeto": "PRJ0052",
    "nome_projeto": "Projeto Eletrônico 52",
    "programa_id": 2,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-01-28",
    "status": "Concluído"
  },
  {
    "id": 53,
    "codigo_projeto": "PRJ0053",
    "nome_projeto": "Projeto Eletrônico 53",
    "programa_id": 10,
    "responsavel": "Ana Silva",
    "data_inicio": "2024-11-05",
    "status": "Em desenvolvimento"
  },
  {
    "id": 54,
    "codigo_projeto": "PRJ0054",
    "nome_projeto": "Projeto Eletrônico 54",
    "programa_id": 3,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2024-11-01",
    "status": "Planejamento"
  },
  {
    "id": 55,
    "codigo_projeto": "PRJ0055",
    "nome_projeto": "Projeto Eletrônico 55",
    "programa_id": 4,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-08-15",
    "status": "Concluído"
  },
  {
    "id": 56,
    "codigo_projeto": "PRJ0056",
    "nome_projeto": "Projeto Eletrônico 56",
    "programa_id": 4,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-11-03",
    "status": "Planejamento"
  },
  {
    "id": 57,
    "codigo_projeto": "PRJ0057",
    "nome_projeto": "Projeto Eletrônico 57",
    "programa_id": 4,
    "responsavel": "Rafael Alves",
    "data_inicio": "2024-12-28",
    "status": "Em desenvolvimento"
  },
  {
    "id": 58,
    "codigo_projeto": "PRJ0058",
    "nome_projeto": "Projeto Eletrônico 58",
    "programa_id": 7,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-03-30",
    "status": "Concluído"
  },
  {
    "id": 59,
    "codigo_projeto": "PRJ0059",
    "nome_projeto": "Projeto Eletrônico 59",
    "programa_id": 5,
    "responsavel": "Juliana Costa",
    "data_inicio": "2024-11-27",
    "status": "Planejamento"
  },
  {
    "id": 60,
    "codigo_projeto": "PRJ0060",
    "nome_projeto": "Projeto Eletrônico 60",
    "programa_id": 2,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-12-22",
    "status": "Em desenvolvimento"
  },
  {
    "id": 61,
    "codigo_projeto": "PRJ0061",
    "nome_projeto": "Projeto Eletrônico 61",
    "programa_id": 7,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-07-09",
    "status": "Em testes"
  },
  {
    "id": 62,
    "codigo_projeto": "PRJ0062",
    "nome_projeto": "Projeto Eletrônico 62",
    "programa_id": 7,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-06-14",
    "status": "Planejamento"
  },
  {
    "id": 63,
    "codigo_projeto": "PRJ0063",
    "nome_projeto": "Projeto Eletrônico 63",
    "programa_id": 5,
    "responsavel": "Ana Silva",
    "data_inicio": "2026-01-19",
    "status": "Em testes"
  },
  {
    "id": 64,
    "codigo_projeto": "PRJ0064",
    "nome_projeto": "Projeto Eletrônico 64",
    "programa_id": 1,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-06-19",
    "status": "Em testes"
  },
  {
    "id": 65,
    "codigo_projeto": "PRJ0065",
    "nome_projeto": "Projeto Eletrônico 65",
    "programa_id": 8,
    "responsavel": "Juliana Costa",
    "data_inicio": "2026-02-01",
    "status": "Concluído"
  },
  {
    "id": 66,
    "codigo_projeto": "PRJ0066",
    "nome_projeto": "Projeto Eletrônico 66",
    "programa_id": 9,
    "responsavel": "Ana Silva",
    "data_inicio": "2026-01-18",
    "status": "Em testes"
  },
  {
    "id": 67,
    "codigo_projeto": "PRJ0067",
    "nome_projeto": "Projeto Eletrônico 67",
    "programa_id": 10,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-03-07",
    "status": "Em desenvolvimento"
  },
  {
    "id": 68,
    "codigo_projeto": "PRJ0068",
    "nome_projeto": "Projeto Eletrônico 68",
    "programa_id": 5,
    "responsavel": "Rafael Alves",
    "data_inicio": "2024-12-19",
    "status": "Concluído"
  },
  {
    "id": 69,
    "codigo_projeto": "PRJ0069",
    "nome_projeto": "Projeto Eletrônico 69",
    "programa_id": 7,
    "responsavel": "Ana Silva",
    "data_inicio": "2024-11-03",
    "status": "Em desenvolvimento"
  },
  {
    "id": 70,
    "codigo_projeto": "PRJ0070",
    "nome_projeto": "Projeto Eletrônico 70",
    "programa_id": 10,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-03-06",
    "status": "Concluído"
  },
  {
    "id": 71,
    "codigo_projeto": "PRJ0071",
    "nome_projeto": "Projeto Eletrônico 71",
    "programa_id": 6,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-01-26",
    "status": "Em testes"
  },
  {
    "id": 72,
    "codigo_projeto": "PRJ0072",
    "nome_projeto": "Projeto Eletrônico 72",
    "programa_id": 10,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2025-05-26",
    "status": "Concluído"
  },
  {
    "id": 73,
    "codigo_projeto": "PRJ0073",
    "nome_projeto": "Projeto Eletrônico 73",
    "programa_id": 9,
    "responsavel": "Rafael Alves",
    "data_inicio": "2026-02-03",
    "status": "Concluído"
  },
  {
    "id": 74,
    "codigo_projeto": "PRJ0074",
    "nome_projeto": "Projeto Eletrônico 74",
    "programa_id": 6,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2025-05-22",
    "status": "Em testes"
  },
  {
    "id": 75,
    "codigo_projeto": "PRJ0075",
    "nome_projeto": "Projeto Eletrônico 75",
    "programa_id": 7,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2025-01-24",
    "status": "Planejamento"
  },
  {
    "id": 76,
    "codigo_projeto": "PRJ0076",
    "nome_projeto": "Projeto Eletrônico 76",
    "programa_id": 7,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-01-11",
    "status": "Em desenvolvimento"
  },
  {
    "id": 77,
    "codigo_projeto": "PRJ0077",
    "nome_projeto": "Projeto Eletrônico 77",
    "programa_id": 8,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-06-19",
    "status": "Concluído"
  },
  {
    "id": 78,
    "codigo_projeto": "PRJ0078",
    "nome_projeto": "Projeto Eletrônico 78",
    "programa_id": 10,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-04-03",
    "status": "Em desenvolvimento"
  },
  {
    "id": 79,
    "codigo_projeto": "PRJ0079",
    "nome_projeto": "Projeto Eletrônico 79",
    "programa_id": 2,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2025-02-16",
    "status": "Planejamento"
  },
  {
    "id": 80,
    "codigo_projeto": "PRJ0080",
    "nome_projeto": "Projeto Eletrônico 80",
    "programa_id": 10,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2025-07-09",
    "status": "Concluído"
  },
  {
    "id": 81,
    "codigo_projeto": "PRJ0081",
    "nome_projeto": "Projeto Eletrônico 81",
    "programa_id": 10,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2025-10-28",
    "status": "Em desenvolvimento"
  },
  {
    "id": 82,
    "codigo_projeto": "PRJ0082",
    "nome_projeto": "Projeto Eletrônico 82",
    "programa_id": 7,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-10-26",
    "status": "Concluído"
  },
  {
    "id": 83,
    "codigo_projeto": "PRJ0083",
    "nome_projeto": "Projeto Eletrônico 83",
    "programa_id": 5,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2024-11-07",
    "status": "Concluído"
  },
  {
    "id": 84,
    "codigo_projeto": "PRJ0084",
    "nome_projeto": "Projeto Eletrônico 84",
    "programa_id": 4,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2025-01-29",
    "status": "Em testes"
  },
  {
    "id": 85,
    "codigo_projeto": "PRJ0085",
    "nome_projeto": "Projeto Eletrônico 85",
    "programa_id": 5,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2026-01-16",
    "status": "Em testes"
  },
  {
    "id": 86,
    "codigo_projeto": "PRJ0086",
    "nome_projeto": "Projeto Eletrônico 86",
    "programa_id": 2,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-11-16",
    "status": "Em desenvolvimento"
  },
  {
    "id": 87,
    "codigo_projeto": "PRJ0087",
    "nome_projeto": "Projeto Eletrônico 87",
    "programa_id": 2,
    "responsavel": "Ana Silva",
    "data_inicio": "2026-01-14",
    "status": "Planejamento"
  },
  {
    "id": 88,
    "codigo_projeto": "PRJ0088",
    "nome_projeto": "Projeto Eletrônico 88",
    "programa_id": 1,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-12-04",
    "status": "Em desenvolvimento"
  },
  {
    "id": 89,
    "codigo_projeto": "PRJ0089",
    "nome_projeto": "Projeto Eletrônico 89",
    "programa_id": 7,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-05-14",
    "status": "Concluído"
  },
  {
    "id": 90,
    "codigo_projeto": "PRJ0090",
    "nome_projeto": "Projeto Eletrônico 90",
    "programa_id": 2,
    "responsavel": "Juliana Costa",
    "data_inicio": "2024-11-23",
    "status": "Planejamento"
  },
  {
    "id": 91,
    "codigo_projeto": "PRJ0091",
    "nome_projeto": "Projeto Eletrônico 91",
    "programa_id": 10,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-06-01",
    "status": "Planejamento"
  },
  {
    "id": 92,
    "codigo_projeto": "PRJ0092",
    "nome_projeto": "Projeto Eletrônico 92",
    "programa_id": 2,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-11-24",
    "status": "Concluído"
  },
  {
    "id": 93,
    "codigo_projeto": "PRJ0093",
    "nome_projeto": "Projeto Eletrônico 93",
    "programa_id": 10,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-09-22",
    "status": "Concluído"
  },
  {
    "id": 94,
    "codigo_projeto": "PRJ0094",
    "nome_projeto": "Projeto Eletrônico 94",
    "programa_id": 6,
    "responsavel": "Rafael Alves",
    "data_inicio": "2025-09-08",
    "status": "Concluído"
  },
  {
    "id": 95,
    "codigo_projeto": "PRJ0095",
    "nome_projeto": "Projeto Eletrônico 95",
    "programa_id": 9,
    "responsavel": "Juliana Costa",
    "data_inicio": "2025-06-17",
    "status": "Em testes"
  },
  {
    "id": 96,
    "codigo_projeto": "PRJ0096",
    "nome_projeto": "Projeto Eletrônico 96",
    "programa_id": 1,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2024-12-28",
    "status": "Em desenvolvimento"
  },
  {
    "id": 97,
    "codigo_projeto": "PRJ0097",
    "nome_projeto": "Projeto Eletrônico 97",
    "programa_id": 8,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-11-25",
    "status": "Planejamento"
  },
  {
    "id": 98,
    "codigo_projeto": "PRJ0098",
    "nome_projeto": "Projeto Eletrônico 98",
    "programa_id": 8,
    "responsavel": "Mariana Rocha",
    "data_inicio": "2024-12-07",
    "status": "Concluído"
  },
  {
    "id": 99,
    "codigo_projeto": "PRJ0099",
    "nome_projeto": "Projeto Eletrônico 99",
    "programa_id": 1,
    "responsavel": "Carlos Mendes",
    "data_inicio": "2025-09-15",
    "status": "Concluído"
  },
  {
    "id": 100,
    "codigo_projeto": "PRJ0100",
    "nome_projeto": "Projeto Eletrônico 100",
    "programa_id": 10,
    "responsavel": "Ana Silva",
    "data_inicio": "2025-03-16",
    "status": "Planejamento"
  }
];

export interface tarefas_projetoType {
  id: number | null;
  codigo_tarefa: string | null;
  titulo: string | null;
  projeto_id: number | null;
  programa_id: number | null;
  responsavel: string | null;
  estimativa_horas: number | null;
  status: string | null;
}

export const tarefas_projeto: tarefas_projetoType[] = [
  {
    "id": 1,
    "codigo_tarefa": "TASK0001",
    "titulo": "Tarefa de desenvolvimento 1",
    "projeto_id": 12,
    "programa_id": 10,
    "responsavel": "Eng1",
    "estimativa_horas": 116,
    "status": "Concluída"
  },
  {
    "id": 2,
    "codigo_tarefa": "TASK0002",
    "titulo": "Tarefa de desenvolvimento 2",
    "projeto_id": 36,
    "programa_id": 8,
    "responsavel": "Eng3",
    "estimativa_horas": 85,
    "status": "Backlog"
  },
  {
    "id": 3,
    "codigo_tarefa": "TASK0003",
    "titulo": "Tarefa de desenvolvimento 3",
    "projeto_id": 81,
    "programa_id": 10,
    "responsavel": "Eng1",
    "estimativa_horas": 83,
    "status": "Concluída"
  },
  {
    "id": 4,
    "codigo_tarefa": "TASK0004",
    "titulo": "Tarefa de desenvolvimento 4",
    "projeto_id": 82,
    "programa_id": 7,
    "responsavel": "Eng3",
    "estimativa_horas": 111,
    "status": "Em andamento"
  },
  {
    "id": 5,
    "codigo_tarefa": "TASK0005",
    "titulo": "Tarefa de desenvolvimento 5",
    "projeto_id": 6,
    "programa_id": 1,
    "responsavel": "Eng4",
    "estimativa_horas": 10,
    "status": "Concluída"
  },
  {
    "id": 6,
    "codigo_tarefa": "TASK0006",
    "titulo": "Tarefa de desenvolvimento 6",
    "projeto_id": 38,
    "programa_id": 2,
    "responsavel": "Eng3",
    "estimativa_horas": 77,
    "status": "Em andamento"
  },
  {
    "id": 7,
    "codigo_tarefa": "TASK0007",
    "titulo": "Tarefa de desenvolvimento 7",
    "projeto_id": 38,
    "programa_id": 2,
    "responsavel": "Eng3",
    "estimativa_horas": 87,
    "status": "Em andamento"
  },
  {
    "id": 8,
    "codigo_tarefa": "TASK0008",
    "titulo": "Tarefa de desenvolvimento 8",
    "projeto_id": 95,
    "programa_id": 9,
    "responsavel": "Eng2",
    "estimativa_horas": 26,
    "status": "Concluída"
  },
  {
    "id": 9,
    "codigo_tarefa": "TASK0009",
    "titulo": "Tarefa de desenvolvimento 9",
    "projeto_id": 76,
    "programa_id": 7,
    "responsavel": "Eng3",
    "estimativa_horas": 14,
    "status": "Concluída"
  },
  {
    "id": 10,
    "codigo_tarefa": "TASK0010",
    "titulo": "Tarefa de desenvolvimento 10",
    "projeto_id": 64,
    "programa_id": 1,
    "responsavel": "Eng3",
    "estimativa_horas": 98,
    "status": "Concluída"
  },
  {
    "id": 11,
    "codigo_tarefa": "TASK0011",
    "titulo": "Tarefa de desenvolvimento 11",
    "projeto_id": 50,
    "programa_id": 5,
    "responsavel": "Eng2",
    "estimativa_horas": 44,
    "status": "Em andamento"
  },
  {
    "id": 12,
    "codigo_tarefa": "TASK0012",
    "titulo": "Tarefa de desenvolvimento 12",
    "projeto_id": 10,
    "programa_id": 4,
    "responsavel": "Eng1",
    "estimativa_horas": 61,
    "status": "Backlog"
  },
  {
    "id": 13,
    "codigo_tarefa": "TASK0013",
    "titulo": "Tarefa de desenvolvimento 13",
    "projeto_id": 13,
    "programa_id": 9,
    "responsavel": "Eng3",
    "estimativa_horas": 54,
    "status": "Concluída"
  },
  {
    "id": 14,
    "codigo_tarefa": "TASK0014",
    "titulo": "Tarefa de desenvolvimento 14",
    "projeto_id": 75,
    "programa_id": 7,
    "responsavel": "Eng1",
    "estimativa_horas": 69,
    "status": "Em andamento"
  },
  {
    "id": 15,
    "codigo_tarefa": "TASK0015",
    "titulo": "Tarefa de desenvolvimento 15",
    "projeto_id": 95,
    "programa_id": 9,
    "responsavel": "Eng3",
    "estimativa_horas": 13,
    "status": "Backlog"
  },
  {
    "id": 16,
    "codigo_tarefa": "TASK0016",
    "titulo": "Tarefa de desenvolvimento 16",
    "projeto_id": 76,
    "programa_id": 7,
    "responsavel": "Eng3",
    "estimativa_horas": 5,
    "status": "Em andamento"
  },
  {
    "id": 17,
    "codigo_tarefa": "TASK0017",
    "titulo": "Tarefa de desenvolvimento 17",
    "projeto_id": 18,
    "programa_id": 2,
    "responsavel": "Eng4",
    "estimativa_horas": 69,
    "status": "Backlog"
  },
  {
    "id": 18,
    "codigo_tarefa": "TASK0018",
    "titulo": "Tarefa de desenvolvimento 18",
    "projeto_id": 90,
    "programa_id": 2,
    "responsavel": "Eng2",
    "estimativa_horas": 22,
    "status": "Concluída"
  },
  {
    "id": 19,
    "codigo_tarefa": "TASK0019",
    "titulo": "Tarefa de desenvolvimento 19",
    "projeto_id": 87,
    "programa_id": 2,
    "responsavel": "Eng1",
    "estimativa_horas": 68,
    "status": "Concluída"
  },
  {
    "id": 20,
    "codigo_tarefa": "TASK0020",
    "titulo": "Tarefa de desenvolvimento 20",
    "projeto_id": 80,
    "programa_id": 10,
    "responsavel": "Eng1",
    "estimativa_horas": 18,
    "status": "Em andamento"
  },
  {
    "id": 21,
    "codigo_tarefa": "TASK0021",
    "titulo": "Tarefa de desenvolvimento 21",
    "projeto_id": 40,
    "programa_id": 4,
    "responsavel": "Eng4",
    "estimativa_horas": 116,
    "status": "Em andamento"
  },
  {
    "id": 22,
    "codigo_tarefa": "TASK0022",
    "titulo": "Tarefa de desenvolvimento 22",
    "projeto_id": 84,
    "programa_id": 4,
    "responsavel": "Eng2",
    "estimativa_horas": 41,
    "status": "Em andamento"
  },
  {
    "id": 23,
    "codigo_tarefa": "TASK0023",
    "titulo": "Tarefa de desenvolvimento 23",
    "projeto_id": 67,
    "programa_id": 10,
    "responsavel": "Eng2",
    "estimativa_horas": 108,
    "status": "Concluída"
  },
  {
    "id": 24,
    "codigo_tarefa": "TASK0024",
    "titulo": "Tarefa de desenvolvimento 24",
    "projeto_id": 79,
    "programa_id": 2,
    "responsavel": "Eng4",
    "estimativa_horas": 29,
    "status": "Backlog"
  },
  {
    "id": 25,
    "codigo_tarefa": "TASK0025",
    "titulo": "Tarefa de desenvolvimento 25",
    "projeto_id": 54,
    "programa_id": 3,
    "responsavel": "Eng4",
    "estimativa_horas": 56,
    "status": "Concluída"
  },
  {
    "id": 26,
    "codigo_tarefa": "TASK0026",
    "titulo": "Tarefa de desenvolvimento 26",
    "projeto_id": 71,
    "programa_id": 6,
    "responsavel": "Eng4",
    "estimativa_horas": 24,
    "status": "Concluída"
  },
  {
    "id": 27,
    "codigo_tarefa": "TASK0027",
    "titulo": "Tarefa de desenvolvimento 27",
    "projeto_id": 74,
    "programa_id": 6,
    "responsavel": "Eng3",
    "estimativa_horas": 43,
    "status": "Backlog"
  },
  {
    "id": 28,
    "codigo_tarefa": "TASK0028",
    "titulo": "Tarefa de desenvolvimento 28",
    "projeto_id": 45,
    "programa_id": 3,
    "responsavel": "Eng4",
    "estimativa_horas": 94,
    "status": "Backlog"
  },
  {
    "id": 29,
    "codigo_tarefa": "TASK0029",
    "titulo": "Tarefa de desenvolvimento 29",
    "projeto_id": 18,
    "programa_id": 2,
    "responsavel": "Eng1",
    "estimativa_horas": 72,
    "status": "Backlog"
  },
  {
    "id": 30,
    "codigo_tarefa": "TASK0030",
    "titulo": "Tarefa de desenvolvimento 30",
    "projeto_id": 34,
    "programa_id": 6,
    "responsavel": "Eng4",
    "estimativa_horas": 17,
    "status": "Backlog"
  },
  {
    "id": 31,
    "codigo_tarefa": "TASK0031",
    "titulo": "Tarefa de desenvolvimento 31",
    "projeto_id": 27,
    "programa_id": 8,
    "responsavel": "Eng2",
    "estimativa_horas": 21,
    "status": "Em andamento"
  },
  {
    "id": 32,
    "codigo_tarefa": "TASK0032",
    "titulo": "Tarefa de desenvolvimento 32",
    "projeto_id": 24,
    "programa_id": 6,
    "responsavel": "Eng3",
    "estimativa_horas": 58,
    "status": "Concluída"
  },
  {
    "id": 33,
    "codigo_tarefa": "TASK0033",
    "titulo": "Tarefa de desenvolvimento 33",
    "projeto_id": 36,
    "programa_id": 8,
    "responsavel": "Eng4",
    "estimativa_horas": 88,
    "status": "Concluída"
  },
  {
    "id": 34,
    "codigo_tarefa": "TASK0034",
    "titulo": "Tarefa de desenvolvimento 34",
    "projeto_id": 60,
    "programa_id": 2,
    "responsavel": "Eng4",
    "estimativa_horas": 62,
    "status": "Concluída"
  },
  {
    "id": 35,
    "codigo_tarefa": "TASK0035",
    "titulo": "Tarefa de desenvolvimento 35",
    "projeto_id": 37,
    "programa_id": 10,
    "responsavel": "Eng1",
    "estimativa_horas": 11,
    "status": "Em andamento"
  },
  {
    "id": 36,
    "codigo_tarefa": "TASK0036",
    "titulo": "Tarefa de desenvolvimento 36",
    "projeto_id": 47,
    "programa_id": 5,
    "responsavel": "Eng1",
    "estimativa_horas": 53,
    "status": "Backlog"
  },
  {
    "id": 37,
    "codigo_tarefa": "TASK0037",
    "titulo": "Tarefa de desenvolvimento 37",
    "projeto_id": 13,
    "programa_id": 9,
    "responsavel": "Eng3",
    "estimativa_horas": 95,
    "status": "Backlog"
  },
  {
    "id": 38,
    "codigo_tarefa": "TASK0038",
    "titulo": "Tarefa de desenvolvimento 38",
    "projeto_id": 19,
    "programa_id": 7,
    "responsavel": "Eng2",
    "estimativa_horas": 115,
    "status": "Em andamento"
  },
  {
    "id": 39,
    "codigo_tarefa": "TASK0039",
    "titulo": "Tarefa de desenvolvimento 39",
    "projeto_id": 92,
    "programa_id": 2,
    "responsavel": "Eng1",
    "estimativa_horas": 90,
    "status": "Concluída"
  },
  {
    "id": 40,
    "codigo_tarefa": "TASK0040",
    "titulo": "Tarefa de desenvolvimento 40",
    "projeto_id": 5,
    "programa_id": 10,
    "responsavel": "Eng1",
    "estimativa_horas": 95,
    "status": "Em andamento"
  },
  {
    "id": 41,
    "codigo_tarefa": "TASK0041",
    "titulo": "Tarefa de desenvolvimento 41",
    "projeto_id": 63,
    "programa_id": 5,
    "responsavel": "Eng3",
    "estimativa_horas": 89,
    "status": "Concluída"
  },
  {
    "id": 42,
    "codigo_tarefa": "TASK0042",
    "titulo": "Tarefa de desenvolvimento 42",
    "projeto_id": 10,
    "programa_id": 4,
    "responsavel": "Eng2",
    "estimativa_horas": 103,
    "status": "Em andamento"
  },
  {
    "id": 43,
    "codigo_tarefa": "TASK0043",
    "titulo": "Tarefa de desenvolvimento 43",
    "projeto_id": 1,
    "programa_id": 9,
    "responsavel": "Eng1",
    "estimativa_horas": 83,
    "status": "Em andamento"
  },
  {
    "id": 44,
    "codigo_tarefa": "TASK0044",
    "titulo": "Tarefa de desenvolvimento 44",
    "projeto_id": 19,
    "programa_id": 7,
    "responsavel": "Eng3",
    "estimativa_horas": 19,
    "status": "Em andamento"
  },
  {
    "id": 45,
    "codigo_tarefa": "TASK0045",
    "titulo": "Tarefa de desenvolvimento 45",
    "projeto_id": 28,
    "programa_id": 9,
    "responsavel": "Eng1",
    "estimativa_horas": 32,
    "status": "Concluída"
  },
  {
    "id": 46,
    "codigo_tarefa": "TASK0046",
    "titulo": "Tarefa de desenvolvimento 46",
    "projeto_id": 84,
    "programa_id": 4,
    "responsavel": "Eng1",
    "estimativa_horas": 11,
    "status": "Backlog"
  },
  {
    "id": 47,
    "codigo_tarefa": "TASK0047",
    "titulo": "Tarefa de desenvolvimento 47",
    "projeto_id": 37,
    "programa_id": 10,
    "responsavel": "Eng3",
    "estimativa_horas": 63,
    "status": "Backlog"
  },
  {
    "id": 48,
    "codigo_tarefa": "TASK0048",
    "titulo": "Tarefa de desenvolvimento 48",
    "projeto_id": 3,
    "programa_id": 2,
    "responsavel": "Eng1",
    "estimativa_horas": 97,
    "status": "Concluída"
  },
  {
    "id": 49,
    "codigo_tarefa": "TASK0049",
    "titulo": "Tarefa de desenvolvimento 49",
    "projeto_id": 87,
    "programa_id": 2,
    "responsavel": "Eng1",
    "estimativa_horas": 98,
    "status": "Backlog"
  },
  {
    "id": 50,
    "codigo_tarefa": "TASK0050",
    "titulo": "Tarefa de desenvolvimento 50",
    "projeto_id": 69,
    "programa_id": 7,
    "responsavel": "Eng1",
    "estimativa_horas": 38,
    "status": "Em andamento"
  },
  {
    "id": 51,
    "codigo_tarefa": "TASK0051",
    "titulo": "Tarefa de desenvolvimento 51",
    "projeto_id": 55,
    "programa_id": 4,
    "responsavel": "Eng2",
    "estimativa_horas": 31,
    "status": "Backlog"
  },
  {
    "id": 52,
    "codigo_tarefa": "TASK0052",
    "titulo": "Tarefa de desenvolvimento 52",
    "projeto_id": 26,
    "programa_id": 3,
    "responsavel": "Eng1",
    "estimativa_horas": 119,
    "status": "Em andamento"
  },
  {
    "id": 53,
    "codigo_tarefa": "TASK0053",
    "titulo": "Tarefa de desenvolvimento 53",
    "projeto_id": 65,
    "programa_id": 8,
    "responsavel": "Eng2",
    "estimativa_horas": 35,
    "status": "Em andamento"
  },
  {
    "id": 54,
    "codigo_tarefa": "TASK0054",
    "titulo": "Tarefa de desenvolvimento 54",
    "projeto_id": 46,
    "programa_id": 5,
    "responsavel": "Eng3",
    "estimativa_horas": 80,
    "status": "Concluída"
  },
  {
    "id": 55,
    "codigo_tarefa": "TASK0055",
    "titulo": "Tarefa de desenvolvimento 55",
    "projeto_id": 61,
    "programa_id": 7,
    "responsavel": "Eng1",
    "estimativa_horas": 102,
    "status": "Concluída"
  },
  {
    "id": 56,
    "codigo_tarefa": "TASK0056",
    "titulo": "Tarefa de desenvolvimento 56",
    "projeto_id": 89,
    "programa_id": 7,
    "responsavel": "Eng2",
    "estimativa_horas": 75,
    "status": "Concluída"
  },
  {
    "id": 57,
    "codigo_tarefa": "TASK0057",
    "titulo": "Tarefa de desenvolvimento 57",
    "projeto_id": 91,
    "programa_id": 10,
    "responsavel": "Eng4",
    "estimativa_horas": 99,
    "status": "Backlog"
  },
  {
    "id": 58,
    "codigo_tarefa": "TASK0058",
    "titulo": "Tarefa de desenvolvimento 58",
    "projeto_id": 94,
    "programa_id": 6,
    "responsavel": "Eng1",
    "estimativa_horas": 118,
    "status": "Backlog"
  },
  {
    "id": 59,
    "codigo_tarefa": "TASK0059",
    "titulo": "Tarefa de desenvolvimento 59",
    "projeto_id": 67,
    "programa_id": 10,
    "responsavel": "Eng2",
    "estimativa_horas": 31,
    "status": "Backlog"
  },
  {
    "id": 60,
    "codigo_tarefa": "TASK0060",
    "titulo": "Tarefa de desenvolvimento 60",
    "projeto_id": 4,
    "programa_id": 1,
    "responsavel": "Eng3",
    "estimativa_horas": 77,
    "status": "Em andamento"
  },
  {
    "id": 61,
    "codigo_tarefa": "TASK0061",
    "titulo": "Tarefa de desenvolvimento 61",
    "projeto_id": 98,
    "programa_id": 8,
    "responsavel": "Eng3",
    "estimativa_horas": 52,
    "status": "Concluída"
  },
  {
    "id": 62,
    "codigo_tarefa": "TASK0062",
    "titulo": "Tarefa de desenvolvimento 62",
    "projeto_id": 7,
    "programa_id": 2,
    "responsavel": "Eng2",
    "estimativa_horas": 67,
    "status": "Em andamento"
  },
  {
    "id": 63,
    "codigo_tarefa": "TASK0063",
    "titulo": "Tarefa de desenvolvimento 63",
    "projeto_id": 44,
    "programa_id": 3,
    "responsavel": "Eng3",
    "estimativa_horas": 90,
    "status": "Em andamento"
  },
  {
    "id": 64,
    "codigo_tarefa": "TASK0064",
    "titulo": "Tarefa de desenvolvimento 64",
    "projeto_id": 84,
    "programa_id": 4,
    "responsavel": "Eng4",
    "estimativa_horas": 90,
    "status": "Concluída"
  },
  {
    "id": 65,
    "codigo_tarefa": "TASK0065",
    "titulo": "Tarefa de desenvolvimento 65",
    "projeto_id": 81,
    "programa_id": 10,
    "responsavel": "Eng4",
    "estimativa_horas": 103,
    "status": "Concluída"
  },
  {
    "id": 66,
    "codigo_tarefa": "TASK0066",
    "titulo": "Tarefa de desenvolvimento 66",
    "projeto_id": 23,
    "programa_id": 1,
    "responsavel": "Eng4",
    "estimativa_horas": 113,
    "status": "Concluída"
  },
  {
    "id": 67,
    "codigo_tarefa": "TASK0067",
    "titulo": "Tarefa de desenvolvimento 67",
    "projeto_id": 92,
    "programa_id": 2,
    "responsavel": "Eng3",
    "estimativa_horas": 23,
    "status": "Concluída"
  },
  {
    "id": 68,
    "codigo_tarefa": "TASK0068",
    "titulo": "Tarefa de desenvolvimento 68",
    "projeto_id": 35,
    "programa_id": 7,
    "responsavel": "Eng4",
    "estimativa_horas": 6,
    "status": "Em andamento"
  },
  {
    "id": 69,
    "codigo_tarefa": "TASK0069",
    "titulo": "Tarefa de desenvolvimento 69",
    "projeto_id": 15,
    "programa_id": 10,
    "responsavel": "Eng4",
    "estimativa_horas": 21,
    "status": "Concluída"
  },
  {
    "id": 70,
    "codigo_tarefa": "TASK0070",
    "titulo": "Tarefa de desenvolvimento 70",
    "projeto_id": 40,
    "programa_id": 4,
    "responsavel": "Eng3",
    "estimativa_horas": 104,
    "status": "Em andamento"
  },
  {
    "id": 71,
    "codigo_tarefa": "TASK0071",
    "titulo": "Tarefa de desenvolvimento 71",
    "projeto_id": 87,
    "programa_id": 2,
    "responsavel": "Eng4",
    "estimativa_horas": 108,
    "status": "Backlog"
  },
  {
    "id": 72,
    "codigo_tarefa": "TASK0072",
    "titulo": "Tarefa de desenvolvimento 72",
    "projeto_id": 18,
    "programa_id": 2,
    "responsavel": "Eng4",
    "estimativa_horas": 27,
    "status": "Concluída"
  },
  {
    "id": 73,
    "codigo_tarefa": "TASK0073",
    "titulo": "Tarefa de desenvolvimento 73",
    "projeto_id": 49,
    "programa_id": 5,
    "responsavel": "Eng3",
    "estimativa_horas": 54,
    "status": "Concluída"
  },
  {
    "id": 74,
    "codigo_tarefa": "TASK0074",
    "titulo": "Tarefa de desenvolvimento 74",
    "projeto_id": 3,
    "programa_id": 2,
    "responsavel": "Eng3",
    "estimativa_horas": 15,
    "status": "Em andamento"
  },
  {
    "id": 75,
    "codigo_tarefa": "TASK0075",
    "titulo": "Tarefa de desenvolvimento 75",
    "projeto_id": 49,
    "programa_id": 5,
    "responsavel": "Eng1",
    "estimativa_horas": 55,
    "status": "Em andamento"
  },
  {
    "id": 76,
    "codigo_tarefa": "TASK0076",
    "titulo": "Tarefa de desenvolvimento 76",
    "projeto_id": 87,
    "programa_id": 2,
    "responsavel": "Eng2",
    "estimativa_horas": 20,
    "status": "Backlog"
  },
  {
    "id": 77,
    "codigo_tarefa": "TASK0077",
    "titulo": "Tarefa de desenvolvimento 77",
    "projeto_id": 100,
    "programa_id": 10,
    "responsavel": "Eng1",
    "estimativa_horas": 59,
    "status": "Em andamento"
  },
  {
    "id": 78,
    "codigo_tarefa": "TASK0078",
    "titulo": "Tarefa de desenvolvimento 78",
    "projeto_id": 86,
    "programa_id": 2,
    "responsavel": "Eng3",
    "estimativa_horas": 85,
    "status": "Em andamento"
  },
  {
    "id": 79,
    "codigo_tarefa": "TASK0079",
    "titulo": "Tarefa de desenvolvimento 79",
    "projeto_id": 19,
    "programa_id": 7,
    "responsavel": "Eng4",
    "estimativa_horas": 120,
    "status": "Backlog"
  },
  {
    "id": 80,
    "codigo_tarefa": "TASK0080",
    "titulo": "Tarefa de desenvolvimento 80",
    "projeto_id": 41,
    "programa_id": 8,
    "responsavel": "Eng3",
    "estimativa_horas": 64,
    "status": "Backlog"
  },
  {
    "id": 81,
    "codigo_tarefa": "TASK0081",
    "titulo": "Tarefa de desenvolvimento 81",
    "projeto_id": 76,
    "programa_id": 7,
    "responsavel": "Eng2",
    "estimativa_horas": 16,
    "status": "Backlog"
  },
  {
    "id": 82,
    "codigo_tarefa": "TASK0082",
    "titulo": "Tarefa de desenvolvimento 82",
    "projeto_id": 89,
    "programa_id": 7,
    "responsavel": "Eng2",
    "estimativa_horas": 45,
    "status": "Concluída"
  },
  {
    "id": 83,
    "codigo_tarefa": "TASK0083",
    "titulo": "Tarefa de desenvolvimento 83",
    "projeto_id": 46,
    "programa_id": 5,
    "responsavel": "Eng1",
    "estimativa_horas": 73,
    "status": "Concluída"
  },
  {
    "id": 84,
    "codigo_tarefa": "TASK0084",
    "titulo": "Tarefa de desenvolvimento 84",
    "projeto_id": 69,
    "programa_id": 7,
    "responsavel": "Eng4",
    "estimativa_horas": 84,
    "status": "Em andamento"
  },
  {
    "id": 85,
    "codigo_tarefa": "TASK0085",
    "titulo": "Tarefa de desenvolvimento 85",
    "projeto_id": 38,
    "programa_id": 2,
    "responsavel": "Eng4",
    "estimativa_horas": 42,
    "status": "Backlog"
  },
  {
    "id": 86,
    "codigo_tarefa": "TASK0086",
    "titulo": "Tarefa de desenvolvimento 86",
    "projeto_id": 61,
    "programa_id": 7,
    "responsavel": "Eng3",
    "estimativa_horas": 110,
    "status": "Concluída"
  },
  {
    "id": 87,
    "codigo_tarefa": "TASK0087",
    "titulo": "Tarefa de desenvolvimento 87",
    "projeto_id": 6,
    "programa_id": 1,
    "responsavel": "Eng3",
    "estimativa_horas": 61,
    "status": "Backlog"
  },
  {
    "id": 88,
    "codigo_tarefa": "TASK0088",
    "titulo": "Tarefa de desenvolvimento 88",
    "projeto_id": 19,
    "programa_id": 7,
    "responsavel": "Eng3",
    "estimativa_horas": 78,
    "status": "Backlog"
  },
  {
    "id": 89,
    "codigo_tarefa": "TASK0089",
    "titulo": "Tarefa de desenvolvimento 89",
    "projeto_id": 78,
    "programa_id": 10,
    "responsavel": "Eng3",
    "estimativa_horas": 45,
    "status": "Em andamento"
  },
  {
    "id": 90,
    "codigo_tarefa": "TASK0090",
    "titulo": "Tarefa de desenvolvimento 90",
    "projeto_id": 70,
    "programa_id": 10,
    "responsavel": "Eng4",
    "estimativa_horas": 44,
    "status": "Backlog"
  },
  {
    "id": 91,
    "codigo_tarefa": "TASK0091",
    "titulo": "Tarefa de desenvolvimento 91",
    "projeto_id": 26,
    "programa_id": 3,
    "responsavel": "Eng4",
    "estimativa_horas": 39,
    "status": "Concluída"
  },
  {
    "id": 92,
    "codigo_tarefa": "TASK0092",
    "titulo": "Tarefa de desenvolvimento 92",
    "projeto_id": 74,
    "programa_id": 6,
    "responsavel": "Eng4",
    "estimativa_horas": 30,
    "status": "Concluída"
  },
  {
    "id": 93,
    "codigo_tarefa": "TASK0093",
    "titulo": "Tarefa de desenvolvimento 93",
    "projeto_id": 24,
    "programa_id": 6,
    "responsavel": "Eng2",
    "estimativa_horas": 100,
    "status": "Em andamento"
  },
  {
    "id": 94,
    "codigo_tarefa": "TASK0094",
    "titulo": "Tarefa de desenvolvimento 94",
    "projeto_id": 87,
    "programa_id": 2,
    "responsavel": "Eng4",
    "estimativa_horas": 15,
    "status": "Concluída"
  },
  {
    "id": 95,
    "codigo_tarefa": "TASK0095",
    "titulo": "Tarefa de desenvolvimento 95",
    "projeto_id": 76,
    "programa_id": 7,
    "responsavel": "Eng4",
    "estimativa_horas": 64,
    "status": "Em andamento"
  },
  {
    "id": 96,
    "codigo_tarefa": "TASK0096",
    "titulo": "Tarefa de desenvolvimento 96",
    "projeto_id": 32,
    "programa_id": 3,
    "responsavel": "Eng4",
    "estimativa_horas": 106,
    "status": "Backlog"
  },
  {
    "id": 97,
    "codigo_tarefa": "TASK0097",
    "titulo": "Tarefa de desenvolvimento 97",
    "projeto_id": 23,
    "programa_id": 1,
    "responsavel": "Eng3",
    "estimativa_horas": 36,
    "status": "Em andamento"
  },
  {
    "id": 98,
    "codigo_tarefa": "TASK0098",
    "titulo": "Tarefa de desenvolvimento 98",
    "projeto_id": 53,
    "programa_id": 10,
    "responsavel": "Eng1",
    "estimativa_horas": 53,
    "status": "Concluída"
  },
  {
    "id": 99,
    "codigo_tarefa": "TASK0099",
    "titulo": "Tarefa de desenvolvimento 99",
    "projeto_id": 7,
    "programa_id": 2,
    "responsavel": "Eng3",
    "estimativa_horas": 79,
    "status": "Backlog"
  },
  {
    "id": 100,
    "codigo_tarefa": "TASK0100",
    "titulo": "Tarefa de desenvolvimento 100",
    "projeto_id": 29,
    "programa_id": 8,
    "responsavel": "Eng3",
    "estimativa_horas": 31,
    "status": "Concluída"
  }
];

export interface tempo_tarefasType {
  id: number | null;
  tarefa_id: number | null;
  usuario: string | null;
  data: string | null;
  horas_trabalhadas: number | null;
}

export const tempo_tarefas: tempo_tarefasType[] = [
  {
    "id": 1,
    "tarefa_id": 86,
    "usuario": "Eng1",
    "data": "2025-12-31",
    "horas_trabalhadas": 6.66
  },
  {
    "id": 2,
    "tarefa_id": 98,
    "usuario": "Eng2",
    "data": "2026-02-17",
    "horas_trabalhadas": 6.49
  },
  {
    "id": 3,
    "tarefa_id": 47,
    "usuario": "Eng2",
    "data": "2025-12-16",
    "horas_trabalhadas": 1.19
  },
  {
    "id": 4,
    "tarefa_id": 66,
    "usuario": "Eng2",
    "data": "2026-01-05",
    "horas_trabalhadas": 7.01
  },
  {
    "id": 5,
    "tarefa_id": 91,
    "usuario": "Eng2",
    "data": "2026-03-07",
    "horas_trabalhadas": 7.64
  },
  {
    "id": 6,
    "tarefa_id": 7,
    "usuario": "Eng4",
    "data": "2026-01-20",
    "horas_trabalhadas": 7.41
  },
  {
    "id": 7,
    "tarefa_id": 60,
    "usuario": "Eng2",
    "data": "2026-01-02",
    "horas_trabalhadas": 7.55
  },
  {
    "id": 8,
    "tarefa_id": 44,
    "usuario": "Eng1",
    "data": "2026-03-08",
    "horas_trabalhadas": 7.66
  },
  {
    "id": 9,
    "tarefa_id": 47,
    "usuario": "Eng4",
    "data": "2025-12-11",
    "horas_trabalhadas": 2.03
  },
  {
    "id": 10,
    "tarefa_id": 41,
    "usuario": "Eng3",
    "data": "2025-12-13",
    "horas_trabalhadas": 2.83
  },
  {
    "id": 11,
    "tarefa_id": 78,
    "usuario": "Eng4",
    "data": "2026-01-26",
    "horas_trabalhadas": 5.37
  },
  {
    "id": 12,
    "tarefa_id": 83,
    "usuario": "Eng1",
    "data": "2026-01-03",
    "horas_trabalhadas": 4.72
  },
  {
    "id": 13,
    "tarefa_id": 85,
    "usuario": "Eng1",
    "data": "2026-02-21",
    "horas_trabalhadas": 5.67
  },
  {
    "id": 14,
    "tarefa_id": 98,
    "usuario": "Eng3",
    "data": "2026-02-01",
    "horas_trabalhadas": 7.43
  },
  {
    "id": 15,
    "tarefa_id": 50,
    "usuario": "Eng1",
    "data": "2026-01-22",
    "horas_trabalhadas": 6.68
  },
  {
    "id": 16,
    "tarefa_id": 71,
    "usuario": "Eng3",
    "data": "2026-01-09",
    "horas_trabalhadas": 3.81
  },
  {
    "id": 17,
    "tarefa_id": 55,
    "usuario": "Eng2",
    "data": "2026-02-19",
    "horas_trabalhadas": 6.24
  },
  {
    "id": 18,
    "tarefa_id": 60,
    "usuario": "Eng1",
    "data": "2026-02-13",
    "horas_trabalhadas": 6.41
  },
  {
    "id": 19,
    "tarefa_id": 89,
    "usuario": "Eng4",
    "data": "2026-02-20",
    "horas_trabalhadas": 5.18
  },
  {
    "id": 20,
    "tarefa_id": 60,
    "usuario": "Eng3",
    "data": "2026-02-11",
    "horas_trabalhadas": 4.74
  },
  {
    "id": 21,
    "tarefa_id": 83,
    "usuario": "Eng3",
    "data": "2026-02-25",
    "horas_trabalhadas": 4.63
  },
  {
    "id": 22,
    "tarefa_id": 56,
    "usuario": "Eng4",
    "data": "2025-12-10",
    "horas_trabalhadas": 4.51
  },
  {
    "id": 23,
    "tarefa_id": 91,
    "usuario": "Eng2",
    "data": "2026-01-15",
    "horas_trabalhadas": 5.04
  },
  {
    "id": 24,
    "tarefa_id": 59,
    "usuario": "Eng3",
    "data": "2026-01-30",
    "horas_trabalhadas": 2.02
  },
  {
    "id": 25,
    "tarefa_id": 61,
    "usuario": "Eng4",
    "data": "2026-01-13",
    "horas_trabalhadas": 3.99
  },
  {
    "id": 26,
    "tarefa_id": 20,
    "usuario": "Eng2",
    "data": "2026-01-26",
    "horas_trabalhadas": 3.98
  },
  {
    "id": 27,
    "tarefa_id": 3,
    "usuario": "Eng1",
    "data": "2026-01-27",
    "horas_trabalhadas": 7.15
  },
  {
    "id": 28,
    "tarefa_id": 34,
    "usuario": "Eng1",
    "data": "2026-01-16",
    "horas_trabalhadas": 4.1
  },
  {
    "id": 29,
    "tarefa_id": 11,
    "usuario": "Eng3",
    "data": "2025-12-17",
    "horas_trabalhadas": 5.33
  },
  {
    "id": 30,
    "tarefa_id": 8,
    "usuario": "Eng1",
    "data": "2025-12-25",
    "horas_trabalhadas": 7.43
  },
  {
    "id": 31,
    "tarefa_id": 87,
    "usuario": "Eng4",
    "data": "2026-01-16",
    "horas_trabalhadas": 5.96
  },
  {
    "id": 32,
    "tarefa_id": 5,
    "usuario": "Eng1",
    "data": "2026-01-15",
    "horas_trabalhadas": 1.93
  },
  {
    "id": 33,
    "tarefa_id": 16,
    "usuario": "Eng1",
    "data": "2026-02-08",
    "horas_trabalhadas": 2.03
  },
  {
    "id": 34,
    "tarefa_id": 29,
    "usuario": "Eng2",
    "data": "2025-12-23",
    "horas_trabalhadas": 6.52
  },
  {
    "id": 35,
    "tarefa_id": 66,
    "usuario": "Eng2",
    "data": "2026-01-18",
    "horas_trabalhadas": 7.05
  },
  {
    "id": 36,
    "tarefa_id": 52,
    "usuario": "Eng4",
    "data": "2026-01-06",
    "horas_trabalhadas": 4.45
  },
  {
    "id": 37,
    "tarefa_id": 37,
    "usuario": "Eng3",
    "data": "2025-12-10",
    "horas_trabalhadas": 4.79
  },
  {
    "id": 38,
    "tarefa_id": 54,
    "usuario": "Eng4",
    "data": "2026-02-17",
    "horas_trabalhadas": 7.59
  },
  {
    "id": 39,
    "tarefa_id": 70,
    "usuario": "Eng2",
    "data": "2025-12-16",
    "horas_trabalhadas": 5.8
  },
  {
    "id": 40,
    "tarefa_id": 42,
    "usuario": "Eng1",
    "data": "2026-03-03",
    "horas_trabalhadas": 5.54
  },
  {
    "id": 41,
    "tarefa_id": 54,
    "usuario": "Eng2",
    "data": "2026-01-26",
    "horas_trabalhadas": 6.98
  },
  {
    "id": 42,
    "tarefa_id": 84,
    "usuario": "Eng2",
    "data": "2026-02-05",
    "horas_trabalhadas": 3.78
  },
  {
    "id": 43,
    "tarefa_id": 57,
    "usuario": "Eng3",
    "data": "2026-02-27",
    "horas_trabalhadas": 1.33
  },
  {
    "id": 44,
    "tarefa_id": 64,
    "usuario": "Eng3",
    "data": "2026-01-02",
    "horas_trabalhadas": 6.36
  },
  {
    "id": 45,
    "tarefa_id": 46,
    "usuario": "Eng3",
    "data": "2026-01-05",
    "horas_trabalhadas": 6.46
  },
  {
    "id": 46,
    "tarefa_id": 68,
    "usuario": "Eng3",
    "data": "2025-12-12",
    "horas_trabalhadas": 6.62
  },
  {
    "id": 47,
    "tarefa_id": 70,
    "usuario": "Eng2",
    "data": "2026-01-10",
    "horas_trabalhadas": 7.56
  },
  {
    "id": 48,
    "tarefa_id": 50,
    "usuario": "Eng3",
    "data": "2026-02-01",
    "horas_trabalhadas": 3.06
  },
  {
    "id": 49,
    "tarefa_id": 67,
    "usuario": "Eng1",
    "data": "2025-12-29",
    "horas_trabalhadas": 6.08
  },
  {
    "id": 50,
    "tarefa_id": 35,
    "usuario": "Eng3",
    "data": "2025-12-24",
    "horas_trabalhadas": 1.49
  },
  {
    "id": 51,
    "tarefa_id": 9,
    "usuario": "Eng1",
    "data": "2026-01-07",
    "horas_trabalhadas": 2.43
  },
  {
    "id": 52,
    "tarefa_id": 64,
    "usuario": "Eng2",
    "data": "2025-12-12",
    "horas_trabalhadas": 7.24
  },
  {
    "id": 53,
    "tarefa_id": 71,
    "usuario": "Eng1",
    "data": "2026-01-10",
    "horas_trabalhadas": 6.21
  },
  {
    "id": 54,
    "tarefa_id": 80,
    "usuario": "Eng1",
    "data": "2026-02-10",
    "horas_trabalhadas": 7.52
  },
  {
    "id": 55,
    "tarefa_id": 52,
    "usuario": "Eng2",
    "data": "2026-02-22",
    "horas_trabalhadas": 3.92
  },
  {
    "id": 56,
    "tarefa_id": 4,
    "usuario": "Eng2",
    "data": "2025-12-26",
    "horas_trabalhadas": 4.57
  },
  {
    "id": 57,
    "tarefa_id": 72,
    "usuario": "Eng2",
    "data": "2026-01-03",
    "horas_trabalhadas": 7
  },
  {
    "id": 58,
    "tarefa_id": 16,
    "usuario": "Eng3",
    "data": "2026-01-20",
    "horas_trabalhadas": 3.91
  },
  {
    "id": 59,
    "tarefa_id": 29,
    "usuario": "Eng4",
    "data": "2026-01-04",
    "horas_trabalhadas": 6.39
  },
  {
    "id": 60,
    "tarefa_id": 64,
    "usuario": "Eng4",
    "data": "2026-01-21",
    "horas_trabalhadas": 2.69
  },
  {
    "id": 61,
    "tarefa_id": 37,
    "usuario": "Eng2",
    "data": "2026-01-20",
    "horas_trabalhadas": 4.82
  },
  {
    "id": 62,
    "tarefa_id": 59,
    "usuario": "Eng2",
    "data": "2026-01-05",
    "horas_trabalhadas": 2.23
  },
  {
    "id": 63,
    "tarefa_id": 82,
    "usuario": "Eng2",
    "data": "2026-03-07",
    "horas_trabalhadas": 2.85
  },
  {
    "id": 64,
    "tarefa_id": 1,
    "usuario": "Eng4",
    "data": "2026-02-20",
    "horas_trabalhadas": 3.36
  },
  {
    "id": 65,
    "tarefa_id": 48,
    "usuario": "Eng1",
    "data": "2026-02-12",
    "horas_trabalhadas": 2.1
  },
  {
    "id": 66,
    "tarefa_id": 62,
    "usuario": "Eng3",
    "data": "2025-12-09",
    "horas_trabalhadas": 6.09
  },
  {
    "id": 67,
    "tarefa_id": 97,
    "usuario": "Eng2",
    "data": "2026-02-17",
    "horas_trabalhadas": 4.76
  },
  {
    "id": 68,
    "tarefa_id": 76,
    "usuario": "Eng4",
    "data": "2026-01-06",
    "horas_trabalhadas": 1.7
  },
  {
    "id": 69,
    "tarefa_id": 68,
    "usuario": "Eng4",
    "data": "2026-02-09",
    "horas_trabalhadas": 4.05
  },
  {
    "id": 70,
    "tarefa_id": 24,
    "usuario": "Eng1",
    "data": "2026-03-04",
    "horas_trabalhadas": 4.73
  },
  {
    "id": 71,
    "tarefa_id": 42,
    "usuario": "Eng3",
    "data": "2026-02-15",
    "horas_trabalhadas": 7.98
  },
  {
    "id": 72,
    "tarefa_id": 11,
    "usuario": "Eng3",
    "data": "2025-12-19",
    "horas_trabalhadas": 4.29
  },
  {
    "id": 73,
    "tarefa_id": 25,
    "usuario": "Eng1",
    "data": "2026-03-09",
    "horas_trabalhadas": 3.96
  },
  {
    "id": 74,
    "tarefa_id": 20,
    "usuario": "Eng4",
    "data": "2026-02-12",
    "horas_trabalhadas": 3.46
  },
  {
    "id": 75,
    "tarefa_id": 12,
    "usuario": "Eng3",
    "data": "2026-01-06",
    "horas_trabalhadas": 3.55
  },
  {
    "id": 76,
    "tarefa_id": 62,
    "usuario": "Eng4",
    "data": "2026-01-01",
    "horas_trabalhadas": 7.05
  },
  {
    "id": 77,
    "tarefa_id": 19,
    "usuario": "Eng1",
    "data": "2025-12-10",
    "horas_trabalhadas": 4.14
  },
  {
    "id": 78,
    "tarefa_id": 75,
    "usuario": "Eng1",
    "data": "2026-01-21",
    "horas_trabalhadas": 6.66
  },
  {
    "id": 79,
    "tarefa_id": 80,
    "usuario": "Eng4",
    "data": "2025-12-12",
    "horas_trabalhadas": 5.19
  },
  {
    "id": 80,
    "tarefa_id": 11,
    "usuario": "Eng1",
    "data": "2025-12-11",
    "horas_trabalhadas": 5.8
  },
  {
    "id": 81,
    "tarefa_id": 15,
    "usuario": "Eng1",
    "data": "2025-12-12",
    "horas_trabalhadas": 6.97
  },
  {
    "id": 82,
    "tarefa_id": 32,
    "usuario": "Eng4",
    "data": "2025-12-23",
    "horas_trabalhadas": 5.02
  },
  {
    "id": 83,
    "tarefa_id": 17,
    "usuario": "Eng4",
    "data": "2026-01-04",
    "horas_trabalhadas": 4.42
  },
  {
    "id": 84,
    "tarefa_id": 59,
    "usuario": "Eng2",
    "data": "2025-12-21",
    "horas_trabalhadas": 1.14
  },
  {
    "id": 85,
    "tarefa_id": 60,
    "usuario": "Eng4",
    "data": "2025-12-22",
    "horas_trabalhadas": 2.4
  },
  {
    "id": 86,
    "tarefa_id": 26,
    "usuario": "Eng1",
    "data": "2026-02-02",
    "horas_trabalhadas": 7.62
  },
  {
    "id": 87,
    "tarefa_id": 46,
    "usuario": "Eng1",
    "data": "2026-01-02",
    "horas_trabalhadas": 6.77
  },
  {
    "id": 88,
    "tarefa_id": 64,
    "usuario": "Eng1",
    "data": "2026-02-04",
    "horas_trabalhadas": 3.81
  },
  {
    "id": 89,
    "tarefa_id": 17,
    "usuario": "Eng2",
    "data": "2026-01-19",
    "horas_trabalhadas": 4.9
  },
  {
    "id": 90,
    "tarefa_id": 47,
    "usuario": "Eng3",
    "data": "2026-03-08",
    "horas_trabalhadas": 3.02
  },
  {
    "id": 91,
    "tarefa_id": 23,
    "usuario": "Eng2",
    "data": "2025-12-25",
    "horas_trabalhadas": 5.96
  },
  {
    "id": 92,
    "tarefa_id": 26,
    "usuario": "Eng3",
    "data": "2026-02-14",
    "horas_trabalhadas": 6.74
  },
  {
    "id": 93,
    "tarefa_id": 74,
    "usuario": "Eng1",
    "data": "2026-02-20",
    "horas_trabalhadas": 4.06
  },
  {
    "id": 94,
    "tarefa_id": 84,
    "usuario": "Eng3",
    "data": "2026-01-17",
    "horas_trabalhadas": 2.18
  },
  {
    "id": 95,
    "tarefa_id": 30,
    "usuario": "Eng3",
    "data": "2026-02-08",
    "horas_trabalhadas": 7.82
  },
  {
    "id": 96,
    "tarefa_id": 88,
    "usuario": "Eng1",
    "data": "2026-02-15",
    "horas_trabalhadas": 7.4
  },
  {
    "id": 97,
    "tarefa_id": 29,
    "usuario": "Eng3",
    "data": "2026-02-03",
    "horas_trabalhadas": 4
  },
  {
    "id": 98,
    "tarefa_id": 70,
    "usuario": "Eng4",
    "data": "2026-01-17",
    "horas_trabalhadas": 7.45
  },
  {
    "id": 99,
    "tarefa_id": 61,
    "usuario": "Eng1",
    "data": "2025-12-13",
    "horas_trabalhadas": 7.46
  },
  {
    "id": 100,
    "tarefa_id": 18,
    "usuario": "Eng2",
    "data": "2026-01-10",
    "horas_trabalhadas": 4.93
  }
];

export interface fornecedoresType {
  id: number | null;
  codigo_fornecedor: string | null;
  razao_social: string | null;
  nome_fantasia: string | null;
  cnpj: number | null;
  cidade: string | null;
  estado: string | null;
  email: string | null;
  telefone: string | null;
  condicao_pagamento: string | null;
  categoria_fornecedor: string | null;
  status: string | null;
  data_cadastro: string | null;
}

export const fornecedores: fornecedoresType[] = [
  {
    "id": 1,
    "codigo_fornecedor": "FORN0001",
    "razao_social": "Serviços Integrados ME 1",
    "nome_fantasia": "Serviços 1",
    "cnpj": 93125702579590,
    "cidade": "Porto Alegre",
    "estado": "RS",
    "email": "contato1@fornecedor.com.br",
    "telefone": "+55 11 94893-4549",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Logística",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 2,
    "codigo_fornecedor": "FORN0002",
    "razao_social": "Equipamentos Industriais S/A 2",
    "nome_fantasia": "Equipamentos 2",
    "cnpj": 96387621580845,
    "cidade": "Rio de Janeiro",
    "estado": "RJ",
    "email": "contato2@fornecedor.com.br",
    "telefone": "+55 11 94412-4495",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Manutenção",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 3,
    "codigo_fornecedor": "FORN0003",
    "razao_social": "Tech Solutions Ltda 3",
    "nome_fantasia": "Tech 3",
    "cnpj": 37157334621468,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato3@fornecedor.com.br",
    "telefone": "+55 11 92460-9993",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 4,
    "codigo_fornecedor": "FORN0004",
    "razao_social": "Indústria Alpha S/A 4",
    "nome_fantasia": "Indústria 4",
    "cnpj": 50120968849988,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato4@fornecedor.com.br",
    "telefone": "+55 11 96414-1539",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 5,
    "codigo_fornecedor": "FORN0005",
    "razao_social": "Suprimentos Gerais Ltda 5",
    "nome_fantasia": "Suprimentos 5",
    "cnpj": 83297690366489,
    "cidade": "Curitiba",
    "estado": "PR",
    "email": "contato5@fornecedor.com.br",
    "telefone": "+55 11 91109-8514",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 6,
    "codigo_fornecedor": "FORN0006",
    "razao_social": "Serviços Integrados ME 6",
    "nome_fantasia": "Serviços 6",
    "cnpj": 3750483599608,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato6@fornecedor.com.br",
    "telefone": "+55 11 94232-9085",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Logística",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 7,
    "codigo_fornecedor": "FORN0007",
    "razao_social": "Metalúrgica União Ltda 7",
    "nome_fantasia": "Metalúrgica 7",
    "cnpj": 98470051509174,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato7@fornecedor.com.br",
    "telefone": "+55 11 94364-3808",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Logística",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 8,
    "codigo_fornecedor": "FORN0008",
    "razao_social": "Metalúrgica União Ltda 8",
    "nome_fantasia": "Metalúrgica 8",
    "cnpj": 64259515391116,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato8@fornecedor.com.br",
    "telefone": "+55 11 98911-8349",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Serviços",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 9,
    "codigo_fornecedor": "FORN0009",
    "razao_social": "Indústria Alpha S/A 9",
    "nome_fantasia": "Indústria 9",
    "cnpj": 83214846856580,
    "cidade": "Florianópolis",
    "estado": "SC",
    "email": "contato9@fornecedor.com.br",
    "telefone": "+55 11 93022-8188",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 10,
    "codigo_fornecedor": "FORN0010",
    "razao_social": "Suprimentos Gerais Ltda 10",
    "nome_fantasia": "Suprimentos 10",
    "cnpj": 13276704286028,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato10@fornecedor.com.br",
    "telefone": "+55 11 99075-5376",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 11,
    "codigo_fornecedor": "FORN0011",
    "razao_social": "Metalúrgica União Ltda 11",
    "nome_fantasia": "Metalúrgica 11",
    "cnpj": 12620343006149,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato11@fornecedor.com.br",
    "telefone": "+55 11 96010-2291",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 12,
    "codigo_fornecedor": "FORN0012",
    "razao_social": "Indústria Alpha S/A 12",
    "nome_fantasia": "Indústria 12",
    "cnpj": 43792323875414,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato12@fornecedor.com.br",
    "telefone": "+55 11 91420-6459",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Manutenção",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 13,
    "codigo_fornecedor": "FORN0013",
    "razao_social": "Metalúrgica União Ltda 13",
    "nome_fantasia": "Metalúrgica 13",
    "cnpj": 91122446097511,
    "cidade": "Florianópolis",
    "estado": "SC",
    "email": "contato13@fornecedor.com.br",
    "telefone": "+55 11 94827-8037",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 14,
    "codigo_fornecedor": "FORN0014",
    "razao_social": "Indústria Alpha S/A 14",
    "nome_fantasia": "Indústria 14",
    "cnpj": 72887063772194,
    "cidade": "Rio de Janeiro",
    "estado": "RJ",
    "email": "contato14@fornecedor.com.br",
    "telefone": "+55 11 95927-7955",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 15,
    "codigo_fornecedor": "FORN0015",
    "razao_social": "Metalúrgica União Ltda 15",
    "nome_fantasia": "Metalúrgica 15",
    "cnpj": 84586516185949,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato15@fornecedor.com.br",
    "telefone": "+55 11 96949-9828",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 16,
    "codigo_fornecedor": "FORN0016",
    "razao_social": "Suprimentos Gerais Ltda 16",
    "nome_fantasia": "Suprimentos 16",
    "cnpj": 76742900221019,
    "cidade": "Goiânia",
    "estado": "GO",
    "email": "contato16@fornecedor.com.br",
    "telefone": "+55 11 96201-2332",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Industrial",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 17,
    "codigo_fornecedor": "FORN0017",
    "razao_social": "Sistemas Digitais S/A 17",
    "nome_fantasia": "Sistemas 17",
    "cnpj": 17936989425091,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato17@fornecedor.com.br",
    "telefone": "+55 11 92385-6014",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 18,
    "codigo_fornecedor": "FORN0018",
    "razao_social": "Tech Solutions Ltda 18",
    "nome_fantasia": "Tech 18",
    "cnpj": 65282992574026,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato18@fornecedor.com.br",
    "telefone": "+55 11 97629-6748",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Industrial",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 19,
    "codigo_fornecedor": "FORN0019",
    "razao_social": "Indústria Alpha S/A 19",
    "nome_fantasia": "Indústria 19",
    "cnpj": 23735261497316,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato19@fornecedor.com.br",
    "telefone": "+55 11 95141-4910",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Manutenção",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 20,
    "codigo_fornecedor": "FORN0020",
    "razao_social": "Suprimentos Gerais Ltda 20",
    "nome_fantasia": "Suprimentos 20",
    "cnpj": 15899564636645,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato20@fornecedor.com.br",
    "telefone": "+55 11 91778-5378",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Tecnologia",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 21,
    "codigo_fornecedor": "FORN0021",
    "razao_social": "Logística Rápida Ltda 21",
    "nome_fantasia": "Logística 21",
    "cnpj": 6420526358229,
    "cidade": "Curitiba",
    "estado": "PR",
    "email": "contato21@fornecedor.com.br",
    "telefone": "+55 11 98897-1634",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Tecnologia",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 22,
    "codigo_fornecedor": "FORN0022",
    "razao_social": "Suprimentos Gerais Ltda 22",
    "nome_fantasia": "Suprimentos 22",
    "cnpj": 14278236633784,
    "cidade": "Rio de Janeiro",
    "estado": "RJ",
    "email": "contato22@fornecedor.com.br",
    "telefone": "+55 11 92402-8798",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Logística",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 23,
    "codigo_fornecedor": "FORN0023",
    "razao_social": "Serviços Integrados ME 23",
    "nome_fantasia": "Serviços 23",
    "cnpj": 51703359741919,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato23@fornecedor.com.br",
    "telefone": "+55 11 94876-1201",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 24,
    "codigo_fornecedor": "FORN0024",
    "razao_social": "Distribuidora Nacional Ltda 24",
    "nome_fantasia": "Distribuidora 24",
    "cnpj": 29479105735150,
    "cidade": "Goiânia",
    "estado": "GO",
    "email": "contato24@fornecedor.com.br",
    "telefone": "+55 11 92520-3177",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Logística",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 25,
    "codigo_fornecedor": "FORN0025",
    "razao_social": "Suprimentos Gerais Ltda 25",
    "nome_fantasia": "Suprimentos 25",
    "cnpj": 74218936469174,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato25@fornecedor.com.br",
    "telefone": "+55 11 91460-7337",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 26,
    "codigo_fornecedor": "FORN0026",
    "razao_social": "Suprimentos Gerais Ltda 26",
    "nome_fantasia": "Suprimentos 26",
    "cnpj": 11410987514855,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato26@fornecedor.com.br",
    "telefone": "+55 11 91668-3798",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 27,
    "codigo_fornecedor": "FORN0027",
    "razao_social": "Sistemas Digitais S/A 27",
    "nome_fantasia": "Sistemas 27",
    "cnpj": 73753814484200,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato27@fornecedor.com.br",
    "telefone": "+55 11 98998-2942",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 28,
    "codigo_fornecedor": "FORN0028",
    "razao_social": "Logística Rápida Ltda 28",
    "nome_fantasia": "Logística 28",
    "cnpj": 62736732173351,
    "cidade": "Rio de Janeiro",
    "estado": "RJ",
    "email": "contato28@fornecedor.com.br",
    "telefone": "+55 11 98341-8915",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 29,
    "codigo_fornecedor": "FORN0029",
    "razao_social": "Tech Solutions Ltda 29",
    "nome_fantasia": "Tech 29",
    "cnpj": 31623885398933,
    "cidade": "Florianópolis",
    "estado": "SC",
    "email": "contato29@fornecedor.com.br",
    "telefone": "+55 11 95266-9615",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 30,
    "codigo_fornecedor": "FORN0030",
    "razao_social": "Tech Solutions Ltda 30",
    "nome_fantasia": "Tech 30",
    "cnpj": 57065314649042,
    "cidade": "Porto Alegre",
    "estado": "RS",
    "email": "contato30@fornecedor.com.br",
    "telefone": "+55 11 98749-9485",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Serviços",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 31,
    "codigo_fornecedor": "FORN0031",
    "razao_social": "Tech Solutions Ltda 31",
    "nome_fantasia": "Tech 31",
    "cnpj": 59035704477513,
    "cidade": "Rio de Janeiro",
    "estado": "RJ",
    "email": "contato31@fornecedor.com.br",
    "telefone": "+55 11 94540-6101",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Logística",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 32,
    "codigo_fornecedor": "FORN0032",
    "razao_social": "Sistemas Digitais S/A 32",
    "nome_fantasia": "Sistemas 32",
    "cnpj": 57510857509951,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato32@fornecedor.com.br",
    "telefone": "+55 11 91451-3767",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Logística",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 33,
    "codigo_fornecedor": "FORN0033",
    "razao_social": "Sistemas Digitais S/A 33",
    "nome_fantasia": "Sistemas 33",
    "cnpj": 27397545234365,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato33@fornecedor.com.br",
    "telefone": "+55 11 97879-7301",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Manutenção",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 34,
    "codigo_fornecedor": "FORN0034",
    "razao_social": "Serviços Integrados ME 34",
    "nome_fantasia": "Serviços 34",
    "cnpj": 26398652120807,
    "cidade": "Curitiba",
    "estado": "PR",
    "email": "contato34@fornecedor.com.br",
    "telefone": "+55 11 94082-2419",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 35,
    "codigo_fornecedor": "FORN0035",
    "razao_social": "Metalúrgica União Ltda 35",
    "nome_fantasia": "Metalúrgica 35",
    "cnpj": 71355488877588,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato35@fornecedor.com.br",
    "telefone": "+55 11 97463-2032",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 36,
    "codigo_fornecedor": "FORN0036",
    "razao_social": "Comercial Brasil Eireli 36",
    "nome_fantasia": "Comercial 36",
    "cnpj": 7607687343327,
    "cidade": "São Paulo",
    "estado": "SP",
    "email": "contato36@fornecedor.com.br",
    "telefone": "+55 11 97092-2107",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 37,
    "codigo_fornecedor": "FORN0037",
    "razao_social": "Indústria Alpha S/A 37",
    "nome_fantasia": "Indústria 37",
    "cnpj": 59119136249551,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato37@fornecedor.com.br",
    "telefone": "+55 11 95702-3894",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 38,
    "codigo_fornecedor": "FORN0038",
    "razao_social": "Serviços Integrados ME 38",
    "nome_fantasia": "Serviços 38",
    "cnpj": 22901839171731,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato38@fornecedor.com.br",
    "telefone": "+55 11 92803-5033",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 39,
    "codigo_fornecedor": "FORN0039",
    "razao_social": "Equipamentos Industriais S/A 39",
    "nome_fantasia": "Equipamentos 39",
    "cnpj": 30725876244721,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato39@fornecedor.com.br",
    "telefone": "+55 11 91829-3130",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 40,
    "codigo_fornecedor": "FORN0040",
    "razao_social": "Logística Rápida Ltda 40",
    "nome_fantasia": "Logística 40",
    "cnpj": 49526932649692,
    "cidade": "Rio de Janeiro",
    "estado": "RJ",
    "email": "contato40@fornecedor.com.br",
    "telefone": "+55 11 96674-8313",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 41,
    "codigo_fornecedor": "FORN0041",
    "razao_social": "Equipamentos Industriais S/A 41",
    "nome_fantasia": "Equipamentos 41",
    "cnpj": 83641664492840,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato41@fornecedor.com.br",
    "telefone": "+55 11 98275-2629",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Serviços",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 42,
    "codigo_fornecedor": "FORN0042",
    "razao_social": "Metalúrgica União Ltda 42",
    "nome_fantasia": "Metalúrgica 42",
    "cnpj": 7215847402539,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato42@fornecedor.com.br",
    "telefone": "+55 11 97248-6784",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 43,
    "codigo_fornecedor": "FORN0043",
    "razao_social": "Suprimentos Gerais Ltda 43",
    "nome_fantasia": "Suprimentos 43",
    "cnpj": 44462233047960,
    "cidade": "Rio de Janeiro",
    "estado": "RJ",
    "email": "contato43@fornecedor.com.br",
    "telefone": "+55 11 92039-9594",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 44,
    "codigo_fornecedor": "FORN0044",
    "razao_social": "Equipamentos Industriais S/A 44",
    "nome_fantasia": "Equipamentos 44",
    "cnpj": 63250677805657,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato44@fornecedor.com.br",
    "telefone": "+55 11 99987-9022",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 45,
    "codigo_fornecedor": "FORN0045",
    "razao_social": "Distribuidora Nacional Ltda 45",
    "nome_fantasia": "Distribuidora 45",
    "cnpj": 48314782501178,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato45@fornecedor.com.br",
    "telefone": "+55 11 94654-6421",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 46,
    "codigo_fornecedor": "FORN0046",
    "razao_social": "Indústria Alpha S/A 46",
    "nome_fantasia": "Indústria 46",
    "cnpj": 17966247604607,
    "cidade": "Curitiba",
    "estado": "PR",
    "email": "contato46@fornecedor.com.br",
    "telefone": "+55 11 99529-4632",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Industrial",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 47,
    "codigo_fornecedor": "FORN0047",
    "razao_social": "Suprimentos Gerais Ltda 47",
    "nome_fantasia": "Suprimentos 47",
    "cnpj": 74484956542598,
    "cidade": "São Paulo",
    "estado": "SP",
    "email": "contato47@fornecedor.com.br",
    "telefone": "+55 11 93653-7023",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Logística",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 48,
    "codigo_fornecedor": "FORN0048",
    "razao_social": "Indústria Alpha S/A 48",
    "nome_fantasia": "Indústria 48",
    "cnpj": 54602364093601,
    "cidade": "Florianópolis",
    "estado": "SC",
    "email": "contato48@fornecedor.com.br",
    "telefone": "+55 11 99659-2981",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 49,
    "codigo_fornecedor": "FORN0049",
    "razao_social": "Metalúrgica União Ltda 49",
    "nome_fantasia": "Metalúrgica 49",
    "cnpj": 61593342129691,
    "cidade": "Florianópolis",
    "estado": "SC",
    "email": "contato49@fornecedor.com.br",
    "telefone": "+55 11 93958-7456",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 50,
    "codigo_fornecedor": "FORN0050",
    "razao_social": "Sistemas Digitais S/A 50",
    "nome_fantasia": "Sistemas 50",
    "cnpj": 73805819975211,
    "cidade": "Porto Alegre",
    "estado": "RS",
    "email": "contato50@fornecedor.com.br",
    "telefone": "+55 11 96858-4538",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Tecnologia",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 51,
    "codigo_fornecedor": "FORN0051",
    "razao_social": "Tech Solutions Ltda 51",
    "nome_fantasia": "Tech 51",
    "cnpj": 96461871011277,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato51@fornecedor.com.br",
    "telefone": "+55 11 94614-3994",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 52,
    "codigo_fornecedor": "FORN0052",
    "razao_social": "Metalúrgica União Ltda 52",
    "nome_fantasia": "Metalúrgica 52",
    "cnpj": 89109821306280,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato52@fornecedor.com.br",
    "telefone": "+55 11 92420-4180",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 53,
    "codigo_fornecedor": "FORN0053",
    "razao_social": "Suprimentos Gerais Ltda 53",
    "nome_fantasia": "Suprimentos 53",
    "cnpj": 14402949651056,
    "cidade": "Rio de Janeiro",
    "estado": "RJ",
    "email": "contato53@fornecedor.com.br",
    "telefone": "+55 11 96491-4207",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Manutenção",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 54,
    "codigo_fornecedor": "FORN0054",
    "razao_social": "Metalúrgica União Ltda 54",
    "nome_fantasia": "Metalúrgica 54",
    "cnpj": 44599950315067,
    "cidade": "São Paulo",
    "estado": "SP",
    "email": "contato54@fornecedor.com.br",
    "telefone": "+55 11 91242-7921",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 55,
    "codigo_fornecedor": "FORN0055",
    "razao_social": "Equipamentos Industriais S/A 55",
    "nome_fantasia": "Equipamentos 55",
    "cnpj": 89676701393391,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato55@fornecedor.com.br",
    "telefone": "+55 11 91635-4579",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 56,
    "codigo_fornecedor": "FORN0056",
    "razao_social": "Equipamentos Industriais S/A 56",
    "nome_fantasia": "Equipamentos 56",
    "cnpj": 69197778603658,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato56@fornecedor.com.br",
    "telefone": "+55 11 99018-2371",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Logística",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 57,
    "codigo_fornecedor": "FORN0057",
    "razao_social": "Logística Rápida Ltda 57",
    "nome_fantasia": "Logística 57",
    "cnpj": 80260629848050,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato57@fornecedor.com.br",
    "telefone": "+55 11 94795-3174",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 58,
    "codigo_fornecedor": "FORN0058",
    "razao_social": "Serviços Integrados ME 58",
    "nome_fantasia": "Serviços 58",
    "cnpj": 57966236730133,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato58@fornecedor.com.br",
    "telefone": "+55 11 91715-1739",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 59,
    "codigo_fornecedor": "FORN0059",
    "razao_social": "Sistemas Digitais S/A 59",
    "nome_fantasia": "Sistemas 59",
    "cnpj": 33720085063227,
    "cidade": "Curitiba",
    "estado": "PR",
    "email": "contato59@fornecedor.com.br",
    "telefone": "+55 11 97576-2564",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 60,
    "codigo_fornecedor": "FORN0060",
    "razao_social": "Distribuidora Nacional Ltda 60",
    "nome_fantasia": "Distribuidora 60",
    "cnpj": 71672994537997,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato60@fornecedor.com.br",
    "telefone": "+55 11 94526-5947",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Tecnologia",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 61,
    "codigo_fornecedor": "FORN0061",
    "razao_social": "Comercial Brasil Eireli 61",
    "nome_fantasia": "Comercial 61",
    "cnpj": 12010968353450,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato61@fornecedor.com.br",
    "telefone": "+55 11 91078-8902",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 62,
    "codigo_fornecedor": "FORN0062",
    "razao_social": "Logística Rápida Ltda 62",
    "nome_fantasia": "Logística 62",
    "cnpj": 69544236305665,
    "cidade": "Florianópolis",
    "estado": "SC",
    "email": "contato62@fornecedor.com.br",
    "telefone": "+55 11 92494-5422",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Logística",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 63,
    "codigo_fornecedor": "FORN0063",
    "razao_social": "Equipamentos Industriais S/A 63",
    "nome_fantasia": "Equipamentos 63",
    "cnpj": 76147003693361,
    "cidade": "Goiânia",
    "estado": "GO",
    "email": "contato63@fornecedor.com.br",
    "telefone": "+55 11 95787-9509",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 64,
    "codigo_fornecedor": "FORN0064",
    "razao_social": "Sistemas Digitais S/A 64",
    "nome_fantasia": "Sistemas 64",
    "cnpj": 90354098434271,
    "cidade": "Goiânia",
    "estado": "GO",
    "email": "contato64@fornecedor.com.br",
    "telefone": "+55 11 91790-1083",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Manutenção",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 65,
    "codigo_fornecedor": "FORN0065",
    "razao_social": "Suprimentos Gerais Ltda 65",
    "nome_fantasia": "Suprimentos 65",
    "cnpj": 36325788053043,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato65@fornecedor.com.br",
    "telefone": "+55 11 94994-5062",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 66,
    "codigo_fornecedor": "FORN0066",
    "razao_social": "Metalúrgica União Ltda 66",
    "nome_fantasia": "Metalúrgica 66",
    "cnpj": 36723207672942,
    "cidade": "Porto Alegre",
    "estado": "RS",
    "email": "contato66@fornecedor.com.br",
    "telefone": "+55 11 99475-5904",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Logística",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 67,
    "codigo_fornecedor": "FORN0067",
    "razao_social": "Serviços Integrados ME 67",
    "nome_fantasia": "Serviços 67",
    "cnpj": 81492677154845,
    "cidade": "Porto Alegre",
    "estado": "RS",
    "email": "contato67@fornecedor.com.br",
    "telefone": "+55 11 98449-4445",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Industrial",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 68,
    "codigo_fornecedor": "FORN0068",
    "razao_social": "Distribuidora Nacional Ltda 68",
    "nome_fantasia": "Distribuidora 68",
    "cnpj": 59996727854379,
    "cidade": "Porto Alegre",
    "estado": "RS",
    "email": "contato68@fornecedor.com.br",
    "telefone": "+55 11 93455-6368",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 69,
    "codigo_fornecedor": "FORN0069",
    "razao_social": "Comercial Brasil Eireli 69",
    "nome_fantasia": "Comercial 69",
    "cnpj": 82385757271942,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato69@fornecedor.com.br",
    "telefone": "+55 11 99780-1943",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Manutenção",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 70,
    "codigo_fornecedor": "FORN0070",
    "razao_social": "Comercial Brasil Eireli 70",
    "nome_fantasia": "Comercial 70",
    "cnpj": 52604920681122,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato70@fornecedor.com.br",
    "telefone": "+55 11 95225-5636",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 71,
    "codigo_fornecedor": "FORN0071",
    "razao_social": "Indústria Alpha S/A 71",
    "nome_fantasia": "Indústria 71",
    "cnpj": 67621525891816,
    "cidade": "Goiânia",
    "estado": "GO",
    "email": "contato71@fornecedor.com.br",
    "telefone": "+55 11 96370-3085",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 72,
    "codigo_fornecedor": "FORN0072",
    "razao_social": "Comercial Brasil Eireli 72",
    "nome_fantasia": "Comercial 72",
    "cnpj": 68244506053560,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato72@fornecedor.com.br",
    "telefone": "+55 11 95328-7103",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 73,
    "codigo_fornecedor": "FORN0073",
    "razao_social": "Comercial Brasil Eireli 73",
    "nome_fantasia": "Comercial 73",
    "cnpj": 22759774854945,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato73@fornecedor.com.br",
    "telefone": "+55 11 96934-5805",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Serviços",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 74,
    "codigo_fornecedor": "FORN0074",
    "razao_social": "Tech Solutions Ltda 74",
    "nome_fantasia": "Tech 74",
    "cnpj": 24614020023619,
    "cidade": "Goiânia",
    "estado": "GO",
    "email": "contato74@fornecedor.com.br",
    "telefone": "+55 11 91199-2514",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Logística",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 75,
    "codigo_fornecedor": "FORN0075",
    "razao_social": "Distribuidora Nacional Ltda 75",
    "nome_fantasia": "Distribuidora 75",
    "cnpj": 78279052400523,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato75@fornecedor.com.br",
    "telefone": "+55 11 98392-4057",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 76,
    "codigo_fornecedor": "FORN0076",
    "razao_social": "Sistemas Digitais S/A 76",
    "nome_fantasia": "Sistemas 76",
    "cnpj": 41658305462736,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato76@fornecedor.com.br",
    "telefone": "+55 11 92056-8118",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 77,
    "codigo_fornecedor": "FORN0077",
    "razao_social": "Equipamentos Industriais S/A 77",
    "nome_fantasia": "Equipamentos 77",
    "cnpj": 71780987906324,
    "cidade": "Goiânia",
    "estado": "GO",
    "email": "contato77@fornecedor.com.br",
    "telefone": "+55 11 93104-7127",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 78,
    "codigo_fornecedor": "FORN0078",
    "razao_social": "Equipamentos Industriais S/A 78",
    "nome_fantasia": "Equipamentos 78",
    "cnpj": 64670969695253,
    "cidade": "Florianópolis",
    "estado": "SC",
    "email": "contato78@fornecedor.com.br",
    "telefone": "+55 11 98144-6288",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Tecnologia",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 79,
    "codigo_fornecedor": "FORN0079",
    "razao_social": "Distribuidora Nacional Ltda 79",
    "nome_fantasia": "Distribuidora 79",
    "cnpj": 57059634260589,
    "cidade": "São Paulo",
    "estado": "SP",
    "email": "contato79@fornecedor.com.br",
    "telefone": "+55 11 94120-7678",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 80,
    "codigo_fornecedor": "FORN0080",
    "razao_social": "Metalúrgica União Ltda 80",
    "nome_fantasia": "Metalúrgica 80",
    "cnpj": 40342973750441,
    "cidade": "Florianópolis",
    "estado": "SC",
    "email": "contato80@fornecedor.com.br",
    "telefone": "+55 11 95598-8036",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Tecnologia",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 81,
    "codigo_fornecedor": "FORN0081",
    "razao_social": "Indústria Alpha S/A 81",
    "nome_fantasia": "Indústria 81",
    "cnpj": 64636599988185,
    "cidade": "Florianópolis",
    "estado": "SC",
    "email": "contato81@fornecedor.com.br",
    "telefone": "+55 11 93365-9482",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 82,
    "codigo_fornecedor": "FORN0082",
    "razao_social": "Indústria Alpha S/A 82",
    "nome_fantasia": "Indústria 82",
    "cnpj": 6203510207078,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato82@fornecedor.com.br",
    "telefone": "+55 11 96229-2072",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Manutenção",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 83,
    "codigo_fornecedor": "FORN0083",
    "razao_social": "Distribuidora Nacional Ltda 83",
    "nome_fantasia": "Distribuidora 83",
    "cnpj": 25958841186235,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato83@fornecedor.com.br",
    "telefone": "+55 11 93849-7596",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Serviços",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 84,
    "codigo_fornecedor": "FORN0084",
    "razao_social": "Distribuidora Nacional Ltda 84",
    "nome_fantasia": "Distribuidora 84",
    "cnpj": 30452229813805,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato84@fornecedor.com.br",
    "telefone": "+55 11 98775-4944",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Manutenção",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 85,
    "codigo_fornecedor": "FORN0085",
    "razao_social": "Suprimentos Gerais Ltda 85",
    "nome_fantasia": "Suprimentos 85",
    "cnpj": 34153909420241,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato85@fornecedor.com.br",
    "telefone": "+55 11 92558-2267",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Logística",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 86,
    "codigo_fornecedor": "FORN0086",
    "razao_social": "Distribuidora Nacional Ltda 86",
    "nome_fantasia": "Distribuidora 86",
    "cnpj": 64171126688927,
    "cidade": "São Paulo",
    "estado": "SP",
    "email": "contato86@fornecedor.com.br",
    "telefone": "+55 11 99701-5167",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Manutenção",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 87,
    "codigo_fornecedor": "FORN0087",
    "razao_social": "Indústria Alpha S/A 87",
    "nome_fantasia": "Indústria 87",
    "cnpj": 57878565030170,
    "cidade": "São Paulo",
    "estado": "SP",
    "email": "contato87@fornecedor.com.br",
    "telefone": "+55 11 96104-8725",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Material de Escritório",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 88,
    "codigo_fornecedor": "FORN0088",
    "razao_social": "Equipamentos Industriais S/A 88",
    "nome_fantasia": "Equipamentos 88",
    "cnpj": 30344176664520,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato88@fornecedor.com.br",
    "telefone": "+55 11 95161-5140",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Logística",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 89,
    "codigo_fornecedor": "FORN0089",
    "razao_social": "Tech Solutions Ltda 89",
    "nome_fantasia": "Tech 89",
    "cnpj": 93337760107390,
    "cidade": "Porto Alegre",
    "estado": "RS",
    "email": "contato89@fornecedor.com.br",
    "telefone": "+55 11 98443-9823",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 90,
    "codigo_fornecedor": "FORN0090",
    "razao_social": "Serviços Integrados ME 90",
    "nome_fantasia": "Serviços 90",
    "cnpj": 19906369714452,
    "cidade": "Curitiba",
    "estado": "PR",
    "email": "contato90@fornecedor.com.br",
    "telefone": "+55 11 99167-8404",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 91,
    "codigo_fornecedor": "FORN0091",
    "razao_social": "Logística Rápida Ltda 91",
    "nome_fantasia": "Logística 91",
    "cnpj": 70420129396760,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato91@fornecedor.com.br",
    "telefone": "+55 11 95109-4009",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Manutenção",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 92,
    "codigo_fornecedor": "FORN0092",
    "razao_social": "Serviços Integrados ME 92",
    "nome_fantasia": "Serviços 92",
    "cnpj": 48982095488477,
    "cidade": "Recife",
    "estado": "PE",
    "email": "contato92@fornecedor.com.br",
    "telefone": "+55 11 95268-4612",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 93,
    "codigo_fornecedor": "FORN0093",
    "razao_social": "Suprimentos Gerais Ltda 93",
    "nome_fantasia": "Suprimentos 93",
    "cnpj": 31296243880222,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato93@fornecedor.com.br",
    "telefone": "+55 11 99675-6790",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 94,
    "codigo_fornecedor": "FORN0094",
    "razao_social": "Comercial Brasil Eireli 94",
    "nome_fantasia": "Comercial 94",
    "cnpj": 88491222643285,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato94@fornecedor.com.br",
    "telefone": "+55 11 96045-9926",
    "condicao_pagamento": "À vista",
    "categoria_fornecedor": "Industrial",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 95,
    "codigo_fornecedor": "FORN0095",
    "razao_social": "Metalúrgica União Ltda 95",
    "nome_fantasia": "Metalúrgica 95",
    "cnpj": 20136432489044,
    "cidade": "Belo Horizonte",
    "estado": "MG",
    "email": "contato95@fornecedor.com.br",
    "telefone": "+55 11 96172-7588",
    "condicao_pagamento": "45 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 96,
    "codigo_fornecedor": "FORN0096",
    "razao_social": "Comercial Brasil Eireli 96",
    "nome_fantasia": "Comercial 96",
    "cnpj": 74997313673784,
    "cidade": "Campinas",
    "estado": "SP",
    "email": "contato96@fornecedor.com.br",
    "telefone": "+55 11 91377-7534",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Serviços",
    "status": "Ativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 97,
    "codigo_fornecedor": "FORN0097",
    "razao_social": "Suprimentos Gerais Ltda 97",
    "nome_fantasia": "Suprimentos 97",
    "cnpj": 3046500929420,
    "cidade": "Rio de Janeiro",
    "estado": "RJ",
    "email": "contato97@fornecedor.com.br",
    "telefone": "+55 11 98775-5889",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Tecnologia",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 98,
    "codigo_fornecedor": "FORN0098",
    "razao_social": "Logística Rápida Ltda 98",
    "nome_fantasia": "Logística 98",
    "cnpj": 80883559935636,
    "cidade": "Rio de Janeiro",
    "estado": "RJ",
    "email": "contato98@fornecedor.com.br",
    "telefone": "+55 11 96405-4469",
    "condicao_pagamento": "30/60 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Bloqueado",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 99,
    "codigo_fornecedor": "FORN0099",
    "razao_social": "Sistemas Digitais S/A 99",
    "nome_fantasia": "Sistemas 99",
    "cnpj": 4454665625864,
    "cidade": "Salvador",
    "estado": "BA",
    "email": "contato99@fornecedor.com.br",
    "telefone": "+55 11 93110-4381",
    "condicao_pagamento": "60 dias",
    "categoria_fornecedor": "Manutenção",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  },
  {
    "id": 100,
    "codigo_fornecedor": "FORN0100",
    "razao_social": "Indústria Alpha S/A 100",
    "nome_fantasia": "Indústria 100",
    "cnpj": 50727578500331,
    "cidade": "Porto Alegre",
    "estado": "RS",
    "email": "contato100@fornecedor.com.br",
    "telefone": "+55 11 95841-2641",
    "condicao_pagamento": "30 dias",
    "categoria_fornecedor": "Industrial",
    "status": "Inativo",
    "data_cadastro": "2026-03-04"
  }
];

export interface materiais_engenharia_eletronicaType {
  id: number | null;
  codigo_material: string | null;
  categoria: string | null;
  descricao: string | null;
  unidade_medida: string | null;
  fabricante: string | null;
  lead_time_dias: number | null;
  custo_estimado_usd: number | null;
  status: string | null;
}

export const materiais_engenharia_eletronica: materiais_engenharia_eletronicaType[] = [
  {
    "id": 1,
    "codigo_material": "MAT0001",
    "categoria": "Semicondutor",
    "descricao": "Semicondutor Driver MOSFET",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 40,
    "custo_estimado_usd": 14.71,
    "status": "Em avaliação"
  },
  {
    "id": 2,
    "codigo_material": "MAT0002",
    "categoria": "Diodo",
    "descricao": "Diodo Schottky 1A",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 16,
    "custo_estimado_usd": 12.62,
    "status": "Em avaliação"
  },
  {
    "id": 3,
    "codigo_material": "MAT0003",
    "categoria": "Conector",
    "descricao": "Conector Header 2.54mm",
    "unidade_medida": "pcs",
    "fabricante": "NXP",
    "lead_time_dias": 9,
    "custo_estimado_usd": 4.63,
    "status": "Ativo"
  },
  {
    "id": 4,
    "codigo_material": "MAT0004",
    "categoria": "Microcontrolador",
    "descricao": "Microcontrolador PIC16F",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 15,
    "custo_estimado_usd": 24.19,
    "status": "Ativo"
  },
  {
    "id": 5,
    "codigo_material": "MAT0005",
    "categoria": "Conector",
    "descricao": "Conector JST 2 pinos",
    "unidade_medida": "pcs",
    "fabricante": "NXP",
    "lead_time_dias": 32,
    "custo_estimado_usd": 8.43,
    "status": "Ativo"
  },
  {
    "id": 6,
    "codigo_material": "MAT0006",
    "categoria": "Capacitor",
    "descricao": "Capacitor 100uF 16V",
    "unidade_medida": "un",
    "fabricante": "Analog Devices",
    "lead_time_dias": 13,
    "custo_estimado_usd": 13.46,
    "status": "Obsoleto"
  },
  {
    "id": 7,
    "codigo_material": "MAT0007",
    "categoria": "Circuito Integrado",
    "descricao": "Circuito Integrado ADC",
    "unidade_medida": "pcs",
    "fabricante": "Infineon",
    "lead_time_dias": 21,
    "custo_estimado_usd": 5.48,
    "status": "Obsoleto"
  },
  {
    "id": 8,
    "codigo_material": "MAT0008",
    "categoria": "Diodo",
    "descricao": "Diodo 1N4007",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 25,
    "custo_estimado_usd": 19.24,
    "status": "Ativo"
  },
  {
    "id": 9,
    "codigo_material": "MAT0009",
    "categoria": "Indutor",
    "descricao": "Indutor 10uH",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 39,
    "custo_estimado_usd": 9.87,
    "status": "Obsoleto"
  },
  {
    "id": 10,
    "codigo_material": "MAT0010",
    "categoria": "Regulador de Tensão",
    "descricao": "Regulador de Tensão AMS1117 3.3V",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 39,
    "custo_estimado_usd": 20.99,
    "status": "Ativo"
  },
  {
    "id": 11,
    "codigo_material": "MAT0011",
    "categoria": "Resistor",
    "descricao": "Resistor 220Ω 1/4W",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 14,
    "custo_estimado_usd": 9.1,
    "status": "Obsoleto"
  },
  {
    "id": 12,
    "codigo_material": "MAT0012",
    "categoria": "Chave",
    "descricao": "Chave Slide",
    "unidade_medida": "un",
    "fabricante": "Microchip",
    "lead_time_dias": 33,
    "custo_estimado_usd": 0.54,
    "status": "Em avaliação"
  },
  {
    "id": 13,
    "codigo_material": "MAT0013",
    "categoria": "Transistor",
    "descricao": "Transistor PNP BC557",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 37,
    "custo_estimado_usd": 10.6,
    "status": "Ativo"
  },
  {
    "id": 14,
    "codigo_material": "MAT0014",
    "categoria": "Circuito Integrado",
    "descricao": "Circuito Integrado ADC",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 38,
    "custo_estimado_usd": 13.02,
    "status": "Obsoleto"
  },
  {
    "id": 15,
    "codigo_material": "MAT0015",
    "categoria": "Transistor",
    "descricao": "Transistor NPN BC547",
    "unidade_medida": "pcs",
    "fabricante": "Infineon",
    "lead_time_dias": 44,
    "custo_estimado_usd": 12.15,
    "status": "Ativo"
  },
  {
    "id": 16,
    "codigo_material": "MAT0016",
    "categoria": "Relé",
    "descricao": "Relé Relé 5V",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 13,
    "custo_estimado_usd": 5.74,
    "status": "Obsoleto"
  },
  {
    "id": 17,
    "codigo_material": "MAT0017",
    "categoria": "Transistor",
    "descricao": "Transistor S8050",
    "unidade_medida": "un",
    "fabricante": "Infineon",
    "lead_time_dias": 30,
    "custo_estimado_usd": 9.3,
    "status": "Obsoleto"
  },
  {
    "id": 18,
    "codigo_material": "MAT0018",
    "categoria": "Sensor",
    "descricao": "Sensor Hall",
    "unidade_medida": "un",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 34,
    "custo_estimado_usd": 24.96,
    "status": "Obsoleto"
  },
  {
    "id": 19,
    "codigo_material": "MAT0019",
    "categoria": "Sensor",
    "descricao": "Sensor Temperatura",
    "unidade_medida": "un",
    "fabricante": "NXP",
    "lead_time_dias": 19,
    "custo_estimado_usd": 22.13,
    "status": "Em avaliação"
  },
  {
    "id": 20,
    "codigo_material": "MAT0020",
    "categoria": "Diodo",
    "descricao": "Diodo 1N4148",
    "unidade_medida": "un",
    "fabricante": "Analog Devices",
    "lead_time_dias": 27,
    "custo_estimado_usd": 15.53,
    "status": "Obsoleto"
  },
  {
    "id": 21,
    "codigo_material": "MAT0021",
    "categoria": "Indutor",
    "descricao": "Indutor 100uH",
    "unidade_medida": "un",
    "fabricante": "Microchip",
    "lead_time_dias": 31,
    "custo_estimado_usd": 17.39,
    "status": "Obsoleto"
  },
  {
    "id": 22,
    "codigo_material": "MAT0022",
    "categoria": "Indutor",
    "descricao": "Indutor 100uH",
    "unidade_medida": "un",
    "fabricante": "Microchip",
    "lead_time_dias": 32,
    "custo_estimado_usd": 12.13,
    "status": "Ativo"
  },
  {
    "id": 23,
    "codigo_material": "MAT0023",
    "categoria": "Regulador de Tensão",
    "descricao": "Regulador de Tensão Buck 5A",
    "unidade_medida": "un",
    "fabricante": "Analog Devices",
    "lead_time_dias": 16,
    "custo_estimado_usd": 21.75,
    "status": "Ativo"
  },
  {
    "id": 24,
    "codigo_material": "MAT0024",
    "categoria": "Capacitor",
    "descricao": "Capacitor 100nF cerâmico",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 42,
    "custo_estimado_usd": 8.28,
    "status": "Em avaliação"
  },
  {
    "id": 25,
    "codigo_material": "MAT0025",
    "categoria": "Chave",
    "descricao": "Chave Toggle",
    "unidade_medida": "un",
    "fabricante": "NXP",
    "lead_time_dias": 33,
    "custo_estimado_usd": 2.52,
    "status": "Em avaliação"
  },
  {
    "id": 26,
    "codigo_material": "MAT0026",
    "categoria": "Cristal Oscilador",
    "descricao": "Cristal Oscilador 12 MHz",
    "unidade_medida": "un",
    "fabricante": "Infineon",
    "lead_time_dias": 30,
    "custo_estimado_usd": 19.14,
    "status": "Em avaliação"
  },
  {
    "id": 27,
    "codigo_material": "MAT0027",
    "categoria": "Microcontrolador",
    "descricao": "Microcontrolador ARM Cortex-M4",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 13,
    "custo_estimado_usd": 8.11,
    "status": "Obsoleto"
  },
  {
    "id": 28,
    "codigo_material": "MAT0028",
    "categoria": "Transistor",
    "descricao": "Transistor S8050",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 26,
    "custo_estimado_usd": 2.27,
    "status": "Obsoleto"
  },
  {
    "id": 29,
    "codigo_material": "MAT0029",
    "categoria": "Chave",
    "descricao": "Chave Slide",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 34,
    "custo_estimado_usd": 10.4,
    "status": "Obsoleto"
  },
  {
    "id": 30,
    "codigo_material": "MAT0030",
    "categoria": "Semicondutor",
    "descricao": "Semicondutor MOSFET P-Channel",
    "unidade_medida": "pcs",
    "fabricante": "NXP",
    "lead_time_dias": 39,
    "custo_estimado_usd": 14.01,
    "status": "Ativo"
  },
  {
    "id": 31,
    "codigo_material": "MAT0031",
    "categoria": "Capacitor",
    "descricao": "Capacitor 1uF cerâmico",
    "unidade_medida": "un",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 11,
    "custo_estimado_usd": 15.63,
    "status": "Ativo"
  },
  {
    "id": 32,
    "codigo_material": "MAT0032",
    "categoria": "Capacitor",
    "descricao": "Capacitor 100nF cerâmico",
    "unidade_medida": "pcs",
    "fabricante": "NXP",
    "lead_time_dias": 7,
    "custo_estimado_usd": 6.07,
    "status": "Em avaliação"
  },
  {
    "id": 33,
    "codigo_material": "MAT0033",
    "categoria": "Conector",
    "descricao": "Conector USB-C",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 4,
    "custo_estimado_usd": 19.6,
    "status": "Obsoleto"
  },
  {
    "id": 34,
    "codigo_material": "MAT0034",
    "categoria": "Transistor",
    "descricao": "Transistor NPN BC547",
    "unidade_medida": "pcs",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 6,
    "custo_estimado_usd": 7.28,
    "status": "Em avaliação"
  },
  {
    "id": 35,
    "codigo_material": "MAT0035",
    "categoria": "LED",
    "descricao": "LED LED vermelho 5mm",
    "unidade_medida": "un",
    "fabricante": "NXP",
    "lead_time_dias": 27,
    "custo_estimado_usd": 13.67,
    "status": "Em avaliação"
  },
  {
    "id": 36,
    "codigo_material": "MAT0036",
    "categoria": "Capacitor",
    "descricao": "Capacitor 1uF cerâmico",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 12,
    "custo_estimado_usd": 14.81,
    "status": "Obsoleto"
  },
  {
    "id": 37,
    "codigo_material": "MAT0037",
    "categoria": "Transistor",
    "descricao": "Transistor S8050",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 13,
    "custo_estimado_usd": 24.91,
    "status": "Em avaliação"
  },
  {
    "id": 38,
    "codigo_material": "MAT0038",
    "categoria": "Capacitor",
    "descricao": "Capacitor 100nF cerâmico",
    "unidade_medida": "un",
    "fabricante": "Microchip",
    "lead_time_dias": 42,
    "custo_estimado_usd": 13.38,
    "status": "Obsoleto"
  },
  {
    "id": 39,
    "codigo_material": "MAT0039",
    "categoria": "Semicondutor",
    "descricao": "Semicondutor MOSFET N-Channel",
    "unidade_medida": "pcs",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 39,
    "custo_estimado_usd": 13.96,
    "status": "Em avaliação"
  },
  {
    "id": 40,
    "codigo_material": "MAT0040",
    "categoria": "Circuito Integrado",
    "descricao": "Circuito Integrado DAC",
    "unidade_medida": "pcs",
    "fabricante": "Infineon",
    "lead_time_dias": 24,
    "custo_estimado_usd": 14.28,
    "status": "Obsoleto"
  },
  {
    "id": 41,
    "codigo_material": "MAT0041",
    "categoria": "Regulador de Tensão",
    "descricao": "Regulador de Tensão Buck 5A",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 22,
    "custo_estimado_usd": 0.62,
    "status": "Obsoleto"
  },
  {
    "id": 42,
    "codigo_material": "MAT0042",
    "categoria": "Regulador de Tensão",
    "descricao": "Regulador de Tensão LM7812",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 44,
    "custo_estimado_usd": 0.67,
    "status": "Obsoleto"
  },
  {
    "id": 43,
    "codigo_material": "MAT0043",
    "categoria": "Indutor",
    "descricao": "Indutor 47uH",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 20,
    "custo_estimado_usd": 20.84,
    "status": "Ativo"
  },
  {
    "id": 44,
    "codigo_material": "MAT0044",
    "categoria": "Microcontrolador",
    "descricao": "Microcontrolador ARM Cortex-M4",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 33,
    "custo_estimado_usd": 9.9,
    "status": "Ativo"
  },
  {
    "id": 45,
    "codigo_material": "MAT0045",
    "categoria": "Circuito Integrado",
    "descricao": "Circuito Integrado DAC",
    "unidade_medida": "un",
    "fabricante": "Analog Devices",
    "lead_time_dias": 34,
    "custo_estimado_usd": 2.2,
    "status": "Ativo"
  },
  {
    "id": 46,
    "codigo_material": "MAT0046",
    "categoria": "Semicondutor",
    "descricao": "Semicondutor IGBT módulo",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 3,
    "custo_estimado_usd": 17.68,
    "status": "Obsoleto"
  },
  {
    "id": 47,
    "codigo_material": "MAT0047",
    "categoria": "Capacitor",
    "descricao": "Capacitor 470uF 35V",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 22,
    "custo_estimado_usd": 21.34,
    "status": "Em avaliação"
  },
  {
    "id": 48,
    "codigo_material": "MAT0048",
    "categoria": "Indutor",
    "descricao": "Indutor 10uH",
    "unidade_medida": "un",
    "fabricante": "Analog Devices",
    "lead_time_dias": 40,
    "custo_estimado_usd": 2.85,
    "status": "Ativo"
  },
  {
    "id": 49,
    "codigo_material": "MAT0049",
    "categoria": "Sensor",
    "descricao": "Sensor Temperatura",
    "unidade_medida": "pcs",
    "fabricante": "Analog Devices",
    "lead_time_dias": 27,
    "custo_estimado_usd": 6.64,
    "status": "Em avaliação"
  },
  {
    "id": 50,
    "codigo_material": "MAT0050",
    "categoria": "Relé",
    "descricao": "Relé Relé estado sólido",
    "unidade_medida": "pcs",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 44,
    "custo_estimado_usd": 13.34,
    "status": "Ativo"
  },
  {
    "id": 51,
    "codigo_material": "MAT0051",
    "categoria": "Sensor",
    "descricao": "Sensor Temperatura",
    "unidade_medida": "pcs",
    "fabricante": "Infineon",
    "lead_time_dias": 22,
    "custo_estimado_usd": 6.19,
    "status": "Ativo"
  },
  {
    "id": 52,
    "codigo_material": "MAT0052",
    "categoria": "Transistor",
    "descricao": "Transistor S8050",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 39,
    "custo_estimado_usd": 4.07,
    "status": "Obsoleto"
  },
  {
    "id": 53,
    "codigo_material": "MAT0053",
    "categoria": "Cristal Oscilador",
    "descricao": "Cristal Oscilador 16 MHz",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 40,
    "custo_estimado_usd": 9.23,
    "status": "Obsoleto"
  },
  {
    "id": 54,
    "codigo_material": "MAT0054",
    "categoria": "Chave",
    "descricao": "Chave DIP switch",
    "unidade_medida": "un",
    "fabricante": "Infineon",
    "lead_time_dias": 6,
    "custo_estimado_usd": 7.3,
    "status": "Em avaliação"
  },
  {
    "id": 55,
    "codigo_material": "MAT0055",
    "categoria": "Conector",
    "descricao": "Conector Borne KF301",
    "unidade_medida": "pcs",
    "fabricante": "NXP",
    "lead_time_dias": 10,
    "custo_estimado_usd": 9.22,
    "status": "Obsoleto"
  },
  {
    "id": 56,
    "codigo_material": "MAT0056",
    "categoria": "Conector",
    "descricao": "Conector USB-C",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 27,
    "custo_estimado_usd": 8.76,
    "status": "Em avaliação"
  },
  {
    "id": 57,
    "codigo_material": "MAT0057",
    "categoria": "Regulador de Tensão",
    "descricao": "Regulador de Tensão AMS1117 3.3V",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 40,
    "custo_estimado_usd": 13.19,
    "status": "Em avaliação"
  },
  {
    "id": 58,
    "codigo_material": "MAT0058",
    "categoria": "Sensor",
    "descricao": "Sensor Temperatura",
    "unidade_medida": "pcs",
    "fabricante": "Analog Devices",
    "lead_time_dias": 26,
    "custo_estimado_usd": 12.22,
    "status": "Em avaliação"
  },
  {
    "id": 59,
    "codigo_material": "MAT0059",
    "categoria": "Relé",
    "descricao": "Relé Relé 24V",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 9,
    "custo_estimado_usd": 15.23,
    "status": "Obsoleto"
  },
  {
    "id": 60,
    "codigo_material": "MAT0060",
    "categoria": "Semicondutor",
    "descricao": "Semicondutor MOSFET N-Channel",
    "unidade_medida": "pcs",
    "fabricante": "Analog Devices",
    "lead_time_dias": 16,
    "custo_estimado_usd": 15.67,
    "status": "Ativo"
  },
  {
    "id": 61,
    "codigo_material": "MAT0061",
    "categoria": "Regulador de Tensão",
    "descricao": "Regulador de Tensão AMS1117 3.3V",
    "unidade_medida": "un",
    "fabricante": "NXP",
    "lead_time_dias": 10,
    "custo_estimado_usd": 18.94,
    "status": "Ativo"
  },
  {
    "id": 62,
    "codigo_material": "MAT0062",
    "categoria": "Sensor",
    "descricao": "Sensor Temperatura",
    "unidade_medida": "un",
    "fabricante": "Analog Devices",
    "lead_time_dias": 41,
    "custo_estimado_usd": 24.28,
    "status": "Em avaliação"
  },
  {
    "id": 63,
    "codigo_material": "MAT0063",
    "categoria": "Transistor",
    "descricao": "Transistor PNP BC557",
    "unidade_medida": "un",
    "fabricante": "Analog Devices",
    "lead_time_dias": 22,
    "custo_estimado_usd": 3.21,
    "status": "Ativo"
  },
  {
    "id": 64,
    "codigo_material": "MAT0064",
    "categoria": "Cristal Oscilador",
    "descricao": "Cristal Oscilador 12 MHz",
    "unidade_medida": "un",
    "fabricante": "Infineon",
    "lead_time_dias": 35,
    "custo_estimado_usd": 16.48,
    "status": "Em avaliação"
  },
  {
    "id": 65,
    "codigo_material": "MAT0065",
    "categoria": "Transistor",
    "descricao": "Transistor TIP122",
    "unidade_medida": "pcs",
    "fabricante": "Infineon",
    "lead_time_dias": 7,
    "custo_estimado_usd": 13.33,
    "status": "Obsoleto"
  },
  {
    "id": 66,
    "codigo_material": "MAT0066",
    "categoria": "Microcontrolador",
    "descricao": "Microcontrolador ARM Cortex-M0",
    "unidade_medida": "un",
    "fabricante": "NXP",
    "lead_time_dias": 23,
    "custo_estimado_usd": 22.73,
    "status": "Em avaliação"
  },
  {
    "id": 67,
    "codigo_material": "MAT0067",
    "categoria": "Diodo",
    "descricao": "Diodo 1N4007",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 12,
    "custo_estimado_usd": 18.6,
    "status": "Ativo"
  },
  {
    "id": 68,
    "codigo_material": "MAT0068",
    "categoria": "Diodo",
    "descricao": "Diodo Zener 5.1V",
    "unidade_medida": "pcs",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 26,
    "custo_estimado_usd": 15.24,
    "status": "Ativo"
  },
  {
    "id": 69,
    "codigo_material": "MAT0069",
    "categoria": "Cristal Oscilador",
    "descricao": "Cristal Oscilador 16 MHz",
    "unidade_medida": "un",
    "fabricante": "Microchip",
    "lead_time_dias": 22,
    "custo_estimado_usd": 3.71,
    "status": "Ativo"
  },
  {
    "id": 70,
    "codigo_material": "MAT0070",
    "categoria": "Indutor",
    "descricao": "Indutor 100uH",
    "unidade_medida": "pcs",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 32,
    "custo_estimado_usd": 3.64,
    "status": "Ativo"
  },
  {
    "id": 71,
    "codigo_material": "MAT0071",
    "categoria": "Chave",
    "descricao": "Chave Slide",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 27,
    "custo_estimado_usd": 9.84,
    "status": "Em avaliação"
  },
  {
    "id": 72,
    "codigo_material": "MAT0072",
    "categoria": "Semicondutor",
    "descricao": "Semicondutor MOSFET N-Channel",
    "unidade_medida": "un",
    "fabricante": "Analog Devices",
    "lead_time_dias": 27,
    "custo_estimado_usd": 3.74,
    "status": "Ativo"
  },
  {
    "id": 73,
    "codigo_material": "MAT0073",
    "categoria": "Cristal Oscilador",
    "descricao": "Cristal Oscilador 20 MHz",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 45,
    "custo_estimado_usd": 21.26,
    "status": "Em avaliação"
  },
  {
    "id": 74,
    "codigo_material": "MAT0074",
    "categoria": "Sensor",
    "descricao": "Sensor Corrente",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 22,
    "custo_estimado_usd": 5.1,
    "status": "Em avaliação"
  },
  {
    "id": 75,
    "codigo_material": "MAT0075",
    "categoria": "Regulador de Tensão",
    "descricao": "Regulador de Tensão LM7812",
    "unidade_medida": "pcs",
    "fabricante": "Analog Devices",
    "lead_time_dias": 12,
    "custo_estimado_usd": 19.07,
    "status": "Obsoleto"
  },
  {
    "id": 76,
    "codigo_material": "MAT0076",
    "categoria": "Relé",
    "descricao": "Relé Relé estado sólido",
    "unidade_medida": "un",
    "fabricante": "Analog Devices",
    "lead_time_dias": 37,
    "custo_estimado_usd": 3.1,
    "status": "Ativo"
  },
  {
    "id": 77,
    "codigo_material": "MAT0077",
    "categoria": "Resistor",
    "descricao": "Resistor 220Ω 1/4W",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 15,
    "custo_estimado_usd": 4.96,
    "status": "Obsoleto"
  },
  {
    "id": 78,
    "codigo_material": "MAT0078",
    "categoria": "Transistor",
    "descricao": "Transistor TIP122",
    "unidade_medida": "pcs",
    "fabricante": "NXP",
    "lead_time_dias": 30,
    "custo_estimado_usd": 8.09,
    "status": "Em avaliação"
  },
  {
    "id": 79,
    "codigo_material": "MAT0079",
    "categoria": "Conector",
    "descricao": "Conector USB-C",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 4,
    "custo_estimado_usd": 23.92,
    "status": "Em avaliação"
  },
  {
    "id": 80,
    "codigo_material": "MAT0080",
    "categoria": "Regulador de Tensão",
    "descricao": "Regulador de Tensão Buck 5A",
    "unidade_medida": "pcs",
    "fabricante": "NXP",
    "lead_time_dias": 8,
    "custo_estimado_usd": 21.09,
    "status": "Em avaliação"
  },
  {
    "id": 81,
    "codigo_material": "MAT0081",
    "categoria": "Semicondutor",
    "descricao": "Semicondutor IGBT módulo",
    "unidade_medida": "un",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 14,
    "custo_estimado_usd": 22.78,
    "status": "Obsoleto"
  },
  {
    "id": 82,
    "codigo_material": "MAT0082",
    "categoria": "Sensor",
    "descricao": "Sensor Temperatura",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 20,
    "custo_estimado_usd": 16.68,
    "status": "Obsoleto"
  },
  {
    "id": 83,
    "codigo_material": "MAT0083",
    "categoria": "LED",
    "descricao": "LED LED vermelho 5mm",
    "unidade_medida": "un",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 23,
    "custo_estimado_usd": 1.84,
    "status": "Em avaliação"
  },
  {
    "id": 84,
    "codigo_material": "MAT0084",
    "categoria": "Diodo",
    "descricao": "Diodo Schottky 1A",
    "unidade_medida": "pcs",
    "fabricante": "Infineon",
    "lead_time_dias": 17,
    "custo_estimado_usd": 23.78,
    "status": "Obsoleto"
  },
  {
    "id": 85,
    "codigo_material": "MAT0085",
    "categoria": "Diodo",
    "descricao": "Diodo 1N4007",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 30,
    "custo_estimado_usd": 13.31,
    "status": "Em avaliação"
  },
  {
    "id": 86,
    "codigo_material": "MAT0086",
    "categoria": "Capacitor",
    "descricao": "Capacitor 100uF 16V",
    "unidade_medida": "pcs",
    "fabricante": "Analog Devices",
    "lead_time_dias": 29,
    "custo_estimado_usd": 19.71,
    "status": "Obsoleto"
  },
  {
    "id": 87,
    "codigo_material": "MAT0087",
    "categoria": "Cristal Oscilador",
    "descricao": "Cristal Oscilador 20 MHz",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 17,
    "custo_estimado_usd": 4.71,
    "status": "Ativo"
  },
  {
    "id": 88,
    "codigo_material": "MAT0088",
    "categoria": "Indutor",
    "descricao": "Indutor 220uH",
    "unidade_medida": "un",
    "fabricante": "Microchip",
    "lead_time_dias": 17,
    "custo_estimado_usd": 2.33,
    "status": "Ativo"
  },
  {
    "id": 89,
    "codigo_material": "MAT0089",
    "categoria": "Regulador de Tensão",
    "descricao": "Regulador de Tensão LM7805",
    "unidade_medida": "un",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 29,
    "custo_estimado_usd": 14.09,
    "status": "Ativo"
  },
  {
    "id": 90,
    "codigo_material": "MAT0090",
    "categoria": "Transistor",
    "descricao": "Transistor PNP BC557",
    "unidade_medida": "pcs",
    "fabricante": "Infineon",
    "lead_time_dias": 22,
    "custo_estimado_usd": 4.53,
    "status": "Obsoleto"
  },
  {
    "id": 91,
    "codigo_material": "MAT0091",
    "categoria": "Indutor",
    "descricao": "Indutor 1mH",
    "unidade_medida": "pcs",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 25,
    "custo_estimado_usd": 8.42,
    "status": "Em avaliação"
  },
  {
    "id": 92,
    "codigo_material": "MAT0092",
    "categoria": "Diodo",
    "descricao": "Diodo 1N4148",
    "unidade_medida": "un",
    "fabricante": "Analog Devices",
    "lead_time_dias": 39,
    "custo_estimado_usd": 15.28,
    "status": "Obsoleto"
  },
  {
    "id": 93,
    "codigo_material": "MAT0093",
    "categoria": "Microcontrolador",
    "descricao": "Microcontrolador ESP32",
    "unidade_medida": "un",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 11,
    "custo_estimado_usd": 23.62,
    "status": "Em avaliação"
  },
  {
    "id": 94,
    "codigo_material": "MAT0094",
    "categoria": "Semicondutor",
    "descricao": "Semicondutor Driver MOSFET",
    "unidade_medida": "un",
    "fabricante": "Infineon",
    "lead_time_dias": 33,
    "custo_estimado_usd": 20.31,
    "status": "Ativo"
  },
  {
    "id": 95,
    "codigo_material": "MAT0095",
    "categoria": "Capacitor",
    "descricao": "Capacitor 470uF 35V",
    "unidade_medida": "pcs",
    "fabricante": "STMicroelectronics",
    "lead_time_dias": 16,
    "custo_estimado_usd": 14.62,
    "status": "Obsoleto"
  },
  {
    "id": 96,
    "codigo_material": "MAT0096",
    "categoria": "Microcontrolador",
    "descricao": "Microcontrolador PIC16F",
    "unidade_medida": "un",
    "fabricante": "NXP",
    "lead_time_dias": 13,
    "custo_estimado_usd": 23.11,
    "status": "Em avaliação"
  },
  {
    "id": 97,
    "codigo_material": "MAT0097",
    "categoria": "Semicondutor",
    "descricao": "Semicondutor MOSFET P-Channel",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 6,
    "custo_estimado_usd": 9.93,
    "status": "Obsoleto"
  },
  {
    "id": 98,
    "codigo_material": "MAT0098",
    "categoria": "Circuito Integrado",
    "descricao": "Circuito Integrado ADC",
    "unidade_medida": "pcs",
    "fabricante": "Texas Instruments",
    "lead_time_dias": 45,
    "custo_estimado_usd": 15.63,
    "status": "Ativo"
  },
  {
    "id": 99,
    "codigo_material": "MAT0099",
    "categoria": "Transistor",
    "descricao": "Transistor TIP122",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 12,
    "custo_estimado_usd": 24.03,
    "status": "Em avaliação"
  },
  {
    "id": 100,
    "codigo_material": "MAT0100",
    "categoria": "Capacitor",
    "descricao": "Capacitor 100nF cerâmico",
    "unidade_medida": "pcs",
    "fabricante": "Microchip",
    "lead_time_dias": 17,
    "custo_estimado_usd": 22.75,
    "status": "Em avaliação"
  }
];

export interface solicitacoes_compraType {
  id: number | null;
  numero_solicitacao: string | null;
  data_solicitacao: string | null;
  solicitante: string | null;
  departamento: string | null;
  centro_custo: string | null;
  descricao_item: string | null;
  quantidade: number | null;
  valor_unitario: number | null;
  valor_total: number | null;
  fornecedor: string | null;
  data_necessidade: string | null;
  status: string | null;
  prioridade: string | null;
}

export const solicitacoes_compra: solicitacoes_compraType[] = [
  {
    "id": 1,
    "numero_solicitacao": "SC0001",
    "data_solicitacao": "2026-02-16",
    "solicitante": "Felipe Rocha",
    "departamento": "Compras",
    "centro_custo": "CC2001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 10,
    "valor_unitario": 13239.77,
    "valor_total": 132397.7,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2026-03-08",
    "status": "Aberta",
    "prioridade": "Baixa"
  },
  {
    "id": 2,
    "numero_solicitacao": "SC0002",
    "data_solicitacao": "2025-10-07",
    "solicitante": "Mariana Souza",
    "departamento": "RH",
    "centro_custo": "CC4001",
    "descricao_item": "Switch 24 portas",
    "quantidade": 13,
    "valor_unitario": 4670.45,
    "valor_total": 60715.85,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-10-27",
    "status": "Atendida",
    "prioridade": "Média"
  },
  {
    "id": 3,
    "numero_solicitacao": "SC0003",
    "data_solicitacao": "2025-12-28",
    "solicitante": "Felipe Rocha",
    "departamento": "Financeiro",
    "centro_custo": "CC2001",
    "descricao_item": "Impressora",
    "quantidade": 5,
    "valor_unitario": 3933.6,
    "valor_total": 19668,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2025-12-29",
    "status": "Aprovada",
    "prioridade": "Urgente"
  },
  {
    "id": 4,
    "numero_solicitacao": "SC0004",
    "data_solicitacao": "2025-12-20",
    "solicitante": "Ana Costa",
    "departamento": "Financeiro",
    "centro_custo": "CC3001",
    "descricao_item": "Notebook",
    "quantidade": 15,
    "valor_unitario": 4736.26,
    "valor_total": 71043.9,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2026-01-16",
    "status": "Atendida",
    "prioridade": "Alta"
  },
  {
    "id": 5,
    "numero_solicitacao": "SC0005",
    "data_solicitacao": "2025-10-07",
    "solicitante": "João Pereira",
    "departamento": "Logística",
    "centro_custo": "CC4001",
    "descricao_item": "Switch 24 portas",
    "quantidade": 1,
    "valor_unitario": 2151.61,
    "valor_total": 2151.61,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2025-10-17",
    "status": "Cancelada",
    "prioridade": "Média"
  },
  {
    "id": 6,
    "numero_solicitacao": "SC0006",
    "data_solicitacao": "2025-11-22",
    "solicitante": "Mariana Souza",
    "departamento": "Manutenção",
    "centro_custo": "CC1002",
    "descricao_item": "Mouse",
    "quantidade": 7,
    "valor_unitario": 2114.01,
    "valor_total": 14798.07,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-12-10",
    "status": "Em aprovação",
    "prioridade": "Baixa"
  },
  {
    "id": 7,
    "numero_solicitacao": "SC0007",
    "data_solicitacao": "2025-11-10",
    "solicitante": "João Pereira",
    "departamento": "Produção",
    "centro_custo": "CC3001",
    "descricao_item": "Licença de Software",
    "quantidade": 14,
    "valor_unitario": 5158.34,
    "valor_total": 72216.76,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-11-22",
    "status": "Cancelada",
    "prioridade": "Alta"
  },
  {
    "id": 8,
    "numero_solicitacao": "SC0008",
    "data_solicitacao": "2025-12-21",
    "solicitante": "Carlos Silva",
    "departamento": "TI",
    "centro_custo": "CC1002",
    "descricao_item": "Mouse",
    "quantidade": 8,
    "valor_unitario": 644.64,
    "valor_total": 5157.12,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2026-01-06",
    "status": "Aprovada",
    "prioridade": "Baixa"
  },
  {
    "id": 9,
    "numero_solicitacao": "SC0009",
    "data_solicitacao": "2026-02-25",
    "solicitante": "Ana Costa",
    "departamento": "Compras",
    "centro_custo": "CC4001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 9,
    "valor_unitario": 14188.54,
    "valor_total": 127696.86,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2026-03-07",
    "status": "Rejeitada",
    "prioridade": "Baixa"
  },
  {
    "id": 10,
    "numero_solicitacao": "SC0010",
    "data_solicitacao": "2025-12-26",
    "solicitante": "Bruno Carvalho",
    "departamento": "Logística",
    "centro_custo": "CC4001",
    "descricao_item": "Licença de Software",
    "quantidade": 18,
    "valor_unitario": 4249.69,
    "valor_total": 76494.42,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2026-01-11",
    "status": "Cancelada",
    "prioridade": "Urgente"
  },
  {
    "id": 11,
    "numero_solicitacao": "SC0011",
    "data_solicitacao": "2026-01-06",
    "solicitante": "Ana Costa",
    "departamento": "Financeiro",
    "centro_custo": "CC4001",
    "descricao_item": "Impressora",
    "quantidade": 9,
    "valor_unitario": 3767.66,
    "valor_total": 33908.94,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2026-01-16",
    "status": "Em aprovação",
    "prioridade": "Urgente"
  },
  {
    "id": 12,
    "numero_solicitacao": "SC0012",
    "data_solicitacao": "2025-11-21",
    "solicitante": "Mariana Souza",
    "departamento": "Financeiro",
    "centro_custo": "CC1002",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 20,
    "valor_unitario": 13022.75,
    "valor_total": 260455,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2025-11-28",
    "status": "Aprovada",
    "prioridade": "Urgente"
  },
  {
    "id": 13,
    "numero_solicitacao": "SC0013",
    "data_solicitacao": "2025-12-09",
    "solicitante": "Fernanda Gomes",
    "departamento": "Compras",
    "centro_custo": "CC4001",
    "descricao_item": "Cadeira Ergonômica",
    "quantidade": 5,
    "valor_unitario": 10229.58,
    "valor_total": 51147.9,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-12-21",
    "status": "Aprovada",
    "prioridade": "Média"
  },
  {
    "id": 14,
    "numero_solicitacao": "SC0014",
    "data_solicitacao": "2025-09-18",
    "solicitante": "Juliana Martins",
    "departamento": "Compras",
    "centro_custo": "CC4001",
    "descricao_item": "Servidor",
    "quantidade": 1,
    "valor_unitario": 12964.2,
    "valor_total": 12964.2,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-10-18",
    "status": "Rejeitada",
    "prioridade": "Urgente"
  },
  {
    "id": 15,
    "numero_solicitacao": "SC0015",
    "data_solicitacao": "2025-11-16",
    "solicitante": "Juliana Martins",
    "departamento": "Compras",
    "centro_custo": "CC4001",
    "descricao_item": "Servidor",
    "quantidade": 11,
    "valor_unitario": 12009.72,
    "valor_total": 132106.92,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-12-05",
    "status": "Em aprovação",
    "prioridade": "Alta"
  },
  {
    "id": 16,
    "numero_solicitacao": "SC0016",
    "data_solicitacao": "2026-02-04",
    "solicitante": "Fernanda Gomes",
    "departamento": "Logística",
    "centro_custo": "CC1002",
    "descricao_item": "Servidor",
    "quantidade": 17,
    "valor_unitario": 2553.99,
    "valor_total": 43417.83,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2026-02-16",
    "status": "Em aprovação",
    "prioridade": "Urgente"
  },
  {
    "id": 17,
    "numero_solicitacao": "SC0017",
    "data_solicitacao": "2026-02-18",
    "solicitante": "Ana Costa",
    "departamento": "TI",
    "centro_custo": "CC2001",
    "descricao_item": "Cadeira Ergonômica",
    "quantidade": 18,
    "valor_unitario": 14741.4,
    "valor_total": 265345.2,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2026-02-26",
    "status": "Aprovada",
    "prioridade": "Alta"
  },
  {
    "id": 18,
    "numero_solicitacao": "SC0018",
    "data_solicitacao": "2025-09-07",
    "solicitante": "Ana Costa",
    "departamento": "Produção",
    "centro_custo": "CC1001",
    "descricao_item": "Licença de Software",
    "quantidade": 19,
    "valor_unitario": 14298.06,
    "valor_total": 271663.14,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2025-09-18",
    "status": "Rejeitada",
    "prioridade": "Alta"
  },
  {
    "id": 19,
    "numero_solicitacao": "SC0019",
    "data_solicitacao": "2025-10-16",
    "solicitante": "Fernanda Gomes",
    "departamento": "Produção",
    "centro_custo": "CC1001",
    "descricao_item": "Switch 24 portas",
    "quantidade": 2,
    "valor_unitario": 11840.21,
    "valor_total": 23680.42,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-10-24",
    "status": "Cancelada",
    "prioridade": "Alta"
  },
  {
    "id": 20,
    "numero_solicitacao": "SC0020",
    "data_solicitacao": "2026-01-28",
    "solicitante": "João Pereira",
    "departamento": "TI",
    "centro_custo": "CC4001",
    "descricao_item": "Switch 24 portas",
    "quantidade": 19,
    "valor_unitario": 10190.81,
    "valor_total": 193625.39,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2026-01-30",
    "status": "Atendida",
    "prioridade": "Média"
  },
  {
    "id": 21,
    "numero_solicitacao": "SC0021",
    "data_solicitacao": "2026-02-07",
    "solicitante": "Ricardo Alves",
    "departamento": "Financeiro",
    "centro_custo": "CC3001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 7,
    "valor_unitario": 3785.38,
    "valor_total": 26497.66,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2026-02-19",
    "status": "Aberta",
    "prioridade": "Baixa"
  },
  {
    "id": 22,
    "numero_solicitacao": "SC0022",
    "data_solicitacao": "2026-01-09",
    "solicitante": "Ricardo Alves",
    "departamento": "TI",
    "centro_custo": "CC1001",
    "descricao_item": "Teclado",
    "quantidade": 1,
    "valor_unitario": 2640.93,
    "valor_total": 2640.93,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2026-01-19",
    "status": "Cancelada",
    "prioridade": "Urgente"
  },
  {
    "id": 23,
    "numero_solicitacao": "SC0023",
    "data_solicitacao": "2025-11-02",
    "solicitante": "Fernanda Gomes",
    "departamento": "Logística",
    "centro_custo": "CC2001",
    "descricao_item": "Teclado",
    "quantidade": 3,
    "valor_unitario": 2731.95,
    "valor_total": 8195.85,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-11-16",
    "status": "Cancelada",
    "prioridade": "Alta"
  },
  {
    "id": 24,
    "numero_solicitacao": "SC0024",
    "data_solicitacao": "2026-01-03",
    "solicitante": "João Pereira",
    "departamento": "TI",
    "centro_custo": "CC4001",
    "descricao_item": "Notebook",
    "quantidade": 14,
    "valor_unitario": 11311.01,
    "valor_total": 158354.14,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2026-01-10",
    "status": "Aberta",
    "prioridade": "Alta"
  },
  {
    "id": 25,
    "numero_solicitacao": "SC0025",
    "data_solicitacao": "2026-01-01",
    "solicitante": "Bruno Carvalho",
    "departamento": "RH",
    "centro_custo": "CC3001",
    "descricao_item": "Impressora",
    "quantidade": 4,
    "valor_unitario": 13411.87,
    "valor_total": 53647.48,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2026-01-20",
    "status": "Aprovada",
    "prioridade": "Média"
  },
  {
    "id": 26,
    "numero_solicitacao": "SC0026",
    "data_solicitacao": "2025-12-19",
    "solicitante": "Ana Costa",
    "departamento": "RH",
    "centro_custo": "CC3001",
    "descricao_item": "Cadeira Ergonômica",
    "quantidade": 6,
    "valor_unitario": 5918.8,
    "valor_total": 35512.8,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-12-25",
    "status": "Aprovada",
    "prioridade": "Urgente"
  },
  {
    "id": 27,
    "numero_solicitacao": "SC0027",
    "data_solicitacao": "2025-11-21",
    "solicitante": "Juliana Martins",
    "departamento": "Financeiro",
    "centro_custo": "CC2001",
    "descricao_item": "Impressora",
    "quantidade": 13,
    "valor_unitario": 5156.15,
    "valor_total": 67029.95,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2025-11-25",
    "status": "Aberta",
    "prioridade": "Alta"
  },
  {
    "id": 28,
    "numero_solicitacao": "SC0028",
    "data_solicitacao": "2025-10-31",
    "solicitante": "Fernanda Gomes",
    "departamento": "TI",
    "centro_custo": "CC1001",
    "descricao_item": "Notebook",
    "quantidade": 12,
    "valor_unitario": 10846.84,
    "valor_total": 130162.08,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-11-16",
    "status": "Atendida",
    "prioridade": "Urgente"
  },
  {
    "id": 29,
    "numero_solicitacao": "SC0029",
    "data_solicitacao": "2026-02-11",
    "solicitante": "Ana Costa",
    "departamento": "Compras",
    "centro_custo": "CC3001",
    "descricao_item": "Notebook",
    "quantidade": 4,
    "valor_unitario": 10979.31,
    "valor_total": 43917.24,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2026-03-07",
    "status": "Em aprovação",
    "prioridade": "Média"
  },
  {
    "id": 30,
    "numero_solicitacao": "SC0030",
    "data_solicitacao": "2025-12-05",
    "solicitante": "Ana Costa",
    "departamento": "TI",
    "centro_custo": "CC3001",
    "descricao_item": "Servidor",
    "quantidade": 15,
    "valor_unitario": 6348.15,
    "valor_total": 95222.25,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2026-01-03",
    "status": "Atendida",
    "prioridade": "Média"
  },
  {
    "id": 31,
    "numero_solicitacao": "SC0031",
    "data_solicitacao": "2025-09-18",
    "solicitante": "João Pereira",
    "departamento": "Financeiro",
    "centro_custo": "CC2001",
    "descricao_item": "Licença de Software",
    "quantidade": 17,
    "valor_unitario": 12391.36,
    "valor_total": 210653.12,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2025-09-24",
    "status": "Aprovada",
    "prioridade": "Alta"
  },
  {
    "id": 32,
    "numero_solicitacao": "SC0032",
    "data_solicitacao": "2026-02-23",
    "solicitante": "Juliana Martins",
    "departamento": "Compras",
    "centro_custo": "CC2001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 12,
    "valor_unitario": 3375.51,
    "valor_total": 40506.12,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2026-03-15",
    "status": "Cancelada",
    "prioridade": "Baixa"
  },
  {
    "id": 33,
    "numero_solicitacao": "SC0033",
    "data_solicitacao": "2026-01-06",
    "solicitante": "João Pereira",
    "departamento": "RH",
    "centro_custo": "CC1001",
    "descricao_item": "Mouse",
    "quantidade": 18,
    "valor_unitario": 2501.66,
    "valor_total": 45029.88,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2026-01-16",
    "status": "Atendida",
    "prioridade": "Média"
  },
  {
    "id": 34,
    "numero_solicitacao": "SC0034",
    "data_solicitacao": "2025-09-07",
    "solicitante": "Fernanda Gomes",
    "departamento": "Logística",
    "centro_custo": "CC1002",
    "descricao_item": "Monitor 24\"",
    "quantidade": 20,
    "valor_unitario": 4072.84,
    "valor_total": 81456.8,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2025-09-14",
    "status": "Aberta",
    "prioridade": "Baixa"
  },
  {
    "id": 35,
    "numero_solicitacao": "SC0035",
    "data_solicitacao": "2026-03-02",
    "solicitante": "Carlos Silva",
    "departamento": "Logística",
    "centro_custo": "CC4001",
    "descricao_item": "Cadeira Ergonômica",
    "quantidade": 11,
    "valor_unitario": 8267.85,
    "valor_total": 90946.35,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2026-03-26",
    "status": "Atendida",
    "prioridade": "Média"
  },
  {
    "id": 36,
    "numero_solicitacao": "SC0036",
    "data_solicitacao": "2025-11-26",
    "solicitante": "Mariana Souza",
    "departamento": "Compras",
    "centro_custo": "CC3001",
    "descricao_item": "Teclado",
    "quantidade": 8,
    "valor_unitario": 1171.94,
    "valor_total": 9375.52,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-12-26",
    "status": "Aberta",
    "prioridade": "Alta"
  },
  {
    "id": 37,
    "numero_solicitacao": "SC0037",
    "data_solicitacao": "2025-10-28",
    "solicitante": "Juliana Martins",
    "departamento": "Compras",
    "centro_custo": "CC1002",
    "descricao_item": "Monitor 24\"",
    "quantidade": 1,
    "valor_unitario": 1378.26,
    "valor_total": 1378.26,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2025-11-23",
    "status": "Cancelada",
    "prioridade": "Alta"
  },
  {
    "id": 38,
    "numero_solicitacao": "SC0038",
    "data_solicitacao": "2025-09-30",
    "solicitante": "Patrícia Lima",
    "departamento": "RH",
    "centro_custo": "CC1002",
    "descricao_item": "Impressora",
    "quantidade": 9,
    "valor_unitario": 2715.17,
    "valor_total": 24436.53,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2025-10-15",
    "status": "Aberta",
    "prioridade": "Média"
  },
  {
    "id": 39,
    "numero_solicitacao": "SC0039",
    "data_solicitacao": "2025-12-21",
    "solicitante": "Bruno Carvalho",
    "departamento": "Logística",
    "centro_custo": "CC2001",
    "descricao_item": "Monitor 24\"",
    "quantidade": 6,
    "valor_unitario": 9768.75,
    "valor_total": 58612.5,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-12-29",
    "status": "Atendida",
    "prioridade": "Baixa"
  },
  {
    "id": 40,
    "numero_solicitacao": "SC0040",
    "data_solicitacao": "2026-01-03",
    "solicitante": "Ana Costa",
    "departamento": "Manutenção",
    "centro_custo": "CC4001",
    "descricao_item": "Teclado",
    "quantidade": 10,
    "valor_unitario": 5068.75,
    "valor_total": 50687.5,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2026-01-14",
    "status": "Rejeitada",
    "prioridade": "Urgente"
  },
  {
    "id": 41,
    "numero_solicitacao": "SC0041",
    "data_solicitacao": "2026-01-27",
    "solicitante": "João Pereira",
    "departamento": "Financeiro",
    "centro_custo": "CC1001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 10,
    "valor_unitario": 110.69,
    "valor_total": 1106.9,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2026-02-14",
    "status": "Atendida",
    "prioridade": "Urgente"
  },
  {
    "id": 42,
    "numero_solicitacao": "SC0042",
    "data_solicitacao": "2025-12-18",
    "solicitante": "Patrícia Lima",
    "departamento": "Produção",
    "centro_custo": "CC1001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 6,
    "valor_unitario": 8040.42,
    "valor_total": 48242.52,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-12-30",
    "status": "Rejeitada",
    "prioridade": "Urgente"
  },
  {
    "id": 43,
    "numero_solicitacao": "SC0043",
    "data_solicitacao": "2025-10-16",
    "solicitante": "Mariana Souza",
    "departamento": "Produção",
    "centro_custo": "CC4001",
    "descricao_item": "Monitor 24\"",
    "quantidade": 3,
    "valor_unitario": 4450.34,
    "valor_total": 13351.02,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-11-12",
    "status": "Rejeitada",
    "prioridade": "Média"
  },
  {
    "id": 44,
    "numero_solicitacao": "SC0044",
    "data_solicitacao": "2025-11-05",
    "solicitante": "Patrícia Lima",
    "departamento": "TI",
    "centro_custo": "CC3001",
    "descricao_item": "Switch 24 portas",
    "quantidade": 17,
    "valor_unitario": 6704.23,
    "valor_total": 113971.91,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2025-11-21",
    "status": "Atendida",
    "prioridade": "Urgente"
  },
  {
    "id": 45,
    "numero_solicitacao": "SC0045",
    "data_solicitacao": "2025-10-28",
    "solicitante": "Fernanda Gomes",
    "departamento": "Compras",
    "centro_custo": "CC1001",
    "descricao_item": "Cadeira Ergonômica",
    "quantidade": 17,
    "valor_unitario": 9533.57,
    "valor_total": 162070.69,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-11-10",
    "status": "Atendida",
    "prioridade": "Urgente"
  },
  {
    "id": 46,
    "numero_solicitacao": "SC0046",
    "data_solicitacao": "2025-10-25",
    "solicitante": "Ricardo Alves",
    "departamento": "Compras",
    "centro_custo": "CC4001",
    "descricao_item": "Mouse",
    "quantidade": 9,
    "valor_unitario": 856.64,
    "valor_total": 7709.76,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-10-27",
    "status": "Aprovada",
    "prioridade": "Alta"
  },
  {
    "id": 47,
    "numero_solicitacao": "SC0047",
    "data_solicitacao": "2025-12-30",
    "solicitante": "João Pereira",
    "departamento": "Logística",
    "centro_custo": "CC3001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 1,
    "valor_unitario": 3179.98,
    "valor_total": 3179.98,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2026-01-22",
    "status": "Atendida",
    "prioridade": "Baixa"
  },
  {
    "id": 48,
    "numero_solicitacao": "SC0048",
    "data_solicitacao": "2026-02-11",
    "solicitante": "Ricardo Alves",
    "departamento": "Compras",
    "centro_custo": "CC4001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 9,
    "valor_unitario": 2504.55,
    "valor_total": 22540.95,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2026-02-17",
    "status": "Em aprovação",
    "prioridade": "Urgente"
  },
  {
    "id": 49,
    "numero_solicitacao": "SC0049",
    "data_solicitacao": "2025-11-06",
    "solicitante": "Mariana Souza",
    "departamento": "Manutenção",
    "centro_custo": "CC3001",
    "descricao_item": "Licença de Software",
    "quantidade": 4,
    "valor_unitario": 11692.33,
    "valor_total": 46769.32,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-11-15",
    "status": "Aprovada",
    "prioridade": "Alta"
  },
  {
    "id": 50,
    "numero_solicitacao": "SC0050",
    "data_solicitacao": "2025-09-08",
    "solicitante": "Patrícia Lima",
    "departamento": "Manutenção",
    "centro_custo": "CC2001",
    "descricao_item": "Monitor 24\"",
    "quantidade": 14,
    "valor_unitario": 8053.44,
    "valor_total": 112748.16,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2025-09-20",
    "status": "Rejeitada",
    "prioridade": "Urgente"
  },
  {
    "id": 51,
    "numero_solicitacao": "SC0051",
    "data_solicitacao": "2025-10-16",
    "solicitante": "Patrícia Lima",
    "departamento": "Produção",
    "centro_custo": "CC3001",
    "descricao_item": "Cadeira Ergonômica",
    "quantidade": 6,
    "valor_unitario": 14471.85,
    "valor_total": 86831.1,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2025-10-26",
    "status": "Aprovada",
    "prioridade": "Alta"
  },
  {
    "id": 52,
    "numero_solicitacao": "SC0052",
    "data_solicitacao": "2026-01-04",
    "solicitante": "Felipe Rocha",
    "departamento": "Manutenção",
    "centro_custo": "CC3001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 7,
    "valor_unitario": 13792.58,
    "valor_total": 96548.06,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2026-01-21",
    "status": "Cancelada",
    "prioridade": "Urgente"
  },
  {
    "id": 53,
    "numero_solicitacao": "SC0053",
    "data_solicitacao": "2025-12-10",
    "solicitante": "João Pereira",
    "departamento": "Logística",
    "centro_custo": "CC1001",
    "descricao_item": "Monitor 24\"",
    "quantidade": 6,
    "valor_unitario": 1939.38,
    "valor_total": 11636.28,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-12-25",
    "status": "Cancelada",
    "prioridade": "Média"
  },
  {
    "id": 54,
    "numero_solicitacao": "SC0054",
    "data_solicitacao": "2025-12-14",
    "solicitante": "Bruno Carvalho",
    "departamento": "Produção",
    "centro_custo": "CC2001",
    "descricao_item": "Monitor 24\"",
    "quantidade": 16,
    "valor_unitario": 3807.06,
    "valor_total": 60912.96,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2025-12-22",
    "status": "Atendida",
    "prioridade": "Urgente"
  },
  {
    "id": 55,
    "numero_solicitacao": "SC0055",
    "data_solicitacao": "2026-02-23",
    "solicitante": "Felipe Rocha",
    "departamento": "Logística",
    "centro_custo": "CC3001",
    "descricao_item": "Teclado",
    "quantidade": 12,
    "valor_unitario": 9923.28,
    "valor_total": 119079.36,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2026-03-24",
    "status": "Atendida",
    "prioridade": "Baixa"
  },
  {
    "id": 56,
    "numero_solicitacao": "SC0056",
    "data_solicitacao": "2026-02-21",
    "solicitante": "Ana Costa",
    "departamento": "TI",
    "centro_custo": "CC1001",
    "descricao_item": "Switch 24 portas",
    "quantidade": 13,
    "valor_unitario": 9734.67,
    "valor_total": 126550.71,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2026-03-11",
    "status": "Aberta",
    "prioridade": "Média"
  },
  {
    "id": 57,
    "numero_solicitacao": "SC0057",
    "data_solicitacao": "2026-02-08",
    "solicitante": "Felipe Rocha",
    "departamento": "RH",
    "centro_custo": "CC1001",
    "descricao_item": "Notebook",
    "quantidade": 9,
    "valor_unitario": 9415.12,
    "valor_total": 84736.08,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2026-03-10",
    "status": "Aprovada",
    "prioridade": "Média"
  },
  {
    "id": 58,
    "numero_solicitacao": "SC0058",
    "data_solicitacao": "2025-10-17",
    "solicitante": "Ana Costa",
    "departamento": "TI",
    "centro_custo": "CC1002",
    "descricao_item": "Notebook",
    "quantidade": 1,
    "valor_unitario": 7300.88,
    "valor_total": 7300.88,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-10-20",
    "status": "Cancelada",
    "prioridade": "Alta"
  },
  {
    "id": 59,
    "numero_solicitacao": "SC0059",
    "data_solicitacao": "2026-02-04",
    "solicitante": "Fernanda Gomes",
    "departamento": "TI",
    "centro_custo": "CC1001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 17,
    "valor_unitario": 6802.45,
    "valor_total": 115641.65,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2026-02-08",
    "status": "Rejeitada",
    "prioridade": "Média"
  },
  {
    "id": 60,
    "numero_solicitacao": "SC0060",
    "data_solicitacao": "2026-02-10",
    "solicitante": "Patrícia Lima",
    "departamento": "TI",
    "centro_custo": "CC1001",
    "descricao_item": "Switch 24 portas",
    "quantidade": 1,
    "valor_unitario": 11248.6,
    "valor_total": 11248.6,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2026-02-19",
    "status": "Aberta",
    "prioridade": "Alta"
  },
  {
    "id": 61,
    "numero_solicitacao": "SC0061",
    "data_solicitacao": "2026-01-30",
    "solicitante": "Patrícia Lima",
    "departamento": "TI",
    "centro_custo": "CC1001",
    "descricao_item": "Impressora",
    "quantidade": 20,
    "valor_unitario": 10742.25,
    "valor_total": 214845,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2026-02-02",
    "status": "Atendida",
    "prioridade": "Urgente"
  },
  {
    "id": 62,
    "numero_solicitacao": "SC0062",
    "data_solicitacao": "2026-02-18",
    "solicitante": "João Pereira",
    "departamento": "RH",
    "centro_custo": "CC1002",
    "descricao_item": "Mouse",
    "quantidade": 10,
    "valor_unitario": 14096.68,
    "valor_total": 140966.8,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2026-02-21",
    "status": "Atendida",
    "prioridade": "Média"
  },
  {
    "id": 63,
    "numero_solicitacao": "SC0063",
    "data_solicitacao": "2025-12-23",
    "solicitante": "Ana Costa",
    "departamento": "Logística",
    "centro_custo": "CC3001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 3,
    "valor_unitario": 12147.66,
    "valor_total": 36442.98,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-12-31",
    "status": "Rejeitada",
    "prioridade": "Média"
  },
  {
    "id": 64,
    "numero_solicitacao": "SC0064",
    "data_solicitacao": "2025-10-30",
    "solicitante": "Fernanda Gomes",
    "departamento": "Compras",
    "centro_custo": "CC3001",
    "descricao_item": "Notebook",
    "quantidade": 14,
    "valor_unitario": 10615.76,
    "valor_total": 148620.64,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2025-11-09",
    "status": "Rejeitada",
    "prioridade": "Média"
  },
  {
    "id": 65,
    "numero_solicitacao": "SC0065",
    "data_solicitacao": "2025-09-25",
    "solicitante": "Patrícia Lima",
    "departamento": "Compras",
    "centro_custo": "CC1002",
    "descricao_item": "Notebook",
    "quantidade": 8,
    "valor_unitario": 14714.8,
    "valor_total": 117718.4,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-10-14",
    "status": "Atendida",
    "prioridade": "Alta"
  },
  {
    "id": 66,
    "numero_solicitacao": "SC0066",
    "data_solicitacao": "2025-09-21",
    "solicitante": "Ricardo Alves",
    "departamento": "RH",
    "centro_custo": "CC4001",
    "descricao_item": "Servidor",
    "quantidade": 4,
    "valor_unitario": 8525.57,
    "valor_total": 34102.28,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-09-22",
    "status": "Cancelada",
    "prioridade": "Urgente"
  },
  {
    "id": 67,
    "numero_solicitacao": "SC0067",
    "data_solicitacao": "2025-11-06",
    "solicitante": "Ricardo Alves",
    "departamento": "RH",
    "centro_custo": "CC1002",
    "descricao_item": "Licença de Software",
    "quantidade": 9,
    "valor_unitario": 6133.53,
    "valor_total": 55201.77,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-12-03",
    "status": "Aprovada",
    "prioridade": "Baixa"
  },
  {
    "id": 68,
    "numero_solicitacao": "SC0068",
    "data_solicitacao": "2025-11-07",
    "solicitante": "Felipe Rocha",
    "departamento": "Manutenção",
    "centro_custo": "CC1002",
    "descricao_item": "Switch 24 portas",
    "quantidade": 11,
    "valor_unitario": 5975.28,
    "valor_total": 65728.08,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-12-04",
    "status": "Cancelada",
    "prioridade": "Média"
  },
  {
    "id": 69,
    "numero_solicitacao": "SC0069",
    "data_solicitacao": "2025-10-26",
    "solicitante": "Carlos Silva",
    "departamento": "Financeiro",
    "centro_custo": "CC4001",
    "descricao_item": "Impressora",
    "quantidade": 8,
    "valor_unitario": 2978.42,
    "valor_total": 23827.36,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-10-27",
    "status": "Atendida",
    "prioridade": "Média"
  },
  {
    "id": 70,
    "numero_solicitacao": "SC0070",
    "data_solicitacao": "2025-11-18",
    "solicitante": "Patrícia Lima",
    "departamento": "Financeiro",
    "centro_custo": "CC3001",
    "descricao_item": "Impressora",
    "quantidade": 3,
    "valor_unitario": 188.28,
    "valor_total": 564.84,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-12-14",
    "status": "Aprovada",
    "prioridade": "Baixa"
  },
  {
    "id": 71,
    "numero_solicitacao": "SC0071",
    "data_solicitacao": "2025-12-05",
    "solicitante": "Carlos Silva",
    "departamento": "Logística",
    "centro_custo": "CC2001",
    "descricao_item": "Teclado",
    "quantidade": 19,
    "valor_unitario": 1809.8,
    "valor_total": 34386.2,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-12-19",
    "status": "Aprovada",
    "prioridade": "Média"
  },
  {
    "id": 72,
    "numero_solicitacao": "SC0072",
    "data_solicitacao": "2026-01-02",
    "solicitante": "Patrícia Lima",
    "departamento": "Compras",
    "centro_custo": "CC1002",
    "descricao_item": "Servidor",
    "quantidade": 13,
    "valor_unitario": 9106.32,
    "valor_total": 118382.16,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2026-01-03",
    "status": "Atendida",
    "prioridade": "Urgente"
  },
  {
    "id": 73,
    "numero_solicitacao": "SC0073",
    "data_solicitacao": "2025-11-15",
    "solicitante": "Bruno Carvalho",
    "departamento": "Logística",
    "centro_custo": "CC4001",
    "descricao_item": "Mouse",
    "quantidade": 20,
    "valor_unitario": 9833.73,
    "valor_total": 196674.6,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2025-12-12",
    "status": "Aprovada",
    "prioridade": "Urgente"
  },
  {
    "id": 74,
    "numero_solicitacao": "SC0074",
    "data_solicitacao": "2025-10-31",
    "solicitante": "Fernanda Gomes",
    "departamento": "TI",
    "centro_custo": "CC4001",
    "descricao_item": "Notebook",
    "quantidade": 13,
    "valor_unitario": 2878.87,
    "valor_total": 37425.31,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-11-29",
    "status": "Em aprovação",
    "prioridade": "Urgente"
  },
  {
    "id": 75,
    "numero_solicitacao": "SC0075",
    "data_solicitacao": "2025-11-05",
    "solicitante": "Bruno Carvalho",
    "departamento": "Compras",
    "centro_custo": "CC2001",
    "descricao_item": "Monitor 24\"",
    "quantidade": 3,
    "valor_unitario": 1702.2,
    "valor_total": 5106.6,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-11-07",
    "status": "Rejeitada",
    "prioridade": "Alta"
  },
  {
    "id": 76,
    "numero_solicitacao": "SC0076",
    "data_solicitacao": "2025-11-29",
    "solicitante": "Bruno Carvalho",
    "departamento": "TI",
    "centro_custo": "CC1002",
    "descricao_item": "Mouse",
    "quantidade": 12,
    "valor_unitario": 6721.11,
    "valor_total": 80653.32,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-12-08",
    "status": "Em aprovação",
    "prioridade": "Urgente"
  },
  {
    "id": 77,
    "numero_solicitacao": "SC0077",
    "data_solicitacao": "2025-10-31",
    "solicitante": "Ana Costa",
    "departamento": "Financeiro",
    "centro_custo": "CC1002",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 14,
    "valor_unitario": 9780.8,
    "valor_total": 136931.2,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2025-11-08",
    "status": "Rejeitada",
    "prioridade": "Média"
  },
  {
    "id": 78,
    "numero_solicitacao": "SC0078",
    "data_solicitacao": "2025-09-09",
    "solicitante": "Carlos Silva",
    "departamento": "Financeiro",
    "centro_custo": "CC1002",
    "descricao_item": "Mouse",
    "quantidade": 11,
    "valor_unitario": 6393.83,
    "valor_total": 70332.13,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-09-20",
    "status": "Aprovada",
    "prioridade": "Média"
  },
  {
    "id": 79,
    "numero_solicitacao": "SC0079",
    "data_solicitacao": "2025-12-03",
    "solicitante": "Felipe Rocha",
    "departamento": "Logística",
    "centro_custo": "CC1001",
    "descricao_item": "Teclado",
    "quantidade": 14,
    "valor_unitario": 2099.42,
    "valor_total": 29391.88,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2025-12-05",
    "status": "Em aprovação",
    "prioridade": "Alta"
  },
  {
    "id": 80,
    "numero_solicitacao": "SC0080",
    "data_solicitacao": "2026-01-24",
    "solicitante": "Patrícia Lima",
    "departamento": "TI",
    "centro_custo": "CC1001",
    "descricao_item": "Servidor",
    "quantidade": 3,
    "valor_unitario": 9590.21,
    "valor_total": 28770.63,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2026-02-07",
    "status": "Cancelada",
    "prioridade": "Alta"
  },
  {
    "id": 81,
    "numero_solicitacao": "SC0081",
    "data_solicitacao": "2025-10-10",
    "solicitante": "João Pereira",
    "departamento": "Compras",
    "centro_custo": "CC1002",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 18,
    "valor_unitario": 1373.01,
    "valor_total": 24714.18,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-10-19",
    "status": "Cancelada",
    "prioridade": "Urgente"
  },
  {
    "id": 82,
    "numero_solicitacao": "SC0082",
    "data_solicitacao": "2025-09-20",
    "solicitante": "Ana Costa",
    "departamento": "RH",
    "centro_custo": "CC1001",
    "descricao_item": "Cadeira Ergonômica",
    "quantidade": 18,
    "valor_unitario": 6808.18,
    "valor_total": 122547.24,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-10-11",
    "status": "Rejeitada",
    "prioridade": "Urgente"
  },
  {
    "id": 83,
    "numero_solicitacao": "SC0083",
    "data_solicitacao": "2026-02-19",
    "solicitante": "Ana Costa",
    "departamento": "RH",
    "centro_custo": "CC1001",
    "descricao_item": "Cadeira Ergonômica",
    "quantidade": 10,
    "valor_unitario": 2175.61,
    "valor_total": 21756.1,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2026-03-07",
    "status": "Em aprovação",
    "prioridade": "Baixa"
  },
  {
    "id": 84,
    "numero_solicitacao": "SC0084",
    "data_solicitacao": "2026-01-07",
    "solicitante": "Patrícia Lima",
    "departamento": "Logística",
    "centro_custo": "CC3001",
    "descricao_item": "Monitor 24\"",
    "quantidade": 13,
    "valor_unitario": 13584.26,
    "valor_total": 176595.38,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2026-02-04",
    "status": "Aberta",
    "prioridade": "Alta"
  },
  {
    "id": 85,
    "numero_solicitacao": "SC0085",
    "data_solicitacao": "2025-12-19",
    "solicitante": "Carlos Silva",
    "departamento": "Financeiro",
    "centro_custo": "CC4001",
    "descricao_item": "Servidor",
    "quantidade": 10,
    "valor_unitario": 6640.38,
    "valor_total": 66403.8,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-12-20",
    "status": "Atendida",
    "prioridade": "Alta"
  },
  {
    "id": 86,
    "numero_solicitacao": "SC0086",
    "data_solicitacao": "2025-10-14",
    "solicitante": "João Pereira",
    "departamento": "RH",
    "centro_custo": "CC2001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 15,
    "valor_unitario": 14811.38,
    "valor_total": 222170.7,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-10-30",
    "status": "Aprovada",
    "prioridade": "Urgente"
  },
  {
    "id": 87,
    "numero_solicitacao": "SC0087",
    "data_solicitacao": "2025-12-03",
    "solicitante": "Fernanda Gomes",
    "departamento": "Produção",
    "centro_custo": "CC3001",
    "descricao_item": "Teclado",
    "quantidade": 1,
    "valor_unitario": 7661.36,
    "valor_total": 7661.36,
    "fornecedor": "TechDistribuidora Ltda",
    "data_necessidade": "2025-12-21",
    "status": "Aberta",
    "prioridade": "Alta"
  },
  {
    "id": 88,
    "numero_solicitacao": "SC0088",
    "data_solicitacao": "2026-02-28",
    "solicitante": "Carlos Silva",
    "departamento": "Produção",
    "centro_custo": "CC4001",
    "descricao_item": "Servidor",
    "quantidade": 3,
    "valor_unitario": 9331.17,
    "valor_total": 27993.51,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2026-03-23",
    "status": "Aprovada",
    "prioridade": "Alta"
  },
  {
    "id": 89,
    "numero_solicitacao": "SC0089",
    "data_solicitacao": "2025-10-18",
    "solicitante": "Ricardo Alves",
    "departamento": "Logística",
    "centro_custo": "CC2001",
    "descricao_item": "HD SSD 1TB",
    "quantidade": 3,
    "valor_unitario": 5828.08,
    "valor_total": 17484.24,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2025-11-03",
    "status": "Aprovada",
    "prioridade": "Alta"
  },
  {
    "id": 90,
    "numero_solicitacao": "SC0090",
    "data_solicitacao": "2025-11-29",
    "solicitante": "Felipe Rocha",
    "departamento": "Compras",
    "centro_custo": "CC4001",
    "descricao_item": "Cadeira Ergonômica",
    "quantidade": 16,
    "valor_unitario": 2542.99,
    "valor_total": 40687.84,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-12-08",
    "status": "Cancelada",
    "prioridade": "Média"
  },
  {
    "id": 91,
    "numero_solicitacao": "SC0091",
    "data_solicitacao": "2026-03-02",
    "solicitante": "Carlos Silva",
    "departamento": "Financeiro",
    "centro_custo": "CC2001",
    "descricao_item": "Switch 24 portas",
    "quantidade": 6,
    "valor_unitario": 3272.17,
    "valor_total": 19633.02,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2026-03-27",
    "status": "Aberta",
    "prioridade": "Alta"
  },
  {
    "id": 92,
    "numero_solicitacao": "SC0092",
    "data_solicitacao": "2025-10-28",
    "solicitante": "Juliana Martins",
    "departamento": "Logística",
    "centro_custo": "CC2001",
    "descricao_item": "Cadeira Ergonômica",
    "quantidade": 2,
    "valor_unitario": 10712.12,
    "valor_total": 21424.24,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2025-11-21",
    "status": "Cancelada",
    "prioridade": "Urgente"
  },
  {
    "id": 93,
    "numero_solicitacao": "SC0093",
    "data_solicitacao": "2025-10-12",
    "solicitante": "Ricardo Alves",
    "departamento": "Logística",
    "centro_custo": "CC2001",
    "descricao_item": "Notebook",
    "quantidade": 2,
    "valor_unitario": 8593.17,
    "valor_total": 17186.34,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2025-10-31",
    "status": "Em aprovação",
    "prioridade": "Urgente"
  },
  {
    "id": 94,
    "numero_solicitacao": "SC0094",
    "data_solicitacao": "2026-03-03",
    "solicitante": "Ana Costa",
    "departamento": "TI",
    "centro_custo": "CC2001",
    "descricao_item": "Monitor 24\"",
    "quantidade": 11,
    "valor_unitario": 14940.41,
    "valor_total": 164344.51,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2026-03-17",
    "status": "Rejeitada",
    "prioridade": "Média"
  },
  {
    "id": 95,
    "numero_solicitacao": "SC0095",
    "data_solicitacao": "2026-02-26",
    "solicitante": "Ana Costa",
    "departamento": "TI",
    "centro_custo": "CC4001",
    "descricao_item": "Impressora",
    "quantidade": 17,
    "valor_unitario": 7494.08,
    "valor_total": 127399.36,
    "fornecedor": "Global Suprimentos",
    "data_necessidade": "2026-02-27",
    "status": "Aprovada",
    "prioridade": "Urgente"
  },
  {
    "id": 96,
    "numero_solicitacao": "SC0096",
    "data_solicitacao": "2025-12-02",
    "solicitante": "Juliana Martins",
    "departamento": "RH",
    "centro_custo": "CC4001",
    "descricao_item": "Monitor 24\"",
    "quantidade": 9,
    "valor_unitario": 9928.78,
    "valor_total": 89359.02,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2025-12-19",
    "status": "Atendida",
    "prioridade": "Alta"
  },
  {
    "id": 97,
    "numero_solicitacao": "SC0097",
    "data_solicitacao": "2026-01-17",
    "solicitante": "Carlos Silva",
    "departamento": "Produção",
    "centro_custo": "CC1002",
    "descricao_item": "Switch 24 portas",
    "quantidade": 2,
    "valor_unitario": 12910.21,
    "valor_total": 25820.42,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2026-02-11",
    "status": "Cancelada",
    "prioridade": "Alta"
  },
  {
    "id": 98,
    "numero_solicitacao": "SC0098",
    "data_solicitacao": "2026-02-14",
    "solicitante": "Felipe Rocha",
    "departamento": "Financeiro",
    "centro_custo": "CC4001",
    "descricao_item": "Servidor",
    "quantidade": 15,
    "valor_unitario": 2954.88,
    "valor_total": 44323.2,
    "fornecedor": "InfoTech Brasil",
    "data_necessidade": "2026-02-21",
    "status": "Rejeitada",
    "prioridade": "Baixa"
  },
  {
    "id": 99,
    "numero_solicitacao": "SC0099",
    "data_solicitacao": "2026-01-26",
    "solicitante": "João Pereira",
    "departamento": "Compras",
    "centro_custo": "CC4001",
    "descricao_item": "Cadeira Ergonômica",
    "quantidade": 4,
    "valor_unitario": 6367.98,
    "valor_total": 25471.92,
    "fornecedor": "Industrial Parts Co.",
    "data_necessidade": "2026-02-21",
    "status": "Rejeitada",
    "prioridade": "Alta"
  },
  {
    "id": 100,
    "numero_solicitacao": "SC0100",
    "data_solicitacao": "2025-11-06",
    "solicitante": "Carlos Silva",
    "departamento": "Manutenção",
    "centro_custo": "CC3001",
    "descricao_item": "Monitor 24\"",
    "quantidade": 11,
    "valor_unitario": 14570.18,
    "valor_total": 160271.98,
    "fornecedor": "OfficeMax Solutions",
    "data_necessidade": "2025-11-14",
    "status": "Aprovada",
    "prioridade": "Alta"
  }
];

export interface pedidos_compraType {
  id: number | null;
  numero_pedido: string | null;
  data_emissao: string | null;
  data_previsao_entrega: string | null;
  fornecedor_id: number | null;
  centro_custo: string | null;
  condicao_pagamento: string | null;
  valor_total: number | null;
  status: string | null;
  prioridade: string | null;
  observacoes: string | null;
}

export const pedidos_compra: pedidos_compraType[] = [
  {
    "id": 1,
    "numero_pedido": "PC0001",
    "data_emissao": "2026-02-04",
    "data_previsao_entrega": "2026-02-19",
    "fornecedor_id": 58,
    "centro_custo": "CC2001",
    "condicao_pagamento": "À vista",
    "valor_total": 143364.14,
    "status": "Cancelado",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #1"
  },
  {
    "id": 2,
    "numero_pedido": "PC0002",
    "data_emissao": "2026-01-04",
    "data_previsao_entrega": "2026-01-10",
    "fornecedor_id": 28,
    "centro_custo": "CC4001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 73886.82,
    "status": "Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #2"
  },
  {
    "id": 3,
    "numero_pedido": "PC0003",
    "data_emissao": "2026-02-01",
    "data_previsao_entrega": "2026-02-10",
    "fornecedor_id": 56,
    "centro_custo": "CC4001",
    "condicao_pagamento": "30 dias",
    "valor_total": 85853.45,
    "status": "Recebido",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #3"
  },
  {
    "id": 4,
    "numero_pedido": "PC0004",
    "data_emissao": "2025-12-27",
    "data_previsao_entrega": "2026-01-14",
    "fornecedor_id": 78,
    "centro_custo": "CC1002",
    "condicao_pagamento": "À vista",
    "valor_total": 35176.97,
    "status": "Parcialmente Recebido",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #4"
  },
  {
    "id": 5,
    "numero_pedido": "PC0005",
    "data_emissao": "2026-01-21",
    "data_previsao_entrega": "2026-02-15",
    "fornecedor_id": 80,
    "centro_custo": "CC3001",
    "condicao_pagamento": "60 dias",
    "valor_total": 60578.56,
    "status": "Aberto",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #5"
  },
  {
    "id": 6,
    "numero_pedido": "PC0006",
    "data_emissao": "2026-01-02",
    "data_previsao_entrega": "2026-01-27",
    "fornecedor_id": 14,
    "centro_custo": "CC1001",
    "condicao_pagamento": "À vista",
    "valor_total": 127423.92,
    "status": "Parcialmente Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #6"
  },
  {
    "id": 7,
    "numero_pedido": "PC0007",
    "data_emissao": "2026-02-17",
    "data_previsao_entrega": "2026-03-03",
    "fornecedor_id": 76,
    "centro_custo": "CC2001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 149149.17,
    "status": "Parcialmente Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #7"
  },
  {
    "id": 8,
    "numero_pedido": "PC0008",
    "data_emissao": "2025-11-26",
    "data_previsao_entrega": "2025-12-22",
    "fornecedor_id": 10,
    "centro_custo": "CC1002",
    "condicao_pagamento": "À vista",
    "valor_total": 140981.78,
    "status": "Cancelado",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #8"
  },
  {
    "id": 9,
    "numero_pedido": "PC0009",
    "data_emissao": "2025-09-13",
    "data_previsao_entrega": "2025-10-06",
    "fornecedor_id": 11,
    "centro_custo": "CC2001",
    "condicao_pagamento": "À vista",
    "valor_total": 17992.86,
    "status": "Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #9"
  },
  {
    "id": 10,
    "numero_pedido": "PC0010",
    "data_emissao": "2025-12-04",
    "data_previsao_entrega": "2025-12-24",
    "fornecedor_id": 57,
    "centro_custo": "CC1002",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 135188.68,
    "status": "Aberto",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #10"
  },
  {
    "id": 11,
    "numero_pedido": "PC0011",
    "data_emissao": "2025-10-30",
    "data_previsao_entrega": "2025-11-24",
    "fornecedor_id": 83,
    "centro_custo": "CC1001",
    "condicao_pagamento": "À vista",
    "valor_total": 4707.26,
    "status": "Recebido",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #11"
  },
  {
    "id": 12,
    "numero_pedido": "PC0012",
    "data_emissao": "2026-01-08",
    "data_previsao_entrega": "2026-01-25",
    "fornecedor_id": 85,
    "centro_custo": "CC2001",
    "condicao_pagamento": "45 dias",
    "valor_total": 128130.04,
    "status": "Aberto",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #12"
  },
  {
    "id": 13,
    "numero_pedido": "PC0013",
    "data_emissao": "2025-12-20",
    "data_previsao_entrega": "2026-01-11",
    "fornecedor_id": 92,
    "centro_custo": "CC2001",
    "condicao_pagamento": "45 dias",
    "valor_total": 134719.92,
    "status": "Aberto",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #13"
  },
  {
    "id": 14,
    "numero_pedido": "PC0014",
    "data_emissao": "2025-10-23",
    "data_previsao_entrega": "2025-11-10",
    "fornecedor_id": 76,
    "centro_custo": "CC1002",
    "condicao_pagamento": "30 dias",
    "valor_total": 129343.29,
    "status": "Aberto",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #14"
  },
  {
    "id": 15,
    "numero_pedido": "PC0015",
    "data_emissao": "2026-03-01",
    "data_previsao_entrega": "2026-03-25",
    "fornecedor_id": 67,
    "centro_custo": "CC1002",
    "condicao_pagamento": "60 dias",
    "valor_total": 141864.67,
    "status": "Parcialmente Recebido",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #15"
  },
  {
    "id": 16,
    "numero_pedido": "PC0016",
    "data_emissao": "2025-12-17",
    "data_previsao_entrega": "2026-01-03",
    "fornecedor_id": 1,
    "centro_custo": "CC1002",
    "condicao_pagamento": "À vista",
    "valor_total": 61869.11,
    "status": "Parcialmente Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #16"
  },
  {
    "id": 17,
    "numero_pedido": "PC0017",
    "data_emissao": "2025-11-01",
    "data_previsao_entrega": "2025-11-14",
    "fornecedor_id": 12,
    "centro_custo": "CC3001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 87355.88,
    "status": "Parcialmente Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #17"
  },
  {
    "id": 18,
    "numero_pedido": "PC0018",
    "data_emissao": "2025-10-28",
    "data_previsao_entrega": "2025-11-05",
    "fornecedor_id": 47,
    "centro_custo": "CC1002",
    "condicao_pagamento": "À vista",
    "valor_total": 14809.3,
    "status": "Parcialmente Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #18"
  },
  {
    "id": 19,
    "numero_pedido": "PC0019",
    "data_emissao": "2025-11-06",
    "data_previsao_entrega": "2025-11-28",
    "fornecedor_id": 93,
    "centro_custo": "CC3001",
    "condicao_pagamento": "À vista",
    "valor_total": 44970.31,
    "status": "Parcialmente Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #19"
  },
  {
    "id": 20,
    "numero_pedido": "PC0020",
    "data_emissao": "2025-09-15",
    "data_previsao_entrega": "2025-09-21",
    "fornecedor_id": 50,
    "centro_custo": "CC3001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 88734.43,
    "status": "Aberto",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #20"
  },
  {
    "id": 21,
    "numero_pedido": "PC0021",
    "data_emissao": "2025-10-26",
    "data_previsao_entrega": "2025-11-21",
    "fornecedor_id": 96,
    "centro_custo": "CC1001",
    "condicao_pagamento": "À vista",
    "valor_total": 77153.08,
    "status": "Cancelado",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #21"
  },
  {
    "id": 22,
    "numero_pedido": "PC0022",
    "data_emissao": "2025-10-21",
    "data_previsao_entrega": "2025-10-31",
    "fornecedor_id": 43,
    "centro_custo": "CC2001",
    "condicao_pagamento": "30 dias",
    "valor_total": 68264.83,
    "status": "Cancelado",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #22"
  },
  {
    "id": 23,
    "numero_pedido": "PC0023",
    "data_emissao": "2026-01-10",
    "data_previsao_entrega": "2026-01-26",
    "fornecedor_id": 66,
    "centro_custo": "CC4001",
    "condicao_pagamento": "45 dias",
    "valor_total": 133677.88,
    "status": "Parcialmente Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #23"
  },
  {
    "id": 24,
    "numero_pedido": "PC0024",
    "data_emissao": "2025-10-04",
    "data_previsao_entrega": "2025-10-17",
    "fornecedor_id": 60,
    "centro_custo": "CC4001",
    "condicao_pagamento": "À vista",
    "valor_total": 9412.06,
    "status": "Aberto",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #24"
  },
  {
    "id": 25,
    "numero_pedido": "PC0025",
    "data_emissao": "2025-11-14",
    "data_previsao_entrega": "2025-12-04",
    "fornecedor_id": 47,
    "centro_custo": "CC3001",
    "condicao_pagamento": "À vista",
    "valor_total": 41084.62,
    "status": "Cancelado",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #25"
  },
  {
    "id": 26,
    "numero_pedido": "PC0026",
    "data_emissao": "2025-11-19",
    "data_previsao_entrega": "2025-12-16",
    "fornecedor_id": 81,
    "centro_custo": "CC3001",
    "condicao_pagamento": "45 dias",
    "valor_total": 115748.92,
    "status": "Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #26"
  },
  {
    "id": 27,
    "numero_pedido": "PC0027",
    "data_emissao": "2025-12-20",
    "data_previsao_entrega": "2025-12-29",
    "fornecedor_id": 93,
    "centro_custo": "CC4001",
    "condicao_pagamento": "45 dias",
    "valor_total": 89575.73,
    "status": "Aberto",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #27"
  },
  {
    "id": 28,
    "numero_pedido": "PC0028",
    "data_emissao": "2026-01-05",
    "data_previsao_entrega": "2026-01-16",
    "fornecedor_id": 34,
    "centro_custo": "CC3001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 32687.04,
    "status": "Parcialmente Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #28"
  },
  {
    "id": 29,
    "numero_pedido": "PC0029",
    "data_emissao": "2026-02-25",
    "data_previsao_entrega": "2026-03-05",
    "fornecedor_id": 91,
    "centro_custo": "CC3001",
    "condicao_pagamento": "45 dias",
    "valor_total": 25485.95,
    "status": "Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #29"
  },
  {
    "id": 30,
    "numero_pedido": "PC0030",
    "data_emissao": "2025-11-15",
    "data_previsao_entrega": "2025-11-26",
    "fornecedor_id": 1,
    "centro_custo": "CC2001",
    "condicao_pagamento": "60 dias",
    "valor_total": 19626.55,
    "status": "Aberto",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #30"
  },
  {
    "id": 31,
    "numero_pedido": "PC0031",
    "data_emissao": "2026-01-25",
    "data_previsao_entrega": "2026-02-01",
    "fornecedor_id": 37,
    "centro_custo": "CC2001",
    "condicao_pagamento": "À vista",
    "valor_total": 137781.8,
    "status": "Aberto",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #31"
  },
  {
    "id": 32,
    "numero_pedido": "PC0032",
    "data_emissao": "2025-11-30",
    "data_previsao_entrega": "2025-12-24",
    "fornecedor_id": 21,
    "centro_custo": "CC3001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 114638.34,
    "status": "Aberto",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #32"
  },
  {
    "id": 33,
    "numero_pedido": "PC0033",
    "data_emissao": "2025-10-25",
    "data_previsao_entrega": "2025-11-17",
    "fornecedor_id": 45,
    "centro_custo": "CC1001",
    "condicao_pagamento": "À vista",
    "valor_total": 37463.59,
    "status": "Aberto",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #33"
  },
  {
    "id": 34,
    "numero_pedido": "PC0034",
    "data_emissao": "2025-12-12",
    "data_previsao_entrega": "2025-12-20",
    "fornecedor_id": 83,
    "centro_custo": "CC3001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 61343.64,
    "status": "Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #34"
  },
  {
    "id": 35,
    "numero_pedido": "PC0035",
    "data_emissao": "2025-12-27",
    "data_previsao_entrega": "2026-01-01",
    "fornecedor_id": 40,
    "centro_custo": "CC4001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 90013.4,
    "status": "Aberto",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #35"
  },
  {
    "id": 36,
    "numero_pedido": "PC0036",
    "data_emissao": "2026-01-26",
    "data_previsao_entrega": "2026-02-03",
    "fornecedor_id": 16,
    "centro_custo": "CC1002",
    "condicao_pagamento": "30 dias",
    "valor_total": 54310.26,
    "status": "Cancelado",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #36"
  },
  {
    "id": 37,
    "numero_pedido": "PC0037",
    "data_emissao": "2026-01-12",
    "data_previsao_entrega": "2026-02-11",
    "fornecedor_id": 34,
    "centro_custo": "CC1001",
    "condicao_pagamento": "60 dias",
    "valor_total": 6789.51,
    "status": "Cancelado",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #37"
  },
  {
    "id": 38,
    "numero_pedido": "PC0038",
    "data_emissao": "2025-11-14",
    "data_previsao_entrega": "2025-12-06",
    "fornecedor_id": 87,
    "centro_custo": "CC3001",
    "condicao_pagamento": "45 dias",
    "valor_total": 134687.96,
    "status": "Parcialmente Recebido",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #38"
  },
  {
    "id": 39,
    "numero_pedido": "PC0039",
    "data_emissao": "2026-01-11",
    "data_previsao_entrega": "2026-01-24",
    "fornecedor_id": 32,
    "centro_custo": "CC3001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 25224.74,
    "status": "Cancelado",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #39"
  },
  {
    "id": 40,
    "numero_pedido": "PC0040",
    "data_emissao": "2026-02-16",
    "data_previsao_entrega": "2026-03-05",
    "fornecedor_id": 62,
    "centro_custo": "CC1002",
    "condicao_pagamento": "60 dias",
    "valor_total": 54661.43,
    "status": "Parcialmente Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #40"
  },
  {
    "id": 41,
    "numero_pedido": "PC0041",
    "data_emissao": "2025-12-29",
    "data_previsao_entrega": "2026-01-06",
    "fornecedor_id": 99,
    "centro_custo": "CC3001",
    "condicao_pagamento": "45 dias",
    "valor_total": 64789.64,
    "status": "Cancelado",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #41"
  },
  {
    "id": 42,
    "numero_pedido": "PC0042",
    "data_emissao": "2025-12-27",
    "data_previsao_entrega": "2026-01-11",
    "fornecedor_id": 39,
    "centro_custo": "CC1002",
    "condicao_pagamento": "60 dias",
    "valor_total": 43635.78,
    "status": "Aberto",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #42"
  },
  {
    "id": 43,
    "numero_pedido": "PC0043",
    "data_emissao": "2025-09-07",
    "data_previsao_entrega": "2025-09-22",
    "fornecedor_id": 5,
    "centro_custo": "CC2001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 136075.85,
    "status": "Parcialmente Recebido",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #43"
  },
  {
    "id": 44,
    "numero_pedido": "PC0044",
    "data_emissao": "2025-09-25",
    "data_previsao_entrega": "2025-10-10",
    "fornecedor_id": 93,
    "centro_custo": "CC4001",
    "condicao_pagamento": "À vista",
    "valor_total": 49480.74,
    "status": "Parcialmente Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #44"
  },
  {
    "id": 45,
    "numero_pedido": "PC0045",
    "data_emissao": "2026-02-18",
    "data_previsao_entrega": "2026-03-01",
    "fornecedor_id": 28,
    "centro_custo": "CC1002",
    "condicao_pagamento": "30 dias",
    "valor_total": 87830.28,
    "status": "Parcialmente Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #45"
  },
  {
    "id": 46,
    "numero_pedido": "PC0046",
    "data_emissao": "2025-10-21",
    "data_previsao_entrega": "2025-11-11",
    "fornecedor_id": 59,
    "centro_custo": "CC4001",
    "condicao_pagamento": "60 dias",
    "valor_total": 32554.52,
    "status": "Aberto",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #46"
  },
  {
    "id": 47,
    "numero_pedido": "PC0047",
    "data_emissao": "2026-02-13",
    "data_previsao_entrega": "2026-03-08",
    "fornecedor_id": 61,
    "centro_custo": "CC1002",
    "condicao_pagamento": "À vista",
    "valor_total": 68606.91,
    "status": "Cancelado",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #47"
  },
  {
    "id": 48,
    "numero_pedido": "PC0048",
    "data_emissao": "2026-03-04",
    "data_previsao_entrega": "2026-03-15",
    "fornecedor_id": 7,
    "centro_custo": "CC1001",
    "condicao_pagamento": "45 dias",
    "valor_total": 53982.16,
    "status": "Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #48"
  },
  {
    "id": 49,
    "numero_pedido": "PC0049",
    "data_emissao": "2025-12-12",
    "data_previsao_entrega": "2026-01-05",
    "fornecedor_id": 72,
    "centro_custo": "CC3001",
    "condicao_pagamento": "60 dias",
    "valor_total": 37078.38,
    "status": "Cancelado",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #49"
  },
  {
    "id": 50,
    "numero_pedido": "PC0050",
    "data_emissao": "2025-12-13",
    "data_previsao_entrega": "2026-01-12",
    "fornecedor_id": 4,
    "centro_custo": "CC1002",
    "condicao_pagamento": "45 dias",
    "valor_total": 19045.25,
    "status": "Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #50"
  },
  {
    "id": 51,
    "numero_pedido": "PC0051",
    "data_emissao": "2025-09-07",
    "data_previsao_entrega": "2025-10-01",
    "fornecedor_id": 68,
    "centro_custo": "CC1002",
    "condicao_pagamento": "30 dias",
    "valor_total": 149788.18,
    "status": "Parcialmente Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #51"
  },
  {
    "id": 52,
    "numero_pedido": "PC0052",
    "data_emissao": "2025-11-26",
    "data_previsao_entrega": "2025-12-09",
    "fornecedor_id": 72,
    "centro_custo": "CC4001",
    "condicao_pagamento": "À vista",
    "valor_total": 12810.3,
    "status": "Aberto",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #52"
  },
  {
    "id": 53,
    "numero_pedido": "PC0053",
    "data_emissao": "2025-09-14",
    "data_previsao_entrega": "2025-09-24",
    "fornecedor_id": 99,
    "centro_custo": "CC4001",
    "condicao_pagamento": "À vista",
    "valor_total": 64387.25,
    "status": "Cancelado",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #53"
  },
  {
    "id": 54,
    "numero_pedido": "PC0054",
    "data_emissao": "2026-01-16",
    "data_previsao_entrega": "2026-01-22",
    "fornecedor_id": 97,
    "centro_custo": "CC4001",
    "condicao_pagamento": "À vista",
    "valor_total": 104211.97,
    "status": "Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #54"
  },
  {
    "id": 55,
    "numero_pedido": "PC0055",
    "data_emissao": "2026-02-20",
    "data_previsao_entrega": "2026-03-09",
    "fornecedor_id": 34,
    "centro_custo": "CC2001",
    "condicao_pagamento": "45 dias",
    "valor_total": 3050.28,
    "status": "Parcialmente Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #55"
  },
  {
    "id": 56,
    "numero_pedido": "PC0056",
    "data_emissao": "2025-11-29",
    "data_previsao_entrega": "2025-12-25",
    "fornecedor_id": 15,
    "centro_custo": "CC4001",
    "condicao_pagamento": "30 dias",
    "valor_total": 106821.74,
    "status": "Cancelado",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #56"
  },
  {
    "id": 57,
    "numero_pedido": "PC0057",
    "data_emissao": "2026-01-19",
    "data_previsao_entrega": "2026-02-04",
    "fornecedor_id": 34,
    "centro_custo": "CC1001",
    "condicao_pagamento": "30 dias",
    "valor_total": 22647.26,
    "status": "Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #57"
  },
  {
    "id": 58,
    "numero_pedido": "PC0058",
    "data_emissao": "2026-03-04",
    "data_previsao_entrega": "2026-03-26",
    "fornecedor_id": 9,
    "centro_custo": "CC4001",
    "condicao_pagamento": "60 dias",
    "valor_total": 80668.57,
    "status": "Aberto",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #58"
  },
  {
    "id": 59,
    "numero_pedido": "PC0059",
    "data_emissao": "2025-10-31",
    "data_previsao_entrega": "2025-11-30",
    "fornecedor_id": 51,
    "centro_custo": "CC3001",
    "condicao_pagamento": "30 dias",
    "valor_total": 144433.6,
    "status": "Parcialmente Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #59"
  },
  {
    "id": 60,
    "numero_pedido": "PC0060",
    "data_emissao": "2025-09-09",
    "data_previsao_entrega": "2025-10-01",
    "fornecedor_id": 46,
    "centro_custo": "CC2001",
    "condicao_pagamento": "À vista",
    "valor_total": 109014.37,
    "status": "Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #60"
  },
  {
    "id": 61,
    "numero_pedido": "PC0061",
    "data_emissao": "2026-01-09",
    "data_previsao_entrega": "2026-01-18",
    "fornecedor_id": 45,
    "centro_custo": "CC1001",
    "condicao_pagamento": "30 dias",
    "valor_total": 52567.03,
    "status": "Parcialmente Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #61"
  },
  {
    "id": 62,
    "numero_pedido": "PC0062",
    "data_emissao": "2025-12-29",
    "data_previsao_entrega": "2026-01-26",
    "fornecedor_id": 45,
    "centro_custo": "CC2001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 110026.3,
    "status": "Cancelado",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #62"
  },
  {
    "id": 63,
    "numero_pedido": "PC0063",
    "data_emissao": "2025-10-19",
    "data_previsao_entrega": "2025-11-07",
    "fornecedor_id": 90,
    "centro_custo": "CC4001",
    "condicao_pagamento": "60 dias",
    "valor_total": 48487.15,
    "status": "Aberto",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #63"
  },
  {
    "id": 64,
    "numero_pedido": "PC0064",
    "data_emissao": "2026-02-28",
    "data_previsao_entrega": "2026-03-10",
    "fornecedor_id": 14,
    "centro_custo": "CC1001",
    "condicao_pagamento": "30 dias",
    "valor_total": 145876.71,
    "status": "Parcialmente Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #64"
  },
  {
    "id": 65,
    "numero_pedido": "PC0065",
    "data_emissao": "2026-02-21",
    "data_previsao_entrega": "2026-03-21",
    "fornecedor_id": 56,
    "centro_custo": "CC2001",
    "condicao_pagamento": "60 dias",
    "valor_total": 56088.77,
    "status": "Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #65"
  },
  {
    "id": 66,
    "numero_pedido": "PC0066",
    "data_emissao": "2026-01-26",
    "data_previsao_entrega": "2026-02-04",
    "fornecedor_id": 41,
    "centro_custo": "CC1001",
    "condicao_pagamento": "À vista",
    "valor_total": 2255.57,
    "status": "Cancelado",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #66"
  },
  {
    "id": 67,
    "numero_pedido": "PC0067",
    "data_emissao": "2025-09-13",
    "data_previsao_entrega": "2025-09-30",
    "fornecedor_id": 34,
    "centro_custo": "CC1001",
    "condicao_pagamento": "60 dias",
    "valor_total": 127733.56,
    "status": "Aberto",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #67"
  },
  {
    "id": 68,
    "numero_pedido": "PC0068",
    "data_emissao": "2025-12-22",
    "data_previsao_entrega": "2026-01-18",
    "fornecedor_id": 96,
    "centro_custo": "CC1002",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 78474.09,
    "status": "Parcialmente Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #68"
  },
  {
    "id": 69,
    "numero_pedido": "PC0069",
    "data_emissao": "2025-12-13",
    "data_previsao_entrega": "2025-12-31",
    "fornecedor_id": 9,
    "centro_custo": "CC4001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 35228.64,
    "status": "Parcialmente Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #69"
  },
  {
    "id": 70,
    "numero_pedido": "PC0070",
    "data_emissao": "2025-11-30",
    "data_previsao_entrega": "2025-12-22",
    "fornecedor_id": 46,
    "centro_custo": "CC3001",
    "condicao_pagamento": "30 dias",
    "valor_total": 32429.83,
    "status": "Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #70"
  },
  {
    "id": 71,
    "numero_pedido": "PC0071",
    "data_emissao": "2026-01-31",
    "data_previsao_entrega": "2026-02-19",
    "fornecedor_id": 31,
    "centro_custo": "CC1002",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 94463.66,
    "status": "Recebido",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #71"
  },
  {
    "id": 72,
    "numero_pedido": "PC0072",
    "data_emissao": "2026-02-21",
    "data_previsao_entrega": "2026-03-03",
    "fornecedor_id": 20,
    "centro_custo": "CC1001",
    "condicao_pagamento": "60 dias",
    "valor_total": 54558.2,
    "status": "Cancelado",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #72"
  },
  {
    "id": 73,
    "numero_pedido": "PC0073",
    "data_emissao": "2025-09-19",
    "data_previsao_entrega": "2025-10-12",
    "fornecedor_id": 61,
    "centro_custo": "CC3001",
    "condicao_pagamento": "À vista",
    "valor_total": 134104.45,
    "status": "Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #73"
  },
  {
    "id": 74,
    "numero_pedido": "PC0074",
    "data_emissao": "2026-01-09",
    "data_previsao_entrega": "2026-01-14",
    "fornecedor_id": 6,
    "centro_custo": "CC2001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 32194.17,
    "status": "Cancelado",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #74"
  },
  {
    "id": 75,
    "numero_pedido": "PC0075",
    "data_emissao": "2025-09-24",
    "data_previsao_entrega": "2025-10-04",
    "fornecedor_id": 72,
    "centro_custo": "CC4001",
    "condicao_pagamento": "À vista",
    "valor_total": 99607.22,
    "status": "Cancelado",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #75"
  },
  {
    "id": 76,
    "numero_pedido": "PC0076",
    "data_emissao": "2025-09-19",
    "data_previsao_entrega": "2025-10-19",
    "fornecedor_id": 74,
    "centro_custo": "CC4001",
    "condicao_pagamento": "60 dias",
    "valor_total": 51036.37,
    "status": "Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #76"
  },
  {
    "id": 77,
    "numero_pedido": "PC0077",
    "data_emissao": "2025-11-01",
    "data_previsao_entrega": "2025-11-09",
    "fornecedor_id": 60,
    "centro_custo": "CC4001",
    "condicao_pagamento": "60 dias",
    "valor_total": 22347.28,
    "status": "Cancelado",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #77"
  },
  {
    "id": 78,
    "numero_pedido": "PC0078",
    "data_emissao": "2026-02-11",
    "data_previsao_entrega": "2026-03-05",
    "fornecedor_id": 54,
    "centro_custo": "CC1001",
    "condicao_pagamento": "60 dias",
    "valor_total": 71207.65,
    "status": "Cancelado",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #78"
  },
  {
    "id": 79,
    "numero_pedido": "PC0079",
    "data_emissao": "2025-11-23",
    "data_previsao_entrega": "2025-12-08",
    "fornecedor_id": 52,
    "centro_custo": "CC4001",
    "condicao_pagamento": "45 dias",
    "valor_total": 15259.29,
    "status": "Cancelado",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #79"
  },
  {
    "id": 80,
    "numero_pedido": "PC0080",
    "data_emissao": "2025-12-03",
    "data_previsao_entrega": "2026-01-01",
    "fornecedor_id": 32,
    "centro_custo": "CC1002",
    "condicao_pagamento": "60 dias",
    "valor_total": 133596.55,
    "status": "Aberto",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #80"
  },
  {
    "id": 81,
    "numero_pedido": "PC0081",
    "data_emissao": "2025-10-25",
    "data_previsao_entrega": "2025-11-22",
    "fornecedor_id": 76,
    "centro_custo": "CC3001",
    "condicao_pagamento": "45 dias",
    "valor_total": 58059.9,
    "status": "Parcialmente Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #81"
  },
  {
    "id": 82,
    "numero_pedido": "PC0082",
    "data_emissao": "2025-10-08",
    "data_previsao_entrega": "2025-10-26",
    "fornecedor_id": 63,
    "centro_custo": "CC3001",
    "condicao_pagamento": "45 dias",
    "valor_total": 119799.19,
    "status": "Parcialmente Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #82"
  },
  {
    "id": 83,
    "numero_pedido": "PC0083",
    "data_emissao": "2026-02-28",
    "data_previsao_entrega": "2026-03-10",
    "fornecedor_id": 51,
    "centro_custo": "CC2001",
    "condicao_pagamento": "À vista",
    "valor_total": 115194.48,
    "status": "Cancelado",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #83"
  },
  {
    "id": 84,
    "numero_pedido": "PC0084",
    "data_emissao": "2026-02-18",
    "data_previsao_entrega": "2026-03-05",
    "fornecedor_id": 12,
    "centro_custo": "CC3001",
    "condicao_pagamento": "45 dias",
    "valor_total": 49091.53,
    "status": "Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #84"
  },
  {
    "id": 85,
    "numero_pedido": "PC0085",
    "data_emissao": "2026-02-23",
    "data_previsao_entrega": "2026-03-01",
    "fornecedor_id": 44,
    "centro_custo": "CC4001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 85503.87,
    "status": "Parcialmente Recebido",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #85"
  },
  {
    "id": 86,
    "numero_pedido": "PC0086",
    "data_emissao": "2025-11-02",
    "data_previsao_entrega": "2025-11-11",
    "fornecedor_id": 5,
    "centro_custo": "CC4001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 86214.01,
    "status": "Aberto",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #86"
  },
  {
    "id": 87,
    "numero_pedido": "PC0087",
    "data_emissao": "2025-10-13",
    "data_previsao_entrega": "2025-10-24",
    "fornecedor_id": 90,
    "centro_custo": "CC2001",
    "condicao_pagamento": "60 dias",
    "valor_total": 146176.01,
    "status": "Recebido",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #87"
  },
  {
    "id": 88,
    "numero_pedido": "PC0088",
    "data_emissao": "2025-12-25",
    "data_previsao_entrega": "2026-01-18",
    "fornecedor_id": 84,
    "centro_custo": "CC2001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 106678.76,
    "status": "Parcialmente Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #88"
  },
  {
    "id": 89,
    "numero_pedido": "PC0089",
    "data_emissao": "2025-12-10",
    "data_previsao_entrega": "2026-01-06",
    "fornecedor_id": 55,
    "centro_custo": "CC1002",
    "condicao_pagamento": "30 dias",
    "valor_total": 41820.15,
    "status": "Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #89"
  },
  {
    "id": 90,
    "numero_pedido": "PC0090",
    "data_emissao": "2026-02-15",
    "data_previsao_entrega": "2026-02-25",
    "fornecedor_id": 91,
    "centro_custo": "CC3001",
    "condicao_pagamento": "45 dias",
    "valor_total": 14403.05,
    "status": "Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #90"
  },
  {
    "id": 91,
    "numero_pedido": "PC0091",
    "data_emissao": "2025-09-18",
    "data_previsao_entrega": "2025-10-14",
    "fornecedor_id": 9,
    "centro_custo": "CC4001",
    "condicao_pagamento": "À vista",
    "valor_total": 96006.78,
    "status": "Aberto",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #91"
  },
  {
    "id": 92,
    "numero_pedido": "PC0092",
    "data_emissao": "2025-12-21",
    "data_previsao_entrega": "2025-12-26",
    "fornecedor_id": 14,
    "centro_custo": "CC2001",
    "condicao_pagamento": "À vista",
    "valor_total": 139033.6,
    "status": "Cancelado",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #92"
  },
  {
    "id": 93,
    "numero_pedido": "PC0093",
    "data_emissao": "2025-10-27",
    "data_previsao_entrega": "2025-11-12",
    "fornecedor_id": 71,
    "centro_custo": "CC1001",
    "condicao_pagamento": "30 dias",
    "valor_total": 132723.7,
    "status": "Parcialmente Recebido",
    "prioridade": "Urgente",
    "observacoes": "Pedido gerado automaticamente #93"
  },
  {
    "id": 94,
    "numero_pedido": "PC0094",
    "data_emissao": "2026-01-17",
    "data_previsao_entrega": "2026-01-31",
    "fornecedor_id": 7,
    "centro_custo": "CC3001",
    "condicao_pagamento": "30 dias",
    "valor_total": 113746.24,
    "status": "Parcialmente Recebido",
    "prioridade": "Baixa",
    "observacoes": "Pedido gerado automaticamente #94"
  },
  {
    "id": 95,
    "numero_pedido": "PC0095",
    "data_emissao": "2025-11-16",
    "data_previsao_entrega": "2025-12-03",
    "fornecedor_id": 38,
    "centro_custo": "CC1002",
    "condicao_pagamento": "À vista",
    "valor_total": 89350.43,
    "status": "Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #95"
  },
  {
    "id": 96,
    "numero_pedido": "PC0096",
    "data_emissao": "2025-11-22",
    "data_previsao_entrega": "2025-12-01",
    "fornecedor_id": 21,
    "centro_custo": "CC3001",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 64158.34,
    "status": "Parcialmente Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #96"
  },
  {
    "id": 97,
    "numero_pedido": "PC0097",
    "data_emissao": "2025-10-05",
    "data_previsao_entrega": "2025-11-03",
    "fornecedor_id": 35,
    "centro_custo": "CC1002",
    "condicao_pagamento": "À vista",
    "valor_total": 40008.18,
    "status": "Parcialmente Recebido",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #97"
  },
  {
    "id": 98,
    "numero_pedido": "PC0098",
    "data_emissao": "2025-10-03",
    "data_previsao_entrega": "2025-10-24",
    "fornecedor_id": 15,
    "centro_custo": "CC3001",
    "condicao_pagamento": "À vista",
    "valor_total": 94393.72,
    "status": "Parcialmente Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #98"
  },
  {
    "id": 99,
    "numero_pedido": "PC0099",
    "data_emissao": "2025-11-06",
    "data_previsao_entrega": "2025-12-05",
    "fornecedor_id": 100,
    "centro_custo": "CC1002",
    "condicao_pagamento": "30/60 dias",
    "valor_total": 16990.49,
    "status": "Recebido",
    "prioridade": "Alta",
    "observacoes": "Pedido gerado automaticamente #99"
  },
  {
    "id": 100,
    "numero_pedido": "PC0100",
    "data_emissao": "2025-09-21",
    "data_previsao_entrega": "2025-10-16",
    "fornecedor_id": 9,
    "centro_custo": "CC2001",
    "condicao_pagamento": "À vista",
    "valor_total": 43375.58,
    "status": "Aberto",
    "prioridade": "Média",
    "observacoes": "Pedido gerado automaticamente #100"
  }
];

export interface compras_projetoType {
  id: number | null;
  pedido_compra_id: number | null;
  projeto_id: number | null;
  valor_alocado: number | null;
}

export const compras_projeto: compras_projetoType[] = [
  {
    "id": 1,
    "pedido_compra_id": 7,
    "projeto_id": 19,
    "valor_alocado": 17040.99
  },
  {
    "id": 2,
    "pedido_compra_id": 38,
    "projeto_id": 94,
    "valor_alocado": 6155.83
  },
  {
    "id": 3,
    "pedido_compra_id": 35,
    "projeto_id": 85,
    "valor_alocado": 2834.47
  },
  {
    "id": 4,
    "pedido_compra_id": 79,
    "projeto_id": 29,
    "valor_alocado": 2731.3
  },
  {
    "id": 5,
    "pedido_compra_id": 43,
    "projeto_id": 63,
    "valor_alocado": 8803.58
  },
  {
    "id": 6,
    "pedido_compra_id": 49,
    "projeto_id": 65,
    "valor_alocado": 5043.74
  },
  {
    "id": 7,
    "pedido_compra_id": 93,
    "projeto_id": 82,
    "valor_alocado": 17908.52
  },
  {
    "id": 8,
    "pedido_compra_id": 41,
    "projeto_id": 71,
    "valor_alocado": 10914.42
  },
  {
    "id": 9,
    "pedido_compra_id": 36,
    "projeto_id": 26,
    "valor_alocado": 13637.12
  },
  {
    "id": 10,
    "pedido_compra_id": 21,
    "projeto_id": 61,
    "valor_alocado": 8569.52
  },
  {
    "id": 11,
    "pedido_compra_id": 55,
    "projeto_id": 71,
    "valor_alocado": 14418.67
  },
  {
    "id": 12,
    "pedido_compra_id": 88,
    "projeto_id": 60,
    "valor_alocado": 3212.34
  },
  {
    "id": 13,
    "pedido_compra_id": 54,
    "projeto_id": 6,
    "valor_alocado": 7156.47
  },
  {
    "id": 14,
    "pedido_compra_id": 10,
    "projeto_id": 100,
    "valor_alocado": 742.89
  },
  {
    "id": 15,
    "pedido_compra_id": 34,
    "projeto_id": 82,
    "valor_alocado": 4016.49
  },
  {
    "id": 16,
    "pedido_compra_id": 29,
    "projeto_id": 58,
    "valor_alocado": 15566.58
  },
  {
    "id": 17,
    "pedido_compra_id": 26,
    "projeto_id": 6,
    "valor_alocado": 15673.12
  },
  {
    "id": 18,
    "pedido_compra_id": 18,
    "projeto_id": 22,
    "valor_alocado": 12386.8
  },
  {
    "id": 19,
    "pedido_compra_id": 75,
    "projeto_id": 50,
    "valor_alocado": 13938.93
  },
  {
    "id": 20,
    "pedido_compra_id": 62,
    "projeto_id": 42,
    "valor_alocado": 16176.5
  },
  {
    "id": 21,
    "pedido_compra_id": 13,
    "projeto_id": 79,
    "valor_alocado": 1248.65
  },
  {
    "id": 22,
    "pedido_compra_id": 94,
    "projeto_id": 61,
    "valor_alocado": 17696.42
  },
  {
    "id": 23,
    "pedido_compra_id": 55,
    "projeto_id": 12,
    "valor_alocado": 18717.62
  },
  {
    "id": 24,
    "pedido_compra_id": 11,
    "projeto_id": 6,
    "valor_alocado": 5456.23
  },
  {
    "id": 25,
    "pedido_compra_id": 11,
    "projeto_id": 25,
    "valor_alocado": 12398.3
  },
  {
    "id": 26,
    "pedido_compra_id": 44,
    "projeto_id": 32,
    "valor_alocado": 19194.18
  },
  {
    "id": 27,
    "pedido_compra_id": 35,
    "projeto_id": 15,
    "valor_alocado": 13037.62
  },
  {
    "id": 28,
    "pedido_compra_id": 17,
    "projeto_id": 98,
    "valor_alocado": 14200.34
  },
  {
    "id": 29,
    "pedido_compra_id": 13,
    "projeto_id": 88,
    "valor_alocado": 2683.6
  },
  {
    "id": 30,
    "pedido_compra_id": 35,
    "projeto_id": 49,
    "valor_alocado": 10166.77
  },
  {
    "id": 31,
    "pedido_compra_id": 76,
    "projeto_id": 90,
    "valor_alocado": 9832.86
  },
  {
    "id": 32,
    "pedido_compra_id": 69,
    "projeto_id": 11,
    "valor_alocado": 19381.8
  },
  {
    "id": 33,
    "pedido_compra_id": 6,
    "projeto_id": 28,
    "valor_alocado": 3972.83
  },
  {
    "id": 34,
    "pedido_compra_id": 1,
    "projeto_id": 61,
    "valor_alocado": 10831.18
  },
  {
    "id": 35,
    "pedido_compra_id": 88,
    "projeto_id": 11,
    "valor_alocado": 7566.05
  },
  {
    "id": 36,
    "pedido_compra_id": 17,
    "projeto_id": 100,
    "valor_alocado": 12858
  },
  {
    "id": 37,
    "pedido_compra_id": 35,
    "projeto_id": 66,
    "valor_alocado": 1345.65
  },
  {
    "id": 38,
    "pedido_compra_id": 62,
    "projeto_id": 9,
    "valor_alocado": 2165.51
  },
  {
    "id": 39,
    "pedido_compra_id": 59,
    "projeto_id": 27,
    "valor_alocado": 7801.11
  },
  {
    "id": 40,
    "pedido_compra_id": 89,
    "projeto_id": 12,
    "valor_alocado": 11953.32
  },
  {
    "id": 41,
    "pedido_compra_id": 50,
    "projeto_id": 75,
    "valor_alocado": 12208.42
  },
  {
    "id": 42,
    "pedido_compra_id": 92,
    "projeto_id": 83,
    "valor_alocado": 10549.68
  },
  {
    "id": 43,
    "pedido_compra_id": 28,
    "projeto_id": 39,
    "valor_alocado": 19046.85
  },
  {
    "id": 44,
    "pedido_compra_id": 80,
    "projeto_id": 46,
    "valor_alocado": 7363.84
  },
  {
    "id": 45,
    "pedido_compra_id": 90,
    "projeto_id": 14,
    "valor_alocado": 12444.06
  },
  {
    "id": 46,
    "pedido_compra_id": 52,
    "projeto_id": 79,
    "valor_alocado": 7371.82
  },
  {
    "id": 47,
    "pedido_compra_id": 86,
    "projeto_id": 9,
    "valor_alocado": 8246.2
  },
  {
    "id": 48,
    "pedido_compra_id": 25,
    "projeto_id": 50,
    "valor_alocado": 18618.06
  },
  {
    "id": 49,
    "pedido_compra_id": 43,
    "projeto_id": 11,
    "valor_alocado": 3153.8
  },
  {
    "id": 50,
    "pedido_compra_id": 16,
    "projeto_id": 2,
    "valor_alocado": 17200.8
  },
  {
    "id": 51,
    "pedido_compra_id": 27,
    "projeto_id": 45,
    "valor_alocado": 3808.4
  },
  {
    "id": 52,
    "pedido_compra_id": 21,
    "projeto_id": 91,
    "valor_alocado": 16696.04
  },
  {
    "id": 53,
    "pedido_compra_id": 31,
    "projeto_id": 32,
    "valor_alocado": 9135.08
  },
  {
    "id": 54,
    "pedido_compra_id": 69,
    "projeto_id": 73,
    "valor_alocado": 12391.57
  },
  {
    "id": 55,
    "pedido_compra_id": 12,
    "projeto_id": 52,
    "valor_alocado": 19107.83
  },
  {
    "id": 56,
    "pedido_compra_id": 97,
    "projeto_id": 67,
    "valor_alocado": 6176.38
  },
  {
    "id": 57,
    "pedido_compra_id": 25,
    "projeto_id": 98,
    "valor_alocado": 14069.84
  },
  {
    "id": 58,
    "pedido_compra_id": 51,
    "projeto_id": 77,
    "valor_alocado": 14851.26
  },
  {
    "id": 59,
    "pedido_compra_id": 18,
    "projeto_id": 26,
    "valor_alocado": 12006.27
  },
  {
    "id": 60,
    "pedido_compra_id": 41,
    "projeto_id": 37,
    "valor_alocado": 17492.96
  },
  {
    "id": 61,
    "pedido_compra_id": 64,
    "projeto_id": 14,
    "valor_alocado": 18331.86
  },
  {
    "id": 62,
    "pedido_compra_id": 25,
    "projeto_id": 80,
    "valor_alocado": 2616.63
  },
  {
    "id": 63,
    "pedido_compra_id": 100,
    "projeto_id": 64,
    "valor_alocado": 5084.44
  },
  {
    "id": 64,
    "pedido_compra_id": 27,
    "projeto_id": 57,
    "valor_alocado": 1423.06
  },
  {
    "id": 65,
    "pedido_compra_id": 73,
    "projeto_id": 66,
    "valor_alocado": 17698.8
  },
  {
    "id": 66,
    "pedido_compra_id": 60,
    "projeto_id": 25,
    "valor_alocado": 16539.36
  },
  {
    "id": 67,
    "pedido_compra_id": 4,
    "projeto_id": 87,
    "valor_alocado": 19705.22
  },
  {
    "id": 68,
    "pedido_compra_id": 16,
    "projeto_id": 54,
    "valor_alocado": 3790.51
  },
  {
    "id": 69,
    "pedido_compra_id": 60,
    "projeto_id": 84,
    "valor_alocado": 11530.63
  },
  {
    "id": 70,
    "pedido_compra_id": 94,
    "projeto_id": 64,
    "valor_alocado": 4169.25
  },
  {
    "id": 71,
    "pedido_compra_id": 93,
    "projeto_id": 31,
    "valor_alocado": 10976.04
  },
  {
    "id": 72,
    "pedido_compra_id": 18,
    "projeto_id": 95,
    "valor_alocado": 13430.11
  },
  {
    "id": 73,
    "pedido_compra_id": 9,
    "projeto_id": 23,
    "valor_alocado": 14239.45
  },
  {
    "id": 74,
    "pedido_compra_id": 74,
    "projeto_id": 58,
    "valor_alocado": 12970.79
  },
  {
    "id": 75,
    "pedido_compra_id": 20,
    "projeto_id": 27,
    "valor_alocado": 10648.75
  },
  {
    "id": 76,
    "pedido_compra_id": 54,
    "projeto_id": 82,
    "valor_alocado": 16474.98
  },
  {
    "id": 77,
    "pedido_compra_id": 4,
    "projeto_id": 90,
    "valor_alocado": 11013.91
  },
  {
    "id": 78,
    "pedido_compra_id": 40,
    "projeto_id": 11,
    "valor_alocado": 16184.49
  },
  {
    "id": 79,
    "pedido_compra_id": 29,
    "projeto_id": 12,
    "valor_alocado": 14274.59
  },
  {
    "id": 80,
    "pedido_compra_id": 89,
    "projeto_id": 66,
    "valor_alocado": 10178.66
  },
  {
    "id": 81,
    "pedido_compra_id": 48,
    "projeto_id": 33,
    "valor_alocado": 9229.91
  },
  {
    "id": 82,
    "pedido_compra_id": 89,
    "projeto_id": 21,
    "valor_alocado": 16788.49
  },
  {
    "id": 83,
    "pedido_compra_id": 82,
    "projeto_id": 25,
    "valor_alocado": 16685.98
  },
  {
    "id": 84,
    "pedido_compra_id": 38,
    "projeto_id": 71,
    "valor_alocado": 18462.03
  },
  {
    "id": 85,
    "pedido_compra_id": 29,
    "projeto_id": 41,
    "valor_alocado": 8066.85
  },
  {
    "id": 86,
    "pedido_compra_id": 98,
    "projeto_id": 48,
    "valor_alocado": 19678.82
  },
  {
    "id": 87,
    "pedido_compra_id": 3,
    "projeto_id": 69,
    "valor_alocado": 8381.94
  },
  {
    "id": 88,
    "pedido_compra_id": 4,
    "projeto_id": 13,
    "valor_alocado": 587.35
  },
  {
    "id": 89,
    "pedido_compra_id": 52,
    "projeto_id": 55,
    "valor_alocado": 16459.66
  },
  {
    "id": 90,
    "pedido_compra_id": 85,
    "projeto_id": 62,
    "valor_alocado": 17738.92
  },
  {
    "id": 91,
    "pedido_compra_id": 67,
    "projeto_id": 98,
    "valor_alocado": 9157.72
  },
  {
    "id": 92,
    "pedido_compra_id": 94,
    "projeto_id": 19,
    "valor_alocado": 5273.94
  },
  {
    "id": 93,
    "pedido_compra_id": 69,
    "projeto_id": 31,
    "valor_alocado": 12720.47
  },
  {
    "id": 94,
    "pedido_compra_id": 8,
    "projeto_id": 47,
    "valor_alocado": 15618.39
  },
  {
    "id": 95,
    "pedido_compra_id": 25,
    "projeto_id": 16,
    "valor_alocado": 5962.05
  },
  {
    "id": 96,
    "pedido_compra_id": 36,
    "projeto_id": 15,
    "valor_alocado": 8488.07
  },
  {
    "id": 97,
    "pedido_compra_id": 6,
    "projeto_id": 43,
    "valor_alocado": 11302.06
  },
  {
    "id": 98,
    "pedido_compra_id": 42,
    "projeto_id": 35,
    "valor_alocado": 19115.74
  },
  {
    "id": 99,
    "pedido_compra_id": 36,
    "projeto_id": 46,
    "valor_alocado": 2218.95
  },
  {
    "id": 100,
    "pedido_compra_id": 33,
    "projeto_id": 37,
    "valor_alocado": 8533.74
  }
];

export interface empenho_materiaisType {
  id: number | null;
  material_id: number | null;
  projeto_id: number | null;
  quantidade_empenhada: number | null;
  data_empenho: string | null;
}

export const empenho_materiais: empenho_materiaisType[] = [
  {
    "id": 1,
    "material_id": 100,
    "projeto_id": 28,
    "quantidade_empenhada": 34,
    "data_empenho": "2026-02-13"
  },
  {
    "id": 2,
    "material_id": 74,
    "projeto_id": 41,
    "quantidade_empenhada": 7,
    "data_empenho": "2026-02-04"
  },
  {
    "id": 3,
    "material_id": 77,
    "projeto_id": 41,
    "quantidade_empenhada": 2,
    "data_empenho": "2026-01-13"
  },
  {
    "id": 4,
    "material_id": 68,
    "projeto_id": 78,
    "quantidade_empenhada": 26,
    "data_empenho": "2026-01-17"
  },
  {
    "id": 5,
    "material_id": 81,
    "projeto_id": 24,
    "quantidade_empenhada": 12,
    "data_empenho": "2026-01-26"
  },
  {
    "id": 6,
    "material_id": 10,
    "projeto_id": 28,
    "quantidade_empenhada": 41,
    "data_empenho": "2026-02-08"
  },
  {
    "id": 7,
    "material_id": 78,
    "projeto_id": 65,
    "quantidade_empenhada": 42,
    "data_empenho": "2025-12-04"
  },
  {
    "id": 8,
    "material_id": 98,
    "projeto_id": 30,
    "quantidade_empenhada": 34,
    "data_empenho": "2026-01-08"
  },
  {
    "id": 9,
    "material_id": 83,
    "projeto_id": 12,
    "quantidade_empenhada": 48,
    "data_empenho": "2025-11-20"
  },
  {
    "id": 10,
    "material_id": 15,
    "projeto_id": 28,
    "quantidade_empenhada": 30,
    "data_empenho": "2026-01-18"
  },
  {
    "id": 11,
    "material_id": 86,
    "projeto_id": 64,
    "quantidade_empenhada": 40,
    "data_empenho": "2025-12-30"
  },
  {
    "id": 12,
    "material_id": 41,
    "projeto_id": 38,
    "quantidade_empenhada": 43,
    "data_empenho": "2026-01-12"
  },
  {
    "id": 13,
    "material_id": 56,
    "projeto_id": 100,
    "quantidade_empenhada": 37,
    "data_empenho": "2025-12-10"
  },
  {
    "id": 14,
    "material_id": 17,
    "projeto_id": 59,
    "quantidade_empenhada": 41,
    "data_empenho": "2026-02-09"
  },
  {
    "id": 15,
    "material_id": 76,
    "projeto_id": 27,
    "quantidade_empenhada": 30,
    "data_empenho": "2025-11-09"
  },
  {
    "id": 16,
    "material_id": 2,
    "projeto_id": 86,
    "quantidade_empenhada": 33,
    "data_empenho": "2026-02-07"
  },
  {
    "id": 17,
    "material_id": 62,
    "projeto_id": 88,
    "quantidade_empenhada": 44,
    "data_empenho": "2025-11-10"
  },
  {
    "id": 18,
    "material_id": 61,
    "projeto_id": 82,
    "quantidade_empenhada": 46,
    "data_empenho": "2025-12-14"
  },
  {
    "id": 19,
    "material_id": 17,
    "projeto_id": 83,
    "quantidade_empenhada": 41,
    "data_empenho": "2025-12-06"
  },
  {
    "id": 20,
    "material_id": 7,
    "projeto_id": 24,
    "quantidade_empenhada": 29,
    "data_empenho": "2025-12-17"
  },
  {
    "id": 21,
    "material_id": 54,
    "projeto_id": 98,
    "quantidade_empenhada": 39,
    "data_empenho": "2025-11-13"
  },
  {
    "id": 22,
    "material_id": 11,
    "projeto_id": 3,
    "quantidade_empenhada": 48,
    "data_empenho": "2026-01-15"
  },
  {
    "id": 23,
    "material_id": 7,
    "projeto_id": 23,
    "quantidade_empenhada": 47,
    "data_empenho": "2026-02-09"
  },
  {
    "id": 24,
    "material_id": 38,
    "projeto_id": 88,
    "quantidade_empenhada": 34,
    "data_empenho": "2026-02-07"
  },
  {
    "id": 25,
    "material_id": 14,
    "projeto_id": 80,
    "quantidade_empenhada": 14,
    "data_empenho": "2025-12-18"
  },
  {
    "id": 26,
    "material_id": 23,
    "projeto_id": 13,
    "quantidade_empenhada": 24,
    "data_empenho": "2025-11-30"
  },
  {
    "id": 27,
    "material_id": 32,
    "projeto_id": 14,
    "quantidade_empenhada": 37,
    "data_empenho": "2026-01-14"
  },
  {
    "id": 28,
    "material_id": 59,
    "projeto_id": 22,
    "quantidade_empenhada": 19,
    "data_empenho": "2025-12-25"
  },
  {
    "id": 29,
    "material_id": 29,
    "projeto_id": 32,
    "quantidade_empenhada": 19,
    "data_empenho": "2026-02-24"
  },
  {
    "id": 30,
    "material_id": 80,
    "projeto_id": 88,
    "quantidade_empenhada": 1,
    "data_empenho": "2026-01-28"
  },
  {
    "id": 31,
    "material_id": 88,
    "projeto_id": 100,
    "quantidade_empenhada": 35,
    "data_empenho": "2026-02-05"
  },
  {
    "id": 32,
    "material_id": 20,
    "projeto_id": 41,
    "quantidade_empenhada": 24,
    "data_empenho": "2026-01-08"
  },
  {
    "id": 33,
    "material_id": 78,
    "projeto_id": 39,
    "quantidade_empenhada": 35,
    "data_empenho": "2025-11-14"
  },
  {
    "id": 34,
    "material_id": 12,
    "projeto_id": 92,
    "quantidade_empenhada": 27,
    "data_empenho": "2025-12-21"
  },
  {
    "id": 35,
    "material_id": 82,
    "projeto_id": 83,
    "quantidade_empenhada": 9,
    "data_empenho": "2026-01-09"
  },
  {
    "id": 36,
    "material_id": 28,
    "projeto_id": 12,
    "quantidade_empenhada": 3,
    "data_empenho": "2026-01-19"
  },
  {
    "id": 37,
    "material_id": 35,
    "projeto_id": 72,
    "quantidade_empenhada": 42,
    "data_empenho": "2026-02-21"
  },
  {
    "id": 38,
    "material_id": 53,
    "projeto_id": 90,
    "quantidade_empenhada": 44,
    "data_empenho": "2026-01-23"
  },
  {
    "id": 39,
    "material_id": 46,
    "projeto_id": 24,
    "quantidade_empenhada": 5,
    "data_empenho": "2026-01-23"
  },
  {
    "id": 40,
    "material_id": 65,
    "projeto_id": 28,
    "quantidade_empenhada": 41,
    "data_empenho": "2026-02-12"
  },
  {
    "id": 41,
    "material_id": 8,
    "projeto_id": 81,
    "quantidade_empenhada": 23,
    "data_empenho": "2026-01-29"
  },
  {
    "id": 42,
    "material_id": 42,
    "projeto_id": 75,
    "quantidade_empenhada": 2,
    "data_empenho": "2026-02-12"
  },
  {
    "id": 43,
    "material_id": 26,
    "projeto_id": 69,
    "quantidade_empenhada": 20,
    "data_empenho": "2025-12-23"
  },
  {
    "id": 44,
    "material_id": 49,
    "projeto_id": 45,
    "quantidade_empenhada": 45,
    "data_empenho": "2025-12-25"
  },
  {
    "id": 45,
    "material_id": 32,
    "projeto_id": 97,
    "quantidade_empenhada": 32,
    "data_empenho": "2026-03-06"
  },
  {
    "id": 46,
    "material_id": 18,
    "projeto_id": 11,
    "quantidade_empenhada": 29,
    "data_empenho": "2026-01-21"
  },
  {
    "id": 47,
    "material_id": 53,
    "projeto_id": 41,
    "quantidade_empenhada": 35,
    "data_empenho": "2025-12-13"
  },
  {
    "id": 48,
    "material_id": 97,
    "projeto_id": 59,
    "quantidade_empenhada": 44,
    "data_empenho": "2026-02-25"
  },
  {
    "id": 49,
    "material_id": 95,
    "projeto_id": 98,
    "quantidade_empenhada": 33,
    "data_empenho": "2025-11-25"
  },
  {
    "id": 50,
    "material_id": 32,
    "projeto_id": 48,
    "quantidade_empenhada": 33,
    "data_empenho": "2026-01-29"
  },
  {
    "id": 51,
    "material_id": 64,
    "projeto_id": 26,
    "quantidade_empenhada": 25,
    "data_empenho": "2026-01-24"
  },
  {
    "id": 52,
    "material_id": 55,
    "projeto_id": 41,
    "quantidade_empenhada": 17,
    "data_empenho": "2026-02-07"
  },
  {
    "id": 53,
    "material_id": 11,
    "projeto_id": 77,
    "quantidade_empenhada": 15,
    "data_empenho": "2025-11-13"
  },
  {
    "id": 54,
    "material_id": 16,
    "projeto_id": 52,
    "quantidade_empenhada": 8,
    "data_empenho": "2026-02-17"
  },
  {
    "id": 55,
    "material_id": 4,
    "projeto_id": 17,
    "quantidade_empenhada": 48,
    "data_empenho": "2025-12-24"
  },
  {
    "id": 56,
    "material_id": 48,
    "projeto_id": 5,
    "quantidade_empenhada": 44,
    "data_empenho": "2025-12-14"
  },
  {
    "id": 57,
    "material_id": 19,
    "projeto_id": 92,
    "quantidade_empenhada": 11,
    "data_empenho": "2026-03-04"
  },
  {
    "id": 58,
    "material_id": 18,
    "projeto_id": 17,
    "quantidade_empenhada": 9,
    "data_empenho": "2026-01-25"
  },
  {
    "id": 59,
    "material_id": 35,
    "projeto_id": 1,
    "quantidade_empenhada": 35,
    "data_empenho": "2026-02-11"
  },
  {
    "id": 60,
    "material_id": 21,
    "projeto_id": 12,
    "quantidade_empenhada": 30,
    "data_empenho": "2026-01-04"
  },
  {
    "id": 61,
    "material_id": 31,
    "projeto_id": 21,
    "quantidade_empenhada": 23,
    "data_empenho": "2026-02-15"
  },
  {
    "id": 62,
    "material_id": 80,
    "projeto_id": 81,
    "quantidade_empenhada": 21,
    "data_empenho": "2026-01-18"
  },
  {
    "id": 63,
    "material_id": 26,
    "projeto_id": 26,
    "quantidade_empenhada": 50,
    "data_empenho": "2026-02-28"
  },
  {
    "id": 64,
    "material_id": 41,
    "projeto_id": 58,
    "quantidade_empenhada": 6,
    "data_empenho": "2026-01-24"
  },
  {
    "id": 65,
    "material_id": 55,
    "projeto_id": 74,
    "quantidade_empenhada": 20,
    "data_empenho": "2025-11-14"
  },
  {
    "id": 66,
    "material_id": 4,
    "projeto_id": 23,
    "quantidade_empenhada": 10,
    "data_empenho": "2025-12-19"
  },
  {
    "id": 67,
    "material_id": 15,
    "projeto_id": 73,
    "quantidade_empenhada": 13,
    "data_empenho": "2025-12-20"
  },
  {
    "id": 68,
    "material_id": 83,
    "projeto_id": 45,
    "quantidade_empenhada": 44,
    "data_empenho": "2026-01-13"
  },
  {
    "id": 69,
    "material_id": 30,
    "projeto_id": 74,
    "quantidade_empenhada": 23,
    "data_empenho": "2026-02-08"
  },
  {
    "id": 70,
    "material_id": 90,
    "projeto_id": 38,
    "quantidade_empenhada": 23,
    "data_empenho": "2026-02-16"
  },
  {
    "id": 71,
    "material_id": 71,
    "projeto_id": 17,
    "quantidade_empenhada": 44,
    "data_empenho": "2026-02-12"
  },
  {
    "id": 72,
    "material_id": 80,
    "projeto_id": 57,
    "quantidade_empenhada": 50,
    "data_empenho": "2025-11-21"
  },
  {
    "id": 73,
    "material_id": 28,
    "projeto_id": 41,
    "quantidade_empenhada": 35,
    "data_empenho": "2026-01-05"
  },
  {
    "id": 74,
    "material_id": 95,
    "projeto_id": 28,
    "quantidade_empenhada": 31,
    "data_empenho": "2026-02-10"
  },
  {
    "id": 75,
    "material_id": 62,
    "projeto_id": 92,
    "quantidade_empenhada": 18,
    "data_empenho": "2026-02-20"
  },
  {
    "id": 76,
    "material_id": 23,
    "projeto_id": 31,
    "quantidade_empenhada": 27,
    "data_empenho": "2025-11-29"
  },
  {
    "id": 77,
    "material_id": 52,
    "projeto_id": 75,
    "quantidade_empenhada": 13,
    "data_empenho": "2026-01-11"
  },
  {
    "id": 78,
    "material_id": 57,
    "projeto_id": 56,
    "quantidade_empenhada": 33,
    "data_empenho": "2026-02-08"
  },
  {
    "id": 79,
    "material_id": 87,
    "projeto_id": 18,
    "quantidade_empenhada": 6,
    "data_empenho": "2025-12-25"
  },
  {
    "id": 80,
    "material_id": 15,
    "projeto_id": 88,
    "quantidade_empenhada": 49,
    "data_empenho": "2026-01-13"
  },
  {
    "id": 81,
    "material_id": 33,
    "projeto_id": 8,
    "quantidade_empenhada": 10,
    "data_empenho": "2025-12-04"
  },
  {
    "id": 82,
    "material_id": 33,
    "projeto_id": 88,
    "quantidade_empenhada": 40,
    "data_empenho": "2026-02-08"
  },
  {
    "id": 83,
    "material_id": 79,
    "projeto_id": 8,
    "quantidade_empenhada": 19,
    "data_empenho": "2025-11-25"
  },
  {
    "id": 84,
    "material_id": 5,
    "projeto_id": 74,
    "quantidade_empenhada": 27,
    "data_empenho": "2026-01-02"
  },
  {
    "id": 85,
    "material_id": 49,
    "projeto_id": 32,
    "quantidade_empenhada": 37,
    "data_empenho": "2026-01-01"
  },
  {
    "id": 86,
    "material_id": 16,
    "projeto_id": 93,
    "quantidade_empenhada": 39,
    "data_empenho": "2026-02-19"
  },
  {
    "id": 87,
    "material_id": 17,
    "projeto_id": 36,
    "quantidade_empenhada": 15,
    "data_empenho": "2026-01-09"
  },
  {
    "id": 88,
    "material_id": 14,
    "projeto_id": 99,
    "quantidade_empenhada": 5,
    "data_empenho": "2026-02-05"
  },
  {
    "id": 89,
    "material_id": 3,
    "projeto_id": 55,
    "quantidade_empenhada": 35,
    "data_empenho": "2025-11-29"
  },
  {
    "id": 90,
    "material_id": 15,
    "projeto_id": 26,
    "quantidade_empenhada": 40,
    "data_empenho": "2026-02-21"
  },
  {
    "id": 91,
    "material_id": 9,
    "projeto_id": 97,
    "quantidade_empenhada": 47,
    "data_empenho": "2026-02-07"
  },
  {
    "id": 92,
    "material_id": 70,
    "projeto_id": 39,
    "quantidade_empenhada": 44,
    "data_empenho": "2025-12-29"
  },
  {
    "id": 93,
    "material_id": 32,
    "projeto_id": 92,
    "quantidade_empenhada": 41,
    "data_empenho": "2026-01-08"
  },
  {
    "id": 94,
    "material_id": 14,
    "projeto_id": 38,
    "quantidade_empenhada": 47,
    "data_empenho": "2025-12-09"
  },
  {
    "id": 95,
    "material_id": 9,
    "projeto_id": 29,
    "quantidade_empenhada": 16,
    "data_empenho": "2026-01-21"
  },
  {
    "id": 96,
    "material_id": 79,
    "projeto_id": 81,
    "quantidade_empenhada": 12,
    "data_empenho": "2025-11-30"
  },
  {
    "id": 97,
    "material_id": 74,
    "projeto_id": 9,
    "quantidade_empenhada": 47,
    "data_empenho": "2026-02-07"
  },
  {
    "id": 98,
    "material_id": 14,
    "projeto_id": 6,
    "quantidade_empenhada": 29,
    "data_empenho": "2025-12-09"
  },
  {
    "id": 99,
    "material_id": 1,
    "projeto_id": 57,
    "quantidade_empenhada": 44,
    "data_empenho": "2026-02-20"
  },
  {
    "id": 100,
    "material_id": 40,
    "projeto_id": 26,
    "quantidade_empenhada": 13,
    "data_empenho": "2025-12-02"
  }
];

export interface estoque_materiais_projetoType {
  id: number | null;
  material_id: number | null;
  projeto_id: number | null;
  quantidade: number | null;
  localizacao: string | null;
}

export const estoque_materiais_projeto: estoque_materiais_projetoType[] = [
  {
    "id": 1,
    "material_id": 7,
    "projeto_id": 61,
    "quantidade": 132,
    "localizacao": "Lab B"
  },
  {
    "id": 2,
    "material_id": 10,
    "projeto_id": 15,
    "quantidade": 110,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 3,
    "material_id": 65,
    "projeto_id": 98,
    "quantidade": 98,
    "localizacao": "Depósito"
  },
  {
    "id": 4,
    "material_id": 83,
    "projeto_id": 16,
    "quantidade": 90,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 5,
    "material_id": 2,
    "projeto_id": 75,
    "quantidade": 78,
    "localizacao": "Lab A"
  },
  {
    "id": 6,
    "material_id": 11,
    "projeto_id": 10,
    "quantidade": 77,
    "localizacao": "Lab B"
  },
  {
    "id": 7,
    "material_id": 99,
    "projeto_id": 14,
    "quantidade": 90,
    "localizacao": "Lab B"
  },
  {
    "id": 8,
    "material_id": 79,
    "projeto_id": 22,
    "quantidade": 199,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 9,
    "material_id": 68,
    "projeto_id": 23,
    "quantidade": 125,
    "localizacao": "Depósito"
  },
  {
    "id": 10,
    "material_id": 86,
    "projeto_id": 24,
    "quantidade": 146,
    "localizacao": "Lab A"
  },
  {
    "id": 11,
    "material_id": 94,
    "projeto_id": 68,
    "quantidade": 42,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 12,
    "material_id": 4,
    "projeto_id": 95,
    "quantidade": 111,
    "localizacao": "Depósito"
  },
  {
    "id": 13,
    "material_id": 77,
    "projeto_id": 38,
    "quantidade": 31,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 14,
    "material_id": 23,
    "projeto_id": 16,
    "quantidade": 113,
    "localizacao": "Depósito"
  },
  {
    "id": 15,
    "material_id": 42,
    "projeto_id": 70,
    "quantidade": 93,
    "localizacao": "Lab B"
  },
  {
    "id": 16,
    "material_id": 99,
    "projeto_id": 69,
    "quantidade": 36,
    "localizacao": "Lab A"
  },
  {
    "id": 17,
    "material_id": 68,
    "projeto_id": 21,
    "quantidade": 123,
    "localizacao": "Depósito"
  },
  {
    "id": 18,
    "material_id": 52,
    "projeto_id": 27,
    "quantidade": 54,
    "localizacao": "Depósito"
  },
  {
    "id": 19,
    "material_id": 50,
    "projeto_id": 10,
    "quantidade": 1,
    "localizacao": "Lab A"
  },
  {
    "id": 20,
    "material_id": 89,
    "projeto_id": 97,
    "quantidade": 187,
    "localizacao": "Lab A"
  },
  {
    "id": 21,
    "material_id": 20,
    "projeto_id": 46,
    "quantidade": 129,
    "localizacao": "Lab B"
  },
  {
    "id": 22,
    "material_id": 83,
    "projeto_id": 36,
    "quantidade": 39,
    "localizacao": "Lab B"
  },
  {
    "id": 23,
    "material_id": 17,
    "projeto_id": 81,
    "quantidade": 16,
    "localizacao": "Lab B"
  },
  {
    "id": 24,
    "material_id": 38,
    "projeto_id": 63,
    "quantidade": 15,
    "localizacao": "Depósito"
  },
  {
    "id": 25,
    "material_id": 10,
    "projeto_id": 52,
    "quantidade": 117,
    "localizacao": "Lab B"
  },
  {
    "id": 26,
    "material_id": 75,
    "projeto_id": 8,
    "quantidade": 4,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 27,
    "material_id": 35,
    "projeto_id": 63,
    "quantidade": 15,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 28,
    "material_id": 48,
    "projeto_id": 1,
    "quantidade": 140,
    "localizacao": "Lab B"
  },
  {
    "id": 29,
    "material_id": 98,
    "projeto_id": 6,
    "quantidade": 81,
    "localizacao": "Depósito"
  },
  {
    "id": 30,
    "material_id": 74,
    "projeto_id": 25,
    "quantidade": 151,
    "localizacao": "Depósito"
  },
  {
    "id": 31,
    "material_id": 98,
    "projeto_id": 52,
    "quantidade": 155,
    "localizacao": "Depósito"
  },
  {
    "id": 32,
    "material_id": 55,
    "projeto_id": 61,
    "quantidade": 78,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 33,
    "material_id": 88,
    "projeto_id": 56,
    "quantidade": 154,
    "localizacao": "Lab A"
  },
  {
    "id": 34,
    "material_id": 76,
    "projeto_id": 30,
    "quantidade": 40,
    "localizacao": "Lab B"
  },
  {
    "id": 35,
    "material_id": 92,
    "projeto_id": 71,
    "quantidade": 123,
    "localizacao": "Lab B"
  },
  {
    "id": 36,
    "material_id": 17,
    "projeto_id": 41,
    "quantidade": 108,
    "localizacao": "Lab A"
  },
  {
    "id": 37,
    "material_id": 89,
    "projeto_id": 11,
    "quantidade": 145,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 38,
    "material_id": 68,
    "projeto_id": 25,
    "quantidade": 129,
    "localizacao": "Lab A"
  },
  {
    "id": 39,
    "material_id": 49,
    "projeto_id": 23,
    "quantidade": 10,
    "localizacao": "Lab B"
  },
  {
    "id": 40,
    "material_id": 42,
    "projeto_id": 86,
    "quantidade": 188,
    "localizacao": "Lab A"
  },
  {
    "id": 41,
    "material_id": 89,
    "projeto_id": 99,
    "quantidade": 34,
    "localizacao": "Depósito"
  },
  {
    "id": 42,
    "material_id": 6,
    "projeto_id": 96,
    "quantidade": 3,
    "localizacao": "Depósito"
  },
  {
    "id": 43,
    "material_id": 39,
    "projeto_id": 80,
    "quantidade": 151,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 44,
    "material_id": 2,
    "projeto_id": 70,
    "quantidade": 9,
    "localizacao": "Lab B"
  },
  {
    "id": 45,
    "material_id": 95,
    "projeto_id": 6,
    "quantidade": 134,
    "localizacao": "Lab A"
  },
  {
    "id": 46,
    "material_id": 7,
    "projeto_id": 95,
    "quantidade": 108,
    "localizacao": "Lab A"
  },
  {
    "id": 47,
    "material_id": 60,
    "projeto_id": 9,
    "quantidade": 194,
    "localizacao": "Depósito"
  },
  {
    "id": 48,
    "material_id": 73,
    "projeto_id": 54,
    "quantidade": 41,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 49,
    "material_id": 90,
    "projeto_id": 21,
    "quantidade": 60,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 50,
    "material_id": 67,
    "projeto_id": 50,
    "quantidade": 6,
    "localizacao": "Lab A"
  },
  {
    "id": 51,
    "material_id": 54,
    "projeto_id": 51,
    "quantidade": 91,
    "localizacao": "Lab B"
  },
  {
    "id": 52,
    "material_id": 90,
    "projeto_id": 70,
    "quantidade": 119,
    "localizacao": "Lab A"
  },
  {
    "id": 53,
    "material_id": 77,
    "projeto_id": 34,
    "quantidade": 175,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 54,
    "material_id": 62,
    "projeto_id": 57,
    "quantidade": 107,
    "localizacao": "Lab A"
  },
  {
    "id": 55,
    "material_id": 92,
    "projeto_id": 38,
    "quantidade": 18,
    "localizacao": "Lab B"
  },
  {
    "id": 56,
    "material_id": 19,
    "projeto_id": 89,
    "quantidade": 182,
    "localizacao": "Depósito"
  },
  {
    "id": 57,
    "material_id": 64,
    "projeto_id": 13,
    "quantidade": 45,
    "localizacao": "Lab A"
  },
  {
    "id": 58,
    "material_id": 31,
    "projeto_id": 24,
    "quantidade": 45,
    "localizacao": "Lab B"
  },
  {
    "id": 59,
    "material_id": 65,
    "projeto_id": 51,
    "quantidade": 149,
    "localizacao": "Depósito"
  },
  {
    "id": 60,
    "material_id": 7,
    "projeto_id": 8,
    "quantidade": 111,
    "localizacao": "Depósito"
  },
  {
    "id": 61,
    "material_id": 91,
    "projeto_id": 48,
    "quantidade": 166,
    "localizacao": "Lab B"
  },
  {
    "id": 62,
    "material_id": 93,
    "projeto_id": 62,
    "quantidade": 125,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 63,
    "material_id": 49,
    "projeto_id": 97,
    "quantidade": 62,
    "localizacao": "Lab B"
  },
  {
    "id": 64,
    "material_id": 24,
    "projeto_id": 40,
    "quantidade": 156,
    "localizacao": "Depósito"
  },
  {
    "id": 65,
    "material_id": 22,
    "projeto_id": 29,
    "quantidade": 173,
    "localizacao": "Lab B"
  },
  {
    "id": 66,
    "material_id": 54,
    "projeto_id": 37,
    "quantidade": 145,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 67,
    "material_id": 22,
    "projeto_id": 73,
    "quantidade": 131,
    "localizacao": "Lab B"
  },
  {
    "id": 68,
    "material_id": 57,
    "projeto_id": 66,
    "quantidade": 121,
    "localizacao": "Lab B"
  },
  {
    "id": 69,
    "material_id": 86,
    "projeto_id": 61,
    "quantidade": 184,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 70,
    "material_id": 5,
    "projeto_id": 62,
    "quantidade": 54,
    "localizacao": "Depósito"
  },
  {
    "id": 71,
    "material_id": 91,
    "projeto_id": 24,
    "quantidade": 24,
    "localizacao": "Lab A"
  },
  {
    "id": 72,
    "material_id": 93,
    "projeto_id": 91,
    "quantidade": 137,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 73,
    "material_id": 20,
    "projeto_id": 20,
    "quantidade": 40,
    "localizacao": "Lab A"
  },
  {
    "id": 74,
    "material_id": 14,
    "projeto_id": 49,
    "quantidade": 2,
    "localizacao": "Lab B"
  },
  {
    "id": 75,
    "material_id": 64,
    "projeto_id": 59,
    "quantidade": 3,
    "localizacao": "Lab A"
  },
  {
    "id": 76,
    "material_id": 22,
    "projeto_id": 44,
    "quantidade": 195,
    "localizacao": "Depósito"
  },
  {
    "id": 77,
    "material_id": 2,
    "projeto_id": 10,
    "quantidade": 115,
    "localizacao": "Depósito"
  },
  {
    "id": 78,
    "material_id": 48,
    "projeto_id": 72,
    "quantidade": 117,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 79,
    "material_id": 89,
    "projeto_id": 87,
    "quantidade": 108,
    "localizacao": "Lab B"
  },
  {
    "id": 80,
    "material_id": 10,
    "projeto_id": 20,
    "quantidade": 117,
    "localizacao": "Lab A"
  },
  {
    "id": 81,
    "material_id": 31,
    "projeto_id": 4,
    "quantidade": 56,
    "localizacao": "Depósito"
  },
  {
    "id": 82,
    "material_id": 17,
    "projeto_id": 48,
    "quantidade": 122,
    "localizacao": "Depósito"
  },
  {
    "id": 83,
    "material_id": 11,
    "projeto_id": 99,
    "quantidade": 13,
    "localizacao": "Lab A"
  },
  {
    "id": 84,
    "material_id": 23,
    "projeto_id": 38,
    "quantidade": 157,
    "localizacao": "Lab A"
  },
  {
    "id": 85,
    "material_id": 55,
    "projeto_id": 87,
    "quantidade": 4,
    "localizacao": "Lab B"
  },
  {
    "id": 86,
    "material_id": 99,
    "projeto_id": 68,
    "quantidade": 56,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 87,
    "material_id": 10,
    "projeto_id": 44,
    "quantidade": 15,
    "localizacao": "Depósito"
  },
  {
    "id": 88,
    "material_id": 95,
    "projeto_id": 42,
    "quantidade": 138,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 89,
    "material_id": 80,
    "projeto_id": 50,
    "quantidade": 175,
    "localizacao": "Lab B"
  },
  {
    "id": 90,
    "material_id": 7,
    "projeto_id": 61,
    "quantidade": 48,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 91,
    "material_id": 53,
    "projeto_id": 36,
    "quantidade": 24,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 92,
    "material_id": 96,
    "projeto_id": 4,
    "quantidade": 152,
    "localizacao": "Lab B"
  },
  {
    "id": 93,
    "material_id": 32,
    "projeto_id": 18,
    "quantidade": 11,
    "localizacao": "Lab B"
  },
  {
    "id": 94,
    "material_id": 46,
    "projeto_id": 100,
    "quantidade": 90,
    "localizacao": "Lab A"
  },
  {
    "id": 95,
    "material_id": 78,
    "projeto_id": 8,
    "quantidade": 59,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 96,
    "material_id": 75,
    "projeto_id": 48,
    "quantidade": 3,
    "localizacao": "Depósito"
  },
  {
    "id": 97,
    "material_id": 43,
    "projeto_id": 18,
    "quantidade": 23,
    "localizacao": "Lab B"
  },
  {
    "id": 98,
    "material_id": 30,
    "projeto_id": 62,
    "quantidade": 39,
    "localizacao": "Linha protótipo"
  },
  {
    "id": 99,
    "material_id": 78,
    "projeto_id": 44,
    "quantidade": 14,
    "localizacao": "Lab B"
  },
  {
    "id": 100,
    "material_id": 84,
    "projeto_id": 66,
    "quantidade": 38,
    "localizacao": "Linha protótipo"
  }
];

