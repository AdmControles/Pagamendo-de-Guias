export interface ImovelPlanilha {
  nomeImovel: string;
  cadastroPrefeitura: string;
  matricula: string;
  codigoProcesso: string;
  codigoLocalizacao: string;
  situacao: string;
  centroCusto: string;
  destinacao: string;
}

export const IMOVEIS_CITIES: Array<[string, string]> = [
  [
    "Arroio do Meio",
    "RS"
  ],
  [
    "Bastos",
    "SP"
  ],
  [
    "Bauru",
    "SP"
  ],
  [
    "Benevides",
    "PA"
  ],
  [
    "Buriti Alegre",
    "GO"
  ],
  [
    "Campinas",
    "SP"
  ],
  [
    "Campo Grande",
    "MS"
  ],
  [
    "Capinzal",
    "SC"
  ],
  [
    "Caraguatatuba",
    "SP"
  ],
  [
    "Carambeí",
    "PR"
  ],
  [
    "Castro",
    "PR"
  ],
  [
    "Catanduvas",
    "SC"
  ],
  [
    "Caxias do Sul",
    "RS"
  ],
  [
    "Chapecó",
    "SC"
  ],
  [
    "Concórdia",
    "SC"
  ],
  [
    "Cuiabá",
    "MT"
  ],
  [
    "Curitiba",
    "PR"
  ],
  [
    "Dois Vizinhos",
    "PR"
  ],
  [
    "Dourados",
    "MS"
  ],
  [
    "Duque de Caxias",
    "RJ"
  ],
  [
    "Embu das Artes",
    "SP"
  ],
  [
    "Erval Velho",
    "SC"
  ],
  [
    "Florianópolis",
    "SC"
  ],
  [
    "Francisco Beltrão",
    "PR"
  ],
  [
    "Gaurama",
    "RS"
  ],
  [
    "Guarulhos",
    "SP"
  ],
  [
    "Herval d'Oeste",
    "SC"
  ],
  [
    "Itabuna",
    "BA"
  ],
  [
    "Itaitinga",
    "CE"
  ],
  [
    "Itajaí",
    "SC"
  ],
  [
    "Ivoti",
    "RS"
  ],
  [
    "Jataí",
    "GO"
  ],
  [
    "Jundiaí",
    "SP"
  ],
  [
    "Lajeado",
    "RS"
  ],
  [
    "Londrina",
    "PR"
  ],
  [
    "Lucas do Rio Verde",
    "MT"
  ],
  [
    "Marau",
    "RS"
  ],
  [
    "Mariópolis",
    "PR"
  ],
  [
    "Medianeira",
    "PR"
  ],
  [
    "Mineiros",
    "GO"
  ],
  [
    "Mirassol d'Oeste",
    "MT"
  ],
  [
    "Nazaré Paulista",
    "SP"
  ],
  [
    "Nova Mutum",
    "MT"
  ],
  [
    "Nova Ponte",
    "MG"
  ],
  [
    "Paranaguá",
    "PR"
  ],
  [
    "Passo Fundo",
    "RS"
  ],
  [
    "Pato Branco",
    "PR"
  ],
  [
    "Ponta Grossa",
    "PR"
  ],
  [
    "Porto Alegre",
    "RS"
  ],
  [
    "Quilombo",
    "SC"
  ],
  [
    "Recife",
    "PE"
  ],
  [
    "Ribeirão das Neves",
    "MG"
  ],
  [
    "Rio Claro",
    "SP"
  ],
  [
    "Rio de Janeiro",
    "RJ"
  ],
  [
    "Rio Verde",
    "GO"
  ],
  [
    "Salvador",
    "BA"
  ],
  [
    "São Bernardo do Campo",
    "SP"
  ],
  [
    "São Caetano do Sul",
    "SP"
  ],
  [
    "São José dos Campos",
    "SP"
  ],
  [
    "São José dos Pinhais",
    "PR"
  ],
  [
    "São Paulo",
    "SP"
  ],
  [
    "Serafina Corrêa",
    "RS"
  ],
  [
    "Sorriso",
    "MT"
  ],
  [
    "Tatuí",
    "SP"
  ],
  [
    "Toledo",
    "PR"
  ],
  [
    "Uberlândia",
    "MG"
  ],
  [
    "Várzea Grande",
    "MT"
  ],
  [
    "Viana",
    "ES"
  ],
  [
    "Videira",
    "SC"
  ],
  [
    "Vitória de Santo Antão",
    "PE"
  ],
  [
    "Xanxerê",
    "SC"
  ]
];

export const IMOVEIS_BY_CITY: Record<string, ImovelPlanilha[]> = {
  "arroio-do-meio-rs": [
    {
      "nomeImovel": "ARROIO DO MEIO - MORADIAS",
      "cadastroPrefeitura": "111690",
      "matricula": "6015",
      "codigoProcesso": "IPTU-2500-0017",
      "codigoLocalizacao": "00013",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "3716 - AGRO. INCUBATORIO ARROIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ARROIO DO MEIO - RAÇÕES/INCUBATÓRIO",
      "cadastroPrefeitura": "13803",
      "matricula": "9",
      "codigoProcesso": "IPTU-2500-0018",
      "codigoLocalizacao": "00014",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "3716 - AGRO. INCUBATORIO ARROIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ARROIO DO MEIO - RAÇÕES/INCUBATÓRIO",
      "cadastroPrefeitura": "13757",
      "matricula": "18924",
      "codigoProcesso": "IPTU-2500-0020",
      "codigoLocalizacao": "00014",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "3716 - AGRO. INCUBATORIO ARROIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ARROIO DO MEIO - RAÇÕES/INCUBATÓRIO",
      "cadastroPrefeitura": "23647",
      "matricula": "9",
      "codigoProcesso": "IPTU-2500-0019",
      "codigoLocalizacao": "00014",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "3716 - AGRO. INCUBATORIO ARROIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ARROIO DO MEIO - RAÇÕES/INCUBATÓRIO",
      "cadastroPrefeitura": "133530",
      "matricula": "22823",
      "codigoProcesso": "IPTU-2500-0021",
      "codigoLocalizacao": "00014",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "3716 - AGRO. INCUBATORIO ARROIO - LJD",
      "destinacao": "PRÓPRIO"
    }
  ],
  "bastos-sp": [
    {
      "nomeImovel": "BASTOS - CD MOGIANA",
      "cadastroPrefeitura": "321850",
      "matricula": "13562",
      "codigoProcesso": "IPTU-4144-0001",
      "codigoLocalizacao": "02913",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6404235360 - Gerencia Fabrica - Bts",
      "destinacao": "PRÓPRIO"
    }
  ],
  "bauru-sp": [
    {
      "nomeImovel": "TSP BAURU",
      "cadastroPrefeitura": "31039007",
      "matricula": "17665",
      "codigoProcesso": "IPTU-2500-1771",
      "codigoLocalizacao": "02902",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1615482579 - ADM. LOGISTICA TSP BAURU - BRU",
      "destinacao": "TERCEIROS"
    }
  ],
  "benevides-pa": [
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO BENEVIDES",
      "cadastroPrefeitura": "19018",
      "matricula": "8521",
      "codigoProcesso": "IPTU-2500-2603",
      "codigoLocalizacao": "02842",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1643482529 - COORD. LOGISTICA CD - BEL",
      "destinacao": "LOCADO"
    }
  ],
  "buriti-alegre-go": [
    {
      "nomeImovel": "BURITI ALEGRE - FRIGORIFICO",
      "cadastroPrefeitura": "1438873",
      "matricula": "8342",
      "codigoProcesso": "IPTU-2500-0022",
      "codigoLocalizacao": "00023",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "391102001 - MINI FÁBRICA - FRANGO-BUG",
      "destinacao": "PRÓPRIO"
    }
  ],
  "campinas-sp": [
    {
      "nomeImovel": "CAMPINAS - FILIAL MOGIANA",
      "cadastroPrefeitura": "",
      "matricula": "0",
      "codigoProcesso": "IPTU-4135-0001",
      "codigoLocalizacao": "02917",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "6403235373 - Ger Industrial - CPN",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAMPINAS - MATRIZ MOGIANA",
      "cadastroPrefeitura": "",
      "matricula": "0",
      "codigoProcesso": "IPTU-4135-0011",
      "codigoLocalizacao": "02918",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "6410435260 - Exped Mi - Cd CPN",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "IMÓVEL LOCADO - CAMPINAS - CD MULTI MODAL MOGIANA",
      "cadastroPrefeitura": "",
      "matricula": "0",
      "codigoProcesso": "IPTU-4135-0009",
      "codigoLocalizacao": "02919",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "6410435260 - Exped Mi - Cd CPN",
      "destinacao": "LOCADO"
    }
  ],
  "campo-grande-ms": [
    {
      "nomeImovel": "CAMPO GRANDE - TSP",
      "cadastroPrefeitura": "16100010023",
      "matricula": "65644",
      "codigoProcesso": "IPTU-2500-0023",
      "codigoLocalizacao": "00028",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "4066421031 - APOIO ADM - TSPF CAMPO GRANDE",
      "destinacao": "PRÓPRIO"
    }
  ],
  "capinzal-sc": [
    {
      "nomeImovel": "CAPINZAL - INDÚSTRIA",
      "cadastroPrefeitura": "4416",
      "matricula": "192",
      "codigoProcesso": "IPTU-2500-0024",
      "codigoLocalizacao": "00033",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - SERBRF",
      "cadastroPrefeitura": "6811",
      "matricula": "31560",
      "codigoProcesso": "IPTU-2500-2680",
      "codigoLocalizacao": "03515",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - TERRENO",
      "cadastroPrefeitura": "4505",
      "matricula": "14109",
      "codigoProcesso": "IPTU-2500-0025",
      "codigoLocalizacao": "00035",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - TERRENO PROX UNIDADE - 1",
      "cadastroPrefeitura": "3913",
      "matricula": "12700",
      "codigoProcesso": "IPTU-2500-0026",
      "codigoLocalizacao": "00036",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - INDÚSTRIA",
      "cadastroPrefeitura": "6785",
      "matricula": "192",
      "codigoProcesso": "IPTU-2500-2694",
      "codigoLocalizacao": "00033",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - INDÚSTRIA",
      "cadastroPrefeitura": "6780",
      "matricula": "192",
      "codigoProcesso": "IPTU-2500-2689",
      "codigoLocalizacao": "00033",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - INDÚSTRIA",
      "cadastroPrefeitura": "6783",
      "matricula": "192",
      "codigoProcesso": "IPTU-2500-2692",
      "codigoLocalizacao": "00033",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - INDÚSTRIA",
      "cadastroPrefeitura": "6784",
      "matricula": "192",
      "codigoProcesso": "IPTU-2500-2693",
      "codigoLocalizacao": "00033",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - INDÚSTRIA",
      "cadastroPrefeitura": "6781",
      "matricula": "192",
      "codigoProcesso": "IPTU-2500-2690",
      "codigoLocalizacao": "00033",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - INDÚSTRIA",
      "cadastroPrefeitura": "6782",
      "matricula": "192",
      "codigoProcesso": "IPTU-2500-2691",
      "codigoLocalizacao": "00033",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - INDÚSTRIA",
      "cadastroPrefeitura": "6779",
      "matricula": "31560",
      "codigoProcesso": "IPTU-2500-2688",
      "codigoLocalizacao": "00033",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - SERBRF",
      "cadastroPrefeitura": "6813",
      "matricula": "31560",
      "codigoProcesso": "IPTU-2500-2682",
      "codigoLocalizacao": "03515",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - SERBRF",
      "cadastroPrefeitura": "8004",
      "matricula": "31560",
      "codigoProcesso": "IPTU-2500-2685",
      "codigoLocalizacao": "03515",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - SERBRF",
      "cadastroPrefeitura": "6812",
      "matricula": "31560",
      "codigoProcesso": "IPTU-2500-2681",
      "codigoLocalizacao": "03515",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - SERBRF",
      "cadastroPrefeitura": "8002",
      "matricula": "31560",
      "codigoProcesso": "IPTU-2500-2683",
      "codigoLocalizacao": "03515",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - SERBRF",
      "cadastroPrefeitura": "8006",
      "matricula": "31560",
      "codigoProcesso": "IPTU-2500-2687",
      "codigoLocalizacao": "03515",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - SERBRF",
      "cadastroPrefeitura": "8005",
      "matricula": "31560",
      "codigoProcesso": "IPTU-2500-2686",
      "codigoLocalizacao": "03515",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - SERBRF",
      "cadastroPrefeitura": "8003",
      "matricula": "31560",
      "codigoProcesso": "IPTU-2500-2684",
      "codigoLocalizacao": "03515",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CAPINZAL - TERRENO PROX UNIDADE - 2",
      "cadastroPrefeitura": "3924",
      "matricula": "12705",
      "codigoProcesso": "IPTU-2500-0027",
      "codigoLocalizacao": "00037",
      "situacao": "Encerrado",
      "centroCusto": "462 - GER. UNIDADE - CPZ",
      "destinacao": "VENDIDO"
    }
  ],
  "caraguatatuba-sp": [
    {
      "nomeImovel": "CARAGUATATUBA - CASA",
      "cadastroPrefeitura": "01.081.037",
      "matricula": "6401",
      "codigoProcesso": "IPTU-2500-0028",
      "codigoLocalizacao": "00038",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "25386557 - PROJ. VENDA DE ATIVOS",
      "destinacao": "VENDIDO"
    }
  ],
  "carambei-pr": [
    {
      "nomeImovel": "CARAMBEÍ - ETA/ETE",
      "cadastroPrefeitura": "6088",
      "matricula": "26264",
      "codigoProcesso": "IPTU-2500-0036",
      "codigoLocalizacao": "00039",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1155 - OP. ETE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - ETA/ETE",
      "cadastroPrefeitura": "403960",
      "matricula": "8781",
      "codigoProcesso": "IPTU-2500-0031",
      "codigoLocalizacao": "00039",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1155 - OP. ETE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - ETA/ETE",
      "cadastroPrefeitura": "130371",
      "matricula": "8781",
      "codigoProcesso": "IPTU-2500-0030",
      "codigoLocalizacao": "00039",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1155 - OP. ETE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - ETA/ETE",
      "cadastroPrefeitura": "6090",
      "matricula": "9395",
      "codigoProcesso": "IPTU-2500-0032",
      "codigoLocalizacao": "00039",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1155 - OP. ETE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - ETA/ETE",
      "cadastroPrefeitura": "6093",
      "matricula": "902",
      "codigoProcesso": "IPTU-2500-0029",
      "codigoLocalizacao": "00039",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1155 - OP. ETE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - ETA/ETE",
      "cadastroPrefeitura": "6091",
      "matricula": "16873",
      "codigoProcesso": "IPTU-2500-0035",
      "codigoLocalizacao": "00039",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1155 - OP. ETE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - ETA/ETE",
      "cadastroPrefeitura": "403961",
      "matricula": "16872",
      "codigoProcesso": "IPTU-2500-0034",
      "codigoLocalizacao": "00039",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1155 - OP. ETE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - ETA/ETE",
      "cadastroPrefeitura": "139343",
      "matricula": "12583",
      "codigoProcesso": "IPTU-2500-0033",
      "codigoLocalizacao": "00039",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1151 - OP. ETA - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "129852",
      "matricula": "38272",
      "codigoProcesso": "IPTU-2500-2484",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1111 - MINI FABRICA - FRANGO - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "129828",
      "matricula": "38272",
      "codigoProcesso": "IPTU-2500-2421",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1111 - MINI FABRICA - FRANGO - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "129844",
      "matricula": "38272",
      "codigoProcesso": "IPTU-2500-2483",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1111 - MINI FABRICA - FRANGO - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "129992",
      "matricula": "32221",
      "codigoProcesso": "IPTU-2500-0038",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1111 - MINI FABRICA - FRANGO - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "406022",
      "matricula": "18762",
      "codigoProcesso": "IPTU-2500-2696",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1165 - GER. UNIDADE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "406026",
      "matricula": "32229",
      "codigoProcesso": "IPTU-2500-2697",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1165 - GER. UNIDADE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "406015",
      "matricula": "32221",
      "codigoProcesso": "IPTU-2500-2695",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1111 - MINI FABRICA - FRANGO - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "35572",
      "matricula": "38272",
      "codigoProcesso": "IPTU-2500-2420",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1111 - MINI FABRICA - FRANGO - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "441805",
      "matricula": "38284",
      "codigoProcesso": "IPTU-2500-2698",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1165 - GER. UNIDADE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "129810",
      "matricula": "38272",
      "codigoProcesso": "IPTU-2500-2482",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1111 - MINI FABRICA - FRANGO - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "130010",
      "matricula": "32229",
      "codigoProcesso": "IPTU-2500-0039",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1150 - OP. GER. DE VAPOR - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "130001",
      "matricula": "18762",
      "codigoProcesso": "IPTU-2500-0037",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1150 - OP. GER. DE VAPOR - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "36480",
      "matricula": "38272",
      "codigoProcesso": "IPTU-2500-2480",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1111 - MINI FABRICA - FRANGO - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "441813",
      "matricula": "38283",
      "codigoProcesso": "IPTU-2500-2699",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1165 - GER. UNIDADE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "441821",
      "matricula": "38285",
      "codigoProcesso": "IPTU-2500-2700",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1165 - GER. UNIDADE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "37842",
      "matricula": "38272",
      "codigoProcesso": "IPTU-2500-2481",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1111 - MINI FABRICA - FRANGO - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "441830",
      "matricula": "38274",
      "codigoProcesso": "IPTU-2500-2701",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1165 - GER. UNIDADE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "4470",
      "matricula": "24653",
      "codigoProcesso": "IPTU-2500-2419",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1111 - MINI FABRICA - FRANGO - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - INDÚSTRIA",
      "cadastroPrefeitura": "4470",
      "matricula": "38274",
      "codigoProcesso": "IPTU-2500-2479",
      "codigoLocalizacao": "00041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1111 - MINI FABRICA - FRANGO - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - SERBRF",
      "cadastroPrefeitura": "4574",
      "matricula": "11848",
      "codigoProcesso": "IPTU-2500-0040",
      "codigoLocalizacao": "00042",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1165 - GER. UNIDADE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - SERBRF",
      "cadastroPrefeitura": "137944",
      "matricula": "18481",
      "codigoProcesso": "IPTU-2500-0042",
      "codigoLocalizacao": "00042",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1165 - GER. UNIDADE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - SERBRF",
      "cadastroPrefeitura": "4575",
      "matricula": "12548",
      "codigoProcesso": "IPTU-2500-0041",
      "codigoLocalizacao": "00042",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1165 - GER. UNIDADE - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - TERRENO NOVA CARAMBEÍ - 1",
      "cadastroPrefeitura": "3949",
      "matricula": "21572",
      "codigoProcesso": "IPTU-2500-0043",
      "codigoLocalizacao": "00043",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1193 - RECURSOS HUMANOS - CBI",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "CARAMBEÍ - TERRENO NOVA CARAMBEÍ - 2",
      "cadastroPrefeitura": "3951",
      "matricula": "21574",
      "codigoProcesso": "IPTU-2500-0044",
      "codigoLocalizacao": "00044",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1193 - RECURSOS HUMANOS - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - TERRENO NOVA CARAMBEÍ - 3",
      "cadastroPrefeitura": "29173",
      "matricula": "21587",
      "codigoProcesso": "IPTU-2500-0045",
      "codigoLocalizacao": "00045",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1193 - RECURSOS HUMANOS - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ - TERRENO NOVA CARAMBEÍ - 4",
      "cadastroPrefeitura": "404401",
      "matricula": "24239",
      "codigoProcesso": "IPTU-2500-0046",
      "codigoLocalizacao": "00046",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1193 - RECURSOS HUMANOS - CBI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CARAMBEÍ/PR - LOTE N°19 JARDIM ELDORADO",
      "cadastroPrefeitura": "28401",
      "matricula": "20111",
      "codigoProcesso": "IPTU-2500-2418",
      "codigoLocalizacao": "03301",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1193 - RECURSOS HUMANOS - CBI",
      "destinacao": "VENDIDO"
    }
  ],
  "castro-pr": [
    {
      "nomeImovel": "CASTRO - INCUBATÓRIO",
      "cadastroPrefeitura": "41771303",
      "matricula": "2322",
      "codigoProcesso": "IPTU-2500-0048",
      "codigoLocalizacao": "00049",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1040111049 - AGRO. INCUBATORIO CASTRO - CBI",
      "destinacao": "PRÓPRIO"
    }
  ],
  "catanduvas-sc": [
    {
      "nomeImovel": "CATANDUVAS - RAÇÕES",
      "cadastroPrefeitura": "1582",
      "matricula": "1581",
      "codigoProcesso": "IPTU-2500-0049",
      "codigoLocalizacao": "00051",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2303 - PROD. RACAO - CTV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CATANDUVAS - SERBRF",
      "cadastroPrefeitura": "2179",
      "matricula": "2919",
      "codigoProcesso": "IPTU-2500-0050",
      "codigoLocalizacao": "00052",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2303 - PROD. RACAO - CTV",
      "destinacao": "PRÓPRIO"
    }
  ],
  "caxias-do-sul-rs": [
    {
      "nomeImovel": "CAXIAS DO SUL - INCUBATÓRIO",
      "cadastroPrefeitura": "276834",
      "matricula": "33352",
      "codigoProcesso": "IPTU-2500-0051",
      "codigoLocalizacao": "00053",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "1060111044 - AGRO. INCUBATORIO CXS - GBD",
      "destinacao": "VENDIDO"
    }
  ],
  "chapeco-sc": [
    {
      "nomeImovel": "CHAPECÓ - Armazem - Equipe florestal",
      "cadastroPrefeitura": "15204",
      "matricula": "47917",
      "codigoProcesso": "IPTU-2500-0059",
      "codigoLocalizacao": "00058",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "358280028 - GER. UNIDADE - CPO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CHAPECÓ - DEPÓSITO/BOMBEIROS",
      "cadastroPrefeitura": "37330",
      "matricula": "58624",
      "codigoProcesso": "IPTU-2500-0058",
      "codigoLocalizacao": "00056",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "358280028 - GER. UNIDADE - CPO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CHAPECÓ - INDÚSTRIA",
      "cadastroPrefeitura": "30113",
      "matricula": "140898",
      "codigoProcesso": "IPTU-2500-0060",
      "codigoLocalizacao": "00064",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "358280028 - GER. UNIDADE - CPO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CHAPECÓ - INDÚSTRIA",
      "cadastroPrefeitura": "119684",
      "matricula": "135899",
      "codigoProcesso": "IPTU-2500-0061",
      "codigoLocalizacao": "00064",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "358280028 - GER. UNIDADE - CPO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CHAPECÓ - SERBRF",
      "cadastroPrefeitura": "51266",
      "matricula": "74121",
      "codigoProcesso": "IPTU-2500-0062",
      "codigoLocalizacao": "00068",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "358280028 - GER. UNIDADE - CPO",
      "destinacao": "PRÓPRIO"
    }
  ],
  "concordia-sc": [
    {
      "nomeImovel": "CONCÓRDIA - ESTACIONAMENTO SERBRF",
      "cadastroPrefeitura": "7726880",
      "matricula": "2594",
      "codigoProcesso": "IPTU-2500-1914",
      "codigoLocalizacao": "00071",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - ESTACIONAMENTO SERBRF",
      "cadastroPrefeitura": "7726708",
      "matricula": "3445",
      "codigoProcesso": "IPTU-2500-1915",
      "codigoLocalizacao": "00071",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - ESTACIONAMENTO SERBRF",
      "cadastroPrefeitura": "823414",
      "matricula": "12427",
      "codigoProcesso": "IPTU-2500-1917",
      "codigoLocalizacao": "00071",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - ESTACIONAMENTO SERBRF",
      "cadastroPrefeitura": "7726694",
      "matricula": "4697",
      "codigoProcesso": "IPTU-2500-1916",
      "codigoLocalizacao": "00071",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - GRANJA PARQUE",
      "cadastroPrefeitura": "7970331",
      "matricula": "15650",
      "codigoProcesso": "IPTU-2500-2608",
      "codigoLocalizacao": "00074",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - INCUBATÓRIO SARCEDO",
      "cadastroPrefeitura": "7600615",
      "matricula": "33638",
      "codigoProcesso": "IPTU-2500-0064",
      "codigoLocalizacao": "00077",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - INCUBATÓRIO SARCEDO",
      "cadastroPrefeitura": "7809190",
      "matricula": "33637",
      "codigoProcesso": "IPTU-2500-2474",
      "codigoLocalizacao": "00077",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - INCUBATÓRIO SARCEDO",
      "cadastroPrefeitura": "110531",
      "matricula": "10829",
      "codigoProcesso": "IPTU-2500-2470",
      "codigoLocalizacao": "00077",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - INDÚSTRIA",
      "cadastroPrefeitura": "1342444",
      "matricula": "111",
      "codigoProcesso": "IPTU-2500-0065",
      "codigoLocalizacao": "00078",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - INDÚSTRIA",
      "cadastroPrefeitura": "7733917",
      "matricula": "111",
      "codigoProcesso": "IPTU-2500-0066",
      "codigoLocalizacao": "00078",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - INDÚSTRIA",
      "cadastroPrefeitura": "7727208",
      "matricula": "4935",
      "codigoProcesso": "IPTU-2500-0067",
      "codigoLocalizacao": "00078",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - LABORATÓRIO PSA",
      "cadastroPrefeitura": "7726872",
      "matricula": "1071",
      "codigoProcesso": "IPTU-2500-2422",
      "codigoLocalizacao": "00079",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - LABORATÓRIO PSA",
      "cadastroPrefeitura": "7726899",
      "matricula": "3643",
      "codigoProcesso": "IPTU-2500-2469",
      "codigoLocalizacao": "00079",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - LABORATÓRIO PSA",
      "cadastroPrefeitura": "7726902",
      "matricula": "3131",
      "codigoProcesso": "IPTU-2500-2468",
      "codigoLocalizacao": "00079",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - LABORATÓRIO PSA",
      "cadastroPrefeitura": "7726910",
      "matricula": "3639",
      "codigoProcesso": "IPTU-2500-0070",
      "codigoLocalizacao": "00079",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA/SC AREA DA INDUSTRIA ATE GRANJAS INTERNAS",
      "cadastroPrefeitura": "7726856",
      "matricula": "20888",
      "codigoProcesso": "IPTU-2500-1803",
      "codigoLocalizacao": "03024",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "CONCÓRDIA - GRANJA PARQUE",
      "cadastroPrefeitura": "7804148",
      "matricula": "25799",
      "codigoProcesso": "IPTU-2500-2425",
      "codigoLocalizacao": "00074",
      "situacao": "Encerrado",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "CONCÓRDIA - GRANJA SÃO JOSÉ",
      "cadastroPrefeitura": "7833660",
      "matricula": "34377",
      "codigoProcesso": "IPTU-2500-0063",
      "codigoLocalizacao": "00076",
      "situacao": "Encerrado",
      "centroCusto": "343280027 - GER. UNIDADE - CNC",
      "destinacao": "VENDIDO"
    }
  ],
  "cuiaba-mt": [
    {
      "nomeImovel": "CUIABÁ - JARDIM ITALIA",
      "cadastroPrefeitura": "734775930",
      "matricula": "45949",
      "codigoProcesso": "IPTU-2500-0071",
      "codigoLocalizacao": "00087",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "367280027 - GER. UNIDADE - VGR",
      "destinacao": "PRÓPRIO"
    }
  ],
  "curitiba-pr": [
    {
      "nomeImovel": "ADMINISTRATIVO CURITIBA",
      "cadastroPrefeitura": "19.110.016.000-2",
      "matricula": "6431",
      "codigoProcesso": "IPTU-2500-0001",
      "codigoLocalizacao": "02835",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "8769 - FACILITIES - CWB",
      "destinacao": "LOCADO"
    }
  ],
  "dois-vizinhos-pr": [
    {
      "nomeImovel": "DOIS VIZINHOS - INDÚSTRIA",
      "cadastroPrefeitura": "157261",
      "matricula": "52784",
      "codigoProcesso": "IPTU-2500-0076",
      "codigoLocalizacao": "00091",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "382280024 - GER. UNIDADE - DVZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOIS VIZINHOS - INDÚSTRIA",
      "cadastroPrefeitura": "156795",
      "matricula": "52787",
      "codigoProcesso": "IPTU-2500-0077",
      "codigoLocalizacao": "00091",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "382280024 - GER. UNIDADE - DVZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOIS VIZINHOS - INDÚSTRIA",
      "cadastroPrefeitura": "145246",
      "matricula": "41729",
      "codigoProcesso": "IPTU-2500-0074",
      "codigoLocalizacao": "00091",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "382280024 - GER. UNIDADE - DVZ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOIS VIZINHOS - INDÚSTRIA",
      "cadastroPrefeitura": "163732",
      "matricula": "41730",
      "codigoProcesso": "IPTU-2500-0075",
      "codigoLocalizacao": "00091",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "382280024 - GER. UNIDADE - DVZ",
      "destinacao": "PRÓPRIO"
    }
  ],
  "dourados-ms": [
    {
      "nomeImovel": "DOURADOS - INDÚSTRIA",
      "cadastroPrefeitura": "41481",
      "matricula": "149850",
      "codigoProcesso": "IPTU-2500-0087",
      "codigoLocalizacao": "00092",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3848 - GER. UNIDADE - DRD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOURADOS - INDÚSTRIA",
      "cadastroPrefeitura": "41465",
      "matricula": "62462",
      "codigoProcesso": "IPTU-2500-0086",
      "codigoLocalizacao": "00092",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3848 - GER. UNIDADE - DRD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOURADOS - INDÚSTRIA",
      "cadastroPrefeitura": "41460",
      "matricula": "62456",
      "codigoProcesso": "IPTU-2500-0080",
      "codigoLocalizacao": "00092",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3848 - GER. UNIDADE - DRD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOURADOS - INDÚSTRIA",
      "cadastroPrefeitura": "41459",
      "matricula": "62457",
      "codigoProcesso": "IPTU-2500-0081",
      "codigoLocalizacao": "00092",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3848 - GER. UNIDADE - DRD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOURADOS - INDÚSTRIA",
      "cadastroPrefeitura": "41458",
      "matricula": "62458",
      "codigoProcesso": "IPTU-2500-0082",
      "codigoLocalizacao": "00092",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3848 - GER. UNIDADE - DRD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOURADOS - INDÚSTRIA",
      "cadastroPrefeitura": "41463",
      "matricula": "62460",
      "codigoProcesso": "IPTU-2500-0084",
      "codigoLocalizacao": "00092",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3848 - GER. UNIDADE - DRD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOURADOS - INDÚSTRIA",
      "cadastroPrefeitura": "41464",
      "matricula": "62461",
      "codigoProcesso": "IPTU-2500-0085",
      "codigoLocalizacao": "00092",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3848 - GER. UNIDADE - DRD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOURADOS - INDÚSTRIA",
      "cadastroPrefeitura": "41462",
      "matricula": "62459",
      "codigoProcesso": "IPTU-2500-0083",
      "codigoLocalizacao": "00092",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3848 - GER. UNIDADE - DRD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOURADOS - INDÚSTRIA",
      "cadastroPrefeitura": "41461",
      "matricula": "62455",
      "codigoProcesso": "IPTU-2500-0079",
      "codigoLocalizacao": "00092",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3848 - GER. UNIDADE - DRD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOURADOS - INDÚSTRIA",
      "cadastroPrefeitura": "41474",
      "matricula": "59503",
      "codigoProcesso": "IPTU-2500-0078",
      "codigoLocalizacao": "00092",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3848 - GER. UNIDADE - DRD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOURADOS - RAÇÕES",
      "cadastroPrefeitura": "96143",
      "matricula": "2247",
      "codigoProcesso": "IPTU-2500-0088",
      "codigoLocalizacao": "00093",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3882 - ADM. AGRO. - DRD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DOURADOS - RAÇÕES",
      "cadastroPrefeitura": "96144",
      "matricula": "66078",
      "codigoProcesso": "IPTU-2500-0089",
      "codigoLocalizacao": "00093",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3882 - ADM. AGRO. - DRD",
      "destinacao": "PRÓPRIO"
    }
  ],
  "duque-de-caxias-rj": [
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817200",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2575",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817199",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2576",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817193",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2580",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817177",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2587",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817187",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2581",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817186",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2582",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817185",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2583",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817182",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2584",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817179",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2585",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817178",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2586",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817194",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2579",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817198",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2577",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817197",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2578",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "4817201",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2574",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6224 - GER. LOGISTICA - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO DUQUE DE CAXIAS",
      "cadastroPrefeitura": "5077038",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2485",
      "codigoLocalizacao": "02843",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1625480072 - APOIO ADM. - RJO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "DUQUE DE CAXIAS - ESTACIONAMENTO CD",
      "cadastroPrefeitura": "4961279",
      "matricula": "26538",
      "codigoProcesso": "IPTU-2500-0090",
      "codigoLocalizacao": "00100",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1625480072 - APOIO ADM. - RJO",
      "destinacao": "PRÓPRIO"
    }
  ],
  "embu-das-artes-sp": [
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO EMBU",
      "cadastroPrefeitura": "39128",
      "matricula": "14337",
      "codigoProcesso": "IPTU-2500-0052",
      "codigoLocalizacao": "02844",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "8722 - GER. LOGISTICA - EBU",
      "destinacao": "LOCADO"
    }
  ],
  "erval-velho-sc": [
    {
      "nomeImovel": "ERVAL VELHO - USINA SALTO DO LEÃO",
      "cadastroPrefeitura": "4118",
      "matricula": "17054",
      "codigoProcesso": "IPTU-2500-2599",
      "codigoLocalizacao": "00106",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "353 - OP. USINA HIDRELETRICA",
      "destinacao": "PRÓPRIO"
    }
  ],
  "florianopolis": [
    {
      "nomeImovel": "FLORIANÓPOLIS - CASA",
      "cadastroPrefeitura": "",
      "matricula": "4051",
      "codigoProcesso": "IPTU-2500-2648",
      "codigoLocalizacao": "00108",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "8707 - DESMOBILIZAÇÃO TCD / OUTROS",
      "destinacao": "PRÓPRIO"
    }
  ],
  "francisco-beltrao-pr": [
    {
      "nomeImovel": "FÁBRICA DE RAÇÃO FRANCISCO BELTRÃO",
      "cadastroPrefeitura": "118290",
      "matricula": "6027",
      "codigoProcesso": "IPTU-2500-0093",
      "codigoLocalizacao": "02874",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "218279353 - COMPRA DE COMMODITIES - FBL",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "115410",
      "matricula": "49603",
      "codigoProcesso": "IPTU-2500-0106",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "115410",
      "matricula": "4603",
      "codigoProcesso": "IPTU-2500-0106",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "217441",
      "matricula": "23867",
      "codigoProcesso": "IPTU-2500-2475",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "169188",
      "matricula": "16426",
      "codigoProcesso": "IPTU-2500-0109",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "169188",
      "matricula": "16424",
      "codigoProcesso": "IPTU-2500-0109",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "268461",
      "matricula": "25515",
      "codigoProcesso": "IPTU-2500-0117",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "146251",
      "matricula": "15883",
      "codigoProcesso": "IPTU-2500-0107",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "169111",
      "matricula": "16686",
      "codigoProcesso": "IPTU-2500-0111",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "235491",
      "matricula": "25918",
      "codigoProcesso": "IPTU-2500-0118",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "169137",
      "matricula": "16833",
      "codigoProcesso": "IPTU-2500-0114",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "169129",
      "matricula": "16709",
      "codigoProcesso": "IPTU-2500-0112",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "180556",
      "matricula": "19968",
      "codigoProcesso": "IPTU-2500-0116",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "169170",
      "matricula": "16799",
      "codigoProcesso": "IPTU-2500-0113",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "169145",
      "matricula": "16598",
      "codigoProcesso": "IPTU-2500-0110",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "169161",
      "matricula": "15937",
      "codigoProcesso": "IPTU-2500-0108",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO FRANGOS",
      "cadastroPrefeitura": "169153",
      "matricula": "17958",
      "codigoProcesso": "IPTU-2500-0115",
      "codigoLocalizacao": "00111",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INCUBATÓRIO PERUS",
      "cadastroPrefeitura": "176800",
      "matricula": "15864",
      "codigoProcesso": "IPTU-2500-0119",
      "codigoLocalizacao": "00112",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "136492",
      "matricula": "17048",
      "codigoProcesso": "IPTU-2500-0122",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "6312199",
      "matricula": "42577",
      "codigoProcesso": "IPTU-2500-2476",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "117293",
      "matricula": "16519",
      "codigoProcesso": "IPTU-2500-0120",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73709",
      "matricula": "16520",
      "codigoProcesso": "IPTU-2500-0121",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73288",
      "matricula": "19987",
      "codigoProcesso": "IPTU-2500-0140",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73202",
      "matricula": "19984",
      "codigoProcesso": "IPTU-2500-0137",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73211",
      "matricula": "19985",
      "codigoProcesso": "IPTU-2500-0138",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73121",
      "matricula": "19977",
      "codigoProcesso": "IPTU-2500-0130",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73130",
      "matricula": "19978",
      "codigoProcesso": "IPTU-2500-0131",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73148",
      "matricula": "19979",
      "codigoProcesso": "IPTU-2500-0132",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "197386",
      "matricula": "19970",
      "codigoProcesso": "IPTU-2500-0123",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73067",
      "matricula": "19971",
      "codigoProcesso": "IPTU-2500-0124",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73075",
      "matricula": "19972",
      "codigoProcesso": "IPTU-2500-0125",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73083",
      "matricula": "19973",
      "codigoProcesso": "IPTU-2500-0126",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73091",
      "matricula": "19974",
      "codigoProcesso": "IPTU-2500-0127",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73105",
      "matricula": "19975",
      "codigoProcesso": "IPTU-2500-0128",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73113",
      "matricula": "19976",
      "codigoProcesso": "IPTU-2500-0129",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73164",
      "matricula": "19980",
      "codigoProcesso": "IPTU-2500-0133",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73172",
      "matricula": "19981",
      "codigoProcesso": "IPTU-2500-0134",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73229",
      "matricula": "19986",
      "codigoProcesso": "IPTU-2500-0139",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73181",
      "matricula": "19982",
      "codigoProcesso": "IPTU-2500-0135",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - INDÚSTRIA",
      "cadastroPrefeitura": "73199",
      "matricula": "19983",
      "codigoProcesso": "IPTU-2500-0136",
      "codigoLocalizacao": "00113",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - MERCADO",
      "cadastroPrefeitura": "112216",
      "matricula": "5962",
      "codigoProcesso": "IPTU-2500-0141",
      "codigoLocalizacao": "00114",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - RAÇÕES PET",
      "cadastroPrefeitura": "137235",
      "matricula": "12788",
      "codigoProcesso": "IPTU-2500-0142",
      "codigoLocalizacao": "00115",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "2307 - PROD. RACÕES COMERCIAIS - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO - SEM USO",
      "cadastroPrefeitura": "115401",
      "matricula": "25514",
      "codigoProcesso": "IPTU-2500-0143",
      "codigoLocalizacao": "00116",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "378280023 - GER. UNIDADE - FBL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO/PR - SILOS / ARMAZEM",
      "cadastroPrefeitura": "115363",
      "matricula": "6447",
      "codigoProcesso": "IPTU-2500-1863",
      "codigoLocalizacao": "03057",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "218279353 - COMPRA DE COMMODITIES - FBL",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO/PR - SILOS / ARMAZEM",
      "cadastroPrefeitura": "112208",
      "matricula": "6216",
      "codigoProcesso": "IPTU-2500-1862",
      "codigoLocalizacao": "03057",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "218279353 - COMPRA DE COMMODITIES - FBL",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO/PR - SILOS / ARMAZEM",
      "cadastroPrefeitura": "115380",
      "matricula": "9873",
      "codigoProcesso": "IPTU-2500-1864",
      "codigoLocalizacao": "03057",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "218279353 - COMPRA DE COMMODITIES - FBL",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO/PR - SILOS / ARMAZEM",
      "cadastroPrefeitura": "115398",
      "matricula": "9943",
      "codigoProcesso": "IPTU-2500-1867",
      "codigoLocalizacao": "03057",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "218279353 - COMPRA DE COMMODITIES - FBL",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO/PR - SILOS / ARMAZEM",
      "cadastroPrefeitura": "71528",
      "matricula": "6218",
      "codigoProcesso": "IPTU-2500-1868",
      "codigoLocalizacao": "03057",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "218279353 - COMPRA DE COMMODITIES - FBL",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO/PR - SILOS / ARMAZEM",
      "cadastroPrefeitura": "71544",
      "matricula": "6217",
      "codigoProcesso": "IPTU-2500-1865",
      "codigoLocalizacao": "03057",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "218279353 - COMPRA DE COMMODITIES - FBL",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "FRANCISCO BELTRÃO/PR - SILOS / ARMAZEM",
      "cadastroPrefeitura": "71536",
      "matricula": "6219",
      "codigoProcesso": "IPTU-2500-1866",
      "codigoLocalizacao": "03057",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "218279353 - COMPRA DE COMMODITIES - FBL",
      "destinacao": "VENDIDO"
    }
  ],
  "gaurama-rs": [
    {
      "nomeImovel": "GAURAMA - RAÇÕES",
      "cadastroPrefeitura": "872",
      "matricula": "21207",
      "codigoProcesso": "IPTU-2500-0147",
      "codigoLocalizacao": "00117",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2308 - PROD. RACAO - GMA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "GAURAMA - RAÇÕES",
      "cadastroPrefeitura": "1818",
      "matricula": "14855",
      "codigoProcesso": "IPTU-2500-0144",
      "codigoLocalizacao": "00117",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2308 - PROD. RACAO - GMA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "GAURAMA - RAÇÕES",
      "cadastroPrefeitura": "1820",
      "matricula": "14857",
      "codigoProcesso": "IPTU-2500-0146",
      "codigoLocalizacao": "00117",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2308 - PROD. RACAO - GMA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "GAURAMA - RAÇÕES",
      "cadastroPrefeitura": "1819",
      "matricula": "14856",
      "codigoProcesso": "IPTU-2500-0145",
      "codigoLocalizacao": "00117",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2308 - PROD. RACAO - GMA",
      "destinacao": "PRÓPRIO"
    }
  ],
  "guarulhos-sp": [
    {
      "nomeImovel": "TSP GUARULHOS",
      "cadastroPrefeitura": "",
      "matricula": "62731",
      "codigoProcesso": "IPTU-2500-2428",
      "codigoLocalizacao": "02901",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "7440065 - ADM. LOGISTICA TSP GUARULHOS - GRU CD EM",
      "destinacao": "TERCEIROS"
    }
  ],
  "herval-d-oeste-sc": [
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "5030",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-0153",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "5036",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-0154",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "87409",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-2626",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "87411",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-0155",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "5034",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-2609",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "5031",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-0156",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "87410",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-0157",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "5035",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-0158",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "87424",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-2630",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "5038",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-2610",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "87423",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-2629",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "87425",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-2631",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "87412",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-2627",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INCUBATÓRIO",
      "cadastroPrefeitura": "87422",
      "matricula": "2864",
      "codigoProcesso": "IPTU-2500-2628",
      "codigoLocalizacao": "00129",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2033 - AGRO. INCUBATORIO FRANGO - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "1527",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-0159",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "365 - Ger. Unidade - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85130",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2612",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2683 - RECURSOS HUMANOS - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85131",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2613",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2683 - RECURSOS HUMANOS - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85142",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2624",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2683 - RECURSOS HUMANOS - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85137",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2619",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2683 - RECURSOS HUMANOS - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85140",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2622",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "365 - Ger. Unidade - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85134",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2616",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "365 - Ger. Unidade - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85139",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2621",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2683 - RECURSOS HUMANOS - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85133",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2615",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "365 - Ger. Unidade - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85143",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2625",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "365 - Ger. Unidade - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85138",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2620",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "365 - Ger. Unidade - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85135",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2617",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "365 - Ger. Unidade - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85132",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2614",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "365 - Ger. Unidade - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85141",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2623",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "365 - Ger. Unidade - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "85136",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2618",
      "codigoLocalizacao": "00130",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "365 - Ger. Unidade - HDO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "HERVAL D OESTE - INDÚSTRIA",
      "cadastroPrefeitura": "",
      "matricula": "4205",
      "codigoProcesso": "IPTU-2500-2611",
      "codigoLocalizacao": "00130",
      "situacao": "Encerrado",
      "centroCusto": "365 - Ger. Unidade - HDO",
      "destinacao": "PRÓPRIO"
    }
  ],
  "itabuna-ba": [
    {
      "nomeImovel": "ITABUNA - LOGÍSTICA",
      "cadastroPrefeitura": "01.0267.1014.5.001",
      "matricula": "20273",
      "codigoProcesso": "IPTU-2500-2430",
      "codigoLocalizacao": "02929",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1642482819 - ADM. LOGÍSTICA TSP ITABUNA - SVD",
      "destinacao": "TERCEIROS"
    }
  ],
  "itaitinga-ce": [
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO ITAITINGA",
      "cadastroPrefeitura": "35138",
      "matricula": "6375",
      "codigoProcesso": "IPTU-2500-2601",
      "codigoLocalizacao": "02845",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "83421030 - Apoio ADM - CD ITA",
      "destinacao": "LOCADO"
    }
  ],
  "itajai-sc": [
    {
      "nomeImovel": "ADMINISTRATIVO ITAJAÍ",
      "cadastroPrefeitura": "8196",
      "matricula": "ND",
      "codigoProcesso": "IPTU-2500-2433",
      "codigoLocalizacao": "02836",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "8594 - FACILITIES - IAI",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO ITAJAÍ",
      "cadastroPrefeitura": "809261",
      "matricula": "59101",
      "codigoProcesso": "IPTU-2500-0053",
      "codigoLocalizacao": "02846",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "5754 - APOIO ADM - CD IAI",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ESTACIONAMENTO ITAJAÍ",
      "cadastroPrefeitura": "20757",
      "matricula": "8594",
      "codigoProcesso": "IPTU-2500-2432",
      "codigoLocalizacao": "02870",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "8594 - FACILITIES - IAI",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ESTACIONAMENTO ITAJAÍ",
      "cadastroPrefeitura": "762218",
      "matricula": "20504",
      "codigoProcesso": "IPTU-2500-2431",
      "codigoLocalizacao": "02870",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "8594 - FACILITIES - IAI",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ESTACIONAMENTO ITAJAÍ",
      "cadastroPrefeitura": "8202",
      "matricula": "5703",
      "codigoProcesso": "IPTU-2500-0092",
      "codigoLocalizacao": "02870",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "8594 - FACILITIES - IAI",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "MERCATO SADIA ITAJAÍ",
      "cadastroPrefeitura": "8600",
      "matricula": "4858",
      "codigoProcesso": "IPTU-2500-1657",
      "codigoLocalizacao": "02893",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1688440680 - MERCADO BRF ITAJAÍ",
      "destinacao": "LOCADO"
    }
  ],
  "ivoti-rs": [
    {
      "nomeImovel": "IVOTI INDUSTRIA - BRF PET",
      "cadastroPrefeitura": "15087",
      "matricula": "832",
      "codigoProcesso": "IPTU-4135-0020",
      "codigoLocalizacao": "02931",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4136390054 - Administrativo PET",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "IVOTI INDUSTRIA - BRF PET",
      "cadastroPrefeitura": "12659",
      "matricula": "2371",
      "codigoProcesso": "IPTU-4135-0019",
      "codigoLocalizacao": "02931",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4136390054 - Administrativo PET",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "IVOTI INDUSTRIA - BRF PET",
      "cadastroPrefeitura": "12658",
      "matricula": "2370",
      "codigoProcesso": "IPTU-4135-0018",
      "codigoLocalizacao": "02931",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4136390054 - Administrativo PET",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "IVOTI INDUSTRIA - BRF PET",
      "cadastroPrefeitura": "12657",
      "matricula": "2369",
      "codigoProcesso": "IPTU-4135-0017",
      "codigoLocalizacao": "02931",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4136390054 - Administrativo PET",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "IVOTI INDUSTRIA - BRF PET",
      "cadastroPrefeitura": "12656",
      "matricula": "7012",
      "codigoProcesso": "IPTU-4135-0016",
      "codigoLocalizacao": "02931",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4136390054 - Administrativo PET",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "IVOTI INDUSTRIA - BRF PET",
      "cadastroPrefeitura": "12652",
      "matricula": "1048",
      "codigoProcesso": "IPTU-4135-0021",
      "codigoLocalizacao": "02931",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4136390054 - Administrativo PET",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "IVOTI INDUSTRIA - BRF PET",
      "cadastroPrefeitura": "12655",
      "matricula": "7011",
      "codigoProcesso": "IPTU-4135-0015",
      "codigoLocalizacao": "02931",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4136390054 - Administrativo PET",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "IVOTI INDUSTRIA - BRF PET",
      "cadastroPrefeitura": "12653",
      "matricula": "7009",
      "codigoProcesso": "IPTU-4135-0014",
      "codigoLocalizacao": "02931",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4136390054 - Administrativo PET",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "IVOTI INDUSTRIA - BRF PET",
      "cadastroPrefeitura": "12654",
      "matricula": "7010",
      "codigoProcesso": "IPTU-4135-0022",
      "codigoLocalizacao": "02931",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4136390054 - Administrativo PET",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "IMÓVEL IVOTI / RS - HERCOSUL ALIMENTOS",
      "cadastroPrefeitura": "",
      "matricula": "7119",
      "codigoProcesso": "IPTU-4144-0002",
      "codigoLocalizacao": "03360",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "6405335014 - Administrativo Ivoti - BRF PET",
      "destinacao": "PRÓPRIO"
    }
  ],
  "jatai-go": [
    {
      "nomeImovel": "GRÃOS JATAÍ",
      "cadastroPrefeitura": "23933O",
      "matricula": "47264",
      "codigoProcesso": "IPTU-2500-2434",
      "codigoLocalizacao": "02883",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2442 - COMPRA DE COMMODITIES - ESTRELA D´ALVA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "GRÃOS JATAÍ",
      "cadastroPrefeitura": "23933O",
      "matricula": "Não informado",
      "codigoProcesso": "IPTU-2500-2434",
      "codigoLocalizacao": "02883",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2442 - COMPRA DE COMMODITIES - ESTRELA D´ALVA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "GRÃOS JATAÍ",
      "cadastroPrefeitura": "23933ZZ",
      "matricula": "47264",
      "codigoProcesso": "IPTU-2500-0148",
      "codigoLocalizacao": "02883",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2388 - COMPRA DE COMMODITIES - JTI",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "JATAÍ - INCUBATÓRIO",
      "cadastroPrefeitura": "23933C1",
      "matricula": "32111",
      "codigoProcesso": "IPTU-2500-0160",
      "codigoLocalizacao": "00137",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1020111043 - AGRO. INCUBATORIO - JTI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JATAÍ - INDÚSTRIA",
      "cadastroPrefeitura": "23933J",
      "matricula": "25228",
      "codigoProcesso": "IPTU-2500-0161",
      "codigoLocalizacao": "00138",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1607 - GER. UNIDADE - JTI",
      "destinacao": "PRÓPRIO"
    }
  ],
  "jundiai-sp": [
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO JUNDIAÍ",
      "cadastroPrefeitura": "79.009.0007",
      "matricula": "70804",
      "codigoProcesso": "IPTU-2500-0054",
      "codigoLocalizacao": "02847",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "1610483054 - OPERACAO LOGISTICA CD - JDI",
      "destinacao": "LOCADO"
    }
  ],
  "lajeado-rs": [
    {
      "nomeImovel": "LAJEADO - CAPTAÇÃO DE ÁGUA",
      "cadastroPrefeitura": "36788",
      "matricula": "30443",
      "codigoProcesso": "IPTU-2500-0162",
      "codigoLocalizacao": "00139",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "328180246 - ADM. APOIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LAJEADO - INDÚSTRIA",
      "cadastroPrefeitura": "36133",
      "matricula": "75067",
      "codigoProcesso": "IPTU-2500-0165",
      "codigoLocalizacao": "00140",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "328180246 - ADM. APOIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LAJEADO - INDÚSTRIA",
      "cadastroPrefeitura": "46509",
      "matricula": "63874",
      "codigoProcesso": "IPTU-2500-0164",
      "codigoLocalizacao": "00140",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "328180246 - ADM. APOIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LAJEADO - INDÚSTRIA",
      "cadastroPrefeitura": "46529",
      "matricula": "32811",
      "codigoProcesso": "IPTU-2500-0163",
      "codigoLocalizacao": "00140",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "328180246 - ADM. APOIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LAJEADO - INDÚSTRIA",
      "cadastroPrefeitura": "46507",
      "matricula": "105027",
      "codigoProcesso": "IPTU-2500-0166",
      "codigoLocalizacao": "00140",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "328180246 - ADM. APOIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LAJEADO - OLVEBRA (CEREAIS)",
      "cadastroPrefeitura": "39460",
      "matricula": "9308",
      "codigoProcesso": "IPTU-2500-0168",
      "codigoLocalizacao": "00141",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "3736 - ADM. AGRO. - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LAJEADO - OLVEBRA (CEREAIS)",
      "cadastroPrefeitura": "44021",
      "matricula": "7758",
      "codigoProcesso": "IPTU-2500-0167",
      "codigoLocalizacao": "00141",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "3736 - ADM. AGRO. - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LAJEADO - POÇO 01",
      "cadastroPrefeitura": "52262",
      "matricula": "49168",
      "codigoProcesso": "IPTU-2500-0169",
      "codigoLocalizacao": "00142",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "328180246 - ADM. APOIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LAJEADO - SERBRF",
      "cadastroPrefeitura": "46499",
      "matricula": "28600",
      "codigoProcesso": "IPTU-2500-0170",
      "codigoLocalizacao": "00143",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "328180246 - ADM. APOIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LAJEADO - SERBRF",
      "cadastroPrefeitura": "46502",
      "matricula": "28600",
      "codigoProcesso": "IPTU-2500-0171",
      "codigoLocalizacao": "00143",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "328180246 - ADM. APOIO - LJD",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LAJEADO - SERBRF",
      "cadastroPrefeitura": "46501",
      "matricula": "28600",
      "codigoProcesso": "IPTU-2500-0172",
      "codigoLocalizacao": "00143",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "328180246 - ADM. APOIO - LJD",
      "destinacao": "PRÓPRIO"
    }
  ],
  "londrina-pr": [
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO LONDRINA",
      "cadastroPrefeitura": "02.0503.3.0003.0001",
      "matricula": "104043",
      "codigoProcesso": "IPTU-2500-2679",
      "codigoLocalizacao": "02848",
      "situacao": "Encerrado",
      "centroCusto": "101321070 - REAL ESTATE BRF",
      "destinacao": "LOCADO"
    }
  ],
  "lucas-do-rio-verde-mt": [
    {
      "nomeImovel": "ADMINISTRATIVO PROHAB",
      "cadastroPrefeitura": "13815",
      "matricula": "10333",
      "codigoProcesso": "IPTU-2500-2602",
      "codigoLocalizacao": "03304",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "AGATA 1363-N - QD 52 LT 40 - PROHAB - 20",
      "cadastroPrefeitura": "11407",
      "matricula": "12237",
      "codigoProcesso": "IPTU-2500-0816",
      "codigoLocalizacao": "00344",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1373-N - QD 52 LT 39 - PROHAB - 19",
      "cadastroPrefeitura": "11406",
      "matricula": "12236",
      "codigoProcesso": "IPTU-2500-0804",
      "codigoLocalizacao": "00343",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1378-N - QD 55 LT 2 - PROHAB - 42",
      "cadastroPrefeitura": "11653",
      "matricula": "12279",
      "codigoProcesso": "IPTU-2500-1004",
      "codigoLocalizacao": "00366",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1383-N - QD 52 LT 38 - PROHAB - 18",
      "cadastroPrefeitura": "11405",
      "matricula": "12235",
      "codigoProcesso": "IPTU-2500-0794",
      "codigoLocalizacao": "00342",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1388-N - QD 55 LT 3 - PROHAB - 43",
      "cadastroPrefeitura": "11655",
      "matricula": "12280",
      "codigoProcesso": "IPTU-2500-1014",
      "codigoLocalizacao": "00367",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1393-N - QD 52 LT 37 - PROHAB - 17",
      "cadastroPrefeitura": "11404",
      "matricula": "12234",
      "codigoProcesso": "IPTU-2500-0783",
      "codigoLocalizacao": "00341",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1398-N - QD 55 LT 4 - PROHAB - 44",
      "cadastroPrefeitura": "11656",
      "matricula": "12281",
      "codigoProcesso": "IPTU-2500-1023",
      "codigoLocalizacao": "00368",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1403-N - QD 52 LT 36 - PROHAB - 16",
      "cadastroPrefeitura": "11403",
      "matricula": "12233",
      "codigoProcesso": "IPTU-2500-0773",
      "codigoLocalizacao": "00340",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1408-N - QD 55 LT 5 - PROHAB - 45",
      "cadastroPrefeitura": "11658",
      "matricula": "12282",
      "codigoProcesso": "IPTU-2500-1034",
      "codigoLocalizacao": "00369",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1413-N - QD 52 LT 35 - PROHAB - 15",
      "cadastroPrefeitura": "11402",
      "matricula": "12232",
      "codigoProcesso": "IPTU-2500-0686",
      "codigoLocalizacao": "00339",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1418-N - QD 55 LT 6 - PROHAB - 46",
      "cadastroPrefeitura": "11660",
      "matricula": "12283",
      "codigoProcesso": "IPTU-2500-1044",
      "codigoLocalizacao": "00370",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1423-N - QD 52 LT 34 - PROHAB - 14",
      "cadastroPrefeitura": "11401",
      "matricula": "12231",
      "codigoProcesso": "IPTU-2500-0580",
      "codigoLocalizacao": "00338",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1428-N - QD 55 LT 7 - PROHAB - 47",
      "cadastroPrefeitura": "11670",
      "matricula": "12284",
      "codigoProcesso": "IPTU-2500-1055",
      "codigoLocalizacao": "00371",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1433-N - QD 52 LT 33 - PROHAB - 13",
      "cadastroPrefeitura": "11400",
      "matricula": "12230",
      "codigoProcesso": "IPTU-2500-0482",
      "codigoLocalizacao": "00337",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1438-N - QD 55 LT 8 - PROHAB - 48",
      "cadastroPrefeitura": "11672",
      "matricula": "12285",
      "codigoProcesso": "IPTU-2500-1065",
      "codigoLocalizacao": "00372",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1443-N - QD 52 LT 32 - PROHAB - 12",
      "cadastroPrefeitura": "11399",
      "matricula": "12229",
      "codigoProcesso": "IPTU-2500-0378",
      "codigoLocalizacao": "00336",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1448-N - QD 55 LT 9 - PROHAB - 49",
      "cadastroPrefeitura": "11676",
      "matricula": "12286",
      "codigoProcesso": "IPTU-2500-1076",
      "codigoLocalizacao": "00373",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1453-N - QD 52 LT 31 - PROHAB - 11",
      "cadastroPrefeitura": "11398",
      "matricula": "12228",
      "codigoProcesso": "IPTU-2500-0274",
      "codigoLocalizacao": "00335",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1458-N - QD 55 LT 10 - PROHAB - 50",
      "cadastroPrefeitura": "11677",
      "matricula": "12287",
      "codigoProcesso": "IPTU-2500-1087",
      "codigoLocalizacao": "00374",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1463-N - QD 52 LT 30 - PROHAB - 10",
      "cadastroPrefeitura": "11397",
      "matricula": "12227",
      "codigoProcesso": "IPTU-2500-0176",
      "codigoLocalizacao": "00334",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1473-N - QD 52 LT 29 - PROHAB - 9",
      "cadastroPrefeitura": "11396",
      "matricula": "12226",
      "codigoProcesso": "IPTU-2500-1491",
      "codigoLocalizacao": "00333",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1478-N - QD 55 LT 12 - PROHAB - 52",
      "cadastroPrefeitura": "11680",
      "matricula": "12289",
      "codigoProcesso": "IPTU-2500-1106",
      "codigoLocalizacao": "00376",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1483-N - QD 52 LT 28 - PROHAB - 8",
      "cadastroPrefeitura": "11395",
      "matricula": "12225",
      "codigoProcesso": "IPTU-2500-1389",
      "codigoLocalizacao": "00332",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1488-N - QD 55 LT 13 - PROHAB - 53",
      "cadastroPrefeitura": "11698",
      "matricula": "12290",
      "codigoProcesso": "IPTU-2500-1116",
      "codigoLocalizacao": "00377",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1498-N - QD 55 LT 14 - PROHAB - 54",
      "cadastroPrefeitura": "11699",
      "matricula": "12291",
      "codigoProcesso": "IPTU-2500-1127",
      "codigoLocalizacao": "00378",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1503-N - QD 52 LT 26 - PROHAB - 6",
      "cadastroPrefeitura": "11393",
      "matricula": "12223",
      "codigoProcesso": "IPTU-2500-1187",
      "codigoLocalizacao": "00330",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1508-N - QD 55 LT 15 - PROHAB - 55",
      "cadastroPrefeitura": "11701",
      "matricula": "12292",
      "codigoProcesso": "IPTU-2500-1137",
      "codigoLocalizacao": "00379",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1513-N - QD 52 LT 25 - PROHAB - 5",
      "cadastroPrefeitura": "11392",
      "matricula": "12222",
      "codigoProcesso": "IPTU-2500-1086",
      "codigoLocalizacao": "00329",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1518-N - QD 55 LT 16 - PROHAB - 56",
      "cadastroPrefeitura": "11702",
      "matricula": "12293",
      "codigoProcesso": "IPTU-2500-1147",
      "codigoLocalizacao": "00380",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1523-N - QD 52 LT 24 - PROHAB - 4",
      "cadastroPrefeitura": "11391",
      "matricula": "12221",
      "codigoProcesso": "IPTU-2500-0984",
      "codigoLocalizacao": "00328",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1528-N - QD 55 LT 17 - PROHAB - 57",
      "cadastroPrefeitura": "11741",
      "matricula": "12294",
      "codigoProcesso": "IPTU-2500-1157",
      "codigoLocalizacao": "00381",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1533-N - QD 52 LT 23 - PROHAB - 3",
      "cadastroPrefeitura": "11390",
      "matricula": "12220",
      "codigoProcesso": "IPTU-2500-0900",
      "codigoLocalizacao": "00327",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1538-N - QD 55 LT 18 - PROHAB - 58",
      "cadastroPrefeitura": "11742",
      "matricula": "12295",
      "codigoProcesso": "IPTU-2500-1165",
      "codigoLocalizacao": "00382",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1543-N - QD 52 LT 22 - PROHAB - 2",
      "cadastroPrefeitura": "11389",
      "matricula": "12219",
      "codigoProcesso": "IPTU-2500-0815",
      "codigoLocalizacao": "00326",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1548-N - QD 55 LT 19 - PROHAB - 59",
      "cadastroPrefeitura": "11743",
      "matricula": "12296",
      "codigoProcesso": "IPTU-2500-1176",
      "codigoLocalizacao": "00383",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1553-N - QD 52 LT 21 - PROHAB - 1",
      "cadastroPrefeitura": "11388",
      "matricula": "12218",
      "codigoProcesso": "IPTU-2500-0175",
      "codigoLocalizacao": "00325",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1579-N - QD 53 LT 40 - PROHAB - 40",
      "cadastroPrefeitura": "11646",
      "matricula": "12277",
      "codigoProcesso": "IPTU-2500-0985",
      "codigoLocalizacao": "00364",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1582-N - QD 56 LT 1 - PROHAB - 61",
      "cadastroPrefeitura": "11562",
      "matricula": "12298",
      "codigoProcesso": "IPTU-2500-1196",
      "codigoLocalizacao": "00385",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1589-N - QD 53 LT 39 - PROHAB - 39",
      "cadastroPrefeitura": "11696",
      "matricula": "12276",
      "codigoProcesso": "IPTU-2500-0975",
      "codigoLocalizacao": "00363",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1592-N - QD 56 LT 2 - PROHAB - 62",
      "cadastroPrefeitura": "11563",
      "matricula": "12299",
      "codigoProcesso": "IPTU-2500-1207",
      "codigoLocalizacao": "00386",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1602-N - QD 56 LT 3 - PROHAB - 63",
      "cadastroPrefeitura": "11564",
      "matricula": "12300",
      "codigoProcesso": "IPTU-2500-1217",
      "codigoLocalizacao": "00387",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1609-N - QD 53 LT 37 - PROHAB - 37",
      "cadastroPrefeitura": "11694",
      "matricula": "12274",
      "codigoProcesso": "IPTU-2500-0956",
      "codigoLocalizacao": "00361",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1612-N - QD 56 LT 4 - PROHAB - 64",
      "cadastroPrefeitura": "11565",
      "matricula": "12301",
      "codigoProcesso": "IPTU-2500-1228",
      "codigoLocalizacao": "00388",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1622-N - QD 56 LT 5 - PROHAB - 65",
      "cadastroPrefeitura": "11566",
      "matricula": "12302",
      "codigoProcesso": "IPTU-2500-1239",
      "codigoLocalizacao": "00389",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1629-N - QD 53 LT 35 - PROHAB - 35",
      "cadastroPrefeitura": "11692",
      "matricula": "12272",
      "codigoProcesso": "IPTU-2500-0946",
      "codigoLocalizacao": "00359",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1632-N - QD 56 LT 6 - PROHAB - 66",
      "cadastroPrefeitura": "11567",
      "matricula": "12303",
      "codigoProcesso": "IPTU-2500-1249",
      "codigoLocalizacao": "00390",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1639-N - QD 53 LT 34 - PROHAB - 34",
      "cadastroPrefeitura": "11691",
      "matricula": "12271",
      "codigoProcesso": "IPTU-2500-0938",
      "codigoLocalizacao": "00358",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1642-N - QD 56 LT 7 - PROHAB - 67",
      "cadastroPrefeitura": "11568",
      "matricula": "12304",
      "codigoProcesso": "IPTU-2500-1259",
      "codigoLocalizacao": "00391",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1652-N - QD 56 LT 8 - PROHAB - 68",
      "cadastroPrefeitura": "11569",
      "matricula": "12305",
      "codigoProcesso": "IPTU-2500-1270",
      "codigoLocalizacao": "00392",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1662-N - QD 56 LT 9 - PROHAB - 69",
      "cadastroPrefeitura": "11570",
      "matricula": "12306",
      "codigoProcesso": "IPTU-2500-1280",
      "codigoLocalizacao": "00393",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1672-N - QD 56 LT 10 - PROHAB - 70",
      "cadastroPrefeitura": "11571",
      "matricula": "12307",
      "codigoProcesso": "IPTU-2500-1289",
      "codigoLocalizacao": "00394",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1679-N - QD 53 LT 30 - PROHAB - 30",
      "cadastroPrefeitura": "11687",
      "matricula": "12267",
      "codigoProcesso": "IPTU-2500-0901",
      "codigoLocalizacao": "00354",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1682-N - QD 56 LT 11 - PROHAB - 71",
      "cadastroPrefeitura": "11572",
      "matricula": "12308",
      "codigoProcesso": "IPTU-2500-1300",
      "codigoLocalizacao": "00395",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1689-N - QD 53 LT 29 - PROHAB - 29",
      "cadastroPrefeitura": "11686",
      "matricula": "12266",
      "codigoProcesso": "IPTU-2500-0899",
      "codigoLocalizacao": "00353",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1692-N - QD 56 LT 12 - PROHAB - 72",
      "cadastroPrefeitura": "11573",
      "matricula": "12309",
      "codigoProcesso": "IPTU-2500-1310",
      "codigoLocalizacao": "00396",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1699-N - QD 53 LT 28 - PROHAB - 28",
      "cadastroPrefeitura": "11685",
      "matricula": "12265",
      "codigoProcesso": "IPTU-2500-0897",
      "codigoLocalizacao": "00352",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1702-N - QD 56 LT 13 - PROHAB - 73",
      "cadastroPrefeitura": "11574",
      "matricula": "12310",
      "codigoProcesso": "IPTU-2500-1319",
      "codigoLocalizacao": "00397",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1709-N - QD 53 LT 27 - PROHAB - 27",
      "cadastroPrefeitura": "11684",
      "matricula": "12264",
      "codigoProcesso": "IPTU-2500-0888",
      "codigoLocalizacao": "00351",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1712-N - QD 56 LT 14 - PROHAB - 74",
      "cadastroPrefeitura": "11575",
      "matricula": "12311",
      "codigoProcesso": "IPTU-2500-1330",
      "codigoLocalizacao": "00398",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1719-N - QD 53 LT 26 - PROHAB - 26",
      "cadastroPrefeitura": "11683",
      "matricula": "12263",
      "codigoProcesso": "IPTU-2500-0877",
      "codigoLocalizacao": "00350",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1722-N - QD 56 LT 15 - PROHAB - 75",
      "cadastroPrefeitura": "11576",
      "matricula": "12312",
      "codigoProcesso": "IPTU-2500-1339",
      "codigoLocalizacao": "00399",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1729-N - QD 53 LT 25 - PROHAB - 25",
      "cadastroPrefeitura": "11682",
      "matricula": "12262",
      "codigoProcesso": "IPTU-2500-0866",
      "codigoLocalizacao": "00349",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1732-N - QD 56 LT 16 - PROHAB - 76",
      "cadastroPrefeitura": "11577",
      "matricula": "12313",
      "codigoProcesso": "IPTU-2500-1783",
      "codigoLocalizacao": "00400",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1739-N - QD 53 LT 24 - PROHAB - 24",
      "cadastroPrefeitura": "11681",
      "matricula": "12261",
      "codigoProcesso": "IPTU-2500-0855",
      "codigoLocalizacao": "00348",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1749-N - QD 53 LT 23 - PROHAB - 23",
      "cadastroPrefeitura": "11679",
      "matricula": "12260",
      "codigoProcesso": "IPTU-2500-0844",
      "codigoLocalizacao": "00347",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1752-N - QD 56 LT 18 - PROHAB - 78",
      "cadastroPrefeitura": "11579",
      "matricula": "12315",
      "codigoProcesso": "IPTU-2500-1368",
      "codigoLocalizacao": "00402",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1759-N - QD 53 LT 22 - PROHAB - 22",
      "cadastroPrefeitura": "11675",
      "matricula": "12259",
      "codigoProcesso": "IPTU-2500-0833",
      "codigoLocalizacao": "00346",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1762-N - QD 56 LT 19 - PROHAB - 79",
      "cadastroPrefeitura": "11580",
      "matricula": "12316",
      "codigoProcesso": "IPTU-2500-1379",
      "codigoLocalizacao": "00403",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1769-N - QD 53 LT 21 - PROHAB - 21",
      "cadastroPrefeitura": "11647",
      "matricula": "12258",
      "codigoProcesso": "IPTU-2500-1690",
      "codigoLocalizacao": "00345",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AGATA 1772-N - QD 56 LT 20 - PROHAB - 80",
      "cadastroPrefeitura": "11581",
      "matricula": "12317",
      "codigoProcesso": "IPTU-2500-1390",
      "codigoLocalizacao": "00404",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA - 1545-N - QD 44 LT 29 - PROHAB - 587",
      "cadastroPrefeitura": "13805",
      "matricula": "11936",
      "codigoProcesso": "IPTU-2500-1173",
      "codigoLocalizacao": "00911",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1005-N - QD 38C LT 19 - PROHAB - 137",
      "cadastroPrefeitura": "13696",
      "matricula": "11865",
      "codigoProcesso": "IPTU-2500-0551",
      "codigoLocalizacao": "00461",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1015-N - QD 38C LT 18 - PROHAB - 136",
      "cadastroPrefeitura": "13695",
      "matricula": "11864",
      "codigoProcesso": "IPTU-2500-0541",
      "codigoLocalizacao": "00460",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1025-N - QD 38C LT 17 - PROHAB - 135",
      "cadastroPrefeitura": "13694",
      "matricula": "11863",
      "codigoProcesso": "IPTU-2500-0530",
      "codigoLocalizacao": "00459",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1035-N - QD 38C LT 16 - PROHAB - 134",
      "cadastroPrefeitura": "13693",
      "matricula": "11862",
      "codigoProcesso": "IPTU-2500-0519",
      "codigoLocalizacao": "00458",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1045-N - QD 38C LT 15 - PROHAB - 133",
      "cadastroPrefeitura": "13692",
      "matricula": "11861",
      "codigoProcesso": "IPTU-2500-0508",
      "codigoLocalizacao": "00457",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1055-N - QD 38C LT 14 - PROHAB - 132",
      "cadastroPrefeitura": "13691",
      "matricula": "11860",
      "codigoProcesso": "IPTU-2500-0501",
      "codigoLocalizacao": "00456",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1095-N - QD 42 LT 33 - PROHAB - 170",
      "cadastroPrefeitura": "13743",
      "matricula": "11899",
      "codigoProcesso": "IPTU-2500-0784",
      "codigoLocalizacao": "00494",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1115-N - QD 42 LT 31 - PROHAB - 169",
      "cadastroPrefeitura": "13741",
      "matricula": "11897",
      "codigoProcesso": "IPTU-2500-0782",
      "codigoLocalizacao": "00493",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1125-N - QD 42 LT 30 - PROHAB - 168",
      "cadastroPrefeitura": "13740",
      "matricula": "11896",
      "codigoProcesso": "IPTU-2500-0781",
      "codigoLocalizacao": "00492",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1135-N - QD 42 LT 29 - PROHAB - 167",
      "cadastroPrefeitura": "13739",
      "matricula": "11895",
      "codigoProcesso": "IPTU-2500-0780",
      "codigoLocalizacao": "00491",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1145-N - QD 42 LT 28 - PROHAB - 166",
      "cadastroPrefeitura": "13738",
      "matricula": "11894",
      "codigoProcesso": "IPTU-2500-0779",
      "codigoLocalizacao": "00490",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1165-N - QD 42 LT 26 - PROHAB - 164",
      "cadastroPrefeitura": "13736",
      "matricula": "11892",
      "codigoProcesso": "IPTU-2500-0778",
      "codigoLocalizacao": "00488",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1175-N - QD 42 LT 25 - PROHAB - 163",
      "cadastroPrefeitura": "13735",
      "matricula": "11891",
      "codigoProcesso": "IPTU-2500-0777",
      "codigoLocalizacao": "00487",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1180-N - QD 45 LT 9 - PROHAB - 210",
      "cadastroPrefeitura": "11209",
      "matricula": "11946",
      "codigoProcesso": "IPTU-2500-0824",
      "codigoLocalizacao": "00534",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1185-N - QD 42 LT 24 - PROHAB - 162",
      "cadastroPrefeitura": "13734",
      "matricula": "11890",
      "codigoProcesso": "IPTU-2500-0776",
      "codigoLocalizacao": "00486",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1190-N - QD 45 LT 10 - PROHAB - 211",
      "cadastroPrefeitura": "11211",
      "matricula": "11947",
      "codigoProcesso": "IPTU-2500-0825",
      "codigoLocalizacao": "00535",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1195-N - QD 42 LT 23 - PROHAB - 161",
      "cadastroPrefeitura": "13733",
      "matricula": "11889",
      "codigoProcesso": "IPTU-2500-0775",
      "codigoLocalizacao": "00485",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1200-N - QD 45 LT 11 - PROHAB - 212",
      "cadastroPrefeitura": "11213",
      "matricula": "11948",
      "codigoProcesso": "IPTU-2500-0826",
      "codigoLocalizacao": "00536",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1205-N - QD 42 LT 22 - PROHAB - 160",
      "cadastroPrefeitura": "13732",
      "matricula": "11888",
      "codigoProcesso": "IPTU-2500-0774",
      "codigoLocalizacao": "00484",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1210-N - QD 45 LT 12 - PROHAB - 213",
      "cadastroPrefeitura": "11214",
      "matricula": "11949",
      "codigoProcesso": "IPTU-2500-0827",
      "codigoLocalizacao": "00537",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1215-N - QD 42 LT 21 - PROHAB - 159",
      "cadastroPrefeitura": "13731",
      "matricula": "11887",
      "codigoProcesso": "IPTU-2500-0772",
      "codigoLocalizacao": "00483",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1225-N - QD 42 LT 20 - PROHAB - 158",
      "cadastroPrefeitura": "13730",
      "matricula": "11886",
      "codigoProcesso": "IPTU-2500-0769",
      "codigoLocalizacao": "00482",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1230-N - QD 45 LT 14 - PROHAB - 215",
      "cadastroPrefeitura": "11218",
      "matricula": "11951",
      "codigoProcesso": "IPTU-2500-0828",
      "codigoLocalizacao": "00539",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1235-N - QD 42 LT 19 - PROHAB - 157",
      "cadastroPrefeitura": "13729",
      "matricula": "11886",
      "codigoProcesso": "IPTU-2500-1922",
      "codigoLocalizacao": "00481",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1240-N - QD 45 LT 15 - PROHAB - 216",
      "cadastroPrefeitura": "11220",
      "matricula": "11952",
      "codigoProcesso": "IPTU-2500-0829",
      "codigoLocalizacao": "00540",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1245-N - QD 42 LT 18 - PROHAB - 156",
      "cadastroPrefeitura": "13728",
      "matricula": "11884",
      "codigoProcesso": "IPTU-2500-0748",
      "codigoLocalizacao": "00480",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1250-N - QD 45 LT 16 - PROHAB - 217",
      "cadastroPrefeitura": "11222",
      "matricula": "11953",
      "codigoProcesso": "IPTU-2500-0830",
      "codigoLocalizacao": "00541",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1255-N - QD 42 LT 17 - PROHAB - 155",
      "cadastroPrefeitura": "13727",
      "matricula": "11883",
      "codigoProcesso": "IPTU-2500-0737",
      "codigoLocalizacao": "00479",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1260-N - QD 45 LT 17 - PROHAB - 218",
      "cadastroPrefeitura": "11224",
      "matricula": "11954",
      "codigoProcesso": "IPTU-2500-0831",
      "codigoLocalizacao": "00542",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1265-N - QD 42 LT 16 - PROHAB - 154",
      "cadastroPrefeitura": "13726",
      "matricula": "11882",
      "codigoProcesso": "IPTU-2500-0727",
      "codigoLocalizacao": "00478",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1270-N - QD 45 LT 18 - PROHAB - 219",
      "cadastroPrefeitura": "11225",
      "matricula": "11955",
      "codigoProcesso": "IPTU-2500-0832",
      "codigoLocalizacao": "00543",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1280-N - QD 45 LT 19 - PROHAB - 220",
      "cadastroPrefeitura": "11227",
      "matricula": "11956",
      "codigoProcesso": "IPTU-2500-0834",
      "codigoLocalizacao": "00544",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1285-N - QD 42 LT 14 - PROHAB - 152",
      "cadastroPrefeitura": "13724",
      "matricula": "11880",
      "codigoProcesso": "IPTU-2500-0708",
      "codigoLocalizacao": "00476",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1290-N - QD 45 LT 20 - PROHAB - 221",
      "cadastroPrefeitura": "11229",
      "matricula": "11957",
      "codigoProcesso": "IPTU-2500-0835",
      "codigoLocalizacao": "00545",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1310-N - QD 43 LT 33 - PROHAB - 190",
      "cadastroPrefeitura": "13776",
      "matricula": "11919",
      "codigoProcesso": "IPTU-2500-0805",
      "codigoLocalizacao": "00514",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1320-N - QD 43 LT 32 - PROHAB - 189",
      "cadastroPrefeitura": "13775",
      "matricula": "11918",
      "codigoProcesso": "IPTU-2500-0803",
      "codigoLocalizacao": "00513",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1320-N - QD 46 LT 1 - PROHAB - 222",
      "cadastroPrefeitura": "11157",
      "matricula": "11978",
      "codigoProcesso": "IPTU-2500-0836",
      "codigoLocalizacao": "00546",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1330-N - QD 43 LT 31 - PROHAB - 188",
      "cadastroPrefeitura": "13774",
      "matricula": "11917",
      "codigoProcesso": "IPTU-2500-0802",
      "codigoLocalizacao": "00512",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1330-N - QD 46 LT 2 - PROHAB - 223",
      "cadastroPrefeitura": "11158",
      "matricula": "11979",
      "codigoProcesso": "IPTU-2500-0837",
      "codigoLocalizacao": "00547",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1340-N - QD 43 LT 30 - PROHAB - 187",
      "cadastroPrefeitura": "13773",
      "matricula": "11916",
      "codigoProcesso": "IPTU-2500-0801",
      "codigoLocalizacao": "00511",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1340-N - QD 46 LT 3 - PROHAB - 224",
      "cadastroPrefeitura": "11159",
      "matricula": "11980",
      "codigoProcesso": "IPTU-2500-0838",
      "codigoLocalizacao": "00548",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1350-N - QD 43 LT 29 - PROHAB - 186",
      "cadastroPrefeitura": "13772",
      "matricula": "11915",
      "codigoProcesso": "IPTU-2500-0800",
      "codigoLocalizacao": "00510",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1350-N - QD 46 LT 4 - PROHAB - 225",
      "cadastroPrefeitura": "11160",
      "matricula": "11981",
      "codigoProcesso": "IPTU-2500-0839",
      "codigoLocalizacao": "00549",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1360-N - QD 43 LT 28 - PROHAB - 185",
      "cadastroPrefeitura": "13771",
      "matricula": "11914",
      "codigoProcesso": "IPTU-2500-0799",
      "codigoLocalizacao": "00509",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1360-N - QD 46 LT 5 - PROHAB - 226",
      "cadastroPrefeitura": "11161",
      "matricula": "11982",
      "codigoProcesso": "IPTU-2500-0840",
      "codigoLocalizacao": "00550",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1370-N - QD 43 LT 27 - PROHAB - 184",
      "cadastroPrefeitura": "13770",
      "matricula": "11913",
      "codigoProcesso": "IPTU-2500-0798",
      "codigoLocalizacao": "00508",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1370-N - QD 46 LT 6 - PROHAB - 227",
      "cadastroPrefeitura": "11162",
      "matricula": "11983",
      "codigoProcesso": "IPTU-2500-0841",
      "codigoLocalizacao": "00551",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1380-N - QD 46 LT 7 - PROHAB - 228",
      "cadastroPrefeitura": "11163",
      "matricula": "11984",
      "codigoProcesso": "IPTU-2500-0842",
      "codigoLocalizacao": "00552",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1390-N - QD 43 LT 25 - PROHAB - 182",
      "cadastroPrefeitura": "13768",
      "matricula": "11911",
      "codigoProcesso": "IPTU-2500-0797",
      "codigoLocalizacao": "00506",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1390-N - QD 46 LT 8 - PROHAB - 229",
      "cadastroPrefeitura": "11164",
      "matricula": "11985",
      "codigoProcesso": "IPTU-2500-0843",
      "codigoLocalizacao": "00553",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1400-N - QD 43 LT 24 - PROHAB - 181",
      "cadastroPrefeitura": "13767",
      "matricula": "11910",
      "codigoProcesso": "IPTU-2500-0796",
      "codigoLocalizacao": "00505",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1400-N - QD 46 LT 9 - PROHAB - 230",
      "cadastroPrefeitura": "11165",
      "matricula": "11986",
      "codigoProcesso": "IPTU-2500-0845",
      "codigoLocalizacao": "00554",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1410-N - QD 43 LT 23 - PROHAB - 180",
      "cadastroPrefeitura": "13766",
      "matricula": "11909",
      "codigoProcesso": "IPTU-2500-0795",
      "codigoLocalizacao": "00504",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1410-N - QD 46 LT 10 - PROHAB - 231",
      "cadastroPrefeitura": "11166",
      "matricula": "11987",
      "codigoProcesso": "IPTU-2500-0846",
      "codigoLocalizacao": "00555",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1420-N - QD 43 LT 22 - PROHAB - 179",
      "cadastroPrefeitura": "13765",
      "matricula": "11908",
      "codigoProcesso": "IPTU-2500-0793",
      "codigoLocalizacao": "00503",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1420-N - QD 46 LT 11 - PROHAB - 232",
      "cadastroPrefeitura": "11167",
      "matricula": "11988",
      "codigoProcesso": "IPTU-2500-0847",
      "codigoLocalizacao": "00556",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1430-N - QD 43 LT 21 - PROHAB - 178",
      "cadastroPrefeitura": "13764",
      "matricula": "11907",
      "codigoProcesso": "IPTU-2500-0792",
      "codigoLocalizacao": "00502",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1430-N - QD 46 LT 12 - PROHAB - 233",
      "cadastroPrefeitura": "11168",
      "matricula": "11989",
      "codigoProcesso": "IPTU-2500-0848",
      "codigoLocalizacao": "00557",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1440-N - QD 43 LT 20 - PROHAB - 177",
      "cadastroPrefeitura": "13763",
      "matricula": "11906",
      "codigoProcesso": "IPTU-2500-0791",
      "codigoLocalizacao": "00501",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1440-N - QD 46 LT 13 - PROHAB - 234",
      "cadastroPrefeitura": "11169",
      "matricula": "11990",
      "codigoProcesso": "IPTU-2500-0849",
      "codigoLocalizacao": "00558",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1450-N - QD 43 LT 19 - PROHAB - 176",
      "cadastroPrefeitura": "13762",
      "matricula": "11905",
      "codigoProcesso": "IPTU-2500-0790",
      "codigoLocalizacao": "00500",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1450-N - QD 46 LT 14 - PROHAB - 235",
      "cadastroPrefeitura": "11170",
      "matricula": "11991",
      "codigoProcesso": "IPTU-2500-0850",
      "codigoLocalizacao": "00559",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1460-N - QD 43 LT 18 - PROHAB - 175",
      "cadastroPrefeitura": "13761",
      "matricula": "11904",
      "codigoProcesso": "IPTU-2500-0789",
      "codigoLocalizacao": "00499",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1460-N - QD 46 LT 15 - PROHAB - 236",
      "cadastroPrefeitura": "11171",
      "matricula": "11992",
      "codigoProcesso": "IPTU-2500-0851",
      "codigoLocalizacao": "00560",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1470-N - QD 43 LT 17 - PROHAB - 174",
      "cadastroPrefeitura": "13760",
      "matricula": "11903",
      "codigoProcesso": "IPTU-2500-0788",
      "codigoLocalizacao": "00498",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1470-N - QD 46 LT 16 - PROHAB - 237",
      "cadastroPrefeitura": "11172",
      "matricula": "11993",
      "codigoProcesso": "IPTU-2500-0852",
      "codigoLocalizacao": "00561",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1480-N - QD 43 LT 16 - PROHAB - 173",
      "cadastroPrefeitura": "13759",
      "matricula": "11902",
      "codigoProcesso": "IPTU-2500-0787",
      "codigoLocalizacao": "00497",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1480-N - QD 46 LT 17 - PROHAB - 238",
      "cadastroPrefeitura": "11173",
      "matricula": "11994",
      "codigoProcesso": "IPTU-2500-0853",
      "codigoLocalizacao": "00562",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1490-N - QD 43 LT 15 - PROHAB - 172",
      "cadastroPrefeitura": "13758",
      "matricula": "11901",
      "codigoProcesso": "IPTU-2500-0786",
      "codigoLocalizacao": "00496",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1490-N - QD 46 LT 18 - PROHAB - 239",
      "cadastroPrefeitura": "11174",
      "matricula": "11995",
      "codigoProcesso": "IPTU-2500-0854",
      "codigoLocalizacao": "00563",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1500-N - QD 43 LT 14 - PROHAB - 171",
      "cadastroPrefeitura": "13757",
      "matricula": "11900",
      "codigoProcesso": "IPTU-2500-0785",
      "codigoLocalizacao": "00495",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1500-N - QD 46 LT 19 - PROHAB - 240",
      "cadastroPrefeitura": "11175",
      "matricula": "11996",
      "codigoProcesso": "IPTU-2500-0856",
      "codigoLocalizacao": "00564",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1510-N - QD 46 LT 20 - PROHAB - 241",
      "cadastroPrefeitura": "11176",
      "matricula": "11997",
      "codigoProcesso": "IPTU-2500-0857",
      "codigoLocalizacao": "00565",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1530-N - QD 47 LT 1 - PROHAB - 242",
      "cadastroPrefeitura": "11697",
      "matricula": "12018",
      "codigoProcesso": "IPTU-2500-0858",
      "codigoLocalizacao": "00566",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1535-N - QD 44 LT 30 - PROHAB - 207",
      "cadastroPrefeitura": "13806",
      "matricula": "11937",
      "codigoProcesso": "IPTU-2500-0823",
      "codigoLocalizacao": "00531",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1540-N - QD 47 LT 2 - PROHAB - 243",
      "cadastroPrefeitura": "11700",
      "matricula": "12019",
      "codigoProcesso": "IPTU-2500-0859",
      "codigoLocalizacao": "00567",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1550-N - QD 47 LT 3 - PROHAB - 244",
      "cadastroPrefeitura": "11703",
      "matricula": "12020",
      "codigoProcesso": "IPTU-2500-0860",
      "codigoLocalizacao": "00568",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1555-N - QD 44 LT 28 - PROHAB - 206",
      "cadastroPrefeitura": "13804",
      "matricula": "11935",
      "codigoProcesso": "IPTU-2500-0822",
      "codigoLocalizacao": "00530",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1560-N - QD 47 LT 4 - PROHAB - 245",
      "cadastroPrefeitura": "11704",
      "matricula": "12021",
      "codigoProcesso": "IPTU-2500-0861",
      "codigoLocalizacao": "00569",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1570-N - QD 47 LT 5 - PROHAB - 246",
      "cadastroPrefeitura": "11705",
      "matricula": "12022",
      "codigoProcesso": "IPTU-2500-0862",
      "codigoLocalizacao": "00570",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1575-N - QD 44 LT 26 - PROHAB - 204",
      "cadastroPrefeitura": "13802",
      "matricula": "11933",
      "codigoProcesso": "IPTU-2500-0821",
      "codigoLocalizacao": "00528",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1580-N - QD 47 LT 6 - PROHAB - 247",
      "cadastroPrefeitura": "11706",
      "matricula": "12023",
      "codigoProcesso": "IPTU-2500-0863",
      "codigoLocalizacao": "00571",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1585-N - QD 44 LT 25 - PROHAB - 203",
      "cadastroPrefeitura": "13801",
      "matricula": "11932",
      "codigoProcesso": "IPTU-2500-0820",
      "codigoLocalizacao": "00527",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1590-N - QD 47 LT 7 - PROHAB - 248",
      "cadastroPrefeitura": "11707",
      "matricula": "12024",
      "codigoProcesso": "IPTU-2500-0864",
      "codigoLocalizacao": "00572",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1595-N - QD 44 LT 24 - PROHAB - 202",
      "cadastroPrefeitura": "13800",
      "matricula": "11931",
      "codigoProcesso": "IPTU-2500-0819",
      "codigoLocalizacao": "00526",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1600-N - QD 47 LT 8 - PROHAB - 249",
      "cadastroPrefeitura": "11708",
      "matricula": "12025",
      "codigoProcesso": "IPTU-2500-0865",
      "codigoLocalizacao": "00573",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1605-N - QD 44 LT 23 - PROHAB - 201",
      "cadastroPrefeitura": "13799",
      "matricula": "11930",
      "codigoProcesso": "IPTU-2500-0818",
      "codigoLocalizacao": "00525",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1610-N - QD 47 LT 9 - PROHAB - 250",
      "cadastroPrefeitura": "11709",
      "matricula": "12026",
      "codigoProcesso": "IPTU-2500-0867",
      "codigoLocalizacao": "00574",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1615-N - QD 44 LT 22 - PROHAB - 200",
      "cadastroPrefeitura": "13798",
      "matricula": "11929",
      "codigoProcesso": "IPTU-2500-0817",
      "codigoLocalizacao": "00524",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1620-N - QD 47 LT 10 - PROHAB - 251",
      "cadastroPrefeitura": "11710",
      "matricula": "12027",
      "codigoProcesso": "IPTU-2500-0868",
      "codigoLocalizacao": "00575",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1625-N - QD 44 LT 21 - PROHAB - 199",
      "cadastroPrefeitura": "13797",
      "matricula": "11928",
      "codigoProcesso": "IPTU-2500-0814",
      "codigoLocalizacao": "00523",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1630-N - QD 47 LT 11 - PROHAB - 252",
      "cadastroPrefeitura": "11711",
      "matricula": "12028",
      "codigoProcesso": "IPTU-2500-0869",
      "codigoLocalizacao": "00576",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1635-N - QD 44 LT 20 - PROHAB - 198",
      "cadastroPrefeitura": "13796",
      "matricula": "11927",
      "codigoProcesso": "IPTU-2500-0813",
      "codigoLocalizacao": "00522",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1640-N - QD 47 LT 12 - PROHAB - 253",
      "cadastroPrefeitura": "11712",
      "matricula": "12029",
      "codigoProcesso": "IPTU-2500-0870",
      "codigoLocalizacao": "00577",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1645-N - QD 44 LT 19 - PROHAB - 197",
      "cadastroPrefeitura": "13795",
      "matricula": "11926",
      "codigoProcesso": "IPTU-2500-0812",
      "codigoLocalizacao": "00521",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1650-N - QD 47 LT 13 - PROHAB - 254",
      "cadastroPrefeitura": "11713",
      "matricula": "12030",
      "codigoProcesso": "IPTU-2500-0871",
      "codigoLocalizacao": "00578",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1655-N - QD 44 LT 18 - PROHAB - 196",
      "cadastroPrefeitura": "13794",
      "matricula": "11925",
      "codigoProcesso": "IPTU-2500-0811",
      "codigoLocalizacao": "00520",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1660-N - QD 47 LT 14 - PROHAB - 255",
      "cadastroPrefeitura": "11714",
      "matricula": "12031",
      "codigoProcesso": "IPTU-2500-0872",
      "codigoLocalizacao": "00579",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1665-N - QD 44 LT 17 - PROHAB - 195",
      "cadastroPrefeitura": "13793",
      "matricula": "11924",
      "codigoProcesso": "IPTU-2500-0810",
      "codigoLocalizacao": "00519",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1670-N - QD 47 LT 15 - PROHAB - 256",
      "cadastroPrefeitura": "11715",
      "matricula": "12032",
      "codigoProcesso": "IPTU-2500-0873",
      "codigoLocalizacao": "00580",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1675-N - QD 44 LT 16 - PROHAB - 194",
      "cadastroPrefeitura": "13792",
      "matricula": "11923",
      "codigoProcesso": "IPTU-2500-0809",
      "codigoLocalizacao": "00518",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1680-N - QD 47 LT 16 - PROHAB - 257",
      "cadastroPrefeitura": "11716",
      "matricula": "12033",
      "codigoProcesso": "IPTU-2500-0874",
      "codigoLocalizacao": "00581",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1685-N - QD 44 LT 15 - PROHAB - 193",
      "cadastroPrefeitura": "13791",
      "matricula": "11922",
      "codigoProcesso": "IPTU-2500-0808",
      "codigoLocalizacao": "00517",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1690-N - QD 47 LT 17 - PROHAB - 258",
      "cadastroPrefeitura": "11717",
      "matricula": "12034",
      "codigoProcesso": "IPTU-2500-0875",
      "codigoLocalizacao": "00582",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1695-N - QD 44 LT 14 - PROHAB - 192",
      "cadastroPrefeitura": "13790",
      "matricula": "11921",
      "codigoProcesso": "IPTU-2500-0807",
      "codigoLocalizacao": "00516",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1700-N - QD 47 LT 18 - PROHAB - 259",
      "cadastroPrefeitura": "11718",
      "matricula": "12035",
      "codigoProcesso": "IPTU-2500-0876",
      "codigoLocalizacao": "00583",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1705-N - QD 44 LT 13 - PROHAB - 191",
      "cadastroPrefeitura": "13789",
      "matricula": "11920",
      "codigoProcesso": "IPTU-2500-0806",
      "codigoLocalizacao": "00515",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1710-N - QD 47 LT 19 - PROHAB - 260",
      "cadastroPrefeitura": "11719",
      "matricula": "12036",
      "codigoProcesso": "IPTU-2500-0878",
      "codigoLocalizacao": "00584",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 1720-N - QD 47 LT 20 - PROHAB - 261",
      "cadastroPrefeitura": "11720",
      "matricula": "12037",
      "codigoProcesso": "IPTU-2500-0879",
      "codigoLocalizacao": "00585",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 321-N - QD 38 LT 21 - PROHAB - 90",
      "cadastroPrefeitura": "11990",
      "matricula": "11818",
      "codigoProcesso": "IPTU-2500-1492",
      "codigoLocalizacao": "00414",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 331-N - QD 38 LT 20 - PROHAB - 89",
      "cadastroPrefeitura": "11991",
      "matricula": "11817",
      "codigoProcesso": "IPTU-2500-1481",
      "codigoLocalizacao": "00413",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 341-N - QD 38 LT 19 - PROHAB - 88",
      "cadastroPrefeitura": "11992",
      "matricula": "11816",
      "codigoProcesso": "IPTU-2500-1470",
      "codigoLocalizacao": "00412",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 351-N - QD 38 LT 18 - PROHAB - 87",
      "cadastroPrefeitura": "11993",
      "matricula": "11815",
      "codigoProcesso": "IPTU-2500-1460",
      "codigoLocalizacao": "00411",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 361-N - QD 38 LT 17 - PROHAB - 86",
      "cadastroPrefeitura": "11994",
      "matricula": "11814",
      "codigoProcesso": "IPTU-2500-1450",
      "codigoLocalizacao": "00410",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 371-N - QD 38 LT 16 - PROHAB - 85",
      "cadastroPrefeitura": "11995",
      "matricula": "11813",
      "codigoProcesso": "IPTU-2500-1440",
      "codigoLocalizacao": "00409",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 381-N - QD 38 LT 15 - PROHAB - 84",
      "cadastroPrefeitura": "11996",
      "matricula": "11812",
      "codigoProcesso": "IPTU-2500-1429",
      "codigoLocalizacao": "00408",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 391-N - QD 38 LT 14 - PROHAB - 83",
      "cadastroPrefeitura": "11997",
      "matricula": "11811",
      "codigoProcesso": "IPTU-2500-1418",
      "codigoLocalizacao": "00407",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 401-N - QD 38 LT 13 - PROHAB - 82",
      "cadastroPrefeitura": "11998",
      "matricula": "11810",
      "codigoProcesso": "IPTU-2500-1408",
      "codigoLocalizacao": "00406",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 411-N - QD 38 LT 12 - PROHAB - 81",
      "cadastroPrefeitura": "12000",
      "matricula": "11809",
      "codigoProcesso": "IPTU-2500-1399",
      "codigoLocalizacao": "00405",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 437-N - QD 38A LT 33 - PROHAB - 111",
      "cadastroPrefeitura": "13644",
      "matricula": "11839",
      "codigoProcesso": "IPTU-2500-0286",
      "codigoLocalizacao": "00435",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 447-N - QD 38A LT 32 - PROHAB - 110",
      "cadastroPrefeitura": "13643",
      "matricula": "11838",
      "codigoProcesso": "IPTU-2500-0275",
      "codigoLocalizacao": "00434",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 457-N - QD 38A LT 31 - PROHAB - 109",
      "cadastroPrefeitura": "13642",
      "matricula": "11837",
      "codigoProcesso": "IPTU-2500-0264",
      "codigoLocalizacao": "00433",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 467-N - QD 38A LT 30 - PROHAB - 108",
      "cadastroPrefeitura": "13641",
      "matricula": "11836",
      "codigoProcesso": "IPTU-2500-0256",
      "codigoLocalizacao": "00432",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 477-N - QD 38A LT 29 - PROHAB - 107",
      "cadastroPrefeitura": "13640",
      "matricula": "11835",
      "codigoProcesso": "IPTU-2500-0246",
      "codigoLocalizacao": "00431",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 487-N - QD 38A LT 28 - PROHAB - 106",
      "cadastroPrefeitura": "13639",
      "matricula": "11834",
      "codigoProcesso": "IPTU-2500-0235",
      "codigoLocalizacao": "00430",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 497-N - QD 38A LT 27 - PROHAB - 105",
      "cadastroPrefeitura": "13638",
      "matricula": "11833",
      "codigoProcesso": "IPTU-2500-0224",
      "codigoLocalizacao": "00429",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 507-N - QD 38A LT 26 - PROHAB - 104",
      "cadastroPrefeitura": "13637",
      "matricula": "11832",
      "codigoProcesso": "IPTU-2500-0213",
      "codigoLocalizacao": "00428",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 517-N - QD 38A LT 25 - PROHAB - 103",
      "cadastroPrefeitura": "13636",
      "matricula": "11831",
      "codigoProcesso": "IPTU-2500-0204",
      "codigoLocalizacao": "00427",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 527-N - QD 38A LT 24 - PROHAB - 102",
      "cadastroPrefeitura": "13635",
      "matricula": "11830",
      "codigoProcesso": "IPTU-2500-0194",
      "codigoLocalizacao": "00426",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 537-N - QD 38A LT 23 - PROHAB - 101",
      "cadastroPrefeitura": "13634",
      "matricula": "11829",
      "codigoProcesso": "IPTU-2500-0186",
      "codigoLocalizacao": "00425",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 547-N - QD 38A LT 22 - PROHAB - 100",
      "cadastroPrefeitura": "13633",
      "matricula": "11828",
      "codigoProcesso": "IPTU-2500-0073",
      "codigoLocalizacao": "00424",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 557-N - QD 38A LT 21 - PROHAB - 99",
      "cadastroPrefeitura": "13632",
      "matricula": "11827",
      "codigoProcesso": "IPTU-2500-1584",
      "codigoLocalizacao": "00423",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 567-N - QD 38A LT 20 - PROHAB - 98",
      "cadastroPrefeitura": "13631",
      "matricula": "11826",
      "codigoProcesso": "IPTU-2500-1575",
      "codigoLocalizacao": "00422",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 577-N - QD 38A LT 19 - PROHAB - 97",
      "cadastroPrefeitura": "13630",
      "matricula": "11825",
      "codigoProcesso": "IPTU-2500-1564",
      "codigoLocalizacao": "00421",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 587-N - QD 38A LT 18 - PROHAB - 96",
      "cadastroPrefeitura": "13629",
      "matricula": "11824",
      "codigoProcesso": "IPTU-2500-1553",
      "codigoLocalizacao": "00420",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 597-N - QD 38A LT 17 - PROHAB - 95",
      "cadastroPrefeitura": "13628",
      "matricula": "11823",
      "codigoProcesso": "IPTU-2500-1542",
      "codigoLocalizacao": "00419",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 607-N - QD 38A LT 16 - PROHAB - 94",
      "cadastroPrefeitura": "13627",
      "matricula": "11822",
      "codigoProcesso": "IPTU-2500-1531",
      "codigoLocalizacao": "00418",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 617-N - QD 38A LT 15 - PROHAB - 93",
      "cadastroPrefeitura": "13626",
      "matricula": "11821",
      "codigoProcesso": "IPTU-2500-0068",
      "codigoLocalizacao": "00417",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 627-N - QD 38A LT 14 - PROHAB - 92",
      "cadastroPrefeitura": "13625",
      "matricula": "11820",
      "codigoProcesso": "IPTU-2500-1512",
      "codigoLocalizacao": "00416",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 671-N - QD 38B LT 31 - PROHAB - 129",
      "cadastroPrefeitura": "13675",
      "matricula": "11857",
      "codigoProcesso": "IPTU-2500-0471",
      "codigoLocalizacao": "00453",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 681-N - QD 38B LT 30 - PROHAB - 128",
      "cadastroPrefeitura": "13674",
      "matricula": "11856",
      "codigoProcesso": "IPTU-2500-0462",
      "codigoLocalizacao": "00452",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 691-N - QD 38B LT 29 - PROHAB - 127",
      "cadastroPrefeitura": "13673",
      "matricula": "11855",
      "codigoProcesso": "IPTU-2500-0451",
      "codigoLocalizacao": "00451",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 701-N - QD 38B LT 28 - PROHAB - 126",
      "cadastroPrefeitura": "13672",
      "matricula": "11854",
      "codigoProcesso": "IPTU-2500-0441",
      "codigoLocalizacao": "00450",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 711-N - QD 38B LT 27 - PROHAB - 125",
      "cadastroPrefeitura": "13671",
      "matricula": "11853",
      "codigoProcesso": "IPTU-2500-0430",
      "codigoLocalizacao": "00449",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 721-N - QD 38B LT 26 - PROHAB - 124",
      "cadastroPrefeitura": "13670",
      "matricula": "11852",
      "codigoProcesso": "IPTU-2500-0419",
      "codigoLocalizacao": "00448",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 731-N - QD 38B LT 25 - PROHAB - 123",
      "cadastroPrefeitura": "13669",
      "matricula": "11851",
      "codigoProcesso": "IPTU-2500-0410",
      "codigoLocalizacao": "00447",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 741-N - QD 38B LT 24 - PROHAB - 122",
      "cadastroPrefeitura": "13668",
      "matricula": "11850",
      "codigoProcesso": "IPTU-2500-0399",
      "codigoLocalizacao": "00446",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 751-N - QD 38B LT 23 - PROHAB - 121",
      "cadastroPrefeitura": "13667",
      "matricula": "11849",
      "codigoProcesso": "IPTU-2500-0388",
      "codigoLocalizacao": "00445",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 771-N - QD 38B LT 21 - PROHAB - 119",
      "cadastroPrefeitura": "13665",
      "matricula": "11847",
      "codigoProcesso": "IPTU-2500-0367",
      "codigoLocalizacao": "00443",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 781-N - QD 38B LT 20 - PROHAB - 118",
      "cadastroPrefeitura": "13664",
      "matricula": "11846",
      "codigoProcesso": "IPTU-2500-0356",
      "codigoLocalizacao": "00442",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 791-N - QD 38B LT 19 - PROHAB - 117",
      "cadastroPrefeitura": "13663",
      "matricula": "11845",
      "codigoProcesso": "IPTU-2500-0346",
      "codigoLocalizacao": "00441",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 811-N - QD 38B LT 17 - PROHAB - 115",
      "cadastroPrefeitura": "13661",
      "matricula": "11843",
      "codigoProcesso": "IPTU-2500-0327",
      "codigoLocalizacao": "00439",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 821-N - QD 38B LT 16 - PROHAB - 114",
      "cadastroPrefeitura": "13660",
      "matricula": "11842",
      "codigoProcesso": "IPTU-2500-0316",
      "codigoLocalizacao": "00438",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 831-N - QD 38B LT 15 - PROHAB - 113",
      "cadastroPrefeitura": "13659",
      "matricula": "11841",
      "codigoProcesso": "IPTU-2500-0306",
      "codigoLocalizacao": "00437",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 841-N - QD 38B LT 14 - PROHAB - 112",
      "cadastroPrefeitura": "13658",
      "matricula": "11840",
      "codigoProcesso": "IPTU-2500-0297",
      "codigoLocalizacao": "00436",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 865-N - QD 38C LT 33 - PROHAB - 151",
      "cadastroPrefeitura": "13710",
      "matricula": "11879",
      "codigoProcesso": "IPTU-2500-0698",
      "codigoLocalizacao": "00475",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 875-N - QD 38C LT 32 - PROHAB - 150",
      "cadastroPrefeitura": "13709",
      "matricula": "11878",
      "codigoProcesso": "IPTU-2500-0687",
      "codigoLocalizacao": "00474",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 895-N - QD 38C LT 30 - PROHAB - 148",
      "cadastroPrefeitura": "13707",
      "matricula": "11876",
      "codigoProcesso": "IPTU-2500-0666",
      "codigoLocalizacao": "00472",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 905-N - QD 38C LT 29 - PROHAB - 147",
      "cadastroPrefeitura": "13706",
      "matricula": "11875",
      "codigoProcesso": "IPTU-2500-0655",
      "codigoLocalizacao": "00471",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 915-N - QD 38C LT 28 - PROHAB - 146",
      "cadastroPrefeitura": "13705",
      "matricula": "11874",
      "codigoProcesso": "IPTU-2500-0644",
      "codigoLocalizacao": "00470",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 925-N - QD 38C LT 27 - PROHAB - 145",
      "cadastroPrefeitura": "13704",
      "matricula": "11873",
      "codigoProcesso": "IPTU-2500-0634",
      "codigoLocalizacao": "00469",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 935-N - QD 38C LT 26 - PROHAB - 144",
      "cadastroPrefeitura": "13703",
      "matricula": "11872",
      "codigoProcesso": "IPTU-2500-0623",
      "codigoLocalizacao": "00468",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 945-N - QD 38C LT 25 - PROHAB - 143",
      "cadastroPrefeitura": "13702",
      "matricula": "11871",
      "codigoProcesso": "IPTU-2500-0613",
      "codigoLocalizacao": "00467",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 955-N - QD 38C LT 24 - PROHAB - 142",
      "cadastroPrefeitura": "13701",
      "matricula": "11870",
      "codigoProcesso": "IPTU-2500-0602",
      "codigoLocalizacao": "00466",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 965-N - QD 38C LT 23 - PROHAB - 141",
      "cadastroPrefeitura": "13700",
      "matricula": "11869",
      "codigoProcesso": "IPTU-2500-0592",
      "codigoLocalizacao": "00465",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 975-N - QD 38C LT 22 - PROHAB - 140",
      "cadastroPrefeitura": "13699",
      "matricula": "11868",
      "codigoProcesso": "IPTU-2500-0581",
      "codigoLocalizacao": "00464",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 985-N - QD 38C LT 21 - PROHAB - 139",
      "cadastroPrefeitura": "13698",
      "matricula": "11867",
      "codigoProcesso": "IPTU-2500-0571",
      "codigoLocalizacao": "00463",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMAZONITA 995-N - QD 38C LT 20 - PROHAB - 138",
      "cadastroPrefeitura": "13697",
      "matricula": "11866",
      "codigoProcesso": "IPTU-2500-0562",
      "codigoLocalizacao": "00462",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1495-N - QD 56 LT 40 - PROHAB - 281",
      "cadastroPrefeitura": "11601",
      "matricula": "12337",
      "codigoProcesso": "IPTU-2500-1643",
      "codigoLocalizacao": "00605",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1505-N - QD 56 LT 39 - PROHAB - 280",
      "cadastroPrefeitura": "11600",
      "matricula": "12336",
      "codigoProcesso": "IPTU-2500-0898",
      "codigoLocalizacao": "00604",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1515-N - QD 56 LT 38 - PROHAB - 279",
      "cadastroPrefeitura": "11599",
      "matricula": "12335",
      "codigoProcesso": "IPTU-2500-0896",
      "codigoLocalizacao": "00603",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1525-N - QD 56 LT 37 - PROHAB - 278",
      "cadastroPrefeitura": "11598",
      "matricula": "12334",
      "codigoProcesso": "IPTU-2500-0895",
      "codigoLocalizacao": "00602",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1545-N - QD 56 LT 35 - PROHAB - 276",
      "cadastroPrefeitura": "11596",
      "matricula": "12332",
      "codigoProcesso": "IPTU-2500-0894",
      "codigoLocalizacao": "00600",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1555-N - QD 56 LT 34 - PROHAB - 275",
      "cadastroPrefeitura": "11595",
      "matricula": "12331",
      "codigoProcesso": "IPTU-2500-0893",
      "codigoLocalizacao": "00599",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1565-N - QD 56 LT 33 - PROHAB - 274",
      "cadastroPrefeitura": "11594",
      "matricula": "12330",
      "codigoProcesso": "IPTU-2500-0892",
      "codigoLocalizacao": "00598",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1575-N - QD 56 LT 32 - PROHAB - 273",
      "cadastroPrefeitura": "11593",
      "matricula": "12329",
      "codigoProcesso": "IPTU-2500-0891",
      "codigoLocalizacao": "00597",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1585-N - QD 56 LT 31 - PROHAB - 272",
      "cadastroPrefeitura": "11592",
      "matricula": "12328",
      "codigoProcesso": "IPTU-2500-0890",
      "codigoLocalizacao": "00596",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1605-N - QD 56 LT 29 - PROHAB - 270",
      "cadastroPrefeitura": "11590",
      "matricula": "12326",
      "codigoProcesso": "IPTU-2500-0889",
      "codigoLocalizacao": "00594",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1615-N - QD 56 LT 28 - PROHAB - 269",
      "cadastroPrefeitura": "11589",
      "matricula": "12325",
      "codigoProcesso": "IPTU-2500-0887",
      "codigoLocalizacao": "00593",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1625-N - QD 56 LT 27 - PROHAB - 268",
      "cadastroPrefeitura": "11588",
      "matricula": "12324",
      "codigoProcesso": "IPTU-2500-0886",
      "codigoLocalizacao": "00592",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1635-N - QD 56 LT 26 - PROHAB - 267",
      "cadastroPrefeitura": "11587",
      "matricula": "12323",
      "codigoProcesso": "IPTU-2500-0885",
      "codigoLocalizacao": "00591",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1645-N - QD 56 LT 25 - PROHAB - 266",
      "cadastroPrefeitura": "11586",
      "matricula": "12322",
      "codigoProcesso": "IPTU-2500-0884",
      "codigoLocalizacao": "00590",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1655-N - QD 56 LT 24 - PROHAB - 265",
      "cadastroPrefeitura": "11585",
      "matricula": "12321",
      "codigoProcesso": "IPTU-2500-0883",
      "codigoLocalizacao": "00589",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1675-N - QD 56 LT 22 - PROHAB - 263",
      "cadastroPrefeitura": "11583",
      "matricula": "12319",
      "codigoProcesso": "IPTU-2500-0881",
      "codigoLocalizacao": "00587",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AMETISTA 1685-N - QD 56 LT 21 - PROHAB - 262",
      "cadastroPrefeitura": "11582",
      "matricula": "12318",
      "codigoProcesso": "IPTU-2500-0880",
      "codigoLocalizacao": "00586",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. CRISTAL 1032-N - QD 60 LT 07A - PROHAB",
      "cadastroPrefeitura": "16092",
      "matricula": "12357",
      "codigoProcesso": "IPTU-2500-0902",
      "codigoLocalizacao": "00626",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1190-N - QD 42 LT 08B - PROHAB - 341",
      "cadastroPrefeitura": "23034",
      "matricula": "25548",
      "codigoProcesso": "IPTU-2500-0940",
      "codigoLocalizacao": "00665",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1200-N - QD 42 LT 08C - PROHAB - 342",
      "cadastroPrefeitura": "23035",
      "matricula": "25549",
      "codigoProcesso": "IPTU-2500-0941",
      "codigoLocalizacao": "00666",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1210-N - QD 42 LT 08D - PROHAB - 343",
      "cadastroPrefeitura": "23036",
      "matricula": "25550",
      "codigoProcesso": "IPTU-2500-0942",
      "codigoLocalizacao": "00667",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1220-N - QD 42 LT 08E - PROHAB - 344",
      "cadastroPrefeitura": "23037",
      "matricula": "25551",
      "codigoProcesso": "IPTU-2500-0943",
      "codigoLocalizacao": "00668",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1230-N - QD 42 LT 08F - PROHAB - 345",
      "cadastroPrefeitura": "23038",
      "matricula": "25552",
      "codigoProcesso": "IPTU-2500-0944",
      "codigoLocalizacao": "00669",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1240-N - QD 42 LT 08G - PROHAB - 346",
      "cadastroPrefeitura": "23039",
      "matricula": "25553",
      "codigoProcesso": "IPTU-2500-0945",
      "codigoLocalizacao": "00670",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1369-N - QD 36 LT 22K - PROHAB - 320",
      "cadastroPrefeitura": "23072",
      "matricula": "25527",
      "codigoProcesso": "IPTU-2500-0918",
      "codigoLocalizacao": "00644",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1379-N - QD 36 LT 22J - PROHAB - 319",
      "cadastroPrefeitura": "23071",
      "matricula": "25526",
      "codigoProcesso": "IPTU-2500-0917",
      "codigoLocalizacao": "00643",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1389-N - QD 36 LT 22I - PROHAB - 318",
      "cadastroPrefeitura": "23070",
      "matricula": "25525",
      "codigoProcesso": "IPTU-2500-0916",
      "codigoLocalizacao": "00642",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1399-N - QD 36 LT 22H - PROHAB - 317",
      "cadastroPrefeitura": "23069",
      "matricula": "25524",
      "codigoProcesso": "IPTU-2500-0915",
      "codigoLocalizacao": "00641",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1409-N - QD 36 LT 22G - PROHAB - 316",
      "cadastroPrefeitura": "23068",
      "matricula": "25523",
      "codigoProcesso": "IPTU-2500-0914",
      "codigoLocalizacao": "00640",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1419-N - QD 36 LT 22F - PROHAB - 315",
      "cadastroPrefeitura": "23067",
      "matricula": "25522",
      "codigoProcesso": "IPTU-2500-0913",
      "codigoLocalizacao": "00639",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1429-N - QD 36 LT 22E - PROHAB - 314",
      "cadastroPrefeitura": "23066",
      "matricula": "25521",
      "codigoProcesso": "IPTU-2500-0912",
      "codigoLocalizacao": "00638",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1439-N - QD 36 LT 22D - PROHAB - 313",
      "cadastroPrefeitura": "23065",
      "matricula": "25520",
      "codigoProcesso": "IPTU-2500-0911",
      "codigoLocalizacao": "00637",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1449-N - QD 36 LT 22C - PROHAB - 312",
      "cadastroPrefeitura": "23064",
      "matricula": "25519",
      "codigoProcesso": "IPTU-2500-0910",
      "codigoLocalizacao": "00636",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1459-N - QD 36 LT 22B - PROHAB - 311",
      "cadastroPrefeitura": "23063",
      "matricula": "25518",
      "codigoProcesso": "IPTU-2500-0909",
      "codigoLocalizacao": "00635",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1508-N - QD 37 LT 14 - PROHAB - 310",
      "cadastroPrefeitura": "18675",
      "matricula": "18940",
      "codigoProcesso": "IPTU-2500-0908",
      "codigoLocalizacao": "00634",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1566-N - QD 44 LT 04B - PROHAB - 321",
      "cadastroPrefeitura": "23055",
      "matricula": "25528",
      "codigoProcesso": "IPTU-2500-0919",
      "codigoLocalizacao": "00645",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1576-N - QD 44 LT 04C - PROHAB - 322",
      "cadastroPrefeitura": "23056",
      "matricula": "25529",
      "codigoProcesso": "IPTU-2500-0920",
      "codigoLocalizacao": "00646",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1586-N - QD 44 LT 04D - PROHAB - 323",
      "cadastroPrefeitura": "23057",
      "matricula": "25530",
      "codigoProcesso": "IPTU-2500-0921",
      "codigoLocalizacao": "00647",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1596-N - QD 44 LT 04E - PROHAB - 324",
      "cadastroPrefeitura": "23058",
      "matricula": "25531",
      "codigoProcesso": "IPTU-2500-0922",
      "codigoLocalizacao": "00648",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1608-N - QD 44 LT 04F - PROHAB - 325",
      "cadastroPrefeitura": "23059",
      "matricula": "25532",
      "codigoProcesso": "IPTU-2500-0923",
      "codigoLocalizacao": "00649",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1618-N - QD 44 LT 04G - PROHAB - 326",
      "cadastroPrefeitura": "23060",
      "matricula": "25533",
      "codigoProcesso": "IPTU-2500-0924",
      "codigoLocalizacao": "00650",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AV. TESSELE JR 1628-N - QD 44 LT 04H - PROHAB - 327",
      "cadastroPrefeitura": "23061",
      "matricula": "25534",
      "codigoProcesso": "IPTU-2500-0925",
      "codigoLocalizacao": "00651",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "BERILO 1032-N - QD 63 LT 07A - PROHAB - 358",
      "cadastroPrefeitura": "16114",
      "matricula": "12379",
      "codigoProcesso": "IPTU-2500-0947",
      "codigoLocalizacao": "00682",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "BRONZE 1032-N - QD 61 LT 08A - PROHAB - 362",
      "cadastroPrefeitura": "16100",
      "matricula": "12365",
      "codigoProcesso": "IPTU-2500-0949",
      "codigoLocalizacao": "00686",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "BRONZE 1033-N - QD 60 LT 01A - PROHAB",
      "cadastroPrefeitura": "16086",
      "matricula": "12351",
      "codigoProcesso": "IPTU-2500-0948",
      "codigoLocalizacao": "00685",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE - QD 31 LT 11 - 348N - PROHAB - 806",
      "cadastroPrefeitura": "13571",
      "matricula": "11708",
      "codigoProcesso": "IPTU-2500-1397",
      "codigoLocalizacao": "01130",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "DIAMANTE 1000-N - QD 34 LT 18 - PROHAB - 543",
      "cadastroPrefeitura": "11871",
      "matricula": "11766",
      "codigoProcesso": "IPTU-2500-1131",
      "codigoLocalizacao": "00867",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1007-N - QD 28 LT 22 - PROHAB - 422",
      "cadastroPrefeitura": "13441",
      "matricula": "11600",
      "codigoProcesso": "IPTU-2500-1006",
      "codigoLocalizacao": "00746",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1007-N - QD 28 LT 23 - PROHAB - 423",
      "cadastroPrefeitura": "13442",
      "matricula": "11601",
      "codigoProcesso": "IPTU-2500-1007",
      "codigoLocalizacao": "00747",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1010-N - QD 34 LT 19 - PROHAB - 544",
      "cadastroPrefeitura": "11872",
      "matricula": "11767",
      "codigoProcesso": "IPTU-2500-1132",
      "codigoLocalizacao": "00868",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1020-N - QD 34 LT 20 - PROHAB - 545",
      "cadastroPrefeitura": "11873",
      "matricula": "11768",
      "codigoProcesso": "IPTU-2500-1133",
      "codigoLocalizacao": "00869",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1057-N - QD 29 LT 40 - PROHAB - 460",
      "cadastroPrefeitura": "13499",
      "matricula": "11658",
      "codigoProcesso": "IPTU-2500-1045",
      "codigoLocalizacao": "00784",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1060-N - QD 35 LT 1 - PROHAB - 546",
      "cadastroPrefeitura": "11894",
      "matricula": "11769",
      "codigoProcesso": "IPTU-2500-1134",
      "codigoLocalizacao": "00870",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1067-N - QD 29 LT 39 - PROHAB - 459",
      "cadastroPrefeitura": "13498",
      "matricula": "11657",
      "codigoProcesso": "IPTU-2500-1043",
      "codigoLocalizacao": "00783",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1077-N - QD 29 LT 38 - PROHAB - 458",
      "cadastroPrefeitura": "13497",
      "matricula": "11656",
      "codigoProcesso": "IPTU-2500-1042",
      "codigoLocalizacao": "00782",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1080-N - QD 35 LT 3 - PROHAB - 548",
      "cadastroPrefeitura": "11896",
      "matricula": "11771",
      "codigoProcesso": "IPTU-2500-1135",
      "codigoLocalizacao": "00872",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1087-N - QD 29 LT 37 - PROHAB - 457",
      "cadastroPrefeitura": "13496",
      "matricula": "11655",
      "codigoProcesso": "IPTU-2500-1041",
      "codigoLocalizacao": "00781",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1090-N - QD 35 LT 4 - PROHAB - 549",
      "cadastroPrefeitura": "11897",
      "matricula": "11772",
      "codigoProcesso": "IPTU-2500-1136",
      "codigoLocalizacao": "00873",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1097-N - QD 29 LT 36 - PROHAB - 456",
      "cadastroPrefeitura": "13495",
      "matricula": "11654",
      "codigoProcesso": "IPTU-2500-1040",
      "codigoLocalizacao": "00780",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1100-N - QD 35 LT 5 - PROHAB - 550",
      "cadastroPrefeitura": "11898",
      "matricula": "11773",
      "codigoProcesso": "IPTU-2500-1138",
      "codigoLocalizacao": "00874",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1107-N - QD 29 LT 35 - PROHAB - 455",
      "cadastroPrefeitura": "13494",
      "matricula": "11653",
      "codigoProcesso": "IPTU-2500-1039",
      "codigoLocalizacao": "00779",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1110-N - QD 35 LT 6 - PROHAB - 551",
      "cadastroPrefeitura": "11899",
      "matricula": "11774",
      "codigoProcesso": "IPTU-2500-1139",
      "codigoLocalizacao": "00875",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1117-N - QD 29 LT 34 - PROHAB - 454",
      "cadastroPrefeitura": "13493",
      "matricula": "11652",
      "codigoProcesso": "IPTU-2500-1038",
      "codigoLocalizacao": "00778",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1120-N - QD 35 LT 7 - PROHAB - 552",
      "cadastroPrefeitura": "11900",
      "matricula": "11775",
      "codigoProcesso": "IPTU-2500-1140",
      "codigoLocalizacao": "00876",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1130-N - QD 35 LT 8 - PROHAB - 553",
      "cadastroPrefeitura": "11901",
      "matricula": "11776",
      "codigoProcesso": "IPTU-2500-1141",
      "codigoLocalizacao": "00877",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1137-N - QD 29 LT 32 - PROHAB - 452",
      "cadastroPrefeitura": "13491",
      "matricula": "11650",
      "codigoProcesso": "IPTU-2500-1037",
      "codigoLocalizacao": "00776",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1140-N - QD 35 LT 9 - PROHAB - 554",
      "cadastroPrefeitura": "11902",
      "matricula": "11777",
      "codigoProcesso": "IPTU-2500-1142",
      "codigoLocalizacao": "00878",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1147-N - QD 29 LT 31 - PROHAB - 451",
      "cadastroPrefeitura": "13490",
      "matricula": "11649",
      "codigoProcesso": "IPTU-2500-1036",
      "codigoLocalizacao": "00775",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1150-N - QD 35 LT 10 - PROHAB - 555",
      "cadastroPrefeitura": "11903",
      "matricula": "11778",
      "codigoProcesso": "IPTU-2500-1143",
      "codigoLocalizacao": "00879",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1157-N - QD 29 LT 30 - PROHAB - 450",
      "cadastroPrefeitura": "13489",
      "matricula": "11648",
      "codigoProcesso": "IPTU-2500-1035",
      "codigoLocalizacao": "00774",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1160-N - QD 35 LT 11 - PROHAB - 556",
      "cadastroPrefeitura": "11904",
      "matricula": "11779",
      "codigoProcesso": "IPTU-2500-1144",
      "codigoLocalizacao": "00880",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1167-N - QD 29 LT 29 - PROHAB - 449",
      "cadastroPrefeitura": "13488",
      "matricula": "11647",
      "codigoProcesso": "IPTU-2500-1033",
      "codigoLocalizacao": "00773",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1170-N - QD 35 LT 12 - PROHAB - 557",
      "cadastroPrefeitura": "11905",
      "matricula": "11780",
      "codigoProcesso": "IPTU-2500-1145",
      "codigoLocalizacao": "00881",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1177-N - QD 29 LT 28 - PROHAB - 448",
      "cadastroPrefeitura": "13487",
      "matricula": "11646",
      "codigoProcesso": "IPTU-2500-1032",
      "codigoLocalizacao": "00772",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1180-N - QD 35 LT 13 - PROHAB - 558",
      "cadastroPrefeitura": "11906",
      "matricula": "11781",
      "codigoProcesso": "IPTU-2500-1146",
      "codigoLocalizacao": "00882",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1187-N - QD 29 LT 27 - PROHAB - 447",
      "cadastroPrefeitura": "13486",
      "matricula": "11645",
      "codigoProcesso": "IPTU-2500-1031",
      "codigoLocalizacao": "00771",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1197-N - QD 29 LT 26 - PROHAB - 446",
      "cadastroPrefeitura": "13485",
      "matricula": "11644",
      "codigoProcesso": "IPTU-2500-1030",
      "codigoLocalizacao": "00770",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1200-N - QD 35 LT 15 - PROHAB - 560",
      "cadastroPrefeitura": "11908",
      "matricula": "11783",
      "codigoProcesso": "IPTU-2500-1148",
      "codigoLocalizacao": "00884",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1207-N - QD 29 LT 25 - PROHAB - 445",
      "cadastroPrefeitura": "13484",
      "matricula": "11643",
      "codigoProcesso": "IPTU-2500-1029",
      "codigoLocalizacao": "00769",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1210-N - QD 35 LT 16 - PROHAB - 561",
      "cadastroPrefeitura": "11909",
      "matricula": "11784",
      "codigoProcesso": "IPTU-2500-1149",
      "codigoLocalizacao": "00885",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1217-N - QD 29 LT 24 - PROHAB - 444",
      "cadastroPrefeitura": "13483",
      "matricula": "11642",
      "codigoProcesso": "IPTU-2500-1028",
      "codigoLocalizacao": "00768",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1220-N - QD 35 LT 17 - PROHAB - 562",
      "cadastroPrefeitura": "11910",
      "matricula": "11785",
      "codigoProcesso": "IPTU-2500-1150",
      "codigoLocalizacao": "00886",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1227-N - QD 29 LT 23 - PROHAB - 443",
      "cadastroPrefeitura": "13482",
      "matricula": "11641",
      "codigoProcesso": "IPTU-2500-1027",
      "codigoLocalizacao": "00767",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1230-N - QD 35 LT 18 - PROHAB - 563",
      "cadastroPrefeitura": "11911",
      "matricula": "11786",
      "codigoProcesso": "IPTU-2500-1151",
      "codigoLocalizacao": "00887",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1237-N - QD 29 LT 22 - PROHAB - 442",
      "cadastroPrefeitura": "13481",
      "matricula": "11640",
      "codigoProcesso": "IPTU-2500-1026",
      "codigoLocalizacao": "00766",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1240-N - QD 35 LT 19 - PROHAB - 564",
      "cadastroPrefeitura": "11912",
      "matricula": "11787",
      "codigoProcesso": "IPTU-2500-1152",
      "codigoLocalizacao": "00888",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1247-N - QD 29 LT 21 - PROHAB - 441",
      "cadastroPrefeitura": "13480",
      "matricula": "11639",
      "codigoProcesso": "IPTU-2500-1025",
      "codigoLocalizacao": "00765",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1250-N - QD 35 LT 20 - PROHAB - 565",
      "cadastroPrefeitura": "11913",
      "matricula": "11788",
      "codigoProcesso": "IPTU-2500-1153",
      "codigoLocalizacao": "00889",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1273-N - QD 30 LT 42 - PROHAB - 483",
      "cadastroPrefeitura": "13583",
      "matricula": "11698",
      "codigoProcesso": "IPTU-2500-1069",
      "codigoLocalizacao": "00807",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1283-N - QD 30 LT 41 - PROHAB - 482",
      "cadastroPrefeitura": "13582",
      "matricula": "11697",
      "codigoProcesso": "IPTU-2500-1068",
      "codigoLocalizacao": "00806",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1286-N - QD 36 LT 2 - PROHAB - 567",
      "cadastroPrefeitura": "11964",
      "matricula": "11790",
      "codigoProcesso": "IPTU-2500-1154",
      "codigoLocalizacao": "00891",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1293-N - QD 30 LT 40 - PROHAB - 481",
      "cadastroPrefeitura": "13539",
      "matricula": "11696",
      "codigoProcesso": "IPTU-2500-1067",
      "codigoLocalizacao": "00805",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1296-N - QD 36 LT 3 - PROHAB - 568",
      "cadastroPrefeitura": "11963",
      "matricula": "11791",
      "codigoProcesso": "IPTU-2500-1155",
      "codigoLocalizacao": "00892",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1303-N - QD 30 LT 39 - PROHAB - 480",
      "cadastroPrefeitura": "13538",
      "matricula": "11695",
      "codigoProcesso": "IPTU-2500-1066",
      "codigoLocalizacao": "00804",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1306-N - QD 36 LT 4 - PROHAB - 569",
      "cadastroPrefeitura": "11962",
      "matricula": "11792",
      "codigoProcesso": "IPTU-2500-1156",
      "codigoLocalizacao": "00893",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1313-N - QD 30 LT 38 - PROHAB - 479",
      "cadastroPrefeitura": "13537",
      "matricula": "11694",
      "codigoProcesso": "IPTU-2500-1064",
      "codigoLocalizacao": "00803",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1323-N - QD 30 LT 37 - PROHAB - 478",
      "cadastroPrefeitura": "13536",
      "matricula": "11693",
      "codigoProcesso": "IPTU-2500-1063",
      "codigoLocalizacao": "00802",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1326-N - QD 36 LT 6 - PROHAB - 571",
      "cadastroPrefeitura": "11960",
      "matricula": "11794",
      "codigoProcesso": "IPTU-2500-1158",
      "codigoLocalizacao": "00895",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1333-N - QD 30 LT 36 - PROHAB - 477",
      "cadastroPrefeitura": "13535",
      "matricula": "11692",
      "codigoProcesso": "IPTU-2500-1062",
      "codigoLocalizacao": "00801",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1343-N - QD 30 LT 35 - PROHAB - 476",
      "cadastroPrefeitura": "13534",
      "matricula": "11691",
      "codigoProcesso": "IPTU-2500-1061",
      "codigoLocalizacao": "00800",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1353-N - QD 30 LT 34 - PROHAB - 475",
      "cadastroPrefeitura": "13533",
      "matricula": "11690",
      "codigoProcesso": "IPTU-2500-1060",
      "codigoLocalizacao": "00799",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1356-N - QD 36 LT 9 - PROHAB - 574",
      "cadastroPrefeitura": "11957",
      "matricula": "11797",
      "codigoProcesso": "IPTU-2500-1159",
      "codigoLocalizacao": "00898",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1363-N - QD 30 LT 33 - PROHAB - 474",
      "cadastroPrefeitura": "13532",
      "matricula": "11689",
      "codigoProcesso": "IPTU-2500-1059",
      "codigoLocalizacao": "00798",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1366-N - QD 36 LT 10 - PROHAB - 575",
      "cadastroPrefeitura": "11956",
      "matricula": "11798",
      "codigoProcesso": "IPTU-2500-1160",
      "codigoLocalizacao": "00899",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1373-N - QD 30 LT 32 - PROHAB - 473",
      "cadastroPrefeitura": "13531",
      "matricula": "11688",
      "codigoProcesso": "IPTU-2500-1058",
      "codigoLocalizacao": "00797",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1376-N - QD 36 LT 11 - PROHAB - 576",
      "cadastroPrefeitura": "11955",
      "matricula": "11799",
      "codigoProcesso": "IPTU-2500-1161",
      "codigoLocalizacao": "00900",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1383-N - QD 30 LT 31 - PROHAB - 472",
      "cadastroPrefeitura": "13530",
      "matricula": "11687",
      "codigoProcesso": "IPTU-2500-1057",
      "codigoLocalizacao": "00796",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1386-N - QD 36 LT 12 - PROHAB - 577",
      "cadastroPrefeitura": "11954",
      "matricula": "11800",
      "codigoProcesso": "IPTU-2500-1162",
      "codigoLocalizacao": "00901",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1396-N - QD 36 LT 13 - PROHAB - 578",
      "cadastroPrefeitura": "11953",
      "matricula": "11801",
      "codigoProcesso": "IPTU-2500-1163",
      "codigoLocalizacao": "00902",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1403-N - QD 30 LT 29 - PROHAB - 470",
      "cadastroPrefeitura": "13528",
      "matricula": "11685",
      "codigoProcesso": "IPTU-2500-1056",
      "codigoLocalizacao": "00794",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1406-N - QD 36 LT 14 - PROHAB - 579",
      "cadastroPrefeitura": "11952",
      "matricula": "11802",
      "codigoProcesso": "IPTU-2500-1164",
      "codigoLocalizacao": "00903",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1413-N - QD 30 LT 28 - PROHAB - 469",
      "cadastroPrefeitura": "13527",
      "matricula": "11684",
      "codigoProcesso": "IPTU-2500-1054",
      "codigoLocalizacao": "00793",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1416-N - QD 36 LT 15 - PROHAB - 580",
      "cadastroPrefeitura": "11951",
      "matricula": "11803",
      "codigoProcesso": "IPTU-2500-1166",
      "codigoLocalizacao": "00904",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1423-N - QD 30 LT 27 - PROHAB - 468",
      "cadastroPrefeitura": "13526",
      "matricula": "11683",
      "codigoProcesso": "IPTU-2500-1053",
      "codigoLocalizacao": "00792",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1426-N - QD 36 LT 16 - PROHAB - 581",
      "cadastroPrefeitura": "11950",
      "matricula": "11804",
      "codigoProcesso": "IPTU-2500-1167",
      "codigoLocalizacao": "00905",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1433-N - QD 30 LT 26 - PROHAB - 467",
      "cadastroPrefeitura": "13525",
      "matricula": "11682",
      "codigoProcesso": "IPTU-2500-1052",
      "codigoLocalizacao": "00791",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1436-N - QD 36 LT 17 - PROHAB - 582",
      "cadastroPrefeitura": "11948",
      "matricula": "11805",
      "codigoProcesso": "IPTU-2500-1168",
      "codigoLocalizacao": "00906",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1443-N - QD 30 LT 25 - PROHAB - 466",
      "cadastroPrefeitura": "13524",
      "matricula": "11681",
      "codigoProcesso": "IPTU-2500-1051",
      "codigoLocalizacao": "00790",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1446-N - QD 36 LT 18 - PROHAB - 583",
      "cadastroPrefeitura": "11944",
      "matricula": "11806",
      "codigoProcesso": "IPTU-2500-1169",
      "codigoLocalizacao": "00907",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1453-N - QD 30 LT 24 - PROHAB - 465",
      "cadastroPrefeitura": "13523",
      "matricula": "11680",
      "codigoProcesso": "IPTU-2500-1050",
      "codigoLocalizacao": "00789",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1456-N - QD 36 LT 19 - PROHAB - 584",
      "cadastroPrefeitura": "11935",
      "matricula": "11807",
      "codigoProcesso": "IPTU-2500-1170",
      "codigoLocalizacao": "00908",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1463-N - QD 30 LT 23 - PROHAB - 464",
      "cadastroPrefeitura": "13522",
      "matricula": "11679",
      "codigoProcesso": "IPTU-2500-1049",
      "codigoLocalizacao": "00788",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1466-N - QD 36 LT 20 - PROHAB - 585",
      "cadastroPrefeitura": "11934",
      "matricula": "11808",
      "codigoProcesso": "IPTU-2500-1171",
      "codigoLocalizacao": "00909",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1473-N - QD 30 LT 22 - PROHAB - 463",
      "cadastroPrefeitura": "13521",
      "matricula": "11678",
      "codigoProcesso": "IPTU-2500-1048",
      "codigoLocalizacao": "00787",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 1483-N - QD 30 LT 21 - PROHAB - 462",
      "cadastroPrefeitura": "13520",
      "matricula": "11677",
      "codigoProcesso": "IPTU-2500-1047",
      "codigoLocalizacao": "00786",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 257-N - QD 25 LT 23 - PROHAB - 379",
      "cadastroPrefeitura": "13585",
      "matricula": "11498",
      "codigoProcesso": "IPTU-2500-0966",
      "codigoLocalizacao": "00703",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 258-N - QD 31 LT 03 - PROHAB - 304",
      "cadastroPrefeitura": "13563",
      "matricula": "11700",
      "codigoProcesso": "IPTU-2500-0903",
      "codigoLocalizacao": "00628",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 267-N - QD 25 LT 22 - PROHAB - 378",
      "cadastroPrefeitura": "13584",
      "matricula": "11497",
      "codigoProcesso": "IPTU-2500-0965",
      "codigoLocalizacao": "00702",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 268-N - QD 31 LT 04 - PROHAB - 305",
      "cadastroPrefeitura": "13564",
      "matricula": "11701",
      "codigoProcesso": "IPTU-2500-0904",
      "codigoLocalizacao": "00629",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 277-N - QD 25 LT 21 - PROHAB - 377",
      "cadastroPrefeitura": "13560",
      "matricula": "11496",
      "codigoProcesso": "IPTU-2500-0964",
      "codigoLocalizacao": "00701",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 278-N - QD 31 LT 05 - PROHAB - 306",
      "cadastroPrefeitura": "13565",
      "matricula": "11702",
      "codigoProcesso": "IPTU-2500-0905",
      "codigoLocalizacao": "00630",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 287-N - QD 25 LT 20 - PROHAB - 376",
      "cadastroPrefeitura": "13559",
      "matricula": "11495",
      "codigoProcesso": "IPTU-2500-0963",
      "codigoLocalizacao": "00700",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 288-N - QD 31 LT 06 - PROHAB - 307",
      "cadastroPrefeitura": "13566",
      "matricula": "11703",
      "codigoProcesso": "IPTU-2500-1787",
      "codigoLocalizacao": "00631",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 297-N - QD 25 LT 19 - PROHAB - 375",
      "cadastroPrefeitura": "13558",
      "matricula": "11494",
      "codigoProcesso": "IPTU-2500-0962",
      "codigoLocalizacao": "00699",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 307-N - QD 25 LT 18 - PROHAB - 374",
      "cadastroPrefeitura": "13557",
      "matricula": "11493",
      "codigoProcesso": "IPTU-2500-0961",
      "codigoLocalizacao": "00698",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 308-N - QD 31 LT 08 - PROHAB - 309",
      "cadastroPrefeitura": "13568",
      "matricula": "11705",
      "codigoProcesso": "IPTU-2500-0907",
      "codigoLocalizacao": "00633",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 308-N - QD 31 LT 7 - PROHAB - 308",
      "cadastroPrefeitura": "13567",
      "matricula": "11704",
      "codigoProcesso": "IPTU-2500-0906",
      "codigoLocalizacao": "00632",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 317-N - QD 25 LT 17 - PROHAB - 373",
      "cadastroPrefeitura": "13556",
      "matricula": "11492",
      "codigoProcesso": "IPTU-2500-0960",
      "codigoLocalizacao": "00697",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 327-N - QD 25 LT 16 - PROHAB - 372",
      "cadastroPrefeitura": "13555",
      "matricula": "11491",
      "codigoProcesso": "IPTU-2500-0959",
      "codigoLocalizacao": "00696",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 328-N - QD 31 LT 9 - PROHAB - 484",
      "cadastroPrefeitura": "13569",
      "matricula": "11706",
      "codigoProcesso": "IPTU-2500-1070",
      "codigoLocalizacao": "00808",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 337-N - QD 25 LT 15 - PROHAB - 371",
      "cadastroPrefeitura": "13554",
      "matricula": "11490",
      "codigoProcesso": "IPTU-2500-0958",
      "codigoLocalizacao": "00695",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 338-N - QD 31 LT 10 - PROHAB - 485",
      "cadastroPrefeitura": "13570",
      "matricula": "11707",
      "codigoProcesso": "IPTU-2500-1071",
      "codigoLocalizacao": "00809",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 347-N - QD 25 LT 14 - PROHAB - 370",
      "cadastroPrefeitura": "13553",
      "matricula": "11489",
      "codigoProcesso": "IPTU-2500-0957",
      "codigoLocalizacao": "00694",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 397-N - QD 26 LT 40 - PROHAB - 400",
      "cadastroPrefeitura": "13379",
      "matricula": "11538",
      "codigoProcesso": "IPTU-2500-0986",
      "codigoLocalizacao": "00724",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 402-N - QD 32 LT 1 - PROHAB - 486",
      "cadastroPrefeitura": "11746",
      "matricula": "11709",
      "codigoProcesso": "IPTU-2500-1072",
      "codigoLocalizacao": "00810",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 412-N - QD 32 LT 2 - PROHAB - 487",
      "cadastroPrefeitura": "11751",
      "matricula": "11710",
      "codigoProcesso": "IPTU-2500-1073",
      "codigoLocalizacao": "00811",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 422-N - QD 32 LT 3 - PROHAB - 488",
      "cadastroPrefeitura": "11753",
      "matricula": "11711",
      "codigoProcesso": "IPTU-2500-1074",
      "codigoLocalizacao": "00812",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 427-N - QD 26 LT 37 - PROHAB - 397",
      "cadastroPrefeitura": "13376",
      "matricula": "11535",
      "codigoProcesso": "IPTU-2500-0983",
      "codigoLocalizacao": "00721",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 432-N - QD 32 LT 4 - PROHAB - 489",
      "cadastroPrefeitura": "11754",
      "matricula": "11712",
      "codigoProcesso": "IPTU-2500-1075",
      "codigoLocalizacao": "00813",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 437-N - QD 26 LT 36 - PROHAB - 396",
      "cadastroPrefeitura": "13375",
      "matricula": "11534",
      "codigoProcesso": "IPTU-2500-0982",
      "codigoLocalizacao": "00720",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 442-N - QD 32 LT 5 - PROHAB - 490",
      "cadastroPrefeitura": "11755",
      "matricula": "11713",
      "codigoProcesso": "IPTU-2500-1077",
      "codigoLocalizacao": "00814",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 447-N - QD 26 LT 35 - PROHAB - 395",
      "cadastroPrefeitura": "13374",
      "matricula": "11533",
      "codigoProcesso": "IPTU-2500-0981",
      "codigoLocalizacao": "00719",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 452-N - QD 32 LT 6 - PROHAB - 491",
      "cadastroPrefeitura": "11756",
      "matricula": "11714",
      "codigoProcesso": "IPTU-2500-1078",
      "codigoLocalizacao": "00815",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 457-N - QD 26 LT 34 - PROHAB - 394",
      "cadastroPrefeitura": "13373",
      "matricula": "11532",
      "codigoProcesso": "IPTU-2500-0980",
      "codigoLocalizacao": "00718",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 462-N - QD 32 LT 7 - PROHAB - 492",
      "cadastroPrefeitura": "11757",
      "matricula": "11715",
      "codigoProcesso": "IPTU-2500-1079",
      "codigoLocalizacao": "00816",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 467-N - QD 26 LT 33 - PROHAB - 393",
      "cadastroPrefeitura": "13372",
      "matricula": "11531",
      "codigoProcesso": "IPTU-2500-0979",
      "codigoLocalizacao": "00717",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 477-N - QD 26 LT 32 - PROHAB - 392",
      "cadastroPrefeitura": "13371",
      "matricula": "11530",
      "codigoProcesso": "IPTU-2500-0978",
      "codigoLocalizacao": "00716",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 482-N - QD 32 LT 9 - PROHAB - 494",
      "cadastroPrefeitura": "11759",
      "matricula": "11717",
      "codigoProcesso": "IPTU-2500-1080",
      "codigoLocalizacao": "00818",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 487-N - QD 26 LT 31 - PROHAB - 391",
      "cadastroPrefeitura": "13370",
      "matricula": "11529",
      "codigoProcesso": "IPTU-2500-0977",
      "codigoLocalizacao": "00715",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 492-N - QD 32 LT 10 - PROHAB - 495",
      "cadastroPrefeitura": "11760",
      "matricula": "11718",
      "codigoProcesso": "IPTU-2500-1081",
      "codigoLocalizacao": "00819",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 497-N - QD 26 LT 30 - PROHAB - 390",
      "cadastroPrefeitura": "13369",
      "matricula": "11528",
      "codigoProcesso": "IPTU-2500-0976",
      "codigoLocalizacao": "00714",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 502-N - QD 32 LT 11 - PROHAB - 496",
      "cadastroPrefeitura": "11761",
      "matricula": "11719",
      "codigoProcesso": "IPTU-2500-1082",
      "codigoLocalizacao": "00820",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 507-N - QD 26 LT 29 - PROHAB - 389",
      "cadastroPrefeitura": "13368",
      "matricula": "11527",
      "codigoProcesso": "IPTU-2500-0974",
      "codigoLocalizacao": "00713",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 512-N - QD 32 LT 12 - PROHAB - 497",
      "cadastroPrefeitura": "11762",
      "matricula": "11720",
      "codigoProcesso": "IPTU-2500-1083",
      "codigoLocalizacao": "00821",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 517-N - QD 26 LT 28 - PROHAB - 388",
      "cadastroPrefeitura": "13367",
      "matricula": "11526",
      "codigoProcesso": "IPTU-2500-0973",
      "codigoLocalizacao": "00712",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 522-N - QD 32 LT 13 - PROHAB - 498",
      "cadastroPrefeitura": "11764",
      "matricula": "11721",
      "codigoProcesso": "IPTU-2500-1084",
      "codigoLocalizacao": "00822",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 527-N - QD 26 LT 27 - PROHAB - 387",
      "cadastroPrefeitura": "13366",
      "matricula": "11525",
      "codigoProcesso": "IPTU-2500-0972",
      "codigoLocalizacao": "00711",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 532-N - QD 32 LT 14 - PROHAB - 499",
      "cadastroPrefeitura": "11765",
      "matricula": "11722",
      "codigoProcesso": "IPTU-2500-1085",
      "codigoLocalizacao": "00823",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 542-N - QD 32 LT 15 - PROHAB - 500",
      "cadastroPrefeitura": "11767",
      "matricula": "11723",
      "codigoProcesso": "IPTU-2500-1088",
      "codigoLocalizacao": "00824",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 547-N - QD 26 LT 25 - PROHAB - 385",
      "cadastroPrefeitura": "13364",
      "matricula": "11523",
      "codigoProcesso": "IPTU-2500-0971",
      "codigoLocalizacao": "00709",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 552-N - QD 32 LT 16 - PROHAB - 501",
      "cadastroPrefeitura": "11770",
      "matricula": "11724",
      "codigoProcesso": "IPTU-2500-1089",
      "codigoLocalizacao": "00825",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 557-N - QD 26 LT 24 - PROHAB - 384",
      "cadastroPrefeitura": "13363",
      "matricula": "11522",
      "codigoProcesso": "IPTU-2500-0970",
      "codigoLocalizacao": "00708",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 562-N - QD 32 LT 17 - PROHAB - 502",
      "cadastroPrefeitura": "11772",
      "matricula": "11725",
      "codigoProcesso": "IPTU-2500-1090",
      "codigoLocalizacao": "00826",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 567-N - QD 26 LT 23 - PROHAB - 383",
      "cadastroPrefeitura": "13362",
      "matricula": "11521",
      "codigoProcesso": "IPTU-2500-0969",
      "codigoLocalizacao": "00707",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 572-N - QD 32 LT 18 - PROHAB - 503",
      "cadastroPrefeitura": "11775",
      "matricula": "11726",
      "codigoProcesso": "IPTU-2500-1091",
      "codigoLocalizacao": "00827",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 577-N - QD 26 LT 22 - PROHAB - 382",
      "cadastroPrefeitura": "13361",
      "matricula": "11520",
      "codigoProcesso": "IPTU-2500-0968",
      "codigoLocalizacao": "00706",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 582-N - QD 32 LT 19 - PROHAB - 504",
      "cadastroPrefeitura": "11776",
      "matricula": "11727",
      "codigoProcesso": "IPTU-2500-1092",
      "codigoLocalizacao": "00828",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 587-N - QD 26 LT 21 - PROHAB - 381",
      "cadastroPrefeitura": "13360",
      "matricula": "11519",
      "codigoProcesso": "IPTU-2500-1792",
      "codigoLocalizacao": "00705",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 592-N - QD 32 LT 20 - PROHAB - 505",
      "cadastroPrefeitura": "11785",
      "matricula": "11728",
      "codigoProcesso": "IPTU-2500-1093",
      "codigoLocalizacao": "00829",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 613-N - QD 27 LT 40 - PROHAB - 420",
      "cadastroPrefeitura": "13419",
      "matricula": "11578",
      "codigoProcesso": "IPTU-2500-1005",
      "codigoLocalizacao": "00744",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 616-N - QD 33 LT 1 - PROHAB - 506",
      "cadastroPrefeitura": "11804",
      "matricula": "11729",
      "codigoProcesso": "IPTU-2500-1094",
      "codigoLocalizacao": "00830",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 626-N - QD 33 LT 2 - PROHAB - 507",
      "cadastroPrefeitura": "11805",
      "matricula": "11730",
      "codigoProcesso": "IPTU-2500-1095",
      "codigoLocalizacao": "00831",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 633-N - QD 27 LT 38 - PROHAB - 418",
      "cadastroPrefeitura": "13417",
      "matricula": "11576",
      "codigoProcesso": "IPTU-2500-1003",
      "codigoLocalizacao": "00742",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 636-N - QD 33 LT 3 - PROHAB - 508",
      "cadastroPrefeitura": "11806",
      "matricula": "11731",
      "codigoProcesso": "IPTU-2500-1096",
      "codigoLocalizacao": "00832",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 643-N - QD 27 LT 37 - PROHAB - 417",
      "cadastroPrefeitura": "13416",
      "matricula": "11575",
      "codigoProcesso": "IPTU-2500-1002",
      "codigoLocalizacao": "00741",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 646-N - QD 33 LT 4 - PROHAB - 509",
      "cadastroPrefeitura": "11807",
      "matricula": "11732",
      "codigoProcesso": "IPTU-2500-1097",
      "codigoLocalizacao": "00833",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 653-N - QD 27 LT 36 - PROHAB - 416",
      "cadastroPrefeitura": "13415",
      "matricula": "11574",
      "codigoProcesso": "IPTU-2500-1001",
      "codigoLocalizacao": "00740",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 656-N - QD 33 LT 5 - PROHAB - 510",
      "cadastroPrefeitura": "11808",
      "matricula": "11733",
      "codigoProcesso": "IPTU-2500-1098",
      "codigoLocalizacao": "00834",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 663-N - QD 27 LT 35 - PROHAB - 415",
      "cadastroPrefeitura": "13414",
      "matricula": "11573",
      "codigoProcesso": "IPTU-2500-1000",
      "codigoLocalizacao": "00739",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 673-N - QD 27 LT 34 - PROHAB - 414",
      "cadastroPrefeitura": "13413",
      "matricula": "11572",
      "codigoProcesso": "IPTU-2500-0999",
      "codigoLocalizacao": "00738",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 683-N - QD 27 LT 33 - PROHAB - 413",
      "cadastroPrefeitura": "13412",
      "matricula": "11571",
      "codigoProcesso": "IPTU-2500-0998",
      "codigoLocalizacao": "00737",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 686-N - QD 33 LT 8 - PROHAB - 513",
      "cadastroPrefeitura": "11811",
      "matricula": "11736",
      "codigoProcesso": "IPTU-2500-1099",
      "codigoLocalizacao": "00837",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 696-N - QD 33 LT 9 - PROHAB - 514",
      "cadastroPrefeitura": "11812",
      "matricula": "11737",
      "codigoProcesso": "IPTU-2500-1100",
      "codigoLocalizacao": "00838",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 703-N - QD 27 LT 31 - PROHAB - 411",
      "cadastroPrefeitura": "13410",
      "matricula": "11569",
      "codigoProcesso": "IPTU-2500-0997",
      "codigoLocalizacao": "00735",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 706-N - QD 33 LT 10 - PROHAB - 515",
      "cadastroPrefeitura": "11813",
      "matricula": "11738",
      "codigoProcesso": "IPTU-2500-1101",
      "codigoLocalizacao": "00839",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 713-N - QD 27 LT 30 - PROHAB - 410",
      "cadastroPrefeitura": "13409",
      "matricula": "11568",
      "codigoProcesso": "IPTU-2500-0996",
      "codigoLocalizacao": "00734",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 716-N - QD 33 LT 11 - PROHAB - 516",
      "cadastroPrefeitura": "11814",
      "matricula": "11739",
      "codigoProcesso": "IPTU-2500-1102",
      "codigoLocalizacao": "00840",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 723-N - QD 27 LT 29 - PROHAB - 409",
      "cadastroPrefeitura": "13408",
      "matricula": "11567",
      "codigoProcesso": "IPTU-2500-0995",
      "codigoLocalizacao": "00733",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 726-N - QD 33 LT 12 - PROHAB - 517",
      "cadastroPrefeitura": "11815",
      "matricula": "11740",
      "codigoProcesso": "IPTU-2500-1103",
      "codigoLocalizacao": "00841",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 733-N - QD 27 LT 28 - PROHAB - 408",
      "cadastroPrefeitura": "13407",
      "matricula": "11566",
      "codigoProcesso": "IPTU-2500-0994",
      "codigoLocalizacao": "00732",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 736-N - QD 33 LT 13 - PROHAB - 518",
      "cadastroPrefeitura": "11816",
      "matricula": "11741",
      "codigoProcesso": "IPTU-2500-1104",
      "codigoLocalizacao": "00842",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 743-N - QD 27 LT 27 - PROHAB - 407",
      "cadastroPrefeitura": "13406",
      "matricula": "11565",
      "codigoProcesso": "IPTU-2500-0993",
      "codigoLocalizacao": "00731",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 746-N - QD 33 LT 14 - PROHAB - 519",
      "cadastroPrefeitura": "11817",
      "matricula": "11742",
      "codigoProcesso": "IPTU-2500-1105",
      "codigoLocalizacao": "00843",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 753-N - QD 27 LT 26 - PROHAB - 406",
      "cadastroPrefeitura": "13405",
      "matricula": "11564",
      "codigoProcesso": "IPTU-2500-0992",
      "codigoLocalizacao": "00730",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 756-N - QD 33 LT 15 - PROHAB - 520",
      "cadastroPrefeitura": "11818",
      "matricula": "11743",
      "codigoProcesso": "IPTU-2500-1107",
      "codigoLocalizacao": "00844",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 763-N - QD 27 LT 25 - PROHAB - 405",
      "cadastroPrefeitura": "13404",
      "matricula": "11563",
      "codigoProcesso": "IPTU-2500-0991",
      "codigoLocalizacao": "00729",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 766-N - QD 33 LT 16 - PROHAB - 521",
      "cadastroPrefeitura": "11819",
      "matricula": "11744",
      "codigoProcesso": "IPTU-2500-1108",
      "codigoLocalizacao": "00845",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 773-N - QD 27 LT 24 - PROHAB - 404",
      "cadastroPrefeitura": "13403",
      "matricula": "11562",
      "codigoProcesso": "IPTU-2500-0990",
      "codigoLocalizacao": "00728",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 776-N - QD 33 LT 17 - PROHAB - 522",
      "cadastroPrefeitura": "11820",
      "matricula": "11745",
      "codigoProcesso": "IPTU-2500-1109",
      "codigoLocalizacao": "00846",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 783-N - QD 27 LT 23 - PROHAB - 403",
      "cadastroPrefeitura": "13402",
      "matricula": "11561",
      "codigoProcesso": "IPTU-2500-0989",
      "codigoLocalizacao": "00727",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 786-N - QD 33 LT 18 - PROHAB - 523",
      "cadastroPrefeitura": "11821",
      "matricula": "11746",
      "codigoProcesso": "IPTU-2500-1110",
      "codigoLocalizacao": "00847",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 793-N - QD 27 LT 22 - PROHAB - 402",
      "cadastroPrefeitura": "13401",
      "matricula": "11560",
      "codigoProcesso": "IPTU-2500-0988",
      "codigoLocalizacao": "00726",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 796-N - QD 33 LT 19 - PROHAB - 524",
      "cadastroPrefeitura": "11822",
      "matricula": "11747",
      "codigoProcesso": "IPTU-2500-1111",
      "codigoLocalizacao": "00848",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 803-N - QD 27 LT 21 - PROHAB - 401",
      "cadastroPrefeitura": "13400",
      "matricula": "11559",
      "codigoProcesso": "IPTU-2500-0987",
      "codigoLocalizacao": "00725",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 806-N - QD 33 LT 20 - PROHAB - 525",
      "cadastroPrefeitura": "11823",
      "matricula": "11748",
      "codigoProcesso": "IPTU-2500-1112",
      "codigoLocalizacao": "00849",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 827-N - QD 28 LT 40 - PROHAB - 440",
      "cadastroPrefeitura": "13459",
      "matricula": "11618",
      "codigoProcesso": "IPTU-2500-1024",
      "codigoLocalizacao": "00764",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 830-N - QD 34 LT 1 - PROHAB - 526",
      "cadastroPrefeitura": "11852",
      "matricula": "11749",
      "codigoProcesso": "IPTU-2500-1113",
      "codigoLocalizacao": "00850",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 837-N - QD 28 LT 39 - PROHAB - 439",
      "cadastroPrefeitura": "13458",
      "matricula": "11617",
      "codigoProcesso": "IPTU-2500-1022",
      "codigoLocalizacao": "00763",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 850-N - QD 34 LT 3 - PROHAB - 528",
      "cadastroPrefeitura": "11854",
      "matricula": "11751",
      "codigoProcesso": "IPTU-2500-1114",
      "codigoLocalizacao": "00852",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 857-N - QD 28 LT 37 - PROHAB - 437",
      "cadastroPrefeitura": "13456",
      "matricula": "11615",
      "codigoProcesso": "IPTU-2500-1021",
      "codigoLocalizacao": "00761",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 860-N - QD 34 LT 4 - PROHAB - 529",
      "cadastroPrefeitura": "11855",
      "matricula": "11752",
      "codigoProcesso": "IPTU-2500-1115",
      "codigoLocalizacao": "00853",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 870-N - QD 34 LT 5 - PROHAB - 530",
      "cadastroPrefeitura": "11856",
      "matricula": "11753",
      "codigoProcesso": "IPTU-2500-1117",
      "codigoLocalizacao": "00854",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 877-N - QD 28 LT 35 - PROHAB - 435",
      "cadastroPrefeitura": "13454",
      "matricula": "11613",
      "codigoProcesso": "IPTU-2500-1020",
      "codigoLocalizacao": "00759",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 880-N - QD 34 LT 6 - PROHAB - 531",
      "cadastroPrefeitura": "11857",
      "matricula": "11754",
      "codigoProcesso": "IPTU-2500-1118",
      "codigoLocalizacao": "00855",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 887-N - QD 28 LT 34 - PROHAB - 434",
      "cadastroPrefeitura": "13453",
      "matricula": "11612",
      "codigoProcesso": "IPTU-2500-1019",
      "codigoLocalizacao": "00758",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 890-N - QD 34 LT 7 - PROHAB - 532",
      "cadastroPrefeitura": "11858",
      "matricula": "11755",
      "codigoProcesso": "IPTU-2500-1119",
      "codigoLocalizacao": "00856",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 897-N - QD 28 LT 33 - PROHAB - 433",
      "cadastroPrefeitura": "13452",
      "matricula": "11611",
      "codigoProcesso": "IPTU-2500-1018",
      "codigoLocalizacao": "00757",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 900-N - QD 34 LT 8 - PROHAB - 533",
      "cadastroPrefeitura": "11859",
      "matricula": "11756",
      "codigoProcesso": "IPTU-2500-1120",
      "codigoLocalizacao": "00857",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 907-N - QD 28 LT 32 - PROHAB - 432",
      "cadastroPrefeitura": "13451",
      "matricula": "11610",
      "codigoProcesso": "IPTU-2500-1017",
      "codigoLocalizacao": "00756",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 910-N - QD 34 LT 9 - PROHAB - 534",
      "cadastroPrefeitura": "11860",
      "matricula": "11757",
      "codigoProcesso": "IPTU-2500-1121",
      "codigoLocalizacao": "00858",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 917-N - QD 28 LT 31 - PROHAB - 431",
      "cadastroPrefeitura": "13450",
      "matricula": "11609",
      "codigoProcesso": "IPTU-2500-1016",
      "codigoLocalizacao": "00755",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 920-N - QD 34 LT 10 - PROHAB - 535",
      "cadastroPrefeitura": "11861",
      "matricula": "11758",
      "codigoProcesso": "IPTU-2500-1122",
      "codigoLocalizacao": "00859",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 927-N - QD 28 LT 30 - PROHAB - 430",
      "cadastroPrefeitura": "13449",
      "matricula": "11608",
      "codigoProcesso": "IPTU-2500-1015",
      "codigoLocalizacao": "00754",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 930-N - QD 34 LT 11 - PROHAB - 536",
      "cadastroPrefeitura": "11862",
      "matricula": "11759",
      "codigoProcesso": "IPTU-2500-1123",
      "codigoLocalizacao": "00860",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 937-N - QD 28 LT 29 - PROHAB - 429",
      "cadastroPrefeitura": "13448",
      "matricula": "11607",
      "codigoProcesso": "IPTU-2500-1013",
      "codigoLocalizacao": "00753",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 940-N - QD 34 LT 12 - PROHAB - 537",
      "cadastroPrefeitura": "11863",
      "matricula": "11760",
      "codigoProcesso": "IPTU-2500-1124",
      "codigoLocalizacao": "00861",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 947-N - QD 28 LT 28 - PROHAB - 428",
      "cadastroPrefeitura": "13447",
      "matricula": "11606",
      "codigoProcesso": "IPTU-2500-1012",
      "codigoLocalizacao": "00752",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 950-N - QD 34 LT 13 - PROHAB - 538",
      "cadastroPrefeitura": "11864",
      "matricula": "11761",
      "codigoProcesso": "IPTU-2500-1125",
      "codigoLocalizacao": "00862",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 957-N - QD 28 LT 27 - PROHAB - 427",
      "cadastroPrefeitura": "13446",
      "matricula": "11605",
      "codigoProcesso": "IPTU-2500-1011",
      "codigoLocalizacao": "00751",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 960-N - QD 34 LT 14 - PROHAB - 539",
      "cadastroPrefeitura": "11865",
      "matricula": "11762",
      "codigoProcesso": "IPTU-2500-1126",
      "codigoLocalizacao": "00863",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 967-N - QD 28 LT 26 - PROHAB - 426",
      "cadastroPrefeitura": "13445",
      "matricula": "11604",
      "codigoProcesso": "IPTU-2500-1010",
      "codigoLocalizacao": "00750",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 970-N - QD 34 LT 15 - PROHAB - 540",
      "cadastroPrefeitura": "11866",
      "matricula": "11763",
      "codigoProcesso": "IPTU-2500-1128",
      "codigoLocalizacao": "00864",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 977-N - QD 28 LT 25 - PROHAB - 425",
      "cadastroPrefeitura": "13444",
      "matricula": "11603",
      "codigoProcesso": "IPTU-2500-1009",
      "codigoLocalizacao": "00749",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 980-N - QD 34 LT 16 - PROHAB - 541",
      "cadastroPrefeitura": "11867",
      "matricula": "11764",
      "codigoProcesso": "IPTU-2500-1129",
      "codigoLocalizacao": "00865",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 987-N - QD 28 LT 24 - PROHAB - 424",
      "cadastroPrefeitura": "13443",
      "matricula": "11602",
      "codigoProcesso": "IPTU-2500-1008",
      "codigoLocalizacao": "00748",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "DIAMANTE 990-N - QD 34 LT 17 - PROHAB - 542",
      "cadastroPrefeitura": "11868",
      "matricula": "11765",
      "codigoProcesso": "IPTU-2500-1130",
      "codigoLocalizacao": "00866",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "GRANITO 1033-N - QD 61 LT 01A - PROHAB",
      "cadastroPrefeitura": "16093",
      "matricula": "12358",
      "codigoProcesso": "IPTU-2500-1172",
      "codigoLocalizacao": "00910",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 191-N - QD 6 LT 16 - PROHAB - 594",
      "cadastroPrefeitura": "12956",
      "matricula": "10848",
      "codigoProcesso": "IPTU-2500-1181",
      "codigoLocalizacao": "00918",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 201-N - QD 6 LT 15 - PROHAB - 593",
      "cadastroPrefeitura": "12955",
      "matricula": "10847",
      "codigoProcesso": "IPTU-2500-1180",
      "codigoLocalizacao": "00917",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 204-N - QD 7 LT 2 - PROHAB - 611",
      "cadastroPrefeitura": "12655",
      "matricula": "10868",
      "codigoProcesso": "IPTU-2500-1198",
      "codigoLocalizacao": "00935",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 214-N - QD 7 LT 3 - PROHAB - 612",
      "cadastroPrefeitura": "12656",
      "matricula": "10869",
      "codigoProcesso": "IPTU-2500-1199",
      "codigoLocalizacao": "00936",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 221-N - QD 6 LT 14 - PROHAB - 592",
      "cadastroPrefeitura": "12954",
      "matricula": "10846",
      "codigoProcesso": "IPTU-2500-1179",
      "codigoLocalizacao": "00916",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 224-N - QD 7 LT 4 - PROHAB - 613",
      "cadastroPrefeitura": "12661",
      "matricula": "10870",
      "codigoProcesso": "IPTU-2500-1200",
      "codigoLocalizacao": "00937",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 231-N - QD 6 LT 13 - PROHAB - 591",
      "cadastroPrefeitura": "12953",
      "matricula": "10845'",
      "codigoProcesso": "IPTU-2500-1178",
      "codigoLocalizacao": "00915",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 231-N - QD 6 LT 13 - PROHAB - 591",
      "cadastroPrefeitura": "12953",
      "matricula": "10845",
      "codigoProcesso": "IPTU-2500-1178",
      "codigoLocalizacao": "00915",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 234-N - QD 7 LT 5 - PROHAB - 614",
      "cadastroPrefeitura": "12663",
      "matricula": "10871",
      "codigoProcesso": "IPTU-2500-1201",
      "codigoLocalizacao": "00938",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 241-N - QD 6 LT 12 - PROHAB - 590",
      "cadastroPrefeitura": "12952",
      "matricula": "10844",
      "codigoProcesso": "IPTU-2500-1177",
      "codigoLocalizacao": "00914",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 244-N - QD 7 LT 6 - PROHAB - 615",
      "cadastroPrefeitura": "12664",
      "matricula": "10872",
      "codigoProcesso": "IPTU-2500-1202",
      "codigoLocalizacao": "00939",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 251-N - QD 6 LT 11 - PROHAB - 589",
      "cadastroPrefeitura": "12951",
      "matricula": "10843",
      "codigoProcesso": "IPTU-2500-1175",
      "codigoLocalizacao": "00913",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 254-N - QD 7 LT 7 - PROHAB - 616",
      "cadastroPrefeitura": "12654",
      "matricula": "10873",
      "codigoProcesso": "IPTU-2500-1203",
      "codigoLocalizacao": "00940",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 261-N - QD 6 LT 10 - PROHAB - 588",
      "cadastroPrefeitura": "12950",
      "matricula": "10842",
      "codigoProcesso": "IPTU-2500-1174",
      "codigoLocalizacao": "00912",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 264-N - QD 7 LT 8 - PROHAB - 617",
      "cadastroPrefeitura": "12666",
      "matricula": "10874",
      "codigoProcesso": "IPTU-2500-1204",
      "codigoLocalizacao": "00941",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 314-N - QD 8 LT 1 - PROHAB - 618",
      "cadastroPrefeitura": "12676",
      "matricula": "10887",
      "codigoProcesso": "IPTU-2500-1205",
      "codigoLocalizacao": "00942",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 324-N - QD 8 LT 2 - PROHAB - 619",
      "cadastroPrefeitura": "12677",
      "matricula": "10888",
      "codigoProcesso": "IPTU-2500-1206",
      "codigoLocalizacao": "00943",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 334-N - QD 8 LT 3 - PROHAB - 620",
      "cadastroPrefeitura": "12678",
      "matricula": "10889",
      "codigoProcesso": "IPTU-2500-1208",
      "codigoLocalizacao": "00944",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 344-N - QD 8 LT 4 - PROHAB - 621",
      "cadastroPrefeitura": "12679",
      "matricula": "10890",
      "codigoProcesso": "IPTU-2500-1209",
      "codigoLocalizacao": "00945",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 354-N - QD 8 LT 5 - PROHAB - 622",
      "cadastroPrefeitura": "12680",
      "matricula": "10891",
      "codigoProcesso": "IPTU-2500-1210",
      "codigoLocalizacao": "00946",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 355-N - QD 06A LT 22 - PROHAB - 610",
      "cadastroPrefeitura": "12979",
      "matricula": "10867",
      "codigoProcesso": "IPTU-2500-1197",
      "codigoLocalizacao": "00934",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 365-N - QD 06A LT 21 - PROHAB - 609",
      "cadastroPrefeitura": "12978",
      "matricula": "10866",
      "codigoProcesso": "IPTU-2500-1195",
      "codigoLocalizacao": "00933",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 374-N - QD 8 LT 7 - PROHAB - 624",
      "cadastroPrefeitura": "12682",
      "matricula": "10893",
      "codigoProcesso": "IPTU-2500-1211",
      "codigoLocalizacao": "00948",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 375-N - QD 06A LT 20 - PROHAB - 608",
      "cadastroPrefeitura": "12977",
      "matricula": "10865",
      "codigoProcesso": "IPTU-2500-1194",
      "codigoLocalizacao": "00932",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 384-N - QD 8 LT 8 - PROHAB - 625",
      "cadastroPrefeitura": "12683",
      "matricula": "10894",
      "codigoProcesso": "IPTU-2500-1212",
      "codigoLocalizacao": "00949",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 385-N - QD 06A LT 19 - PROHAB - 607",
      "cadastroPrefeitura": "12976",
      "matricula": "10864",
      "codigoProcesso": "IPTU-2500-1193",
      "codigoLocalizacao": "00931",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 394-N - QD 8 LT 9 - PROHAB - 626",
      "cadastroPrefeitura": "12684",
      "matricula": "10895",
      "codigoProcesso": "IPTU-2500-1213",
      "codigoLocalizacao": "00950",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 404-N - QD 8 LT 10 - PROHAB - 627",
      "cadastroPrefeitura": "12685",
      "matricula": "10896",
      "codigoProcesso": "IPTU-2500-1214",
      "codigoLocalizacao": "00951",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 405-N - QD 06A LT 17 - PROHAB - 605",
      "cadastroPrefeitura": "12974",
      "matricula": "10862",
      "codigoProcesso": "IPTU-2500-1628",
      "codigoLocalizacao": "00929",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 414-N - QD 8 LT 11 - PROHAB - 628",
      "cadastroPrefeitura": "12686",
      "matricula": "10897",
      "codigoProcesso": "IPTU-2500-1215",
      "codigoLocalizacao": "00952",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 415-N - QD 06A LT 16 - PROHAB - 604",
      "cadastroPrefeitura": "12973",
      "matricula": "10861",
      "codigoProcesso": "IPTU-2500-1192",
      "codigoLocalizacao": "00928",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 424-N - QD 8 LT 12 - PROHAB - 629",
      "cadastroPrefeitura": "12687",
      "matricula": "10898",
      "codigoProcesso": "IPTU-2500-1216",
      "codigoLocalizacao": "00953",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 425-N - QD 06A LT 15 - PROHAB - 603",
      "cadastroPrefeitura": "12972",
      "matricula": "10860",
      "codigoProcesso": "IPTU-2500-1191",
      "codigoLocalizacao": "00927",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 434-N - QD 8 LT 13 - PROHAB - 630",
      "cadastroPrefeitura": "12939",
      "matricula": "10899",
      "codigoProcesso": "IPTU-2500-1218",
      "codigoLocalizacao": "00954",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 435-N - QD 06A LT 14 - PROHAB - 602",
      "cadastroPrefeitura": "12971",
      "matricula": "10859",
      "codigoProcesso": "IPTU-2500-1190",
      "codigoLocalizacao": "00926",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 444-N - QD 8 LT 14 - PROHAB - 631",
      "cadastroPrefeitura": "12689",
      "matricula": "10900",
      "codigoProcesso": "IPTU-2500-1219",
      "codigoLocalizacao": "00955",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 445-N - QD 06A LT 13 - PROHAB - 601",
      "cadastroPrefeitura": "12970",
      "matricula": "10858",
      "codigoProcesso": "IPTU-2500-1189",
      "codigoLocalizacao": "00925",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 454-N - QD 8 LT 15 - PROHAB - 632",
      "cadastroPrefeitura": "12690",
      "matricula": "10901",
      "codigoProcesso": "IPTU-2500-1220",
      "codigoLocalizacao": "00956",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 455-N - QD 06A LT 12 - PROHAB - 600",
      "cadastroPrefeitura": "12969",
      "matricula": "10857",
      "codigoProcesso": "IPTU-2500-1188",
      "codigoLocalizacao": "00924",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 464-N - QD 8 LT 16 - PROHAB - 633",
      "cadastroPrefeitura": "12691",
      "matricula": "10902",
      "codigoProcesso": "IPTU-2500-1221",
      "codigoLocalizacao": "00957",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 465-N - QD 06A LT 11 - PROHAB - 599",
      "cadastroPrefeitura": "12968",
      "matricula": "10856",
      "codigoProcesso": "IPTU-2500-1186",
      "codigoLocalizacao": "00923",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 474-N - QD 8 LT 17 - PROHAB - 634",
      "cadastroPrefeitura": "12692",
      "matricula": "10903",
      "codigoProcesso": "IPTU-2500-1222",
      "codigoLocalizacao": "00958",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 475-N - QD 06A LT 10 - PROHAB - 598",
      "cadastroPrefeitura": "12967",
      "matricula": "10855",
      "codigoProcesso": "IPTU-2500-1185",
      "codigoLocalizacao": "00922",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 484-N - QD 8 LT 18 - PROHAB - 635",
      "cadastroPrefeitura": "12693",
      "matricula": "10904",
      "codigoProcesso": "IPTU-2500-1223",
      "codigoLocalizacao": "00959",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 485-N - QD 06A LT 9 - PROHAB - 597",
      "cadastroPrefeitura": "12966",
      "matricula": "10854",
      "codigoProcesso": "IPTU-2500-1184",
      "codigoLocalizacao": "00921",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 494-N - QD 8 LT 19 - PROHAB - 636",
      "cadastroPrefeitura": "12694",
      "matricula": "10905",
      "codigoProcesso": "IPTU-2500-1224",
      "codigoLocalizacao": "00960",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 495-N - QD 06A LT 8 - PROHAB - 596",
      "cadastroPrefeitura": "12965",
      "matricula": "10853",
      "codigoProcesso": "IPTU-2500-1183",
      "codigoLocalizacao": "00920",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 504-N - QD 8 LT 20 - PROHAB - 637",
      "cadastroPrefeitura": "12695",
      "matricula": "10906",
      "codigoProcesso": "IPTU-2500-1225",
      "codigoLocalizacao": "00961",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 530-N - QD 9 LT 1 - PROHAB - 638",
      "cadastroPrefeitura": "12717",
      "matricula": "10927",
      "codigoProcesso": "IPTU-2500-1226",
      "codigoLocalizacao": "00962",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 540-N - QD 9 LT 2 - PROHAB - 639",
      "cadastroPrefeitura": "12721",
      "matricula": "10928",
      "codigoProcesso": "IPTU-2500-1227",
      "codigoLocalizacao": "00963",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 550-N - QD 9 LT 3 - PROHAB - 640",
      "cadastroPrefeitura": "12722",
      "matricula": "10929",
      "codigoProcesso": "IPTU-2500-1229",
      "codigoLocalizacao": "00964",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 560-N - QD 9 LT 4 - PROHAB - 641",
      "cadastroPrefeitura": "12723",
      "matricula": "10930",
      "codigoProcesso": "IPTU-2500-1230",
      "codigoLocalizacao": "00965",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 570-N - QD 9 LT 5 - PROHAB - 642",
      "cadastroPrefeitura": "12724",
      "matricula": "10931",
      "codigoProcesso": "IPTU-2500-1231",
      "codigoLocalizacao": "00966",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 580-N - QD 9 LT 6 - PROHAB - 643",
      "cadastroPrefeitura": "12725",
      "matricula": "10932",
      "codigoProcesso": "IPTU-2500-1232",
      "codigoLocalizacao": "00967",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 590-N - QD 9 LT 7- PROHAB - 644",
      "cadastroPrefeitura": "12726",
      "matricula": "10933",
      "codigoProcesso": "IPTU-2500-1233",
      "codigoLocalizacao": "00968",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 600-N - QD 9 LT 8 - PROHAB - 645",
      "cadastroPrefeitura": "12727",
      "matricula": "10934",
      "codigoProcesso": "IPTU-2500-1234",
      "codigoLocalizacao": "00969",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 610-N - QD 9 LT 9 - PROHAB - 646",
      "cadastroPrefeitura": "12728",
      "matricula": "10935",
      "codigoProcesso": "IPTU-2500-1235",
      "codigoLocalizacao": "00970",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 620-N - QD 9 LT 10 - PROHAB - 647",
      "cadastroPrefeitura": "12729",
      "matricula": "10936",
      "codigoProcesso": "IPTU-2500-1236",
      "codigoLocalizacao": "00971",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 630-N - QD 9 LT 11 - PROHAB - 648",
      "cadastroPrefeitura": "12730",
      "matricula": "10937",
      "codigoProcesso": "IPTU-2500-1237",
      "codigoLocalizacao": "00972",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 640-N - QD 9 LT 12 - PROHAB - 649",
      "cadastroPrefeitura": "12731",
      "matricula": "10938",
      "codigoProcesso": "IPTU-2500-1238",
      "codigoLocalizacao": "00973",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 650-N - QD 9 LT 13 - PROHAB - 650",
      "cadastroPrefeitura": "12732",
      "matricula": "10939",
      "codigoProcesso": "IPTU-2500-0016",
      "codigoLocalizacao": "00974",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 660-N - QD 9 LT 14 - PROHAB - 651",
      "cadastroPrefeitura": "12733",
      "matricula": "10940",
      "codigoProcesso": "IPTU-2500-1240",
      "codigoLocalizacao": "00975",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 670-N - QD 9 LT 15 - PROHAB - 652",
      "cadastroPrefeitura": "12734",
      "matricula": "10941",
      "codigoProcesso": "IPTU-2500-1241",
      "codigoLocalizacao": "00976",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 680-N - QD 9 LT 16 - PROHAB - 653",
      "cadastroPrefeitura": "12735",
      "matricula": "10942",
      "codigoProcesso": "IPTU-2500-1242",
      "codigoLocalizacao": "00977",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 690-N - QD 9 LT 17 - PROHAB - 654",
      "cadastroPrefeitura": "12736",
      "matricula": "10943",
      "codigoProcesso": "IPTU-2500-1243",
      "codigoLocalizacao": "00978",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 700-N - QD 9 LT 18 - PROHAB - 655",
      "cadastroPrefeitura": "12936",
      "matricula": "10944",
      "codigoProcesso": "IPTU-2500-1244",
      "codigoLocalizacao": "00979",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 710-N - QD 9 LT 19 - PROHAB - 656",
      "cadastroPrefeitura": "12737",
      "matricula": "10945",
      "codigoProcesso": "IPTU-2500-1245",
      "codigoLocalizacao": "00980",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "JADE 720-N - QD 9 LT 20 - PROHAB - 657",
      "cadastroPrefeitura": "12719",
      "matricula": "10946",
      "codigoProcesso": "IPTU-2500-1246",
      "codigoLocalizacao": "00981",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LUCAS DO RIO VERDE - INCUBATÓRIO",
      "cadastroPrefeitura": "26429",
      "matricula": "6409",
      "codigoProcesso": "IPTU-2500-0173",
      "codigoLocalizacao": "00146",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280022 - GER. UNIDADE - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LUCAS DO RIO VERDE - INDÚSTRIA",
      "cadastroPrefeitura": "21704",
      "matricula": "6834",
      "codigoProcesso": "IPTU-2500-0174",
      "codigoLocalizacao": "00147",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280022 - GER. UNIDADE - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LUCAS DO RIO VERDE - SERBRF",
      "cadastroPrefeitura": "9816",
      "matricula": "39644",
      "codigoProcesso": "IPTU-2500-1595",
      "codigoLocalizacao": "00148",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280022 - GER. UNIDADE - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "LUCAS DO RIO VERDE/MT",
      "cadastroPrefeitura": "13769",
      "matricula": "",
      "codigoProcesso": "IPTU-2500-2632",
      "codigoLocalizacao": "03097",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "MALAQUITA 1032-N - QD 64 LT 08A - PROHAB - 659",
      "cadastroPrefeitura": "16122",
      "matricula": "12387",
      "codigoProcesso": "IPTU-2500-1248",
      "codigoLocalizacao": "00983",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MALAQUITA 1033-N - QD 63 LT 01A - PROHAB - 658",
      "cadastroPrefeitura": "16108",
      "matricula": "12373",
      "codigoProcesso": "IPTU-2500-1247",
      "codigoLocalizacao": "00982",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARMORE 1032-N - QD 65 LT 07A - PROHAB",
      "cadastroPrefeitura": "16129",
      "matricula": "12424",
      "codigoProcesso": "IPTU-2500-1251",
      "codigoLocalizacao": "00985",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 219-N - QD 7 LT 20 - PROHAB - 669",
      "cadastroPrefeitura": "12658",
      "matricula": "10886",
      "codigoProcesso": "IPTU-2500-1258",
      "codigoLocalizacao": "00993",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 222-N - QD 10 LT 2 - PROHAB - 710",
      "cadastroPrefeitura": "12790",
      "matricula": "10967",
      "codigoProcesso": "IPTU-2500-1301",
      "codigoLocalizacao": "01034",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 229-N - QD 7 LT 19 - PROHAB - 668",
      "cadastroPrefeitura": "12659",
      "matricula": "10885",
      "codigoProcesso": "IPTU-2500-1257",
      "codigoLocalizacao": "00992",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 232-N - QD 10 LT 3 - PROHAB - 711",
      "cadastroPrefeitura": "12791",
      "matricula": "10968",
      "codigoProcesso": "IPTU-2500-1302",
      "codigoLocalizacao": "01035",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 239-N - QD 7 LT 18 - PROHAB - 667",
      "cadastroPrefeitura": "12660",
      "matricula": "10884",
      "codigoProcesso": "IPTU-2500-1256",
      "codigoLocalizacao": "00991",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 242-N - QD 10 LT 4 - PROHAB - 712",
      "cadastroPrefeitura": "12792",
      "matricula": "10969",
      "codigoProcesso": "IPTU-2500-1303",
      "codigoLocalizacao": "01036",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 249-N - QD 7 LT 17 - PROHAB - 666",
      "cadastroPrefeitura": "12673",
      "matricula": "10883",
      "codigoProcesso": "IPTU-2500-1255",
      "codigoLocalizacao": "00990",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 252-N - QD 10 LT 5 - PROHAB - 713",
      "cadastroPrefeitura": "12793",
      "matricula": "10970",
      "codigoProcesso": "IPTU-2500-1304",
      "codigoLocalizacao": "01037",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 259-N - QD 7 LT 16 - PROHAB - 665",
      "cadastroPrefeitura": "12674",
      "matricula": "10882",
      "codigoProcesso": "IPTU-2500-1254",
      "codigoLocalizacao": "00989",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 262-N - QD 10 LT 6 - PROHAB - 714",
      "cadastroPrefeitura": "12794",
      "matricula": "10971",
      "codigoProcesso": "IPTU-2500-1305",
      "codigoLocalizacao": "01038",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 269-N - QD 7 LT 15 - PROHAB - 664",
      "cadastroPrefeitura": "12675",
      "matricula": "10881",
      "codigoProcesso": "IPTU-2500-1253",
      "codigoLocalizacao": "00988",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 279-N - QD 7 LT 14 - PROHAB - 663",
      "cadastroPrefeitura": "12672",
      "matricula": "10880",
      "codigoProcesso": "IPTU-2500-1252",
      "codigoLocalizacao": "00987",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 282-N - QD 10 LT 8 - PROHAB - 716",
      "cadastroPrefeitura": "12796",
      "matricula": "10973",
      "codigoProcesso": "IPTU-2500-1306",
      "codigoLocalizacao": "01040",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 329-N - QD 8 LT 40 - PROHAB - 689",
      "cadastroPrefeitura": "12716",
      "matricula": "10926",
      "codigoProcesso": "IPTU-2500-1279",
      "codigoLocalizacao": "01013",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 332-N - QD 11 LT 1 - PROHAB - 717",
      "cadastroPrefeitura": "12810",
      "matricula": "10986",
      "codigoProcesso": "IPTU-2500-1307",
      "codigoLocalizacao": "01041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 339-N - QD 8 LT 39 - PROHAB - 688",
      "cadastroPrefeitura": "12715",
      "matricula": "10925",
      "codigoProcesso": "IPTU-2500-1278",
      "codigoLocalizacao": "01012",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 342-N - QD 11 LT 2 - PROHAB - 718",
      "cadastroPrefeitura": "12811",
      "matricula": "10987",
      "codigoProcesso": "IPTU-2500-1308",
      "codigoLocalizacao": "01042",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 349-N - QD 8 LT 38 - PROHAB - 687",
      "cadastroPrefeitura": "12714",
      "matricula": "10924",
      "codigoProcesso": "IPTU-2500-1277",
      "codigoLocalizacao": "01011",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 352-N - QD 11 LT 3 - PROHAB - 719",
      "cadastroPrefeitura": "12815",
      "matricula": "10988",
      "codigoProcesso": "IPTU-2500-1309",
      "codigoLocalizacao": "01043",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 359-N - QD 8 LT 37 - PROHAB - 686",
      "cadastroPrefeitura": "12713",
      "matricula": "10923",
      "codigoProcesso": "IPTU-2500-1276",
      "codigoLocalizacao": "01010",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 362-N - QD 11 LT 4 - PROHAB - 720",
      "cadastroPrefeitura": "12816",
      "matricula": "10989",
      "codigoProcesso": "IPTU-2500-1311",
      "codigoLocalizacao": "01044",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 369-N - QD 8 LT 36 - PROHAB - 685",
      "cadastroPrefeitura": "12712",
      "matricula": "10922",
      "codigoProcesso": "IPTU-2500-1275",
      "codigoLocalizacao": "01009",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 379-N - QD 8 LT 35 - PROHAB - 684",
      "cadastroPrefeitura": "12711",
      "matricula": "10921",
      "codigoProcesso": "IPTU-2500-1274",
      "codigoLocalizacao": "01008",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 382-N - QD 11 LT 6 - PROHAB - 722",
      "cadastroPrefeitura": "12818",
      "matricula": "10991",
      "codigoProcesso": "IPTU-2500-1312",
      "codigoLocalizacao": "01046",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 389-N - QD 8 LT 34 - PROHAB - 683",
      "cadastroPrefeitura": "12710",
      "matricula": "10920",
      "codigoProcesso": "IPTU-2500-0094",
      "codigoLocalizacao": "01007",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 392-N - QD 11 LT 7 - PROHAB - 723",
      "cadastroPrefeitura": "12942",
      "matricula": "10992",
      "codigoProcesso": "IPTU-2500-1313",
      "codigoLocalizacao": "01047",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 399-N - QD 8 LT 33 - PROHAB - 682",
      "cadastroPrefeitura": "12709",
      "matricula": "10919",
      "codigoProcesso": "IPTU-2500-1273",
      "codigoLocalizacao": "01006",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 409-N - QD 8 LT 32 - PROHAB - 681",
      "cadastroPrefeitura": "12708",
      "matricula": "10918",
      "codigoProcesso": "IPTU-2500-1272",
      "codigoLocalizacao": "01005",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 412-N - QD 11 LT 9 - PROHAB - 725",
      "cadastroPrefeitura": "12820",
      "matricula": "10994",
      "codigoProcesso": "IPTU-2500-1314",
      "codigoLocalizacao": "01049",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 419-N - QD 8 LT 31 - PROHAB - 680",
      "cadastroPrefeitura": "12707",
      "matricula": "10917",
      "codigoProcesso": "IPTU-2500-1271",
      "codigoLocalizacao": "01004",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 422-N - QD 11 LT 10 - PROHAB - 726",
      "cadastroPrefeitura": "12821",
      "matricula": "10995",
      "codigoProcesso": "IPTU-2500-1315",
      "codigoLocalizacao": "01050",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 429-N - QD 8 LT 30 - PROHAB - 679",
      "cadastroPrefeitura": "12706",
      "matricula": "10916",
      "codigoProcesso": "IPTU-2500-1269",
      "codigoLocalizacao": "01003",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 432-N - QD 11 LT 11 - PROHAB - 727",
      "cadastroPrefeitura": "12822",
      "matricula": "10996",
      "codigoProcesso": "IPTU-2500-1316",
      "codigoLocalizacao": "01051",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 439-N - QD 8 LT 29 - PROHAB - 678",
      "cadastroPrefeitura": "12705",
      "matricula": "10915",
      "codigoProcesso": "IPTU-2500-1268",
      "codigoLocalizacao": "01002",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 442-N - QD 11 LT 12 - PROHAB - 728",
      "cadastroPrefeitura": "12823",
      "matricula": "10997",
      "codigoProcesso": "IPTU-2500-1317",
      "codigoLocalizacao": "01052",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 449-N - QD 8 LT 28 - PROHAB - 677",
      "cadastroPrefeitura": "12704",
      "matricula": "10914",
      "codigoProcesso": "IPTU-2500-1267",
      "codigoLocalizacao": "01001",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 452-N - QD 11 LT 13 - PROHAB - 729",
      "cadastroPrefeitura": "12824",
      "matricula": "10998",
      "codigoProcesso": "IPTU-2500-1318",
      "codigoLocalizacao": "01053",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 459-N - QD 8 LT 27 - PROHAB - 676",
      "cadastroPrefeitura": "12703",
      "matricula": "10913",
      "codigoProcesso": "IPTU-2500-1266",
      "codigoLocalizacao": "01000",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 462-N - QD 11 LT 14 - PROHAB - 730",
      "cadastroPrefeitura": "12825",
      "matricula": "10999",
      "codigoProcesso": "IPTU-2500-1320",
      "codigoLocalizacao": "01054",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 469-N - QD 8 LT 26 - PROHAB - 675",
      "cadastroPrefeitura": "12702",
      "matricula": "10912",
      "codigoProcesso": "IPTU-2500-1265",
      "codigoLocalizacao": "00999",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 472-N - QD 11 LT 15 - PROHAB - 731",
      "cadastroPrefeitura": "12826",
      "matricula": "11000",
      "codigoProcesso": "IPTU-2500-1321",
      "codigoLocalizacao": "01055",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 479-N - QD 8 LT 25 - PROHAB - 674",
      "cadastroPrefeitura": "12701",
      "matricula": "10911",
      "codigoProcesso": "IPTU-2500-1264",
      "codigoLocalizacao": "00998",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 482-N - QD 11 LT 16 - PROHAB - 732",
      "cadastroPrefeitura": "12827",
      "matricula": "11001",
      "codigoProcesso": "IPTU-2500-1322",
      "codigoLocalizacao": "01056",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 489-N - QD 8 LT 24 - PROHAB - 673",
      "cadastroPrefeitura": "12699",
      "matricula": "10910",
      "codigoProcesso": "IPTU-2500-1263",
      "codigoLocalizacao": "00997",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 492-N - QD 11 LT 17 - PROHAB - 733",
      "cadastroPrefeitura": "12828",
      "matricula": "11002",
      "codigoProcesso": "IPTU-2500-1323",
      "codigoLocalizacao": "01057",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 499-N - QD 8 LT 23 - PROHAB - 672",
      "cadastroPrefeitura": "12698",
      "matricula": "10909",
      "codigoProcesso": "IPTU-2500-1262",
      "codigoLocalizacao": "00996",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 502-N - QD 11 LT 18 - PROHAB - 734",
      "cadastroPrefeitura": "12829",
      "matricula": "11003",
      "codigoProcesso": "IPTU-2500-1324",
      "codigoLocalizacao": "01058",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 509-N - QD 8 LT 22 - PROHAB - 671",
      "cadastroPrefeitura": "12697",
      "matricula": "10908",
      "codigoProcesso": "IPTU-2500-1261",
      "codigoLocalizacao": "00995",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 512-N - QD 11 LT 19 - PROHAB - 735",
      "cadastroPrefeitura": "12830",
      "matricula": "11004",
      "codigoProcesso": "IPTU-2500-1325",
      "codigoLocalizacao": "01059",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 519-N - QD 8 LT 21 - PROHAB - 670",
      "cadastroPrefeitura": "12696",
      "matricula": "10907",
      "codigoProcesso": "IPTU-2500-1260",
      "codigoLocalizacao": "00994",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 522-N - QD 11 LT 20 - PROHAB - 736",
      "cadastroPrefeitura": "12813",
      "matricula": "11005",
      "codigoProcesso": "IPTU-2500-1326",
      "codigoLocalizacao": "01060",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 543-N - QD 9 LT 40 - PROHAB - 709",
      "cadastroPrefeitura": "12718",
      "matricula": "10966",
      "codigoProcesso": "IPTU-2500-1299",
      "codigoLocalizacao": "01033",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 548-N - QD 12 LT 1 - PROHAB - 737",
      "cadastroPrefeitura": "12870",
      "matricula": "11026",
      "codigoProcesso": "IPTU-2500-1327",
      "codigoLocalizacao": "01061",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 553-N - QD 9 LT 39 - PROHAB - 708",
      "cadastroPrefeitura": "12754",
      "matricula": "10965",
      "codigoProcesso": "IPTU-2500-1298",
      "codigoLocalizacao": "01032",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 558-N - QD 12 LT 2 - PROHAB - 738",
      "cadastroPrefeitura": "12874",
      "matricula": "11027",
      "codigoProcesso": "IPTU-2500-1328",
      "codigoLocalizacao": "01062",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 563-N - QD 9 LT 38 - PROHAB - 707",
      "cadastroPrefeitura": "12753",
      "matricula": "10964",
      "codigoProcesso": "IPTU-2500-1297",
      "codigoLocalizacao": "01031",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 568-N - QD 12 LT 3 - PROHAB - 739",
      "cadastroPrefeitura": "12875",
      "matricula": "11028",
      "codigoProcesso": "IPTU-2500-1329",
      "codigoLocalizacao": "01063",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 573-N - QD 9 LT 37 - PROHAB - 706",
      "cadastroPrefeitura": "12752",
      "matricula": "10963",
      "codigoProcesso": "IPTU-2500-1296",
      "codigoLocalizacao": "01030",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 578-N - QD 12 LT 4 - PROHAB - 740",
      "cadastroPrefeitura": "12876",
      "matricula": "11029",
      "codigoProcesso": "IPTU-2500-1331",
      "codigoLocalizacao": "01064",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 583-N - QD 9 LT 36 - PROHAB - 705",
      "cadastroPrefeitura": "12751",
      "matricula": "10962",
      "codigoProcesso": "IPTU-2500-1295",
      "codigoLocalizacao": "01029",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 588-N - QD 12 LT 5 - PROHAB - 741",
      "cadastroPrefeitura": "12877",
      "matricula": "11030",
      "codigoProcesso": "IPTU-2500-1332",
      "codigoLocalizacao": "01065",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 593-N - QD 9 LT 35 - PROHAB - 704",
      "cadastroPrefeitura": "12750",
      "matricula": "10961",
      "codigoProcesso": "IPTU-2500-1294",
      "codigoLocalizacao": "01028",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 598-N - QD 12 LT 6 - PROHAB - 742",
      "cadastroPrefeitura": "12878",
      "matricula": "11031",
      "codigoProcesso": "IPTU-2500-1333",
      "codigoLocalizacao": "01066",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 603-N - QD 9 LT 34 - PROHAB - 703",
      "cadastroPrefeitura": "12937",
      "matricula": "10960",
      "codigoProcesso": "IPTU-2500-1293",
      "codigoLocalizacao": "01027",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 608-N - QD 12 LT 7 - PROHAB - 743",
      "cadastroPrefeitura": "12879",
      "matricula": "11032",
      "codigoProcesso": "IPTU-2500-1334",
      "codigoLocalizacao": "01067",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 613-N - QD 9 LT 33 - PROHAB - 702",
      "cadastroPrefeitura": "12749",
      "matricula": "10959",
      "codigoProcesso": "IPTU-2500-1292",
      "codigoLocalizacao": "01026",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 618-N - QD 12 LT 8 - PROHAB - 744",
      "cadastroPrefeitura": "12880",
      "matricula": "11033",
      "codigoProcesso": "IPTU-2500-1335",
      "codigoLocalizacao": "01068",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 623-N - QD 9 LT 32 - PROHAB - 701",
      "cadastroPrefeitura": "12748",
      "matricula": "10958",
      "codigoProcesso": "IPTU-2500-1291",
      "codigoLocalizacao": "01025",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 628-N - QD 12 LT 9 - PROHAB - 745",
      "cadastroPrefeitura": "12881",
      "matricula": "11034",
      "codigoProcesso": "IPTU-2500-1336",
      "codigoLocalizacao": "01069",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 633-N - QD 9 LT 31 - PROHAB - 700",
      "cadastroPrefeitura": "12747",
      "matricula": "10957",
      "codigoProcesso": "IPTU-2500-1290",
      "codigoLocalizacao": "01024",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 638-N - QD 12 LT 10 - PROHAB - 746",
      "cadastroPrefeitura": "12882",
      "matricula": "11035",
      "codigoProcesso": "IPTU-2500-1337",
      "codigoLocalizacao": "01070",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 643-N - QD 9 LT 30 - PROHAB - 699",
      "cadastroPrefeitura": "12746",
      "matricula": "10956",
      "codigoProcesso": "IPTU-2500-1288",
      "codigoLocalizacao": "01023",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 648-N - QD 12 LT 11 - PROHAB - 747",
      "cadastroPrefeitura": "12883",
      "matricula": "11036",
      "codigoProcesso": "IPTU-2500-1338",
      "codigoLocalizacao": "01071",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 653-N - QD 9 LT 29 - PROHAB - 698",
      "cadastroPrefeitura": "12745",
      "matricula": "10955",
      "codigoProcesso": "IPTU-2500-1287",
      "codigoLocalizacao": "01022",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 678-N - QD 12 LT 14 - PROHAB - 750",
      "cadastroPrefeitura": "12886",
      "matricula": "11039",
      "codigoProcesso": "IPTU-2500-1340",
      "codigoLocalizacao": "01074",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 683-N - QD 9 LT 26 - PROHAB - 695",
      "cadastroPrefeitura": "12742",
      "matricula": "10952",
      "codigoProcesso": "IPTU-2500-1286",
      "codigoLocalizacao": "01019",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 688-N - QD 12 LT 15 - PROHAB - 751",
      "cadastroPrefeitura": "12887",
      "matricula": "11040",
      "codigoProcesso": "IPTU-2500-1341",
      "codigoLocalizacao": "01075",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 693-N - QD 9 LT 25 - PROHAB - 694",
      "cadastroPrefeitura": "12741",
      "matricula": "10951",
      "codigoProcesso": "IPTU-2500-1285",
      "codigoLocalizacao": "01018",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 698-N - QD 12 LT 16 - PROHAB - 752",
      "cadastroPrefeitura": "12888",
      "matricula": "11041",
      "codigoProcesso": "IPTU-2500-1342",
      "codigoLocalizacao": "01076",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 703-N - QD 9 LT 24 - PROHAB - 693",
      "cadastroPrefeitura": "12740",
      "matricula": "10950",
      "codigoProcesso": "IPTU-2500-1284",
      "codigoLocalizacao": "01017",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 708-N - QD 12 LT 17 - PROHAB - 753",
      "cadastroPrefeitura": "12889",
      "matricula": "11042",
      "codigoProcesso": "IPTU-2500-1343",
      "codigoLocalizacao": "01077",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 713-N - QD 9 LT 23 - PROHAB - 692",
      "cadastroPrefeitura": "12739",
      "matricula": "10949",
      "codigoProcesso": "IPTU-2500-1283",
      "codigoLocalizacao": "01016",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 718-N - QD 12 LT 18 - PROHAB - 754",
      "cadastroPrefeitura": "12890",
      "matricula": "11043",
      "codigoProcesso": "IPTU-2500-1344",
      "codigoLocalizacao": "01078",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 723-N - QD 9 LT 22 - PROHAB - 691",
      "cadastroPrefeitura": "12738",
      "matricula": "10948",
      "codigoProcesso": "IPTU-2500-1282",
      "codigoLocalizacao": "01015",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 728-N - QD 12 LT 19 - PROHAB - 755",
      "cadastroPrefeitura": "12891",
      "matricula": "11044",
      "codigoProcesso": "IPTU-2500-1345",
      "codigoLocalizacao": "01079",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 733-N - QD 9 LT 21 - PROHAB - 690",
      "cadastroPrefeitura": "12720",
      "matricula": "10947",
      "codigoProcesso": "IPTU-2500-1281",
      "codigoLocalizacao": "01014",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 738-N - QD 12 LT 20 - PROHAB - 756",
      "cadastroPrefeitura": "12872",
      "matricula": "11045",
      "codigoProcesso": "IPTU-2500-1346",
      "codigoLocalizacao": "01080",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 762-N - QD 13 LT 1 - PROHAB - 757",
      "cadastroPrefeitura": "12909",
      "matricula": "11066",
      "codigoProcesso": "IPTU-2500-1347",
      "codigoLocalizacao": "01081",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 772-N - QD 13 LT 2 - PROHAB - 758",
      "cadastroPrefeitura": "12911",
      "matricula": "11067",
      "codigoProcesso": "IPTU-2500-1348",
      "codigoLocalizacao": "01082",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 782-N - QD 13 LT 3 - PROHAB - 759",
      "cadastroPrefeitura": "12912",
      "matricula": "11068",
      "codigoProcesso": "IPTU-2500-1349",
      "codigoLocalizacao": "01083",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 792-N - QD 13 LT 4 - PROHAB - 760",
      "cadastroPrefeitura": "12913",
      "matricula": "11069",
      "codigoProcesso": "IPTU-2500-1350",
      "codigoLocalizacao": "01084",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 802-N - QD 13 LT 5 - PROHAB - 761",
      "cadastroPrefeitura": "12914",
      "matricula": "11070",
      "codigoProcesso": "IPTU-2500-1351",
      "codigoLocalizacao": "01085",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 812-N - QD 13 LT 6 - PROHAB - 762",
      "cadastroPrefeitura": "12915",
      "matricula": "11071",
      "codigoProcesso": "IPTU-2500-1352",
      "codigoLocalizacao": "01086",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 822-N - QD 13 LT 7 - PROHAB - 763",
      "cadastroPrefeitura": "12916",
      "matricula": "11072",
      "codigoProcesso": "IPTU-2500-1353",
      "codigoLocalizacao": "01087",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 832-N - QD 13 LT 8 - PROHAB - 764",
      "cadastroPrefeitura": "12917",
      "matricula": "11073",
      "codigoProcesso": "IPTU-2500-1354",
      "codigoLocalizacao": "01088",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 842-N - QD 13 LT 9 - PROHAB - 765",
      "cadastroPrefeitura": "12918",
      "matricula": "11074",
      "codigoProcesso": "IPTU-2500-1355",
      "codigoLocalizacao": "01089",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 852-N - QD 13 LT 10 - PROHAB - 766",
      "cadastroPrefeitura": "12919",
      "matricula": "11075",
      "codigoProcesso": "IPTU-2500-1356",
      "codigoLocalizacao": "01090",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 862-N - QD 13 LT 11 - PROHAB - 767",
      "cadastroPrefeitura": "12920",
      "matricula": "11076",
      "codigoProcesso": "IPTU-2500-1357",
      "codigoLocalizacao": "01091",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 872-N - QD 13 LT 12 - PROHAB - 768",
      "cadastroPrefeitura": "12921",
      "matricula": "11077",
      "codigoProcesso": "IPTU-2500-1358",
      "codigoLocalizacao": "01092",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 882-N - QD 13 LT 13 - PROHAB - 769",
      "cadastroPrefeitura": "12922",
      "matricula": "11078",
      "codigoProcesso": "IPTU-2500-1359",
      "codigoLocalizacao": "01093",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 892-N - QD 13 LT 14 - PROHAB - 770",
      "cadastroPrefeitura": "12923",
      "matricula": "11079",
      "codigoProcesso": "IPTU-2500-1360",
      "codigoLocalizacao": "01094",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 902-N - QD 13 LT 15 - PROHAB - 771",
      "cadastroPrefeitura": "12924",
      "matricula": "11080",
      "codigoProcesso": "IPTU-2500-1361",
      "codigoLocalizacao": "01095",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 912-N - QD 13 LT 16 - PROHAB - 772",
      "cadastroPrefeitura": "12925",
      "matricula": "11081",
      "codigoProcesso": "IPTU-2500-1362",
      "codigoLocalizacao": "01096",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "ONIX 922-N - QD 13 LT 17 - PROHAB - 773",
      "cadastroPrefeitura": "12926",
      "matricula": "11082",
      "codigoProcesso": "IPTU-2500-1363",
      "codigoLocalizacao": "01097",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA - 1661-N - QD 25 LT 10 - PROHAB - 369",
      "cadastroPrefeitura": "13549",
      "matricula": "11485",
      "codigoProcesso": "IPTU-2500-0955",
      "codigoLocalizacao": "00693",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1625-N - QD 25 LT 13 - PROHAB - 805",
      "cadastroPrefeitura": "13552",
      "matricula": "11488",
      "codigoProcesso": "IPTU-2500-1396",
      "codigoLocalizacao": "01129",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1637-N - QD 25 LT 12 - PROHAB - 804",
      "cadastroPrefeitura": "13551",
      "matricula": "11487",
      "codigoProcesso": "IPTU-2500-1395",
      "codigoLocalizacao": "01128",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1649-N - QD 25 LT 11 - PROHAB - 803",
      "cadastroPrefeitura": "13550",
      "matricula": "11486",
      "codigoProcesso": "IPTU-2500-1394",
      "codigoLocalizacao": "01127",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1673-N - QD 25 LT 9 - PROHAB - 802",
      "cadastroPrefeitura": "13548",
      "matricula": "11484",
      "codigoProcesso": "IPTU-2500-1393",
      "codigoLocalizacao": "01126",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1699-N - QD 19 LT 13 - PROHAB - 801",
      "cadastroPrefeitura": "13210",
      "matricula": "11290",
      "codigoProcesso": "IPTU-2500-1392",
      "codigoLocalizacao": "01125",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1711-N - QD 19 LT 12 - PROHAB - 800",
      "cadastroPrefeitura": "13209",
      "matricula": "11289",
      "codigoProcesso": "IPTU-2500-1391",
      "codigoLocalizacao": "01124",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1723-N - QD 19 LT 11 - PROHAB - 799",
      "cadastroPrefeitura": "13208",
      "matricula": "11288",
      "codigoProcesso": "IPTU-2500-1388",
      "codigoLocalizacao": "01123",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1735-N - QD 19 LT 10 - PROHAB - 798",
      "cadastroPrefeitura": "13207",
      "matricula": "11287",
      "codigoProcesso": "IPTU-2500-1387",
      "codigoLocalizacao": "01122",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1747-N - QD 19 LT 9 - PROHAB - 797",
      "cadastroPrefeitura": "13206",
      "matricula": "11286",
      "codigoProcesso": "IPTU-2500-1386",
      "codigoLocalizacao": "01121",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1773-N - QD 14 LT 13 - PROHAB - 796",
      "cadastroPrefeitura": "12861",
      "matricula": "11115",
      "codigoProcesso": "IPTU-2500-1385",
      "codigoLocalizacao": "01120",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1785-N - QD 14 LT 12 - PROHAB - 795",
      "cadastroPrefeitura": "12860",
      "matricula": "11114",
      "codigoProcesso": "IPTU-2500-1384",
      "codigoLocalizacao": "01119",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1797-N - QD 14 LT 11 - PROHAB - 794",
      "cadastroPrefeitura": "12859",
      "matricula": "11113",
      "codigoProcesso": "IPTU-2500-1383",
      "codigoLocalizacao": "01118",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1809-N - QD 14 LT 10 - PROHAB - 793",
      "cadastroPrefeitura": "12858",
      "matricula": "11112",
      "codigoProcesso": "IPTU-2500-1382",
      "codigoLocalizacao": "01117",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1821-N - QD 14 LT 9 - PROHAB - 792",
      "cadastroPrefeitura": "12857",
      "matricula": "11111",
      "codigoProcesso": "IPTU-2500-1381",
      "codigoLocalizacao": "01116",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1847-N - QD 10 LT 13 - PROHAB - 791",
      "cadastroPrefeitura": "12798",
      "matricula": "10978",
      "codigoProcesso": "IPTU-2500-1380",
      "codigoLocalizacao": "01115",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1871-N - QD 10 LT 11 - PROHAB - 789",
      "cadastroPrefeitura": "12800",
      "matricula": "10976",
      "codigoProcesso": "IPTU-2500-1378",
      "codigoLocalizacao": "01113",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1883-N - QD 10 LT 10 - PROHAB - 788",
      "cadastroPrefeitura": "12799",
      "matricula": "10975",
      "codigoProcesso": "IPTU-2500-1377",
      "codigoLocalizacao": "01112",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1895-N - QD 10 LT 9 - PROHAB - 787",
      "cadastroPrefeitura": "12797",
      "matricula": "10974",
      "codigoProcesso": "IPTU-2500-1376",
      "codigoLocalizacao": "01111",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1921-N - QD 7 LT 13 - PROHAB - 786",
      "cadastroPrefeitura": "12671",
      "matricula": "10879",
      "codigoProcesso": "IPTU-2500-1375",
      "codigoLocalizacao": "01110",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1933-N - QD 7 LT 12 - PROHAB - 785",
      "cadastroPrefeitura": "12670",
      "matricula": "10878",
      "codigoProcesso": "IPTU-2500-1374",
      "codigoLocalizacao": "01109",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1945-N - QD 7 LT 11 - PROHAB - 784",
      "cadastroPrefeitura": "12669",
      "matricula": "10877",
      "codigoProcesso": "IPTU-2500-1373",
      "codigoLocalizacao": "01108",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1957-N - QD 7 LT 10 - PROHAB - 783",
      "cadastroPrefeitura": "12668",
      "matricula": "10876",
      "codigoProcesso": "IPTU-2500-1372",
      "codigoLocalizacao": "01107",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1969-N - QD 7 LT 9 - PROHAB - 782",
      "cadastroPrefeitura": "12667",
      "matricula": "10875",
      "codigoProcesso": "IPTU-2500-1371",
      "codigoLocalizacao": "01106",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1994-N - QD 06A LT 1 - PROHAB - 595",
      "cadastroPrefeitura": "12958",
      "matricula": "10849",
      "codigoProcesso": "IPTU-2500-1182",
      "codigoLocalizacao": "00919",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 1995-N - QD 6 LT 9 - PROHAB - 778",
      "cadastroPrefeitura": "12949",
      "matricula": "10841",
      "codigoProcesso": "IPTU-2500-1366",
      "codigoLocalizacao": "01102",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 2006-N - QD 06A LT 2 - PROHAB - 779",
      "cadastroPrefeitura": "12959",
      "matricula": "10850",
      "codigoProcesso": "IPTU-2500-1367",
      "codigoLocalizacao": "01103",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 2018-N - QD 06A LT 3 - PROHAB - 780",
      "cadastroPrefeitura": "12960",
      "matricula": "10851",
      "codigoProcesso": "IPTU-2500-1369",
      "codigoLocalizacao": "01104",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 2019-N - QD 6 LT 7 - PROHAB - 776",
      "cadastroPrefeitura": "12947",
      "matricula": "10839",
      "codigoProcesso": "IPTU-2500-1365",
      "codigoLocalizacao": "01100",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 2030-N - QD 06A LT 4 - PROHAB - 781",
      "cadastroPrefeitura": "12961",
      "matricula": "10852",
      "codigoProcesso": "IPTU-2500-1370",
      "codigoLocalizacao": "01105",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OPALA 2031-N - QD 6 LT 6 - PROHAB - 775",
      "cadastroPrefeitura": "12946",
      "matricula": "10838",
      "codigoProcesso": "IPTU-2500-1364",
      "codigoLocalizacao": "01099",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OURO 1032-N - QD 68 LT 07A - PROHAB - 812",
      "cadastroPrefeitura": "16150",
      "matricula": "12401",
      "codigoProcesso": "IPTU-2500-1401",
      "codigoLocalizacao": "01136",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "OURO 1033-N - QD 67 LT 01A - PROHAB - 807",
      "cadastroPrefeitura": "16137",
      "matricula": "12388",
      "codigoProcesso": "IPTU-2500-1398",
      "codigoLocalizacao": "01131",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "PLATINA 1032-N - QD 69 LT 06A - PROHAB - 815",
      "cadastroPrefeitura": "18750",
      "matricula": "19196",
      "codigoProcesso": "IPTU-2500-1403",
      "codigoLocalizacao": "01139",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "PLATINA 1033-N - QD 68 LT 01A - PROHAB",
      "cadastroPrefeitura": "16144",
      "matricula": "12395",
      "codigoProcesso": "IPTU-2500-1400",
      "codigoLocalizacao": "01135",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "PRATA 1032-N - QD 67 LT 07A - PROHAB - 814",
      "cadastroPrefeitura": "16143",
      "matricula": "12394",
      "codigoProcesso": "IPTU-2500-1402",
      "codigoLocalizacao": "01138",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "PRATA 1033-N - QD 66 LT 01A - PROHAB - 816",
      "cadastroPrefeitura": "16130",
      "matricula": "12406",
      "codigoProcesso": "IPTU-2500-1404",
      "codigoLocalizacao": "01140",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "QUARTZO 1032-N - QD 66 LT 07A - PROHAB - 817",
      "cadastroPrefeitura": "16136",
      "matricula": "12412",
      "codigoProcesso": "IPTU-2500-1405",
      "codigoLocalizacao": "01141",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "QUARTZO 1033-N - QD 65 LT 01A - PROHAB",
      "cadastroPrefeitura": "16123",
      "matricula": "12418",
      "codigoProcesso": "IPTU-2500-1406",
      "codigoLocalizacao": "01142",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1010-N - QD 18 LT 1 - PROHAB - 951",
      "cadastroPrefeitura": "13118",
      "matricula": "11243",
      "codigoProcesso": "IPTU-2500-1544",
      "codigoLocalizacao": "01275",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1020-N - QD 18 LT 2 - PROHAB - 952",
      "cadastroPrefeitura": "13119",
      "matricula": "11244",
      "codigoProcesso": "IPTU-2500-1545",
      "codigoLocalizacao": "01276",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1030-N - QD 18 LT 3 - PROHAB - 953",
      "cadastroPrefeitura": "13121",
      "matricula": "11245",
      "codigoProcesso": "IPTU-2500-1546",
      "codigoLocalizacao": "01277",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1040-N - QD 18 LT 4 - PROHAB - 954",
      "cadastroPrefeitura": "13122",
      "matricula": "11246",
      "codigoProcesso": "IPTU-2500-1547",
      "codigoLocalizacao": "01278",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1050-N - QD 18 LT 5 - PROHAB - 955",
      "cadastroPrefeitura": "13123",
      "matricula": "11247",
      "codigoProcesso": "IPTU-2500-1548",
      "codigoLocalizacao": "01279",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1060-N - QD 18 LT 6 - PROHAB - 956",
      "cadastroPrefeitura": "13124",
      "matricula": "11248",
      "codigoProcesso": "IPTU-2500-1549",
      "codigoLocalizacao": "01280",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1070-N - QD 18 LT 7 - PROHAB - 957",
      "cadastroPrefeitura": "13125",
      "matricula": "11249",
      "codigoProcesso": "IPTU-2500-1550",
      "codigoLocalizacao": "01281",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1080-N - QD 18 LT 8 - PROHAB - 958",
      "cadastroPrefeitura": "13126",
      "matricula": "11250",
      "codigoProcesso": "IPTU-2500-1551",
      "codigoLocalizacao": "01282",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1090-N - QD 18 LT 9 - PROHAB - 959",
      "cadastroPrefeitura": "13127",
      "matricula": "11251",
      "codigoProcesso": "IPTU-2500-1552",
      "codigoLocalizacao": "01283",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1100-N - QD 18 LT 10 - PROHAB - 960",
      "cadastroPrefeitura": "13128",
      "matricula": "11252",
      "codigoProcesso": "IPTU-2500-1554",
      "codigoLocalizacao": "01284",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1110-N - QD 18 LT 11 - PROHAB - 961",
      "cadastroPrefeitura": "13129",
      "matricula": "11253",
      "codigoProcesso": "IPTU-2500-1555",
      "codigoLocalizacao": "01285",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1120-N - QD 18 LT 12 - PROHAB - 962",
      "cadastroPrefeitura": "13130",
      "matricula": "11254",
      "codigoProcesso": "IPTU-2500-1556",
      "codigoLocalizacao": "01286",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1130-N - QD 18 LT 13 - PROHAB - 963",
      "cadastroPrefeitura": "13131",
      "matricula": "11255",
      "codigoProcesso": "IPTU-2500-1557",
      "codigoLocalizacao": "01287",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 1140-N - QD 18 LT 14 - PROHAB - 964",
      "cadastroPrefeitura": "13132",
      "matricula": "11256",
      "codigoProcesso": "IPTU-2500-1558",
      "codigoLocalizacao": "01288",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 235-N - QD 10 LT 20 - PROHAB - 825",
      "cadastroPrefeitura": "12808",
      "matricula": "10985",
      "codigoProcesso": "IPTU-2500-1413",
      "codigoLocalizacao": "01149",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 240-N - QD 14 LT 2 - PROHAB - 886",
      "cadastroPrefeitura": "12850",
      "matricula": "11104",
      "codigoProcesso": "IPTU-2500-1477",
      "codigoLocalizacao": "01210",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 245-N - QD 10 LT 19 - PROHAB - 824",
      "cadastroPrefeitura": "12807",
      "matricula": "10984",
      "codigoProcesso": "IPTU-2500-1412",
      "codigoLocalizacao": "01148",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 250-N - QD 14 LT 3 - PROHAB - 887",
      "cadastroPrefeitura": "12851",
      "matricula": "11105",
      "codigoProcesso": "IPTU-2500-1478",
      "codigoLocalizacao": "01211",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 255-N - QD 10 LT 18 - PROHAB - 823",
      "cadastroPrefeitura": "12806",
      "matricula": "10983",
      "codigoProcesso": "IPTU-2500-1411",
      "codigoLocalizacao": "01147",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 260-N - QD 14 LT 4 - PROHAB - 888",
      "cadastroPrefeitura": "12852",
      "matricula": "11106",
      "codigoProcesso": "IPTU-2500-1479",
      "codigoLocalizacao": "01212",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 265-N - QD 10 LT 17 - PROHAB - 822",
      "cadastroPrefeitura": "12805",
      "matricula": "10982",
      "codigoProcesso": "IPTU-2500-1410",
      "codigoLocalizacao": "01146",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 270-N - QD 14 LT 5 - PROHAB - 889",
      "cadastroPrefeitura": "12853",
      "matricula": "11107",
      "codigoProcesso": "IPTU-2500-1480",
      "codigoLocalizacao": "01213",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 280-N - QD 14 LT 6 - PROHAB - 890",
      "cadastroPrefeitura": "12854",
      "matricula": "11108",
      "codigoProcesso": "IPTU-2500-1482",
      "codigoLocalizacao": "01214",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 285-N - QD 10 LT 15 - PROHAB - 820",
      "cadastroPrefeitura": "12803",
      "matricula": "10980",
      "codigoProcesso": "IPTU-2500-1409",
      "codigoLocalizacao": "01144",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 290-N - QD 14 LT 7 - PROHAB - 891",
      "cadastroPrefeitura": "13007",
      "matricula": "11109",
      "codigoProcesso": "IPTU-2500-1483",
      "codigoLocalizacao": "01215",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 295-N - QD 10 LT 14 - PROHAB - 819",
      "cadastroPrefeitura": "12802",
      "matricula": "10979",
      "codigoProcesso": "IPTU-2500-1407",
      "codigoLocalizacao": "01143",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 345-N - QD 11 LT 40 - PROHAB - 845",
      "cadastroPrefeitura": "12812",
      "matricula": "11025",
      "codigoProcesso": "IPTU-2500-1435",
      "codigoLocalizacao": "01169",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 355-N - QD 11 LT 39 - PROHAB - 844",
      "cadastroPrefeitura": "12848",
      "matricula": "11024",
      "codigoProcesso": "IPTU-2500-1434",
      "codigoLocalizacao": "01168",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 360-N - QD 15 LT 2 - PROHAB - 893",
      "cadastroPrefeitura": "12997",
      "matricula": "11124",
      "codigoProcesso": "IPTU-2500-1484",
      "codigoLocalizacao": "01217",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 365-N - QD 11 LT 38 - PROHAB - 843",
      "cadastroPrefeitura": "12847",
      "matricula": "11023",
      "codigoProcesso": "IPTU-2500-1433",
      "codigoLocalizacao": "01167",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 370-N - QD 15 LT 3 - PROHAB - 894",
      "cadastroPrefeitura": "12998",
      "matricula": "11125",
      "codigoProcesso": "IPTU-2500-1485",
      "codigoLocalizacao": "01218",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 375-N - QD 11 LT 37 - PROHAB - 842",
      "cadastroPrefeitura": "12846",
      "matricula": "11022",
      "codigoProcesso": "IPTU-2500-1432",
      "codigoLocalizacao": "01166",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 380-N - QD 15 LT 4 - PROHAB - 895",
      "cadastroPrefeitura": "12999",
      "matricula": "11126",
      "codigoProcesso": "IPTU-2500-1486",
      "codigoLocalizacao": "01219",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 385-N - QD 11 LT 36 - PROHAB - 841",
      "cadastroPrefeitura": "12845",
      "matricula": "11021",
      "codigoProcesso": "IPTU-2500-1431",
      "codigoLocalizacao": "01165",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 390-N - QD 15 LT 5 - PROHAB - 896",
      "cadastroPrefeitura": "13000",
      "matricula": "11127",
      "codigoProcesso": "IPTU-2500-1487",
      "codigoLocalizacao": "01220",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 395-N - QD 11 LT 35 - PROHAB - 840",
      "cadastroPrefeitura": "12844",
      "matricula": "11020",
      "codigoProcesso": "IPTU-2500-1430",
      "codigoLocalizacao": "01164",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 400-N - QD 15 LT 6 - PROHAB - 897",
      "cadastroPrefeitura": "13001",
      "matricula": "11128",
      "codigoProcesso": "IPTU-2500-1488",
      "codigoLocalizacao": "01221",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 405-N - QD 11 LT 34 - PROHAB - 839",
      "cadastroPrefeitura": "12843",
      "matricula": "11019",
      "codigoProcesso": "IPTU-2500-1428",
      "codigoLocalizacao": "01163",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 410-N - QD 15 LT 7 - PROHAB - 898",
      "cadastroPrefeitura": "13002",
      "matricula": "11129",
      "codigoProcesso": "IPTU-2500-1489",
      "codigoLocalizacao": "01222",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 415-N - QD 11 LT 33 - PROHAB - 838",
      "cadastroPrefeitura": "12842",
      "matricula": "11018",
      "codigoProcesso": "IPTU-2500-1427",
      "codigoLocalizacao": "01162",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 420-N - QD 15 LT 8 - PROHAB - 899",
      "cadastroPrefeitura": "13003",
      "matricula": "11130",
      "codigoProcesso": "IPTU-2500-1490",
      "codigoLocalizacao": "01223",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 425-N - QD 11 LT 32 - PROHAB - 837",
      "cadastroPrefeitura": "12841",
      "matricula": "11017",
      "codigoProcesso": "IPTU-2500-1426",
      "codigoLocalizacao": "01161",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 430-N - QD 15 LT 9 - PROHAB - 900",
      "cadastroPrefeitura": "13004",
      "matricula": "11131",
      "codigoProcesso": "IPTU-2500-1493",
      "codigoLocalizacao": "01224",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 435-N - QD 11 LT 31 - PROHAB - 836",
      "cadastroPrefeitura": "12840",
      "matricula": "11016",
      "codigoProcesso": "IPTU-2500-1425",
      "codigoLocalizacao": "01160",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 445-N - QD 11 LT 30 - PROHAB - 835",
      "cadastroPrefeitura": "12839",
      "matricula": "11015",
      "codigoProcesso": "IPTU-2500-1424",
      "codigoLocalizacao": "01159",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 450-N - QD 15 LT 11 - PROHAB - 902",
      "cadastroPrefeitura": "13006",
      "matricula": "11133",
      "codigoProcesso": "IPTU-2500-1494",
      "codigoLocalizacao": "01226",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 455-N - QD 11 LT 29 - PROHAB - 834",
      "cadastroPrefeitura": "12838",
      "matricula": "11014",
      "codigoProcesso": "IPTU-2500-1423",
      "codigoLocalizacao": "01158",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 460-N - QD 15 LT 12 - PROHAB - 903",
      "cadastroPrefeitura": "13008",
      "matricula": "11134",
      "codigoProcesso": "IPTU-2500-1495",
      "codigoLocalizacao": "01227",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 465-N - QD 11 LT 28 - PROHAB - 833",
      "cadastroPrefeitura": "12837",
      "matricula": "11013",
      "codigoProcesso": "IPTU-2500-1422",
      "codigoLocalizacao": "01157",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 470-N - QD 15 LT 13 - PROHAB - 904",
      "cadastroPrefeitura": "13009",
      "matricula": "11135",
      "codigoProcesso": "IPTU-2500-1496",
      "codigoLocalizacao": "01228",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 475-N - QD 11 LT 27 - PROHAB - 832",
      "cadastroPrefeitura": "12836",
      "matricula": "11012",
      "codigoProcesso": "IPTU-2500-1421",
      "codigoLocalizacao": "01156",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 480-N - QD 15 LT 14 - PROHAB - 905",
      "cadastroPrefeitura": "13010",
      "matricula": "11136",
      "codigoProcesso": "IPTU-2500-1497",
      "codigoLocalizacao": "01229",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 485-N - QD 11 LT 26 - PROHAB - 831",
      "cadastroPrefeitura": "12835",
      "matricula": "11011",
      "codigoProcesso": "IPTU-2500-1420",
      "codigoLocalizacao": "01155",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 490-N - QD 15 LT 15 - PROHAB - 906",
      "cadastroPrefeitura": "13057",
      "matricula": "11137",
      "codigoProcesso": "IPTU-2500-1498",
      "codigoLocalizacao": "01230",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 495-N - QD 11 LT 25 - PROHAB - 830",
      "cadastroPrefeitura": "12834",
      "matricula": "11010",
      "codigoProcesso": "IPTU-2500-1419",
      "codigoLocalizacao": "01154",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 500-N - QD 15 LT 16 - PROHAB - 907",
      "cadastroPrefeitura": "13059",
      "matricula": "11138",
      "codigoProcesso": "IPTU-2500-1499",
      "codigoLocalizacao": "01231",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 505-N - QD 11 LT 24 - PROHAB - 829",
      "cadastroPrefeitura": "12833",
      "matricula": "11009",
      "codigoProcesso": "IPTU-2500-1417",
      "codigoLocalizacao": "01153",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 510-N - QD 15 LT 17 - PROHAB - 908",
      "cadastroPrefeitura": "13061",
      "matricula": "11139",
      "codigoProcesso": "IPTU-2500-1500",
      "codigoLocalizacao": "01232",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 515-N - QD 11 LT 23 - PROHAB - 828",
      "cadastroPrefeitura": "12832",
      "matricula": "11008",
      "codigoProcesso": "IPTU-2500-1416",
      "codigoLocalizacao": "01152",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 520-N - QD 15 LT 18 - PROHAB - 909",
      "cadastroPrefeitura": "13063",
      "matricula": "11140",
      "codigoProcesso": "IPTU-2500-1501",
      "codigoLocalizacao": "01233",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 525-N - QD 11 LT 22 - PROHAB - 827",
      "cadastroPrefeitura": "12831",
      "matricula": "11007",
      "codigoProcesso": "IPTU-2500-1415",
      "codigoLocalizacao": "01151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 530-N - QD 15 LT 19 - PROHAB - 910",
      "cadastroPrefeitura": "13065",
      "matricula": "11141",
      "codigoProcesso": "IPTU-2500-1502",
      "codigoLocalizacao": "01234",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 535-N - QD 11 LT 21 - PROHAB - 826",
      "cadastroPrefeitura": "12814",
      "matricula": "11006",
      "codigoProcesso": "IPTU-2500-1414",
      "codigoLocalizacao": "01150",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 540-N - QD 15 LT 20 - PROHAB - 911",
      "cadastroPrefeitura": "13067",
      "matricula": "11142",
      "codigoProcesso": "IPTU-2500-1503",
      "codigoLocalizacao": "01235",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 566-N - QD 16 LT 1 - PROHAB - 912",
      "cadastroPrefeitura": "13011",
      "matricula": "11163",
      "codigoProcesso": "IPTU-2500-1504",
      "codigoLocalizacao": "01236",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 571-N - QD 12 LT 39 - PROHAB - 864",
      "cadastroPrefeitura": "12908",
      "matricula": "11064",
      "codigoProcesso": "IPTU-2500-1455",
      "codigoLocalizacao": "01188",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 576-N - QD 16 LT 2 - PROHAB - 913",
      "cadastroPrefeitura": "13012",
      "matricula": "11164",
      "codigoProcesso": "IPTU-2500-1505",
      "codigoLocalizacao": "01237",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 581-N - QD 12 LT 38 - PROHAB - 863",
      "cadastroPrefeitura": "12907",
      "matricula": "11063",
      "codigoProcesso": "IPTU-2500-1454",
      "codigoLocalizacao": "01187",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 586-N - QD 16 LT 3 - PROHAB - 914",
      "cadastroPrefeitura": "13013",
      "matricula": "11165",
      "codigoProcesso": "IPTU-2500-1506",
      "codigoLocalizacao": "01238",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 591-N - QD 12 LT 37 - PROHAB - 862",
      "cadastroPrefeitura": "12906",
      "matricula": "11062",
      "codigoProcesso": "IPTU-2500-1453",
      "codigoLocalizacao": "01186",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 596-N - QD 16 LT 4 - PROHAB - 915",
      "cadastroPrefeitura": "13015",
      "matricula": "11166",
      "codigoProcesso": "IPTU-2500-1507",
      "codigoLocalizacao": "01239",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 601-N - QD 12 LT 36 - PROHAB - 861",
      "cadastroPrefeitura": "12905",
      "matricula": "11061",
      "codigoProcesso": "IPTU-2500-1452",
      "codigoLocalizacao": "01185",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 606-N - QD 16 LT 5 - PROHAB - 916",
      "cadastroPrefeitura": "13016",
      "matricula": "11167",
      "codigoProcesso": "IPTU-2500-1508",
      "codigoLocalizacao": "01240",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 611-N - QD 12 LT 35 - PROHAB - 860",
      "cadastroPrefeitura": "12904",
      "matricula": "11060",
      "codigoProcesso": "IPTU-2500-1451",
      "codigoLocalizacao": "01184",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 616-N - QD 16 LT 6 - PROHAB - 917",
      "cadastroPrefeitura": "13017",
      "matricula": "11168",
      "codigoProcesso": "IPTU-2500-1509",
      "codigoLocalizacao": "01241",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 621-N - QD 12 LT 34 - PROHAB - 859",
      "cadastroPrefeitura": "12903",
      "matricula": "11059",
      "codigoProcesso": "IPTU-2500-1449",
      "codigoLocalizacao": "01183",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 626-N - QD 16 LT 7 - PROHAB - 1114",
      "cadastroPrefeitura": "13299",
      "matricula": "11169",
      "codigoProcesso": "IPTU-2500-0291",
      "codigoLocalizacao": "01438",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 631-N - QD 12 LT 33 - PROHAB - 858",
      "cadastroPrefeitura": "12902",
      "matricula": "11058",
      "codigoProcesso": "IPTU-2500-1448",
      "codigoLocalizacao": "01182",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 636-N - QD 16 LT 8 - PROHAB - 918",
      "cadastroPrefeitura": "13021",
      "matricula": "11170",
      "codigoProcesso": "IPTU-2500-1510",
      "codigoLocalizacao": "01242",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 641-N - QD 12 LT 32 - PROHAB - 857",
      "cadastroPrefeitura": "12901",
      "matricula": "11057",
      "codigoProcesso": "IPTU-2500-1447",
      "codigoLocalizacao": "01181",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 646-N - QD 16 LT 9 - PROHAB - 919",
      "cadastroPrefeitura": "13030",
      "matricula": "11171",
      "codigoProcesso": "IPTU-2500-1511",
      "codigoLocalizacao": "01243",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 651-N - QD 12 LT 31 - PROHAB - 856",
      "cadastroPrefeitura": "12900",
      "matricula": "11056",
      "codigoProcesso": "IPTU-2500-1446",
      "codigoLocalizacao": "01180",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 661-N - QD 12 LT 30 - PROHAB - 855",
      "cadastroPrefeitura": "12899",
      "matricula": "11055",
      "codigoProcesso": "IPTU-2500-1445",
      "codigoLocalizacao": "01179",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 666-N - QD 16 LT 11 - PROHAB - 921",
      "cadastroPrefeitura": "13036",
      "matricula": "11173",
      "codigoProcesso": "IPTU-2500-1513",
      "codigoLocalizacao": "01245",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 671-N - QD 12 LT 29 - PROHAB - 854",
      "cadastroPrefeitura": "12898",
      "matricula": "11054",
      "codigoProcesso": "IPTU-2500-1444",
      "codigoLocalizacao": "01178",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 676-N - QD 16 LT 12 - PROHAB - 922",
      "cadastroPrefeitura": "13039",
      "matricula": "11174",
      "codigoProcesso": "IPTU-2500-1514",
      "codigoLocalizacao": "01246",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 681-N - QD 12 LT 28 - PROHAB - 853",
      "cadastroPrefeitura": "12897",
      "matricula": "11053",
      "codigoProcesso": "IPTU-2500-1443",
      "codigoLocalizacao": "01177",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 686-N - QD 16 LT 13 - PROHAB - 923",
      "cadastroPrefeitura": "13042",
      "matricula": "11175",
      "codigoProcesso": "IPTU-2500-1515",
      "codigoLocalizacao": "01247",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 691-N - QD 12 LT 27 - PROHAB - 852",
      "cadastroPrefeitura": "12896",
      "matricula": "11052",
      "codigoProcesso": "IPTU-2500-1442",
      "codigoLocalizacao": "01176",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 696-N - QD 16 LT 14 - PROHAB - 924",
      "cadastroPrefeitura": "13044",
      "matricula": "11176",
      "codigoProcesso": "IPTU-2500-1516",
      "codigoLocalizacao": "01248",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 706-N - QD 16 LT 15 - PROHAB - 925",
      "cadastroPrefeitura": "13046",
      "matricula": "11177",
      "codigoProcesso": "IPTU-2500-1517",
      "codigoLocalizacao": "01249",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 711-N - QD 12 LT 25 - PROHAB - 850",
      "cadastroPrefeitura": "12994",
      "matricula": "11050",
      "codigoProcesso": "IPTU-2500-1441",
      "codigoLocalizacao": "01174",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 716-N - QD 16 LT 16 - PROHAB - 926",
      "cadastroPrefeitura": "13047",
      "matricula": "11178",
      "codigoProcesso": "IPTU-2500-1518",
      "codigoLocalizacao": "01250",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 721-N - QD 12 LT 24 - PROHAB - 849",
      "cadastroPrefeitura": "12894",
      "matricula": "11049",
      "codigoProcesso": "IPTU-2500-1439",
      "codigoLocalizacao": "01173",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 726-N - QD 16 LT 17 - PROHAB - 927",
      "cadastroPrefeitura": "13049",
      "matricula": "11179",
      "codigoProcesso": "IPTU-2500-1519",
      "codigoLocalizacao": "01251",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 731-N - QD 12 LT 23 - PROHAB - 848",
      "cadastroPrefeitura": "12893",
      "matricula": "11048",
      "codigoProcesso": "IPTU-2500-1438",
      "codigoLocalizacao": "01172",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 736-N - QD 16 LT 18 - PROHAB - 928",
      "cadastroPrefeitura": "13050",
      "matricula": "11180",
      "codigoProcesso": "IPTU-2500-1520",
      "codigoLocalizacao": "01252",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 741-N - QD 12 LT 22 - PROHAB - 847",
      "cadastroPrefeitura": "12892",
      "matricula": "11047",
      "codigoProcesso": "IPTU-2500-1437",
      "codigoLocalizacao": "01171",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 746-N - QD 16 LT 19 - PROHAB - 929",
      "cadastroPrefeitura": "13051",
      "matricula": "11181",
      "codigoProcesso": "IPTU-2500-1521",
      "codigoLocalizacao": "01253",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 751-N - QD 12 LT 21 - PROHAB - 846",
      "cadastroPrefeitura": "12873",
      "matricula": "11046",
      "codigoProcesso": "IPTU-2500-1436",
      "codigoLocalizacao": "01170",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 775-N - QD 13 LT 39 - PROHAB - 885",
      "cadastroPrefeitura": "12993",
      "matricula": "11103",
      "codigoProcesso": "IPTU-2500-1476",
      "codigoLocalizacao": "01209",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 780-N - QD 17 LT 1 - PROHAB - 931",
      "cadastroPrefeitura": "13014",
      "matricula": "11203",
      "codigoProcesso": "IPTU-2500-1522",
      "codigoLocalizacao": "01255",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 785-N - QD 13 LT 38 - PROHAB - 884",
      "cadastroPrefeitura": "12992",
      "matricula": "11102",
      "codigoProcesso": "IPTU-2500-1475",
      "codigoLocalizacao": "01208",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 790-N - QD 17 LT 2 - PROHAB - 932",
      "cadastroPrefeitura": "13018",
      "matricula": "11204",
      "codigoProcesso": "IPTU-2500-1523",
      "codigoLocalizacao": "01256",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 795-N - QD 13 LT 37 - PROHAB - 883",
      "cadastroPrefeitura": "12991",
      "matricula": "11101",
      "codigoProcesso": "IPTU-2500-1474",
      "codigoLocalizacao": "01207",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 800-N - QD 17 LT 3 - PROHAB - 933",
      "cadastroPrefeitura": "13019",
      "matricula": "11205",
      "codigoProcesso": "IPTU-2500-1524",
      "codigoLocalizacao": "01257",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 805-N - QD 13 LT 36 - PROHAB - 882",
      "cadastroPrefeitura": "12990",
      "matricula": "11100",
      "codigoProcesso": "IPTU-2500-1473",
      "codigoLocalizacao": "01206",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 810-N - QD 17 LT 4 - PROHAB - 934",
      "cadastroPrefeitura": "13020",
      "matricula": "11206",
      "codigoProcesso": "IPTU-2500-1525",
      "codigoLocalizacao": "01258",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 815-N - QD 13 LT 35 - PROHAB - 881",
      "cadastroPrefeitura": "12989",
      "matricula": "11099",
      "codigoProcesso": "IPTU-2500-1472",
      "codigoLocalizacao": "01205",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 820-N - QD 17 LT 5 - PROHAB - 935",
      "cadastroPrefeitura": "13022",
      "matricula": "11207",
      "codigoProcesso": "IPTU-2500-1526",
      "codigoLocalizacao": "01259",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 825-N - QD 13 LT 34 - PROHAB - 880",
      "cadastroPrefeitura": "12988",
      "matricula": "11098",
      "codigoProcesso": "IPTU-2500-1471",
      "codigoLocalizacao": "01204",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 830-N - QD 17 LT 6 - PROHAB - 936",
      "cadastroPrefeitura": "13023",
      "matricula": "11208",
      "codigoProcesso": "IPTU-2500-1527",
      "codigoLocalizacao": "01260",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 835-N - QD 13 LT 33 - PROHAB - 879",
      "cadastroPrefeitura": "12987",
      "matricula": "11097",
      "codigoProcesso": "IPTU-2500-1469",
      "codigoLocalizacao": "01203",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 840-N - QD 17 LT 7 - PROHAB - 937",
      "cadastroPrefeitura": "13024",
      "matricula": "11209",
      "codigoProcesso": "IPTU-2500-1528",
      "codigoLocalizacao": "01261",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 845-N - QD 13 LT 32 - PROHAB - 878",
      "cadastroPrefeitura": "12986",
      "matricula": "11096",
      "codigoProcesso": "IPTU-2500-1468",
      "codigoLocalizacao": "01202",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 850-N - QD 17 LT 8 - PROHAB - 938",
      "cadastroPrefeitura": "13025",
      "matricula": "11210",
      "codigoProcesso": "IPTU-2500-1529",
      "codigoLocalizacao": "01262",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 855-N - QD 13 LT 31 - PROHAB - 877",
      "cadastroPrefeitura": "12985",
      "matricula": "11095",
      "codigoProcesso": "IPTU-2500-1467",
      "codigoLocalizacao": "01201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 860-N - QD 17 LT 9 - PROHAB - 939",
      "cadastroPrefeitura": "13026",
      "matricula": "11211",
      "codigoProcesso": "IPTU-2500-1530",
      "codigoLocalizacao": "01263",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 865-N - QD 13 LT 30 - PROHAB - 876",
      "cadastroPrefeitura": "12984",
      "matricula": "11094",
      "codigoProcesso": "IPTU-2500-1466",
      "codigoLocalizacao": "01200",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 870-N - QD 17 LT 10 - PROHAB - 940",
      "cadastroPrefeitura": "13027",
      "matricula": "11212",
      "codigoProcesso": "IPTU-2500-1532",
      "codigoLocalizacao": "01264",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 875-N - QD 13 LT 29 - PROHAB - 875",
      "cadastroPrefeitura": "12983",
      "matricula": "11093",
      "codigoProcesso": "IPTU-2500-1465",
      "codigoLocalizacao": "01199",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 880-N - QD 17 LT 11 - PROHAB - 941",
      "cadastroPrefeitura": "13028",
      "matricula": "11213",
      "codigoProcesso": "IPTU-2500-1533",
      "codigoLocalizacao": "01265",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 885-N - QD 13 LT 28 - PROHAB - 874",
      "cadastroPrefeitura": "12982",
      "matricula": "11092",
      "codigoProcesso": "IPTU-2500-1464",
      "codigoLocalizacao": "01198",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 890-N - QD 17 LT 12 - PROHAB - 942",
      "cadastroPrefeitura": "13029",
      "matricula": "11214",
      "codigoProcesso": "IPTU-2500-1534",
      "codigoLocalizacao": "01266",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 895-N - QD 13 LT 27 - PROHAB - 873",
      "cadastroPrefeitura": "12981",
      "matricula": "11091",
      "codigoProcesso": "IPTU-2500-1463",
      "codigoLocalizacao": "01197",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 900-N - QD 17 LT 13 - PROHAB - 943",
      "cadastroPrefeitura": "13031",
      "matricula": "11215",
      "codigoProcesso": "IPTU-2500-1535",
      "codigoLocalizacao": "01267",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 905-N - QD 13 LT 26 - PROHAB - 872",
      "cadastroPrefeitura": "12933",
      "matricula": "11090",
      "codigoProcesso": "IPTU-2500-1462",
      "codigoLocalizacao": "01196",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 910-N - QD 17 LT 14 - PROHAB - 944",
      "cadastroPrefeitura": "13032",
      "matricula": "11216",
      "codigoProcesso": "IPTU-2500-1536",
      "codigoLocalizacao": "01268",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 920-N - QD 17 LT 15 - PROHAB - 945",
      "cadastroPrefeitura": "13034",
      "matricula": "11217",
      "codigoProcesso": "IPTU-2500-1537",
      "codigoLocalizacao": "01269",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 925-N - QD 13 LT 24 - PROHAB - 870",
      "cadastroPrefeitura": "12931",
      "matricula": "11088",
      "codigoProcesso": "IPTU-2500-1461",
      "codigoLocalizacao": "01194",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 930-N - QD 17 LT 16 - PROHAB - 946",
      "cadastroPrefeitura": "13035",
      "matricula": "11218",
      "codigoProcesso": "IPTU-2500-1538",
      "codigoLocalizacao": "01270",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 935-N - QD 13 LT 23 - PROHAB - 869",
      "cadastroPrefeitura": "12930",
      "matricula": "11087",
      "codigoProcesso": "IPTU-2500-1459",
      "codigoLocalizacao": "01193",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 940-N - QD 17 LT 17 - PROHAB - 947",
      "cadastroPrefeitura": "13037",
      "matricula": "11219",
      "codigoProcesso": "IPTU-2500-1539",
      "codigoLocalizacao": "01271",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 945-N - QD 13 LT 22 - PROHAB - 868",
      "cadastroPrefeitura": "12995",
      "matricula": "11086",
      "codigoProcesso": "IPTU-2500-1458",
      "codigoLocalizacao": "01192",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 950-N - QD 17 LT 18 - PROHAB - 948",
      "cadastroPrefeitura": "13038",
      "matricula": "11220",
      "codigoProcesso": "IPTU-2500-1540",
      "codigoLocalizacao": "01272",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 955-N - QD 13 LT 21 - PROHAB - 867",
      "cadastroPrefeitura": "12929",
      "matricula": "11085",
      "codigoProcesso": "IPTU-2500-1457",
      "codigoLocalizacao": "01191",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 960-N - QD 17 LT 19 - PROHAB - 949",
      "cadastroPrefeitura": "13040",
      "matricula": "11221",
      "codigoProcesso": "IPTU-2500-1541",
      "codigoLocalizacao": "01273",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 965-N - QD 13 LT 20 - PROHAB - 866",
      "cadastroPrefeitura": "12928",
      "matricula": "11084",
      "codigoProcesso": "IPTU-2500-1456",
      "codigoLocalizacao": "01190",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUBI 970-N - QD 17 LT 20 - PROHAB - 950",
      "cadastroPrefeitura": "13041",
      "matricula": "11222",
      "codigoProcesso": "IPTU-2500-1543",
      "codigoLocalizacao": "01274",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1141-N - QD 48 LT 39 - PROHAB - 983",
      "cadastroPrefeitura": "11298",
      "matricula": "12096",
      "codigoProcesso": "IPTU-2500-1578",
      "codigoLocalizacao": "01307",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1144-N - QD 51 LT 2 - PROHAB - 1026",
      "cadastroPrefeitura": "11307",
      "matricula": "12179",
      "codigoProcesso": "IPTU-2500-0200",
      "codigoLocalizacao": "01350",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1151-N - QD 48 LT 38 - PROHAB - 982",
      "cadastroPrefeitura": "11297",
      "matricula": "12095",
      "codigoProcesso": "IPTU-2500-1577",
      "codigoLocalizacao": "01306",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1154-N - QD 51 LT 3 - PROHAB - 1027",
      "cadastroPrefeitura": "11310",
      "matricula": "12180",
      "codigoProcesso": "IPTU-2500-0201",
      "codigoLocalizacao": "01351",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1161-N - QD 48 LT 37 - PROHAB - 981",
      "cadastroPrefeitura": "11296",
      "matricula": "12094",
      "codigoProcesso": "IPTU-2500-1576",
      "codigoLocalizacao": "01305",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1164-N - QD 51 LT 4 - PROHAB - 1028",
      "cadastroPrefeitura": "11312",
      "matricula": "12181",
      "codigoProcesso": "IPTU-2500-0202",
      "codigoLocalizacao": "01352",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1174-N - QD 51 LT 5 - PROHAB - 1029",
      "cadastroPrefeitura": "11315",
      "matricula": "12182",
      "codigoProcesso": "IPTU-2500-0203",
      "codigoLocalizacao": "01353",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1181-N - QD 48 LT 35 - PROHAB - 979",
      "cadastroPrefeitura": "11294",
      "matricula": "12092",
      "codigoProcesso": "IPTU-2500-1574",
      "codigoLocalizacao": "01303",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1184-N - QD 51 LT 6 - PROHAB - 1030",
      "cadastroPrefeitura": "11316",
      "matricula": "12183",
      "codigoProcesso": "IPTU-2500-0205",
      "codigoLocalizacao": "01354",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1191-N - QD 48 LT 34 - PROHAB - 978",
      "cadastroPrefeitura": "11293",
      "matricula": "12091",
      "codigoProcesso": "IPTU-2500-1573",
      "codigoLocalizacao": "01302",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1194-N - QD 51 LT 7 - PROHAB - 1031",
      "cadastroPrefeitura": "11319",
      "matricula": "12184",
      "codigoProcesso": "IPTU-2500-0206",
      "codigoLocalizacao": "01355",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1201-N - QD 48 LT 33 - PROHAB - 977",
      "cadastroPrefeitura": "11292",
      "matricula": "12090",
      "codigoProcesso": "IPTU-2500-1572",
      "codigoLocalizacao": "01301",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1211-N - QD 48 LT 32 - PROHAB - 976",
      "cadastroPrefeitura": "11291",
      "matricula": "12089",
      "codigoProcesso": "IPTU-2500-1571",
      "codigoLocalizacao": "01300",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1221-N - QD 48 LT 31 - PROHAB - 975",
      "cadastroPrefeitura": "11290",
      "matricula": "12088",
      "codigoProcesso": "IPTU-2500-1570",
      "codigoLocalizacao": "01299",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1224-N - QD 51 LT 10 - PROHAB - 1034",
      "cadastroPrefeitura": "11325",
      "matricula": "12187",
      "codigoProcesso": "IPTU-2500-0207",
      "codigoLocalizacao": "01358",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1231-N - QD 48 LT 30 - PROHAB - 974",
      "cadastroPrefeitura": "11289",
      "matricula": "12087",
      "codigoProcesso": "IPTU-2500-1569",
      "codigoLocalizacao": "01298",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1234-N - QD 51 LT 11 - PROHAB - 1035",
      "cadastroPrefeitura": "11328",
      "matricula": "12188",
      "codigoProcesso": "IPTU-2500-0208",
      "codigoLocalizacao": "01359",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1241-N - QD 48 LT 29 - PROHAB - 973",
      "cadastroPrefeitura": "11288",
      "matricula": "12086",
      "codigoProcesso": "IPTU-2500-1568",
      "codigoLocalizacao": "01297",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1244-N - QD 51 LT 12 - PROHAB - 1036",
      "cadastroPrefeitura": "11329",
      "matricula": "12189",
      "codigoProcesso": "IPTU-2500-0209",
      "codigoLocalizacao": "01360",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1251-N - QD 48 LT 28 - PROHAB - 972",
      "cadastroPrefeitura": "11287",
      "matricula": "12085",
      "codigoProcesso": "IPTU-2500-1567",
      "codigoLocalizacao": "01296",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1254-N - QD 51 LT 13 - PROHAB - 1037",
      "cadastroPrefeitura": "11331",
      "matricula": "12190",
      "codigoProcesso": "IPTU-2500-0210",
      "codigoLocalizacao": "01361",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1261-N - QD 48 LT 27 - PROHAB - 971",
      "cadastroPrefeitura": "11286",
      "matricula": "12084",
      "codigoProcesso": "IPTU-2500-1566",
      "codigoLocalizacao": "01295",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1264-N - QD 51 LT 14 - PROHAB - 1038",
      "cadastroPrefeitura": "11333",
      "matricula": "12191",
      "codigoProcesso": "IPTU-2500-0211",
      "codigoLocalizacao": "01362",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1271-N - QD 48 LT 26 - PROHAB - 970",
      "cadastroPrefeitura": "11285",
      "matricula": "12083",
      "codigoProcesso": "IPTU-2500-1565",
      "codigoLocalizacao": "01294",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1274-N - QD 51 LT 15 - PROHAB - 1039",
      "cadastroPrefeitura": "11335",
      "matricula": "12192",
      "codigoProcesso": "IPTU-2500-0212",
      "codigoLocalizacao": "01363",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1281-N - QD 48 LT 25 - PROHAB - 969",
      "cadastroPrefeitura": "11284",
      "matricula": "12082",
      "codigoProcesso": "IPTU-2500-1563",
      "codigoLocalizacao": "01293",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1284-N - QD 51 LT 16 - PROHAB - 1040",
      "cadastroPrefeitura": "11338",
      "matricula": "12193",
      "codigoProcesso": "IPTU-2500-0214",
      "codigoLocalizacao": "01364",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1291-N - QD 48 LT 24 - PROHAB - 968",
      "cadastroPrefeitura": "11283",
      "matricula": "12081",
      "codigoProcesso": "IPTU-2500-1562",
      "codigoLocalizacao": "01292",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1294-N - QD 51 LT 17 - PROHAB - 1041",
      "cadastroPrefeitura": "11341",
      "matricula": "12194",
      "codigoProcesso": "IPTU-2500-0215",
      "codigoLocalizacao": "01365",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1301-N - QD 48 LT 23 - PROHAB - 967",
      "cadastroPrefeitura": "11282",
      "matricula": "12080",
      "codigoProcesso": "IPTU-2500-1561",
      "codigoLocalizacao": "01291",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1304-N - QD 51 LT 18 - PROHAB - 1042",
      "cadastroPrefeitura": "11343",
      "matricula": "12195",
      "codigoProcesso": "IPTU-2500-0216",
      "codigoLocalizacao": "01366",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1314-N - QD 51 LT 19 - PROHAB - 1043",
      "cadastroPrefeitura": "11344",
      "matricula": "12196",
      "codigoProcesso": "IPTU-2500-0217",
      "codigoLocalizacao": "01367",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1321-N - QD 48 LT 22 - PROHAB - 966",
      "cadastroPrefeitura": "11281",
      "matricula": "12079",
      "codigoProcesso": "IPTU-2500-1560",
      "codigoLocalizacao": "01290",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1324-N - QD 51 LT 20 - PROHAB - 1044",
      "cadastroPrefeitura": "11346",
      "matricula": "12197",
      "codigoProcesso": "IPTU-2500-0218",
      "codigoLocalizacao": "01368",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1331-N - QD 48 LT 21 - PROHAB - 965",
      "cadastroPrefeitura": "11280",
      "matricula": "12078",
      "codigoProcesso": "IPTU-2500-1559",
      "codigoLocalizacao": "01289",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1348-N - QD 52 LT 1 - PROHAB - 1045",
      "cadastroPrefeitura": "11365",
      "matricula": "12198",
      "codigoProcesso": "IPTU-2500-0219",
      "codigoLocalizacao": "01369",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1355-N - QD 49 LT 39 - PROHAB - 1003",
      "cadastroPrefeitura": "11363",
      "matricula": "12136",
      "codigoProcesso": "IPTU-2500-0180",
      "codigoLocalizacao": "01327",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1358-N - QD 52 LT 2 - PROHAB - 1046",
      "cadastroPrefeitura": "11366",
      "matricula": "12199",
      "codigoProcesso": "IPTU-2500-0220",
      "codigoLocalizacao": "01370",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1365-N - QD 49 LT 38 - PROHAB - 1002",
      "cadastroPrefeitura": "11362",
      "matricula": "12135",
      "codigoProcesso": "IPTU-2500-0179",
      "codigoLocalizacao": "01326",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1368-N - QD 52 LT 3 - PROHAB - 1047",
      "cadastroPrefeitura": "11367",
      "matricula": "12200",
      "codigoProcesso": "IPTU-2500-0221",
      "codigoLocalizacao": "01371",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1375-N - QD 49 LT 37 - PROHAB - 1001",
      "cadastroPrefeitura": "11361",
      "matricula": "12134",
      "codigoProcesso": "IPTU-2500-0178",
      "codigoLocalizacao": "01325",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1378-N - QD 52 LT 4 - PROHAB - 1048",
      "cadastroPrefeitura": "11368",
      "matricula": "12201",
      "codigoProcesso": "IPTU-2500-0222",
      "codigoLocalizacao": "01372",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1385-N - QD 49 LT 36 - PROHAB - 1000",
      "cadastroPrefeitura": "11360",
      "matricula": "12133",
      "codigoProcesso": "IPTU-2500-0177",
      "codigoLocalizacao": "01324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1388-N - QD 52 LT 5 - PROHAB - 1049",
      "cadastroPrefeitura": "11369",
      "matricula": "12202",
      "codigoProcesso": "IPTU-2500-0223",
      "codigoLocalizacao": "01373",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1395-N - QD 49 LT 35 - PROHAB - 999",
      "cadastroPrefeitura": "11359",
      "matricula": "12132",
      "codigoProcesso": "IPTU-2500-1594",
      "codigoLocalizacao": "01323",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1398-N - QD 52 LT 6 - PROHAB - 1050",
      "cadastroPrefeitura": "11370",
      "matricula": "12203",
      "codigoProcesso": "IPTU-2500-0225",
      "codigoLocalizacao": "01374",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1405-N - QD 49 LT 34 - PROHAB - 998",
      "cadastroPrefeitura": "11358",
      "matricula": "12131",
      "codigoProcesso": "IPTU-2500-1593",
      "codigoLocalizacao": "01322",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1408-N - QD 52 LT 7 - PROHAB - 1051",
      "cadastroPrefeitura": "11371",
      "matricula": "12204",
      "codigoProcesso": "IPTU-2500-0226",
      "codigoLocalizacao": "01375",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1415-N - QD 49 LT 33 - PROHAB - 997",
      "cadastroPrefeitura": "11356",
      "matricula": "12130",
      "codigoProcesso": "IPTU-2500-1592",
      "codigoLocalizacao": "01321",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1418-N - QD 52 LT 8 - PROHAB - 1052",
      "cadastroPrefeitura": "11372",
      "matricula": "12205",
      "codigoProcesso": "IPTU-2500-0227",
      "codigoLocalizacao": "01376",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1425-N - QD 49 LT 32 - PROHAB - 996",
      "cadastroPrefeitura": "12014",
      "matricula": "12129",
      "codigoProcesso": "IPTU-2500-1591",
      "codigoLocalizacao": "01320",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1428-N - QD 52 LT 9 - PROHAB - 1053",
      "cadastroPrefeitura": "11373",
      "matricula": "12206",
      "codigoProcesso": "IPTU-2500-0228",
      "codigoLocalizacao": "01377",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1435-N - QD 49 LT 31 - PROHAB - 995",
      "cadastroPrefeitura": "11354",
      "matricula": "12128",
      "codigoProcesso": "IPTU-2500-1590",
      "codigoLocalizacao": "01319",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1438-N - QD 52 LT 10 - PROHAB - 1054",
      "cadastroPrefeitura": "11374",
      "matricula": "12207",
      "codigoProcesso": "IPTU-2500-0229",
      "codigoLocalizacao": "01378",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1445-N - QD 49 LT 30 - PROHAB - 994",
      "cadastroPrefeitura": "11351",
      "matricula": "12127",
      "codigoProcesso": "IPTU-2500-1589",
      "codigoLocalizacao": "01318",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1448-N - QD 52 LT 11 - PROHAB - 1055",
      "cadastroPrefeitura": "11375",
      "matricula": "12208",
      "codigoProcesso": "IPTU-2500-0230",
      "codigoLocalizacao": "01379",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1455-N - QD 49 LT 29 - PROHAB - 993",
      "cadastroPrefeitura": "11349",
      "matricula": "12126",
      "codigoProcesso": "IPTU-2500-1588",
      "codigoLocalizacao": "01317",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1458-N - QD 52 LT 12 - PROHAB - 1056",
      "cadastroPrefeitura": "11376",
      "matricula": "12209",
      "codigoProcesso": "IPTU-2500-0231",
      "codigoLocalizacao": "01380",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1465-N - QD 49 LT 28 - PROHAB - 992",
      "cadastroPrefeitura": "11347",
      "matricula": "12125",
      "codigoProcesso": "IPTU-2500-1587",
      "codigoLocalizacao": "01316",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1468-N - QD 52 LT 13 - PROHAB - 1057",
      "cadastroPrefeitura": "11377",
      "matricula": "12210",
      "codigoProcesso": "IPTU-2500-0232",
      "codigoLocalizacao": "01381",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1475-N - QD 49 LT 27 - PROHAB - 991",
      "cadastroPrefeitura": "11345",
      "matricula": "12124",
      "codigoProcesso": "IPTU-2500-1586",
      "codigoLocalizacao": "01315",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1478-N - QD 52 LT 14 - PROHAB - 1058",
      "cadastroPrefeitura": "11378",
      "matricula": "12211",
      "codigoProcesso": "IPTU-2500-0233",
      "codigoLocalizacao": "01382",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1485-N - QD 49 LT 26 - PROHAB - 990",
      "cadastroPrefeitura": "11342",
      "matricula": "12123",
      "codigoProcesso": "IPTU-2500-1585",
      "codigoLocalizacao": "01314",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1488-N - QD 52 LT 15 - PROHAB - 1059",
      "cadastroPrefeitura": "11379",
      "matricula": "12212",
      "codigoProcesso": "IPTU-2500-0234",
      "codigoLocalizacao": "01383",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1495-N - QD 49 LT 25 - PROHAB - 989",
      "cadastroPrefeitura": "11340",
      "matricula": "12122",
      "codigoProcesso": "IPTU-2500-1583",
      "codigoLocalizacao": "01313",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1498-N - QD 52 LT 16 - PROHAB - 1060",
      "cadastroPrefeitura": "11380",
      "matricula": "12213",
      "codigoProcesso": "IPTU-2500-0236",
      "codigoLocalizacao": "01384",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1505-N - QD 49 LT 24 - PROHAB - 988",
      "cadastroPrefeitura": "11339",
      "matricula": "12121",
      "codigoProcesso": "IPTU-2500-1582",
      "codigoLocalizacao": "01312",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1508-N - QD 52 LT 17 - PROHAB - 1061",
      "cadastroPrefeitura": "11381",
      "matricula": "12214",
      "codigoProcesso": "IPTU-2500-0237",
      "codigoLocalizacao": "01385",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1515-N - QD 49 LT 23 - PROHAB - 987",
      "cadastroPrefeitura": "11337",
      "matricula": "12120",
      "codigoProcesso": "IPTU-2500-1581",
      "codigoLocalizacao": "01311",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1518-N - QD 52 LT 18 - PROHAB - 1062",
      "cadastroPrefeitura": "11382",
      "matricula": "12215",
      "codigoProcesso": "IPTU-2500-0238",
      "codigoLocalizacao": "01386",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1525-N - QD 49 LT 22 - PROHAB - 986",
      "cadastroPrefeitura": "11336",
      "matricula": "12119",
      "codigoProcesso": "IPTU-2500-1580",
      "codigoLocalizacao": "01310",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1528-N - QD 52 LT 19 - PROHAB - 1063",
      "cadastroPrefeitura": "11383",
      "matricula": "12216",
      "codigoProcesso": "IPTU-2500-0239",
      "codigoLocalizacao": "01387",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1535-N - QD 49 LT 21 - PROHAB - 985",
      "cadastroPrefeitura": "11334",
      "matricula": "12118",
      "codigoProcesso": "IPTU-2500-1579",
      "codigoLocalizacao": "01309",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1538-N - QD 52 LT 20 - PROHAB - 1064",
      "cadastroPrefeitura": "11387",
      "matricula": "12217",
      "codigoProcesso": "IPTU-2500-0240",
      "codigoLocalizacao": "01388",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1561-N - QD 50 LT 40 - PROHAB - 1024",
      "cadastroPrefeitura": "11645",
      "matricula": "12177",
      "codigoProcesso": "IPTU-2500-0199",
      "codigoLocalizacao": "01348",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1564-N - QD 53 LT 1 - PROHAB - 1065",
      "cadastroPrefeitura": "11649",
      "matricula": "12238",
      "codigoProcesso": "IPTU-2500-0241",
      "codigoLocalizacao": "01389",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1571-N - QD 50 LT 39 - PROHAB - 1023",
      "cadastroPrefeitura": "11644",
      "matricula": "12176",
      "codigoProcesso": "IPTU-2500-0198",
      "codigoLocalizacao": "01347",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1574-N - QD 53 LT 2 - PROHAB - 1066",
      "cadastroPrefeitura": "11650",
      "matricula": "12239",
      "codigoProcesso": "IPTU-2500-0242",
      "codigoLocalizacao": "01390",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1581-N - QD 50 LT 38 - PROHAB - 1022",
      "cadastroPrefeitura": "11643",
      "matricula": "12175",
      "codigoProcesso": "IPTU-2500-0197",
      "codigoLocalizacao": "01346",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1584-N - QD 53 LT 3 - PROHAB - 1067",
      "cadastroPrefeitura": "11651",
      "matricula": "12240",
      "codigoProcesso": "IPTU-2500-0243",
      "codigoLocalizacao": "01391",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1591-N - QD 50 LT 37 - PROHAB - 1021",
      "cadastroPrefeitura": "11642",
      "matricula": "12174",
      "codigoProcesso": "IPTU-2500-0196",
      "codigoLocalizacao": "01345",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1594-N - QD 53 LT 4 - PROHAB - 1068",
      "cadastroPrefeitura": "11652",
      "matricula": "12241",
      "codigoProcesso": "IPTU-2500-0244",
      "codigoLocalizacao": "01392",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1601-N - QD 50 LT 36 - PROHAB - 1020",
      "cadastroPrefeitura": "11641",
      "matricula": "12173",
      "codigoProcesso": "IPTU-2500-0195",
      "codigoLocalizacao": "01344",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1604-N - QD 53 LT 5 - PROHAB - 1069",
      "cadastroPrefeitura": "11654",
      "matricula": "12242",
      "codigoProcesso": "IPTU-2500-0245",
      "codigoLocalizacao": "01393",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1614-N - QD 53 LT 6 - PROHAB - 1070",
      "cadastroPrefeitura": "11657",
      "matricula": "12243",
      "codigoProcesso": "IPTU-2500-0247",
      "codigoLocalizacao": "01394",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1631-N - QD 50 LT 33 - PROHAB - 1017",
      "cadastroPrefeitura": "11638",
      "matricula": "12170",
      "codigoProcesso": "IPTU-2500-0193",
      "codigoLocalizacao": "01341",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1634-N - QD 53 LT 8 - PROHAB - 1072",
      "cadastroPrefeitura": "11661",
      "matricula": "12245",
      "codigoProcesso": "IPTU-2500-0248",
      "codigoLocalizacao": "01396",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1641-N - QD 50 LT 32 - PROHAB - 1016",
      "cadastroPrefeitura": "11637",
      "matricula": "12169",
      "codigoProcesso": "IPTU-2500-0192",
      "codigoLocalizacao": "01340",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1644-N - QD 53 LT 9 - PROHAB - 1073",
      "cadastroPrefeitura": "11662",
      "matricula": "12246",
      "codigoProcesso": "IPTU-2500-0249",
      "codigoLocalizacao": "01397",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1651-N - QD 50 LT 31 - PROHAB - 1015",
      "cadastroPrefeitura": "11636",
      "matricula": "12168",
      "codigoProcesso": "IPTU-2500-0191",
      "codigoLocalizacao": "01339",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1654-N - QD 53 LT 10 - PROHAB - 1074",
      "cadastroPrefeitura": "11663",
      "matricula": "12247",
      "codigoProcesso": "IPTU-2500-0250",
      "codigoLocalizacao": "01398",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1661-N - QD 50 LT 30 - PROHAB - 1014",
      "cadastroPrefeitura": "11635",
      "matricula": "12167",
      "codigoProcesso": "IPTU-2500-0190",
      "codigoLocalizacao": "01338",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1664-N - QD 53 LT 11 - PROHAB - 1075",
      "cadastroPrefeitura": "11664",
      "matricula": "12248",
      "codigoProcesso": "IPTU-2500-0251",
      "codigoLocalizacao": "01399",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1671-N - QD 50 LT 29 - PROHAB - 1013",
      "cadastroPrefeitura": "11634",
      "matricula": "12166",
      "codigoProcesso": "IPTU-2500-0189",
      "codigoLocalizacao": "01337",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1674-N - QD 53 LT 12 - PROHAB - 1076",
      "cadastroPrefeitura": "11665",
      "matricula": "12249",
      "codigoProcesso": "IPTU-2500-0252",
      "codigoLocalizacao": "01400",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1681-N - QD 50 LT 28 - PROHAB - 1012",
      "cadastroPrefeitura": "11633",
      "matricula": "12165",
      "codigoProcesso": "IPTU-2500-0188",
      "codigoLocalizacao": "01336",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1684-N - QD 53 LT 13 - PROHAB - 1077",
      "cadastroPrefeitura": "11666",
      "matricula": "12250",
      "codigoProcesso": "IPTU-2500-0253",
      "codigoLocalizacao": "01401",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1691-N - QD 50 LT 27 - PROHAB - 1011",
      "cadastroPrefeitura": "11632",
      "matricula": "12164",
      "codigoProcesso": "IPTU-2500-0187",
      "codigoLocalizacao": "01335",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1694-N - QD 53 LT 14 - PROHAB - 1078",
      "cadastroPrefeitura": "11667",
      "matricula": "12251",
      "codigoProcesso": "IPTU-2500-0254",
      "codigoLocalizacao": "01402",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1704-N - QD 53 LT 15 - PROHAB - 1079",
      "cadastroPrefeitura": "11668",
      "matricula": "12252",
      "codigoProcesso": "IPTU-2500-0255",
      "codigoLocalizacao": "01403",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1711-N - QD 50 LT 25 - PROHAB - 1009",
      "cadastroPrefeitura": "11630",
      "matricula": "12162",
      "codigoProcesso": "IPTU-2500-0185",
      "codigoLocalizacao": "01333",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1714-N - QD 53 LT 16 - PROHAB - 1080",
      "cadastroPrefeitura": "11669",
      "matricula": "12253",
      "codigoProcesso": "IPTU-2500-0257",
      "codigoLocalizacao": "01404",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1721-N - QD 50 LT 24 - PROHAB - 1008",
      "cadastroPrefeitura": "11629",
      "matricula": "12161",
      "codigoProcesso": "IPTU-2500-0184",
      "codigoLocalizacao": "01332",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1731-N - QD 50 LT 23 - PROHAB - 1007",
      "cadastroPrefeitura": "11628",
      "matricula": "12160",
      "codigoProcesso": "IPTU-2500-0183",
      "codigoLocalizacao": "01331",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1734-N - QD 53 LT 18 - PROHAB - 1082",
      "cadastroPrefeitura": "11673",
      "matricula": "12255",
      "codigoProcesso": "IPTU-2500-0259",
      "codigoLocalizacao": "01406",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1741-N - QD 50 LT 22 - PROHAB - 1006",
      "cadastroPrefeitura": "11627",
      "matricula": "12159",
      "codigoProcesso": "IPTU-2500-0182",
      "codigoLocalizacao": "01330",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1744-N - QD 53 LT 19 - PROHAB - 1083",
      "cadastroPrefeitura": "11674",
      "matricula": "12256",
      "codigoProcesso": "IPTU-2500-0260",
      "codigoLocalizacao": "01407",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1751-N - QD 50 LT 21 - PROHAB - 1005",
      "cadastroPrefeitura": "11625",
      "matricula": "12158",
      "codigoProcesso": "IPTU-2500-0181",
      "codigoLocalizacao": "01329",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1754-N - QD 53 LT 20 - PROHAB - 1084",
      "cadastroPrefeitura": "11648",
      "matricula": "12257",
      "codigoProcesso": "IPTU-2500-1689",
      "codigoLocalizacao": "01408",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1023-N - QD 18 LT 38 - PROHAB - 1176",
      "cadastroPrefeitura": "13156",
      "matricula": "11278",
      "codigoProcesso": "IPTU-2500-0353",
      "codigoLocalizacao": "01500",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1028-N - QD 23 LT 1 - PROHAB - 1244",
      "cadastroPrefeitura": "13300",
      "matricula": "11418",
      "codigoProcesso": "IPTU-2500-0424",
      "codigoLocalizacao": "01568",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1033-N - QD 18 LT 37 - PROHAB - 1175",
      "cadastroPrefeitura": "13155",
      "matricula": "11277",
      "codigoProcesso": "IPTU-2500-0352",
      "codigoLocalizacao": "01499",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1038-N - QD 23 LT 2 - PROHAB - 1245",
      "cadastroPrefeitura": "13301",
      "matricula": "11419",
      "codigoProcesso": "IPTU-2500-0425",
      "codigoLocalizacao": "01569",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1043-N - QD 18 LT 36 - PROHAB - 1174",
      "cadastroPrefeitura": "13154",
      "matricula": "11276",
      "codigoProcesso": "IPTU-2500-0351",
      "codigoLocalizacao": "01498",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1048-N - QD 23 LT 3 - PROHAB - 1246",
      "cadastroPrefeitura": "13302",
      "matricula": "11420",
      "codigoProcesso": "IPTU-2500-0426",
      "codigoLocalizacao": "01570",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1053-N - QD 18 LT 35 - PROHAB - 1173",
      "cadastroPrefeitura": "13153",
      "matricula": "11275",
      "codigoProcesso": "IPTU-2500-0350",
      "codigoLocalizacao": "01497",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1058-N - QD 23 LT 4 - PROHAB - 1247",
      "cadastroPrefeitura": "13303",
      "matricula": "11421",
      "codigoProcesso": "IPTU-2500-0427",
      "codigoLocalizacao": "01571",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1063-N - QD 18 LT 34 - PROHAB - 1172",
      "cadastroPrefeitura": "13152",
      "matricula": "11274",
      "codigoProcesso": "IPTU-2500-0349",
      "codigoLocalizacao": "01496",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1068-N - QD 23 LT 5 - PROHAB - 1248",
      "cadastroPrefeitura": "13304",
      "matricula": "11422",
      "codigoProcesso": "IPTU-2500-0428",
      "codigoLocalizacao": "01572",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1073-N - QD 18 LT 33 - PROHAB - 1171",
      "cadastroPrefeitura": "13151",
      "matricula": "11273",
      "codigoProcesso": "IPTU-2500-0348",
      "codigoLocalizacao": "01495",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1078-N - QD 23 LT 6 - PROHAB - 1249",
      "cadastroPrefeitura": "13305",
      "matricula": "11423",
      "codigoProcesso": "IPTU-2500-0429",
      "codigoLocalizacao": "01573",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1083-N - QD 18 LT 32 - PROHAB - 1170",
      "cadastroPrefeitura": "13150",
      "matricula": "11272",
      "codigoProcesso": "IPTU-2500-0347",
      "codigoLocalizacao": "01494",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1088-N - QD 23 LT 7 - PROHAB - 1250",
      "cadastroPrefeitura": "13306",
      "matricula": "11424",
      "codigoProcesso": "IPTU-2500-0431",
      "codigoLocalizacao": "01574",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1093-N - QD 18 LT 31 - PROHAB - 1169",
      "cadastroPrefeitura": "13149",
      "matricula": "11271",
      "codigoProcesso": "IPTU-2500-0345",
      "codigoLocalizacao": "01493",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1098-N - QD 23 LT 8 - PROHAB - 1251",
      "cadastroPrefeitura": "13307",
      "matricula": "11425",
      "codigoProcesso": "IPTU-2500-0432",
      "codigoLocalizacao": "01575",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1103-N - QD 18 LT 30 - PROHAB - 1168",
      "cadastroPrefeitura": "13148",
      "matricula": "11270",
      "codigoProcesso": "IPTU-2500-0344",
      "codigoLocalizacao": "01492",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1108-N - QD 23 LT 9 - PROHAB - 1252",
      "cadastroPrefeitura": "13308",
      "matricula": "11426",
      "codigoProcesso": "IPTU-2500-0433",
      "codigoLocalizacao": "01576",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1113-N - QD 18 LT 29 - PROHAB - 1167",
      "cadastroPrefeitura": "13147",
      "matricula": "11269",
      "codigoProcesso": "IPTU-2500-0343",
      "codigoLocalizacao": "01491",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1118-N - QD 23 LT 10 - PROHAB - 1253",
      "cadastroPrefeitura": "13309",
      "matricula": "11427",
      "codigoProcesso": "IPTU-2500-0434",
      "codigoLocalizacao": "01577",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1123-N - QD 18 LT 28 - PROHAB - 1166",
      "cadastroPrefeitura": "13146",
      "matricula": "11268",
      "codigoProcesso": "IPTU-2500-0342",
      "codigoLocalizacao": "01490",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1128-N - QD 23 LT 11 - PROHAB - 1254",
      "cadastroPrefeitura": "13310",
      "matricula": "11428",
      "codigoProcesso": "IPTU-2500-0435",
      "codigoLocalizacao": "01578",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1133-N - QD 18 LT 27 - PROHAB - 1165",
      "cadastroPrefeitura": "13145",
      "matricula": "11267",
      "codigoProcesso": "IPTU-2500-0341",
      "codigoLocalizacao": "01489",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1138-N - QD 23 LT 12 - PROHAB - 1255",
      "cadastroPrefeitura": "13311",
      "matricula": "11429",
      "codigoProcesso": "IPTU-2500-0436",
      "codigoLocalizacao": "01579",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1143-N - QD 18 LT 26 - PROHAB - 1164",
      "cadastroPrefeitura": "13144",
      "matricula": "11266",
      "codigoProcesso": "IPTU-2500-0340",
      "codigoLocalizacao": "01488",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1148-N - QD 23 LT 13 - PROHAB - 1256",
      "cadastroPrefeitura": "13312",
      "matricula": "11430",
      "codigoProcesso": "IPTU-2500-0437",
      "codigoLocalizacao": "01580",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1153-N - QD 18 LT 25 - PROHAB - 1163",
      "cadastroPrefeitura": "13143",
      "matricula": "11265",
      "codigoProcesso": "IPTU-2500-0339",
      "codigoLocalizacao": "01487",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1158-N - QD 23 LT 14 - PROHAB - 1257",
      "cadastroPrefeitura": "13313",
      "matricula": "11431",
      "codigoProcesso": "IPTU-2500-0438",
      "codigoLocalizacao": "01581",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1163-N - QD 18 LT 24 - PROHAB - 1162",
      "cadastroPrefeitura": "13142",
      "matricula": "11264",
      "codigoProcesso": "IPTU-2500-0338",
      "codigoLocalizacao": "01486",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1168-N - QD 23 LT 15 - PROHAB - 1258",
      "cadastroPrefeitura": "13314",
      "matricula": "11432",
      "codigoProcesso": "IPTU-2500-0439",
      "codigoLocalizacao": "01582",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1173-N - QD 18 LT 23 - PROHAB - 1161",
      "cadastroPrefeitura": "13141",
      "matricula": "11263",
      "codigoProcesso": "IPTU-2500-0337",
      "codigoLocalizacao": "01485",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1178-N - QD 23 LT 16 - PROHAB - 1259",
      "cadastroPrefeitura": "13315",
      "matricula": "11433",
      "codigoProcesso": "IPTU-2500-0440",
      "codigoLocalizacao": "01583",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1183-N - QD 18 LT 22 - PROHAB - 1160",
      "cadastroPrefeitura": "13140",
      "matricula": "11262",
      "codigoProcesso": "IPTU-2500-0336",
      "codigoLocalizacao": "01484",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1188-N - QD 23 LT 17 - PROHAB - 1260",
      "cadastroPrefeitura": "13316",
      "matricula": "11434",
      "codigoProcesso": "IPTU-2500-0442",
      "codigoLocalizacao": "01584",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1193-N - QD 18 LT 21 - PROHAB - 1159",
      "cadastroPrefeitura": "13139",
      "matricula": "11261",
      "codigoProcesso": "IPTU-2500-0335",
      "codigoLocalizacao": "01483",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1198-N - QD 23 LT 18 - PROHAB - 1261",
      "cadastroPrefeitura": "13317",
      "matricula": "11435",
      "codigoProcesso": "IPTU-2500-0443",
      "codigoLocalizacao": "01585",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1203-N - QD 18 LT 20 - PROHAB - 1158",
      "cadastroPrefeitura": "13138",
      "matricula": "11260",
      "codigoProcesso": "IPTU-2500-0334",
      "codigoLocalizacao": "01482",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1208-N - QD 23 LT 19 - PROHAB - 1262",
      "cadastroPrefeitura": "13318",
      "matricula": "11436",
      "codigoProcesso": "IPTU-2500-0444",
      "codigoLocalizacao": "01586",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1223-N - QD 18 LT 18 - PROHAB - 1263",
      "cadastroPrefeitura": "13136",
      "matricula": "11258",
      "codigoProcesso": "IPTU-2500-0333",
      "codigoLocalizacao": "01480",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1233-N - QD 18 LT 17 - PROHAB - 1155",
      "cadastroPrefeitura": "13135",
      "matricula": "11257",
      "codigoProcesso": "IPTU-2500-1923",
      "codigoLocalizacao": "01479",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1242-N - QD 24 LT 1 - PROHAB - 1264",
      "cadastroPrefeitura": "13591",
      "matricula": "11458",
      "codigoProcesso": "IPTU-2500-0445",
      "codigoLocalizacao": "01588",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1252-N - QD 24 LT 2 - PROHAB - 1265",
      "cadastroPrefeitura": "13592",
      "matricula": "11459",
      "codigoProcesso": "IPTU-2500-0446",
      "codigoLocalizacao": "01589",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1262-N - QD 24 LT 3 - PROHAB - 1266",
      "cadastroPrefeitura": "13593",
      "matricula": "11460",
      "codigoProcesso": "IPTU-2500-0447",
      "codigoLocalizacao": "01590",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1272-N - QD 24 LT 4 - PROHAB - 1267",
      "cadastroPrefeitura": "13594",
      "matricula": "11461",
      "codigoProcesso": "IPTU-2500-0448",
      "codigoLocalizacao": "01591",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1282-N - QD 24 LT 5 - PROHAB - 1268",
      "cadastroPrefeitura": "13595",
      "matricula": "11462",
      "codigoProcesso": "IPTU-2500-0449",
      "codigoLocalizacao": "01592",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1292-N - QD 24 LT 6 - PROHAB - 1269",
      "cadastroPrefeitura": "13596",
      "matricula": "11463",
      "codigoProcesso": "IPTU-2500-0450",
      "codigoLocalizacao": "01593",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 1302-N - QD 24 LT 7 - PROHAB - 1270",
      "cadastroPrefeitura": "13597",
      "matricula": "11464",
      "codigoProcesso": "IPTU-2500-0452",
      "codigoLocalizacao": "01594",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 253-N - QD 14 LT 20 - PROHAB - 1093",
      "cadastroPrefeitura": "12868",
      "matricula": "11122",
      "codigoProcesso": "IPTU-2500-0268",
      "codigoLocalizacao": "01417",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 256-N - QD 19 LT 2 - PROHAB - 1177",
      "cadastroPrefeitura": "13199",
      "matricula": "11279",
      "codigoProcesso": "IPTU-2500-0354",
      "codigoLocalizacao": "01501",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 263-N - QD 14 LT 19 - PROHAB - 1092",
      "cadastroPrefeitura": "12867",
      "matricula": "11121",
      "codigoProcesso": "IPTU-2500-0267",
      "codigoLocalizacao": "01416",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 266-N - QD 19 LT 3 - PROHAB - 1178",
      "cadastroPrefeitura": "13200",
      "matricula": "11280",
      "codigoProcesso": "IPTU-2500-1924",
      "codigoLocalizacao": "01502",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 273-N - QD 14 LT 18 - PROHAB - 1091",
      "cadastroPrefeitura": "12866",
      "matricula": "11120",
      "codigoProcesso": "IPTU-2500-0266",
      "codigoLocalizacao": "01415",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 276-N - QD 19 LT 4 - PROHAB - 1179",
      "cadastroPrefeitura": "13201",
      "matricula": "11281",
      "codigoProcesso": "IPTU-2500-0355",
      "codigoLocalizacao": "01503",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 283-N - QD 14 LT 17 - PROHAB - 1090",
      "cadastroPrefeitura": "12865",
      "matricula": "11119",
      "codigoProcesso": "IPTU-2500-0265",
      "codigoLocalizacao": "01414",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 286-N - QD 19 LT 5 - PROHAB - 1180",
      "cadastroPrefeitura": "13202",
      "matricula": "11282",
      "codigoProcesso": "IPTU-2500-0357",
      "codigoLocalizacao": "01504",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 293-N - QD 14 LT 16 - PROHAB - 1089",
      "cadastroPrefeitura": "12864",
      "matricula": "11118",
      "codigoProcesso": "IPTU-2500-0263",
      "codigoLocalizacao": "01413",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 296-N - QD 19 LT 6 - PROHAB - 1181",
      "cadastroPrefeitura": "13203",
      "matricula": "11283",
      "codigoProcesso": "IPTU-2500-0358",
      "codigoLocalizacao": "01505",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 303-N - QD 14 LT 15 - PROHAB - 1088",
      "cadastroPrefeitura": "12863",
      "matricula": "11117",
      "codigoProcesso": "IPTU-2500-0262",
      "codigoLocalizacao": "01412",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 306-N - QD 19 LT 7 - PROHAB - 1182",
      "cadastroPrefeitura": "13204",
      "matricula": "11284",
      "codigoProcesso": "IPTU-2500-0359",
      "codigoLocalizacao": "01506",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 313-N - QD 14 LT 14 - PROHAB - 1087",
      "cadastroPrefeitura": "12862",
      "matricula": "11116",
      "codigoProcesso": "IPTU-2500-0261",
      "codigoLocalizacao": "01411",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 316-N - QD 19 LT 8 - PROHAB - 1183",
      "cadastroPrefeitura": "13205",
      "matricula": "11285",
      "codigoProcesso": "IPTU-2500-0360",
      "codigoLocalizacao": "01507",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 363-N - QD 15 LT 40 - PROHAB - 1113",
      "cadastroPrefeitura": "13105",
      "matricula": "11162",
      "codigoProcesso": "IPTU-2500-0290",
      "codigoLocalizacao": "01437",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 368-N - QD 20 LT 1 - PROHAB - 1184",
      "cadastroPrefeitura": "13159",
      "matricula": "11298",
      "codigoProcesso": "IPTU-2500-0361",
      "codigoLocalizacao": "01508",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 373-N - QD 15 LT 39 - PROHAB - 1112",
      "cadastroPrefeitura": "13109",
      "matricula": "11161",
      "codigoProcesso": "IPTU-2500-0289",
      "codigoLocalizacao": "01436",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 378-N - QD 20 LT 2 - PROHAB - 1185",
      "cadastroPrefeitura": "13160",
      "matricula": "11299",
      "codigoProcesso": "IPTU-2500-0362",
      "codigoLocalizacao": "01509",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 383-N - QD 15 LT 38 - PROHAB - 1111",
      "cadastroPrefeitura": "13108",
      "matricula": "11160",
      "codigoProcesso": "IPTU-2500-0288",
      "codigoLocalizacao": "01435",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 388-N - QD 20 LT 3 - PROHAB - 1186",
      "cadastroPrefeitura": "13161",
      "matricula": "11300",
      "codigoProcesso": "IPTU-2500-0363",
      "codigoLocalizacao": "01510",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 393-N - QD 15 LT 37 - PROHAB - 1110",
      "cadastroPrefeitura": "13100",
      "matricula": "11159",
      "codigoProcesso": "IPTU-2500-0287",
      "codigoLocalizacao": "01434",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 398-N - QD 20 LT 4 - PROHAB - 1187",
      "cadastroPrefeitura": "13162",
      "matricula": "11301",
      "codigoProcesso": "IPTU-2500-0364",
      "codigoLocalizacao": "01511",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 403-N - QD 15 LT 36 - PROHAB - 1109",
      "cadastroPrefeitura": "13098",
      "matricula": "11158",
      "codigoProcesso": "IPTU-2500-0285",
      "codigoLocalizacao": "01433",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 408-N - QD 20 LT 5 - PROHAB - 1188",
      "cadastroPrefeitura": "13163",
      "matricula": "11302",
      "codigoProcesso": "IPTU-2500-0365",
      "codigoLocalizacao": "01512",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 413-N - QD 15 LT 35 - PROHAB - 1108",
      "cadastroPrefeitura": "13097",
      "matricula": "11157",
      "codigoProcesso": "IPTU-2500-0284",
      "codigoLocalizacao": "01432",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 418-N - QD 20 LT 6 - PROHAB - 1189",
      "cadastroPrefeitura": "13164",
      "matricula": "11303",
      "codigoProcesso": "IPTU-2500-0366",
      "codigoLocalizacao": "01513",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 423-N - QD 15 LT 34 - PROHAB - 1107",
      "cadastroPrefeitura": "13096",
      "matricula": "11156",
      "codigoProcesso": "IPTU-2500-0283",
      "codigoLocalizacao": "01431",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 428-N - QD 20 LT 7 - PROHAB - 1190",
      "cadastroPrefeitura": "13165",
      "matricula": "11304",
      "codigoProcesso": "IPTU-2500-0368",
      "codigoLocalizacao": "01514",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 433-N - QD 15 LT 33 - PROHAB - 1106",
      "cadastroPrefeitura": "13094",
      "matricula": "11155",
      "codigoProcesso": "IPTU-2500-0282",
      "codigoLocalizacao": "01430",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 438-N - QD 20 LT 8 - PROHAB - 1191",
      "cadastroPrefeitura": "13166",
      "matricula": "11305",
      "codigoProcesso": "IPTU-2500-0369",
      "codigoLocalizacao": "01515",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 443-N - QD 15 LT 32 - PROHAB - 1105",
      "cadastroPrefeitura": "13092",
      "matricula": "11154",
      "codigoProcesso": "IPTU-2500-0281",
      "codigoLocalizacao": "01429",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 448-N - QD 20 LT 9 - PROHAB - 1192",
      "cadastroPrefeitura": "13167",
      "matricula": "11306",
      "codigoProcesso": "IPTU-2500-0370",
      "codigoLocalizacao": "01516",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 453-N - QD 15 LT 31 - PROHAB - 1104",
      "cadastroPrefeitura": "13091",
      "matricula": "11153",
      "codigoProcesso": "IPTU-2500-0280",
      "codigoLocalizacao": "01428",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 458-N - QD 20 LT 10 - PROHAB - 1193",
      "cadastroPrefeitura": "13168",
      "matricula": "11307",
      "codigoProcesso": "IPTU-2500-0371",
      "codigoLocalizacao": "01517",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 463-N - QD 15 LT 30 - PROHAB - 1103",
      "cadastroPrefeitura": "13089",
      "matricula": "11152",
      "codigoProcesso": "IPTU-2500-0279",
      "codigoLocalizacao": "01427",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 468-N - QD 20 LT 11 - PROHAB - 1194",
      "cadastroPrefeitura": "13169",
      "matricula": "11308",
      "codigoProcesso": "IPTU-2500-0372",
      "codigoLocalizacao": "01518",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 473-N - QD 15 LT 29 - PROHAB - 1102",
      "cadastroPrefeitura": "13087",
      "matricula": "11151",
      "codigoProcesso": "IPTU-2500-0278",
      "codigoLocalizacao": "01426",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 478-N - QD 20 LT 12 - PROHAB - 1195",
      "cadastroPrefeitura": "13170",
      "matricula": "11309",
      "codigoProcesso": "IPTU-2500-0373",
      "codigoLocalizacao": "01519",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 483-N - QD 15 LT 28 - PROHAB - 1101",
      "cadastroPrefeitura": "13085",
      "matricula": "11150",
      "codigoProcesso": "IPTU-2500-0277",
      "codigoLocalizacao": "01425",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 488-N - QD 20 LT 13 - PROHAB - 1196",
      "cadastroPrefeitura": "13171",
      "matricula": "11310",
      "codigoProcesso": "IPTU-2500-0374",
      "codigoLocalizacao": "01520",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 493-N - QD 15 LT 27 - PROHAB - 1100",
      "cadastroPrefeitura": "13079",
      "matricula": "11149",
      "codigoProcesso": "IPTU-2500-0276",
      "codigoLocalizacao": "01424",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 498-N - QD 20 LT 14 - PROHAB - 1197",
      "cadastroPrefeitura": "13172",
      "matricula": "11311",
      "codigoProcesso": "IPTU-2500-0375",
      "codigoLocalizacao": "01521",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 503-N - QD 15 LT 26 - PROHAB - 1099",
      "cadastroPrefeitura": "13077",
      "matricula": "11148",
      "codigoProcesso": "IPTU-2500-0273",
      "codigoLocalizacao": "01423",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 508-N - QD 20 LT 15 - PROHAB - 1198",
      "cadastroPrefeitura": "13173",
      "matricula": "11312",
      "codigoProcesso": "IPTU-2500-0376",
      "codigoLocalizacao": "01522",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 513-N - QD 15 LT 25 - PROHAB - 1098",
      "cadastroPrefeitura": "13075",
      "matricula": "11147",
      "codigoProcesso": "IPTU-2500-0272",
      "codigoLocalizacao": "01422",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 518-N - QD 20 LT 16 - PROHAB - 1199",
      "cadastroPrefeitura": "13174",
      "matricula": "11313",
      "codigoProcesso": "IPTU-2500-0377",
      "codigoLocalizacao": "01523",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 523-N - QD 15 LT 24 - PROHAB - 1097",
      "cadastroPrefeitura": "13074",
      "matricula": "11146",
      "codigoProcesso": "IPTU-2500-0271",
      "codigoLocalizacao": "01421",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 528-N - QD 20 LT 17 - PROHAB - 1200",
      "cadastroPrefeitura": "13175",
      "matricula": "11314",
      "codigoProcesso": "IPTU-2500-0379",
      "codigoLocalizacao": "01524",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 533-N - QD 15 LT 23 - PROHAB - 1096",
      "cadastroPrefeitura": "13073",
      "matricula": "11145",
      "codigoProcesso": "IPTU-2500-0270",
      "codigoLocalizacao": "01420",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 543-N - QD 15 LT 22 - PROHAB - 1095",
      "cadastroPrefeitura": "13071",
      "matricula": "11144",
      "codigoProcesso": "IPTU-2500-0269",
      "codigoLocalizacao": "01419",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 548-N - QD 20 LT 19 - PROHAB - 1202",
      "cadastroPrefeitura": "13177",
      "matricula": "11316",
      "codigoProcesso": "IPTU-2500-0380",
      "codigoLocalizacao": "01526",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 558-N - QD 20 LT 20 - PROHAB - 1203",
      "cadastroPrefeitura": "13178",
      "matricula": "11317",
      "codigoProcesso": "IPTU-2500-0381",
      "codigoLocalizacao": "01527",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 579-N - QD 16 LT 40 - PROHAB - 1134",
      "cadastroPrefeitura": "13086",
      "matricula": "11202",
      "codigoProcesso": "IPTU-2500-0310",
      "codigoLocalizacao": "01458",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 582-N - QD 21 LT 1 - PROHAB - 1202",
      "cadastroPrefeitura": "13219",
      "matricula": "11338",
      "codigoProcesso": "IPTU-2500-0382",
      "codigoLocalizacao": "01528",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 583-N - QD 17 LT 21 - PROHAB - 1135",
      "cadastroPrefeitura": "13043",
      "matricula": "11223",
      "codigoProcesso": "IPTU-2500-0311",
      "codigoLocalizacao": "01459",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 589-N - QD 16 LT 39 - PROHAB - 1133",
      "cadastroPrefeitura": "13084",
      "matricula": "11201",
      "codigoProcesso": "IPTU-2500-0309",
      "codigoLocalizacao": "01457",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 592-N - QD 21 LT 2 - PROHAB - 1205",
      "cadastroPrefeitura": "13220",
      "matricula": "11339",
      "codigoProcesso": "IPTU-2500-0383",
      "codigoLocalizacao": "01529",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 599-N - QD 16 LT 38 - PROHAB - 1132",
      "cadastroPrefeitura": "13083",
      "matricula": "11200",
      "codigoProcesso": "IPTU-2500-0308",
      "codigoLocalizacao": "01456",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 602-N - QD 21 LT 3 - PROHAB - 1206",
      "cadastroPrefeitura": "13221",
      "matricula": "11340",
      "codigoProcesso": "IPTU-2500-0384",
      "codigoLocalizacao": "01530",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 612-N - QD 21 LT 4 - PROHAB - 1207",
      "cadastroPrefeitura": "13222",
      "matricula": "11341",
      "codigoProcesso": "IPTU-2500-0385",
      "codigoLocalizacao": "01531",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 619-N - QD 16 LT 36 - PROHAB - 1130",
      "cadastroPrefeitura": "13081",
      "matricula": "11198",
      "codigoProcesso": "IPTU-2500-0307",
      "codigoLocalizacao": "01454",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 622-N - QD 21 LT 5 - PROHAB - 1208",
      "cadastroPrefeitura": "13223",
      "matricula": "11342",
      "codigoProcesso": "IPTU-2500-0386",
      "codigoLocalizacao": "01532",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 629-N - QD 16 LT 35 - PROHAB - 1129",
      "cadastroPrefeitura": "13080",
      "matricula": "11197",
      "codigoProcesso": "IPTU-2500-0305",
      "codigoLocalizacao": "01453",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 632-N - QD 21 LT 6 - PROHAB - 1209",
      "cadastroPrefeitura": "13224",
      "matricula": "11343",
      "codigoProcesso": "IPTU-2500-0387",
      "codigoLocalizacao": "01533",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 639-N - QD 16 LT 34 - PROHAB - 1128",
      "cadastroPrefeitura": "13078",
      "matricula": "11196",
      "codigoProcesso": "IPTU-2500-0047",
      "codigoLocalizacao": "01452",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 642-N - QD 21 LT 7 - PROHAB - 1210",
      "cadastroPrefeitura": "13225",
      "matricula": "11344",
      "codigoProcesso": "IPTU-2500-0389",
      "codigoLocalizacao": "01534",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 649-N - QD 16 LT 33 - PROHAB - 1127",
      "cadastroPrefeitura": "13076",
      "matricula": "11195",
      "codigoProcesso": "IPTU-2500-0304",
      "codigoLocalizacao": "01451",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 652-N - QD 21 LT 8 - PROHAB - 1211",
      "cadastroPrefeitura": "13226",
      "matricula": "11345",
      "codigoProcesso": "IPTU-2500-0390",
      "codigoLocalizacao": "01535",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 659-N - QD 16 LT 32 - PROHAB - 1126",
      "cadastroPrefeitura": "13072",
      "matricula": "11194",
      "codigoProcesso": "IPTU-2500-0303",
      "codigoLocalizacao": "01450",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 662-N - QD 21 LT 9 - PROHAB - 1212",
      "cadastroPrefeitura": "13227",
      "matricula": "11346",
      "codigoProcesso": "IPTU-2500-0391",
      "codigoLocalizacao": "01536",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 669-N - QD 16 LT 31 - PROHAB - 1125",
      "cadastroPrefeitura": "13070",
      "matricula": "11193",
      "codigoProcesso": "IPTU-2500-0302",
      "codigoLocalizacao": "01449",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 672-N - QD 21 LT 10 - PROHAB - 1213",
      "cadastroPrefeitura": "13228",
      "matricula": "11347",
      "codigoProcesso": "IPTU-2500-0392",
      "codigoLocalizacao": "01537",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 679-N - QD 16 LT 30 - PROHAB - 1124",
      "cadastroPrefeitura": "13068",
      "matricula": "11192",
      "codigoProcesso": "IPTU-2500-0301",
      "codigoLocalizacao": "01448",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 682-N - QD 21 LT 11 - PROHAB - 1214",
      "cadastroPrefeitura": "13229",
      "matricula": "11348",
      "codigoProcesso": "IPTU-2500-0393",
      "codigoLocalizacao": "01538",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 689-N - QD 16 LT 29 - PROHAB - 1123",
      "cadastroPrefeitura": "13066",
      "matricula": "11191",
      "codigoProcesso": "IPTU-2500-0300",
      "codigoLocalizacao": "01447",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 692-N - QD 21 LT 12 - PROHAB - 1215",
      "cadastroPrefeitura": "13230",
      "matricula": "11349",
      "codigoProcesso": "IPTU-2500-0394",
      "codigoLocalizacao": "01539",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 699-N - QD 16 LT 28 - PROHAB - 1122",
      "cadastroPrefeitura": "13064",
      "matricula": "11190",
      "codigoProcesso": "IPTU-2500-0299",
      "codigoLocalizacao": "01446",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 702-N - QD 21 LT 13 - PROHAB - 1216",
      "cadastroPrefeitura": "13231",
      "matricula": "11350",
      "codigoProcesso": "IPTU-2500-0395",
      "codigoLocalizacao": "01540",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 709-N - QD 16 LT 27 - PROHAB - 1121",
      "cadastroPrefeitura": "13062",
      "matricula": "11189",
      "codigoProcesso": "IPTU-2500-0298",
      "codigoLocalizacao": "01445",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 712-N - QD 21 LT 14 - PROHAB - 1217",
      "cadastroPrefeitura": "13232",
      "matricula": "11351",
      "codigoProcesso": "IPTU-2500-0396",
      "codigoLocalizacao": "01541",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 722-N - QD 21 LT 15 - PROHAB - 1218",
      "cadastroPrefeitura": "13233",
      "matricula": "11352",
      "codigoProcesso": "IPTU-2500-0397",
      "codigoLocalizacao": "01542",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 729-N - QD 16 LT 25 - PROHAB - 1119",
      "cadastroPrefeitura": "13058",
      "matricula": "11187",
      "codigoProcesso": "IPTU-2500-0296",
      "codigoLocalizacao": "01443",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 732-N - QD 21 LT 16 - PROHAB - 1219",
      "cadastroPrefeitura": "13234",
      "matricula": "11353",
      "codigoProcesso": "IPTU-2500-0398",
      "codigoLocalizacao": "01543",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 739-N - QD 16 LT 24 - PROHAB - 1118",
      "cadastroPrefeitura": "13056",
      "matricula": "11186",
      "codigoProcesso": "IPTU-2500-0295",
      "codigoLocalizacao": "01442",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 742-N - QD 21 LT 17 - PROHAB - 1220",
      "cadastroPrefeitura": "13235",
      "matricula": "11354",
      "codigoProcesso": "IPTU-2500-0400",
      "codigoLocalizacao": "01544",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 749-N - QD 16 LT 23 - PROHAB - 1117",
      "cadastroPrefeitura": "13055",
      "matricula": "11185",
      "codigoProcesso": "IPTU-2500-0294",
      "codigoLocalizacao": "01441",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 752-N - QD 21 LT 18 - PROHAB - 1221",
      "cadastroPrefeitura": "13236",
      "matricula": "11355",
      "codigoProcesso": "IPTU-2500-0401",
      "codigoLocalizacao": "01545",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 759-N - QD 16 LT 22 - PROHAB - 1116",
      "cadastroPrefeitura": "13054",
      "matricula": "11184",
      "codigoProcesso": "IPTU-2500-0293",
      "codigoLocalizacao": "01440",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 762-N - QD 21 LT 19 - PROHAB - 1222",
      "cadastroPrefeitura": "13237",
      "matricula": "11356",
      "codigoProcesso": "IPTU-2500-0402",
      "codigoLocalizacao": "01546",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 769-N - QD 16 LT 21 - PROHAB - 1115",
      "cadastroPrefeitura": "13053",
      "matricula": "11183",
      "codigoProcesso": "IPTU-2500-0292",
      "codigoLocalizacao": "01439",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 772-N - QD 21 LT 20 - PROHAB - 1223",
      "cadastroPrefeitura": "13238",
      "matricula": "11357",
      "codigoProcesso": "IPTU-2500-0403",
      "codigoLocalizacao": "01547",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 793-N - QD 17 LT 40 - PROHAB - 1154",
      "cadastroPrefeitura": "13117",
      "matricula": "11242",
      "codigoProcesso": "IPTU-2500-0332",
      "codigoLocalizacao": "01478",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 798-N - QD 22 LT 1 - PROHAB - 1224",
      "cadastroPrefeitura": "13259",
      "matricula": "11378",
      "codigoProcesso": "IPTU-2500-0404",
      "codigoLocalizacao": "01548",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 803-N - QD 17 LT 39 - PROHAB - 1153",
      "cadastroPrefeitura": "13116",
      "matricula": "11241",
      "codigoProcesso": "IPTU-2500-0331",
      "codigoLocalizacao": "01477",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 808-N - QD 22 LT 2 - PROHAB - 1225",
      "cadastroPrefeitura": "13260",
      "matricula": "11379",
      "codigoProcesso": "IPTU-2500-0405",
      "codigoLocalizacao": "01549",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 813-N - QD 17 LT 38 - PROHAB - 1152",
      "cadastroPrefeitura": "13115",
      "matricula": "11240",
      "codigoProcesso": "IPTU-2500-0330",
      "codigoLocalizacao": "01476",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 818-N - QD 22 LT 3 - PROHAB - 1226",
      "cadastroPrefeitura": "13261",
      "matricula": "11380",
      "codigoProcesso": "IPTU-2500-0406",
      "codigoLocalizacao": "01550",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 823-N - QD 17 LT 37 - PROHAB - 1151",
      "cadastroPrefeitura": "13114",
      "matricula": "11239",
      "codigoProcesso": "IPTU-2500-0329",
      "codigoLocalizacao": "01475",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 828-N - QD 22 LT 4 - PROHAB - 1227",
      "cadastroPrefeitura": "13262",
      "matricula": "11381",
      "codigoProcesso": "IPTU-2500-0407",
      "codigoLocalizacao": "01551",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 833-N - QD 17 LT 36 - PROHAB - 1150",
      "cadastroPrefeitura": "13113",
      "matricula": "11238",
      "codigoProcesso": "IPTU-2500-0328",
      "codigoLocalizacao": "01474",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 838-N - QD 22 LT 5 - PROHAB - 1228",
      "cadastroPrefeitura": "13263",
      "matricula": "11382",
      "codigoProcesso": "IPTU-2500-0408",
      "codigoLocalizacao": "01552",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 843-N - QD 17 LT 35 - PROHAB - 1149",
      "cadastroPrefeitura": "13112",
      "matricula": "11237",
      "codigoProcesso": "IPTU-2500-0326",
      "codigoLocalizacao": "01473",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 848-N - QD 22 LT 6 - PROHAB - 1229",
      "cadastroPrefeitura": "13264",
      "matricula": "11383",
      "codigoProcesso": "IPTU-2500-0409",
      "codigoLocalizacao": "01553",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 853-N - QD 17 LT 34 - PROHAB - 1148",
      "cadastroPrefeitura": "13111",
      "matricula": "11236",
      "codigoProcesso": "IPTU-2500-0325",
      "codigoLocalizacao": "01472",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 858-N - QD 22 LT 7 - PROHAB - 1230",
      "cadastroPrefeitura": "13265",
      "matricula": "11384",
      "codigoProcesso": "IPTU-2500-0411",
      "codigoLocalizacao": "01554",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 863-N - QD 17 LT 33 - PROHAB - 1147",
      "cadastroPrefeitura": "13110",
      "matricula": "11235",
      "codigoProcesso": "IPTU-2500-0324",
      "codigoLocalizacao": "01471",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 868-N - QD 22 LT 8 - PROHAB - 1231",
      "cadastroPrefeitura": "13266",
      "matricula": "11385",
      "codigoProcesso": "IPTU-2500-0412",
      "codigoLocalizacao": "01555",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 873-N - QD 17 LT 32 - PROHAB - 1146",
      "cadastroPrefeitura": "13107",
      "matricula": "11234",
      "codigoProcesso": "IPTU-2500-0323",
      "codigoLocalizacao": "01470",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 878-N - QD 22 LT 9 - PROHAB - 1232",
      "cadastroPrefeitura": "13267",
      "matricula": "11386",
      "codigoProcesso": "IPTU-2500-0413",
      "codigoLocalizacao": "01556",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 883-N - QD 17 LT 31 - PROHAB - 1145",
      "cadastroPrefeitura": "13106",
      "matricula": "11233",
      "codigoProcesso": "IPTU-2500-0322",
      "codigoLocalizacao": "01469",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 893-N - QD 17 LT 30 - PROHAB - 1144",
      "cadastroPrefeitura": "13103",
      "matricula": "11232",
      "codigoProcesso": "IPTU-2500-0321",
      "codigoLocalizacao": "01468",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 898-N - QD 22 LT 11 - PROHAB - 1234",
      "cadastroPrefeitura": "13269",
      "matricula": "11388",
      "codigoProcesso": "IPTU-2500-0414",
      "codigoLocalizacao": "01558",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 903-N - QD 17 LT 29 - PROHAB - 1143",
      "cadastroPrefeitura": "13101",
      "matricula": "11231",
      "codigoProcesso": "IPTU-2500-0320",
      "codigoLocalizacao": "01467",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 908-N - QD 22 LT 12 - PROHAB - 1235",
      "cadastroPrefeitura": "13270",
      "matricula": "11389",
      "codigoProcesso": "IPTU-2500-0415",
      "codigoLocalizacao": "01559",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 913-N - QD 17 LT 28 - PROHAB - 1142",
      "cadastroPrefeitura": "13099",
      "matricula": "11230",
      "codigoProcesso": "IPTU-2500-0319",
      "codigoLocalizacao": "01466",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 923-N - QD 17 LT 27 - PROHAB - 1141",
      "cadastroPrefeitura": "13095",
      "matricula": "11229",
      "codigoProcesso": "IPTU-2500-0318",
      "codigoLocalizacao": "01465",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 928-N - QD 22 LT 14 - PROHAB - 1237",
      "cadastroPrefeitura": "13272",
      "matricula": "11391",
      "codigoProcesso": "IPTU-2500-0416",
      "codigoLocalizacao": "01561",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 933-N - QD 17 LT 26 - PROHAB - 1140",
      "cadastroPrefeitura": "13093",
      "matricula": "11228",
      "codigoProcesso": "IPTU-2500-0317",
      "codigoLocalizacao": "01464",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 938-N - QD 22 LT 15 - PROHAB - 1238",
      "cadastroPrefeitura": "13273",
      "matricula": "11392",
      "codigoProcesso": "IPTU-2500-0417",
      "codigoLocalizacao": "01562",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 943-N - QD 17 LT 25 - PROHAB - 1139",
      "cadastroPrefeitura": "13090",
      "matricula": "11227",
      "codigoProcesso": "IPTU-2500-0315",
      "codigoLocalizacao": "01463",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 948-N - QD 22 LT 16 - PROHAB - 1239",
      "cadastroPrefeitura": "13274",
      "matricula": "11393",
      "codigoProcesso": "IPTU-2500-0418",
      "codigoLocalizacao": "01563",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 953-N - QD 17 LT 24 - PROHAB - 1138",
      "cadastroPrefeitura": "13088",
      "matricula": "11226",
      "codigoProcesso": "IPTU-2500-0314",
      "codigoLocalizacao": "01462",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 958-N - QD 22 LT 17 - PROHAB - 1240",
      "cadastroPrefeitura": "13275",
      "matricula": "11394",
      "codigoProcesso": "IPTU-2500-0420",
      "codigoLocalizacao": "01564",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 963-N - QD 17 LT 23 - PROHAB - 1137",
      "cadastroPrefeitura": "13048",
      "matricula": "11225",
      "codigoProcesso": "IPTU-2500-0313",
      "codigoLocalizacao": "01461",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 968-N - QD 22 LT 18 - PROHAB - 1241",
      "cadastroPrefeitura": "13276",
      "matricula": "11395",
      "codigoProcesso": "IPTU-2500-0421",
      "codigoLocalizacao": "01565",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 978-N - QD 22 LT 19 - PROHAB - 1242",
      "cadastroPrefeitura": "13277",
      "matricula": "11396",
      "codigoProcesso": "IPTU-2500-0422",
      "codigoLocalizacao": "01566",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 983-N - QD 17 LT 22 - PROHAB - 1136",
      "cadastroPrefeitura": "13045",
      "matricula": "11224",
      "codigoProcesso": "IPTU-2500-0312",
      "codigoLocalizacao": "01460",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOPAZIO 988-N - QD 22 LT 20 - PROHAB - 1243",
      "cadastroPrefeitura": "13278",
      "matricula": "11397",
      "codigoProcesso": "IPTU-2500-0423",
      "codigoLocalizacao": "01567",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1158-N - QD 48 LT 5 - PROHAB - 1329",
      "cadastroPrefeitura": "11261",
      "matricula": "12062",
      "codigoProcesso": "IPTU-2500-0507",
      "codigoLocalizacao": "01653",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1168-N - QD 48 LT 6 - PROHAB - 1330",
      "cadastroPrefeitura": "11262",
      "matricula": "12063",
      "codigoProcesso": "IPTU-2500-0509",
      "codigoLocalizacao": "01654",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1178-N - QD 48 LT 7 - PROHAB - 1331",
      "cadastroPrefeitura": "11263",
      "matricula": "12064",
      "codigoProcesso": "IPTU-2500-0510",
      "codigoLocalizacao": "01655",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1188-N - QD 48 LT 8 - PROHAB - 1332",
      "cadastroPrefeitura": "11264",
      "matricula": "12065",
      "codigoProcesso": "IPTU-2500-0511",
      "codigoLocalizacao": "01656",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1193-N - QD 45 LT 32 - PROHAB - 1282",
      "cadastroPrefeitura": "11248",
      "matricula": "11969",
      "codigoProcesso": "IPTU-2500-0465",
      "codigoLocalizacao": "01606",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1198-N - QD 48 LT 9 - PROHAB - 1333",
      "cadastroPrefeitura": "11265",
      "matricula": "12066",
      "codigoProcesso": "IPTU-2500-0512",
      "codigoLocalizacao": "01657",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1203-N - QD 45 LT 31 - PROHAB - 1281",
      "cadastroPrefeitura": "11247",
      "matricula": "11968",
      "codigoProcesso": "IPTU-2500-0464",
      "codigoLocalizacao": "01605",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1208-N - QD 48 LT 10 - PROHAB - 1334",
      "cadastroPrefeitura": "11268",
      "matricula": "12067",
      "codigoProcesso": "IPTU-2500-0513",
      "codigoLocalizacao": "01658",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1213-N - QD 45 LT 30 - PROHAB - 1280",
      "cadastroPrefeitura": "11246",
      "matricula": "11967",
      "codigoProcesso": "IPTU-2500-0463",
      "codigoLocalizacao": "01604",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1218-N - QD 48 LT 11 - PROHAB - 1335",
      "cadastroPrefeitura": "11269",
      "matricula": "12068",
      "codigoProcesso": "IPTU-2500-0514",
      "codigoLocalizacao": "01659",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1223-N - QD 45 LT 29 - PROHAB - 1279",
      "cadastroPrefeitura": "11245",
      "matricula": "11966",
      "codigoProcesso": "IPTU-2500-0461",
      "codigoLocalizacao": "01603",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1228-N - QD 48 LT 12 - PROHAB - 1336",
      "cadastroPrefeitura": "11270",
      "matricula": "12069",
      "codigoProcesso": "IPTU-2500-0515",
      "codigoLocalizacao": "01660",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1233-N - QD 45 LT 28 - PROHAB - 1278",
      "cadastroPrefeitura": "11244",
      "matricula": "11965",
      "codigoProcesso": "IPTU-2500-0460",
      "codigoLocalizacao": "01602",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1238-N - QD 48 LT 13 - PROHAB - 1337",
      "cadastroPrefeitura": "11271",
      "matricula": "12070",
      "codigoProcesso": "IPTU-2500-0516",
      "codigoLocalizacao": "01661",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1243-N - QD 45 LT 27 - PROHAB - 1277",
      "cadastroPrefeitura": "11241",
      "matricula": "11964",
      "codigoProcesso": "IPTU-2500-0459",
      "codigoLocalizacao": "01601",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1248-N - QD 48 LT 14 - PROHAB - 1338",
      "cadastroPrefeitura": "11273",
      "matricula": "12071",
      "codigoProcesso": "IPTU-2500-0517",
      "codigoLocalizacao": "01662",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1253-N - QD 45 LT 26 - PROHAB - 1276",
      "cadastroPrefeitura": "11239",
      "matricula": "11963",
      "codigoProcesso": "IPTU-2500-0458",
      "codigoLocalizacao": "01600",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1258-N - QD 48 LT 15 - PROHAB - 1339",
      "cadastroPrefeitura": "11274",
      "matricula": "12072",
      "codigoProcesso": "IPTU-2500-0518",
      "codigoLocalizacao": "01663",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1263-N - QD 45 LT 25 - PROHAB - 1275",
      "cadastroPrefeitura": "11237",
      "matricula": "11962",
      "codigoProcesso": "IPTU-2500-0457",
      "codigoLocalizacao": "01599",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1268-N - QD 48 LT 16 - PROHAB - 1340",
      "cadastroPrefeitura": "11275",
      "matricula": "12073",
      "codigoProcesso": "IPTU-2500-0520",
      "codigoLocalizacao": "01664",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1273-N - QD 45 LT 24 - PROHAB - 1274",
      "cadastroPrefeitura": "11235",
      "matricula": "11961",
      "codigoProcesso": "IPTU-2500-0456",
      "codigoLocalizacao": "01598",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1278-N - QD 48 LT 17 - PROHAB - 1341",
      "cadastroPrefeitura": "11276",
      "matricula": "12074",
      "codigoProcesso": "IPTU-2500-0521",
      "codigoLocalizacao": "01665",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1283-N - QD 45 LT 23 - PROHAB - 1273",
      "cadastroPrefeitura": "11234",
      "matricula": "11960",
      "codigoProcesso": "IPTU-2500-0455",
      "codigoLocalizacao": "01597",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1288-N - QD 48 LT 18 - PROHAB - 1342",
      "cadastroPrefeitura": "11277",
      "matricula": "12075",
      "codigoProcesso": "IPTU-2500-0522",
      "codigoLocalizacao": "01666",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1293-N - QD 45 LT 22 - PROHAB - 1272",
      "cadastroPrefeitura": "11232",
      "matricula": "11959",
      "codigoProcesso": "IPTU-2500-0454",
      "codigoLocalizacao": "01596",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1298-N - QD 48 LT 19 - PROHAB - 1343",
      "cadastroPrefeitura": "11278",
      "matricula": "12076",
      "codigoProcesso": "IPTU-2500-0523",
      "codigoLocalizacao": "01667",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1303-N - QD 45 LT 21 - PROHAB - 1271",
      "cadastroPrefeitura": "11231",
      "matricula": "11958",
      "codigoProcesso": "IPTU-2500-0453",
      "codigoLocalizacao": "01595",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1308-N - QD 48 LT 20 - PROHAB - 1344",
      "cadastroPrefeitura": "11279",
      "matricula": "12077",
      "codigoProcesso": "IPTU-2500-0524",
      "codigoLocalizacao": "01668",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1332-N - QD 49 LT 1 - PROHAB - 1345",
      "cadastroPrefeitura": "11300",
      "matricula": "12098",
      "codigoProcesso": "IPTU-2500-0525",
      "codigoLocalizacao": "01669",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1337-N - QD 46 LT 39 - PROHAB - 1303",
      "cadastroPrefeitura": "11195",
      "matricula": "12016",
      "codigoProcesso": "IPTU-2500-0486",
      "codigoLocalizacao": "01627",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1342-N - QD 49 LT 2 - PROHAB - 1346",
      "cadastroPrefeitura": "11301",
      "matricula": "12099",
      "codigoProcesso": "IPTU-2500-0526",
      "codigoLocalizacao": "01670",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1347-N - QD 46 LT 38 - PROHAB - 1302",
      "cadastroPrefeitura": "11194",
      "matricula": "12015",
      "codigoProcesso": "IPTU-2500-0485",
      "codigoLocalizacao": "01626",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1352-N - QD 49 LT 3 - PROHAB - 1347",
      "cadastroPrefeitura": "11302",
      "matricula": "12100",
      "codigoProcesso": "IPTU-2500-0527",
      "codigoLocalizacao": "01671",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1357-N - QD 46 LT 37 - PROHAB - 1301",
      "cadastroPrefeitura": "11193",
      "matricula": "12014",
      "codigoProcesso": "IPTU-2500-0484",
      "codigoLocalizacao": "01625",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1362-N - QD 49 LT 4 - PROHAB - 1348",
      "cadastroPrefeitura": "11303",
      "matricula": "12101",
      "codigoProcesso": "IPTU-2500-0528",
      "codigoLocalizacao": "01672",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1367-N - QD 46 LT 36 - PROHAB - 1300",
      "cadastroPrefeitura": "11192",
      "matricula": "12013",
      "codigoProcesso": "IPTU-2500-0483",
      "codigoLocalizacao": "01624",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1372-N - QD 49 LT 5 - PROHAB - 1349",
      "cadastroPrefeitura": "11304",
      "matricula": "12102",
      "codigoProcesso": "IPTU-2500-0529",
      "codigoLocalizacao": "01673",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1377-N - QD 46 LT 35 - PROHAB - 1299",
      "cadastroPrefeitura": "11191",
      "matricula": "12012",
      "codigoProcesso": "IPTU-2500-0481",
      "codigoLocalizacao": "01623",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1382-N - QD 49 LT 6 - PROHAB - 1350",
      "cadastroPrefeitura": "11306",
      "matricula": "12103",
      "codigoProcesso": "IPTU-2500-0531",
      "codigoLocalizacao": "01674",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1387-N - QD 46 LT 34 - PROHAB - 1298",
      "cadastroPrefeitura": "11190",
      "matricula": "12011",
      "codigoProcesso": "IPTU-2500-0480",
      "codigoLocalizacao": "01622",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1392-N - QD 49 LT 7 - PROHAB - 1351",
      "cadastroPrefeitura": "11308",
      "matricula": "12104",
      "codigoProcesso": "IPTU-2500-0532",
      "codigoLocalizacao": "01675",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1397-N - QD 46 LT 33 - PROHAB - 1297",
      "cadastroPrefeitura": "11189",
      "matricula": "12010",
      "codigoProcesso": "IPTU-2500-0479",
      "codigoLocalizacao": "01621",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1402-N - QD 49 LT 8 - PROHAB - 1352",
      "cadastroPrefeitura": "11309",
      "matricula": "12105",
      "codigoProcesso": "IPTU-2500-0533",
      "codigoLocalizacao": "01676",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1407-N - QD 46 LT 32 - PROHAB - 1296",
      "cadastroPrefeitura": "11188",
      "matricula": "12009",
      "codigoProcesso": "IPTU-2500-0478",
      "codigoLocalizacao": "01620",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1412-N - QD 49 LT 9 - PROHAB - 1353",
      "cadastroPrefeitura": "11311",
      "matricula": "12106",
      "codigoProcesso": "IPTU-2500-0534",
      "codigoLocalizacao": "01677",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1417-N - QD 46 LT 31 - PROHAB - 1295",
      "cadastroPrefeitura": "11187",
      "matricula": "12008",
      "codigoProcesso": "IPTU-2500-0477",
      "codigoLocalizacao": "01619",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1422-N - QD 49 LT 10 - PROHAB - 1354",
      "cadastroPrefeitura": "11313",
      "matricula": "12107",
      "codigoProcesso": "IPTU-2500-0535",
      "codigoLocalizacao": "01678",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1427-N - QD 46 LT 30 - PROHAB - 1294",
      "cadastroPrefeitura": "11186",
      "matricula": "12007",
      "codigoProcesso": "IPTU-2500-0476",
      "codigoLocalizacao": "01618",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1432-N - QD 49 LT 11 - PROHAB - 1355",
      "cadastroPrefeitura": "11314",
      "matricula": "12108",
      "codigoProcesso": "IPTU-2500-0536",
      "codigoLocalizacao": "01679",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1437-N - QD 46 LT 29 - PROHAB - 1293",
      "cadastroPrefeitura": "11185",
      "matricula": "12006",
      "codigoProcesso": "IPTU-2500-0475",
      "codigoLocalizacao": "01617",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1442-N - QD 49 LT 12 - PROHAB - 1356",
      "cadastroPrefeitura": "11317",
      "matricula": "12109",
      "codigoProcesso": "IPTU-2500-0537",
      "codigoLocalizacao": "01680",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1447-N - QD 46 LT 28 - PROHAB - 1292",
      "cadastroPrefeitura": "11184",
      "matricula": "12005",
      "codigoProcesso": "IPTU-2500-0474",
      "codigoLocalizacao": "01616",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1452-N - QD 49 LT 13 - PROHAB - 1357",
      "cadastroPrefeitura": "11318",
      "matricula": "12110",
      "codigoProcesso": "IPTU-2500-0538",
      "codigoLocalizacao": "01681",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1457-N - QD 46 LT 27 - PROHAB - 1291",
      "cadastroPrefeitura": "11183",
      "matricula": "12004",
      "codigoProcesso": "IPTU-2500-0473",
      "codigoLocalizacao": "01615",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1462-N - QD 49 LT 14 - PROHAB - 1358",
      "cadastroPrefeitura": "11320",
      "matricula": "12111",
      "codigoProcesso": "IPTU-2500-0539",
      "codigoLocalizacao": "01682",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1467-N - QD 46 LT 26 - PROHAB - 1290",
      "cadastroPrefeitura": "11182",
      "matricula": "12003",
      "codigoProcesso": "IPTU-2500-0472",
      "codigoLocalizacao": "01614",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1472-N - QD 49 LT 15 - PROHAB - 1359",
      "cadastroPrefeitura": "11322",
      "matricula": "12112",
      "codigoProcesso": "IPTU-2500-0540",
      "codigoLocalizacao": "01683",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1477-N - QD 46 LT 25 - PROHAB - 1289",
      "cadastroPrefeitura": "11181",
      "matricula": "12002",
      "codigoProcesso": "IPTU-2500-0470",
      "codigoLocalizacao": "01613",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1482-N - QD 49 LT 16 - PROHAB - 1360",
      "cadastroPrefeitura": "11324",
      "matricula": "12113",
      "codigoProcesso": "IPTU-2500-0542",
      "codigoLocalizacao": "01684",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1487-N - QD 46 LT 24 - PROHAB - 1288",
      "cadastroPrefeitura": "11180",
      "matricula": "12001",
      "codigoProcesso": "IPTU-2500-0469",
      "codigoLocalizacao": "01612",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1492-N - QD 49 LT 17 - PROHAB - 1361",
      "cadastroPrefeitura": "11326",
      "matricula": "12114",
      "codigoProcesso": "IPTU-2500-0543",
      "codigoLocalizacao": "01685",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1497-N - QD 46 LT 23 - PROHAB - 1287",
      "cadastroPrefeitura": "11179",
      "matricula": "12000",
      "codigoProcesso": "IPTU-2500-0468",
      "codigoLocalizacao": "01611",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1502-N - QD 49 LT 18 - PROHAB - 1362",
      "cadastroPrefeitura": "11327",
      "matricula": "12115",
      "codigoProcesso": "IPTU-2500-0544",
      "codigoLocalizacao": "01686",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1507-N - QD 46 LT 22 - PROHAB - 1286",
      "cadastroPrefeitura": "11178",
      "matricula": "11999",
      "codigoProcesso": "IPTU-2500-0467",
      "codigoLocalizacao": "01610",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1517-N - QD 46 LT 21 - PROHAB - 1285",
      "cadastroPrefeitura": "11177",
      "matricula": "11998",
      "codigoProcesso": "IPTU-2500-0466",
      "codigoLocalizacao": "01609",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1522-N - QD 49 LT 20 - PROHAB - 1364",
      "cadastroPrefeitura": "11332",
      "matricula": "12117",
      "codigoProcesso": "IPTU-2500-0545",
      "codigoLocalizacao": "01688",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1543-N - QD 47 LT 40 - PROHAB - 1324",
      "cadastroPrefeitura": "11740",
      "matricula": "12057",
      "codigoProcesso": "IPTU-2500-0506",
      "codigoLocalizacao": "01648",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1548-N - QD 50 LT 1 - PROHAB - 1365",
      "cadastroPrefeitura": "11602",
      "matricula": "12138",
      "codigoProcesso": "IPTU-2500-0546",
      "codigoLocalizacao": "01689",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1553-N - QD 47 LT 39 - PROHAB - 1323",
      "cadastroPrefeitura": "11739",
      "matricula": "12056",
      "codigoProcesso": "IPTU-2500-0505",
      "codigoLocalizacao": "01647",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1558-N - QD 50 LT 2 - PROHAB - 1366",
      "cadastroPrefeitura": "11603",
      "matricula": "12139",
      "codigoProcesso": "IPTU-2500-0547",
      "codigoLocalizacao": "01690",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1563-N - QD 47 LT 38 - PROHAB - 1322",
      "cadastroPrefeitura": "11738",
      "matricula": "12055",
      "codigoProcesso": "IPTU-2500-0504",
      "codigoLocalizacao": "01646",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1568-N - QD 50 LT 3 - PROHAB - 1367",
      "cadastroPrefeitura": "11604",
      "matricula": "12140",
      "codigoProcesso": "IPTU-2500-0548",
      "codigoLocalizacao": "01691",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1573-N - QD 47 LT 37 - PROHAB - 1321",
      "cadastroPrefeitura": "11737",
      "matricula": "12054",
      "codigoProcesso": "IPTU-2500-0503",
      "codigoLocalizacao": "01645",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1578-N - QD 50 LT 4 - PROHAB - 1368",
      "cadastroPrefeitura": "11605",
      "matricula": "12141",
      "codigoProcesso": "IPTU-2500-0549",
      "codigoLocalizacao": "01692",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1583-N - QD 47 LT 36 - PROHAB - 1320",
      "cadastroPrefeitura": "11736",
      "matricula": "12053",
      "codigoProcesso": "IPTU-2500-0502",
      "codigoLocalizacao": "01644",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1588-N - QD 50 LT 5 - PROHAB - 1369",
      "cadastroPrefeitura": "11606",
      "matricula": "12142",
      "codigoProcesso": "IPTU-2500-0550",
      "codigoLocalizacao": "01693",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1598-N - QD 50 LT 6 - PROHAB - 1370",
      "cadastroPrefeitura": "11607",
      "matricula": "12143",
      "codigoProcesso": "IPTU-2500-0552",
      "codigoLocalizacao": "01694",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1603-N - QD 47 LT 34 - PROHAB - 1318",
      "cadastroPrefeitura": "11734",
      "matricula": "12051",
      "codigoProcesso": "IPTU-2500-0500",
      "codigoLocalizacao": "01642",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1608-N - QD 50 LT 7 - PROHAB - 1371",
      "cadastroPrefeitura": "11608",
      "matricula": "12144",
      "codigoProcesso": "IPTU-2500-0553",
      "codigoLocalizacao": "01695",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1613-N - QD 47 LT 33 - PROHAB - 1317",
      "cadastroPrefeitura": "11733",
      "matricula": "12050",
      "codigoProcesso": "IPTU-2500-0499",
      "codigoLocalizacao": "01641",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1618-N - QD 50 LT 8 - PROHAB - 1372",
      "cadastroPrefeitura": "11609",
      "matricula": "12145",
      "codigoProcesso": "IPTU-2500-0554",
      "codigoLocalizacao": "01696",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1623-N - QD 47 LT 32 - PROHAB - 1316",
      "cadastroPrefeitura": "11732",
      "matricula": "12049",
      "codigoProcesso": "IPTU-2500-0498",
      "codigoLocalizacao": "01640",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1628-N - QD 50 LT 9 - PROHAB - 1373",
      "cadastroPrefeitura": "11610",
      "matricula": "12146",
      "codigoProcesso": "IPTU-2500-0555",
      "codigoLocalizacao": "01697",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1633-N - QD 47 LT 31 - PROHAB - 1315",
      "cadastroPrefeitura": "11731",
      "matricula": "12048",
      "codigoProcesso": "IPTU-2500-0497",
      "codigoLocalizacao": "01639",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1638-N - QD 50 LT 10 - PROHAB - 1374",
      "cadastroPrefeitura": "11611",
      "matricula": "12147",
      "codigoProcesso": "IPTU-2500-0556",
      "codigoLocalizacao": "01698",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1643-N - QD 47 LT 30 - PROHAB - 1314",
      "cadastroPrefeitura": "11730",
      "matricula": "12047",
      "codigoProcesso": "IPTU-2500-0496",
      "codigoLocalizacao": "01638",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1648-N - QD 50 LT 11 - PROHAB - 1375",
      "cadastroPrefeitura": "11612",
      "matricula": "12148",
      "codigoProcesso": "IPTU-2500-0557",
      "codigoLocalizacao": "01699",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1653-N - QD 47 LT 29 - PROHAB - 1313",
      "cadastroPrefeitura": "11729",
      "matricula": "12046",
      "codigoProcesso": "IPTU-2500-0495",
      "codigoLocalizacao": "01637",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1658-N - QD 50 LT 12 - PROHAB - 1376",
      "cadastroPrefeitura": "11613",
      "matricula": "12149",
      "codigoProcesso": "IPTU-2500-0558",
      "codigoLocalizacao": "01700",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1663-N - QD 47 LT 28 - PROHAB - 1312",
      "cadastroPrefeitura": "11728",
      "matricula": "12045",
      "codigoProcesso": "IPTU-2500-0494",
      "codigoLocalizacao": "01636",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1668-N - QD 50 LT 13 - PROHAB - 1377",
      "cadastroPrefeitura": "11614",
      "matricula": "12150",
      "codigoProcesso": "IPTU-2500-0559",
      "codigoLocalizacao": "01701",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1673-N - QD 47 LT 27 - PROHAB - 1311",
      "cadastroPrefeitura": "11727",
      "matricula": "12044",
      "codigoProcesso": "IPTU-2500-0493",
      "codigoLocalizacao": "01635",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1678-N - QD 50 LT 14 - PROHAB - 1378",
      "cadastroPrefeitura": "11615",
      "matricula": "12151",
      "codigoProcesso": "IPTU-2500-0560",
      "codigoLocalizacao": "01702",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1683-N - QD 47 LT 26 - PROHAB - 1310",
      "cadastroPrefeitura": "11726",
      "matricula": "12043",
      "codigoProcesso": "IPTU-2500-0492",
      "codigoLocalizacao": "01634",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1688-N - QD 50 LT 15 - PROHAB - 1379",
      "cadastroPrefeitura": "11616",
      "matricula": "12152",
      "codigoProcesso": "IPTU-2500-0561",
      "codigoLocalizacao": "01703",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1693-N - QD 47 LT 25 - PROHAB - 1309",
      "cadastroPrefeitura": "11725",
      "matricula": "12042",
      "codigoProcesso": "IPTU-2500-0491",
      "codigoLocalizacao": "01633",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1698-N - QD 50 LT 16 - PROHAB - 1380",
      "cadastroPrefeitura": "11617",
      "matricula": "12153",
      "codigoProcesso": "IPTU-2500-0563",
      "codigoLocalizacao": "01704",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1703-N - QD 47 LT 24 - PROHAB - 1308",
      "cadastroPrefeitura": "11724",
      "matricula": "12041",
      "codigoProcesso": "IPTU-2500-0490",
      "codigoLocalizacao": "01632",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1708-N - QD 50 LT 17 - PROHAB - 1381",
      "cadastroPrefeitura": "11618",
      "matricula": "12154",
      "codigoProcesso": "IPTU-2500-0564",
      "codigoLocalizacao": "01705",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1713-N - QD 47 LT 23 - PROHAB - 1307",
      "cadastroPrefeitura": "11723",
      "matricula": "12040",
      "codigoProcesso": "IPTU-2500-0489",
      "codigoLocalizacao": "01631",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1718-N - QD 50 LT 18 - PROHAB - 1382",
      "cadastroPrefeitura": "11621",
      "matricula": "12155",
      "codigoProcesso": "IPTU-2500-0565",
      "codigoLocalizacao": "01706",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1723-N - QD 47 LT 22 - PROHAB - 1306",
      "cadastroPrefeitura": "11722",
      "matricula": "12039",
      "codigoProcesso": "IPTU-2500-0488",
      "codigoLocalizacao": "01630",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1728-N - QD 50 LT 19 - PROHAB - 1383",
      "cadastroPrefeitura": "11622",
      "matricula": "12156",
      "codigoProcesso": "IPTU-2500-0566",
      "codigoLocalizacao": "01707",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1733-N - QD 47 LT 21 - PROHAB - 1305",
      "cadastroPrefeitura": "11721",
      "matricula": "12038",
      "codigoProcesso": "IPTU-2500-0487",
      "codigoLocalizacao": "01629",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURMALINA 1738-N - QD 50 LT 20 - PROHAB - 1384",
      "cadastroPrefeitura": "11623",
      "matricula": "12157",
      "codigoProcesso": "IPTU-2500-0567",
      "codigoLocalizacao": "01708",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA - 284-N - QD 25 LT 3 - PROHAB - 364",
      "cadastroPrefeitura": "13542",
      "matricula": "11478",
      "codigoProcesso": "IPTU-2500-0950",
      "codigoLocalizacao": "00688",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA - 294-N - QD 25 LT 4 - PROHAB - 365",
      "cadastroPrefeitura": "13543",
      "matricula": "11479",
      "codigoProcesso": "IPTU-2500-0951",
      "codigoLocalizacao": "00689",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA - 314 -N - QD 25 LT 6 - PROHAB - 366",
      "cadastroPrefeitura": "13545",
      "matricula": "11481",
      "codigoProcesso": "IPTU-2500-0952",
      "codigoLocalizacao": "00690",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA -324-N - QD 25 LT 7 - PROHAB - 367",
      "cadastroPrefeitura": "13546",
      "matricula": "11482",
      "codigoProcesso": "IPTU-2500-0953",
      "codigoLocalizacao": "00691",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA -334-N - QD 25 LT 8 - PROHAB - 368",
      "cadastroPrefeitura": "13547",
      "matricula": "11483",
      "codigoProcesso": "IPTU-2500-0954",
      "codigoLocalizacao": "00692",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1001-N - QD 22 LT 22 - PROHAB - 1433",
      "cadastroPrefeitura": "13280",
      "matricula": "11399",
      "codigoProcesso": "IPTU-2500-0616",
      "codigoLocalizacao": "01757",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1004-N - QD 28 LT 20 - PROHAB - 1544",
      "cadastroPrefeitura": "13439",
      "matricula": "11598",
      "codigoProcesso": "IPTU-2500-0731",
      "codigoLocalizacao": "01868",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1011-N - QD 22 LT 21 - PROHAB - 1432",
      "cadastroPrefeitura": "13279",
      "matricula": "11398",
      "codigoProcesso": "IPTU-2500-0615",
      "codigoLocalizacao": "01756",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1041-N - QD 23 LT 40 - PROHAB - 1471",
      "cadastroPrefeitura": "13339",
      "matricula": "11457",
      "codigoProcesso": "IPTU-2500-0657",
      "codigoLocalizacao": "01795",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1044-N - QD 29 LT 1 - PROHAB - 1545",
      "cadastroPrefeitura": "13460",
      "matricula": "11619",
      "codigoProcesso": "IPTU-2500-0732",
      "codigoLocalizacao": "01869",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1051-N - QD 23 LT 39 - PROHAB - 1470",
      "cadastroPrefeitura": "13338",
      "matricula": "11456",
      "codigoProcesso": "IPTU-2500-0656",
      "codigoLocalizacao": "01794",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1054-N - QD 29 LT 2 - PROHAB - 1546",
      "cadastroPrefeitura": "13461",
      "matricula": "11620",
      "codigoProcesso": "IPTU-2500-0733",
      "codigoLocalizacao": "01870",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1061-N - QD 23 LT 38 - PROHAB - 1469",
      "cadastroPrefeitura": "13337",
      "matricula": "11455",
      "codigoProcesso": "IPTU-2500-0654",
      "codigoLocalizacao": "01793",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1064-N - QD 29 LT 3 - PROHAB - 1547",
      "cadastroPrefeitura": "13462",
      "matricula": "11621",
      "codigoProcesso": "IPTU-2500-0734",
      "codigoLocalizacao": "01871",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1071-N - QD 23 LT 37 - PROHAB - 1468",
      "cadastroPrefeitura": "13336",
      "matricula": "11454",
      "codigoProcesso": "IPTU-2500-0653",
      "codigoLocalizacao": "01792",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1074-N - QD 29 LT 4 - PROHAB - 1548",
      "cadastroPrefeitura": "13463",
      "matricula": "11622",
      "codigoProcesso": "IPTU-2500-0735",
      "codigoLocalizacao": "01872",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1081-N - QD 23 LT 36 - PROHAB - 1467",
      "cadastroPrefeitura": "13335",
      "matricula": "11453",
      "codigoProcesso": "IPTU-2500-0652",
      "codigoLocalizacao": "01791",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1084-N - QD 29 LT 5 - PROHAB - 1549",
      "cadastroPrefeitura": "13464",
      "matricula": "11623",
      "codigoProcesso": "IPTU-2500-0736",
      "codigoLocalizacao": "01873",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1091-N - QD 23 LT 35 - PROHAB - 1466",
      "cadastroPrefeitura": "13334",
      "matricula": "11452",
      "codigoProcesso": "IPTU-2500-0651",
      "codigoLocalizacao": "01790",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1094-N - QD 29 LT 6 - PROHAB - 1550",
      "cadastroPrefeitura": "13465",
      "matricula": "11624",
      "codigoProcesso": "IPTU-2500-0738",
      "codigoLocalizacao": "01874",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1101-N - QD 23 LT 34 - PROHAB - 1465",
      "cadastroPrefeitura": "13333",
      "matricula": "11451",
      "codigoProcesso": "IPTU-2500-0650",
      "codigoLocalizacao": "01789",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1104-N - QD 29 LT 7 - PROHAB - 1551",
      "cadastroPrefeitura": "13466",
      "matricula": "11625",
      "codigoProcesso": "IPTU-2500-0739",
      "codigoLocalizacao": "01875",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1111-N - QD 23 LT 33 - PROHAB - 1464",
      "cadastroPrefeitura": "13332",
      "matricula": "11450",
      "codigoProcesso": "IPTU-2500-0649",
      "codigoLocalizacao": "01788",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1114-N - QD 29 LT 8 - PROHAB - 1552",
      "cadastroPrefeitura": "13467",
      "matricula": "11626",
      "codigoProcesso": "IPTU-2500-0740",
      "codigoLocalizacao": "01876",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1121-N - QD 23 LT 32 - PROHAB - 1463",
      "cadastroPrefeitura": "13331",
      "matricula": "11449",
      "codigoProcesso": "IPTU-2500-0648",
      "codigoLocalizacao": "01787",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1124-N - QD 29 LT 9 - PROHAB - 1553",
      "cadastroPrefeitura": "13468",
      "matricula": "11627",
      "codigoProcesso": "IPTU-2500-0741",
      "codigoLocalizacao": "01877",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1131-N - QD 23 LT 31 - PROHAB - 1462",
      "cadastroPrefeitura": "13330",
      "matricula": "11448",
      "codigoProcesso": "IPTU-2500-0647",
      "codigoLocalizacao": "01786",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1134-N - QD 29 LT 10 - PROHAB - 1554",
      "cadastroPrefeitura": "13469",
      "matricula": "11628",
      "codigoProcesso": "IPTU-2500-0742",
      "codigoLocalizacao": "01878",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1141-N - QD 23 LT 30 - PROHAB - 1461",
      "cadastroPrefeitura": "13329",
      "matricula": "11447",
      "codigoProcesso": "IPTU-2500-0646",
      "codigoLocalizacao": "01785",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1144-N - QD 29 LT 11 - PROHAB - 1555",
      "cadastroPrefeitura": "13470",
      "matricula": "11629",
      "codigoProcesso": "IPTU-2500-0743",
      "codigoLocalizacao": "01879",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1151-N - QD 23 LT 29 - PROHAB - 1460",
      "cadastroPrefeitura": "13328",
      "matricula": "11446",
      "codigoProcesso": "IPTU-2500-0645",
      "codigoLocalizacao": "01784",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1154-N - QD 29 LT 12 - PROHAB - 1556",
      "cadastroPrefeitura": "13471",
      "matricula": "11630",
      "codigoProcesso": "IPTU-2500-0744",
      "codigoLocalizacao": "01880",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1161-N - QD 23 LT 28 - PROHAB - 1459",
      "cadastroPrefeitura": "13327",
      "matricula": "11445",
      "codigoProcesso": "IPTU-2500-0643",
      "codigoLocalizacao": "01783",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1164-N - QD 29 LT 13 - PROHAB - 1557",
      "cadastroPrefeitura": "13472",
      "matricula": "11631",
      "codigoProcesso": "IPTU-2500-0745",
      "codigoLocalizacao": "01881",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1171-N - QD 23 LT 27 - PROHAB - 1458",
      "cadastroPrefeitura": "13326",
      "matricula": "11444",
      "codigoProcesso": "IPTU-2500-0642",
      "codigoLocalizacao": "01782",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1174-N - QD 29 LT 14 - PROHAB - 1558",
      "cadastroPrefeitura": "13473",
      "matricula": "11632",
      "codigoProcesso": "IPTU-2500-0746",
      "codigoLocalizacao": "01882",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1181-N - QD 23 LT 26 - PROHAB - 1457",
      "cadastroPrefeitura": "13325",
      "matricula": "11443",
      "codigoProcesso": "IPTU-2500-0641",
      "codigoLocalizacao": "01781",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1184-N - QD 29 LT 15 - PROHAB - 1559",
      "cadastroPrefeitura": "13474",
      "matricula": "11633",
      "codigoProcesso": "IPTU-2500-0747",
      "codigoLocalizacao": "01883",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1191-N - QD 23 LT 25 - PROHAB - 1456",
      "cadastroPrefeitura": "13324",
      "matricula": "11442",
      "codigoProcesso": "IPTU-2500-0640",
      "codigoLocalizacao": "01780",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1194-N - QD 29 LT 16 - PROHAB - 1560",
      "cadastroPrefeitura": "13475",
      "matricula": "11634",
      "codigoProcesso": "IPTU-2500-0749",
      "codigoLocalizacao": "01884",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1201-N - QD 23 LT 24 - PROHAB - 1455",
      "cadastroPrefeitura": "13323",
      "matricula": "11441",
      "codigoProcesso": "IPTU-2500-0639",
      "codigoLocalizacao": "01779",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1204-N - QD 29 LT 17 - PROHAB - 1561",
      "cadastroPrefeitura": "13476",
      "matricula": "11635",
      "codigoProcesso": "IPTU-2500-0750",
      "codigoLocalizacao": "01885",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1214-N - QD 29 LT 18 - PROHAB - 1562",
      "cadastroPrefeitura": "13477",
      "matricula": "11636",
      "codigoProcesso": "IPTU-2500-0751",
      "codigoLocalizacao": "01886",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1221-N - QD 23 LT 22 - PROHAB - 1453",
      "cadastroPrefeitura": "13321",
      "matricula": "11439",
      "codigoProcesso": "IPTU-2500-0638",
      "codigoLocalizacao": "01777",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1224-N - QD 29 LT 19 - PROHAB - 1563",
      "cadastroPrefeitura": "13478",
      "matricula": "11637",
      "codigoProcesso": "IPTU-2500-0752",
      "codigoLocalizacao": "01887",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1231-N - QD 23 LT 21 - PROHAB - 1452",
      "cadastroPrefeitura": "13320",
      "matricula": "11438",
      "codigoProcesso": "IPTU-2500-0637",
      "codigoLocalizacao": "01776",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1234-N - QD 29 LT 20 - PROHAB - 1564",
      "cadastroPrefeitura": "13479",
      "matricula": "11638",
      "codigoProcesso": "IPTU-2500-0753",
      "codigoLocalizacao": "01888",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1255-N - QD 24 LT 21 - PROHAB - 1483",
      "cadastroPrefeitura": "13611",
      "matricula": "11476",
      "codigoProcesso": "IPTU-2500-0670",
      "codigoLocalizacao": "01807",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1260-N - QD 30 LT 1 - PROHAB - 1565",
      "cadastroPrefeitura": "13500",
      "matricula": "11659",
      "codigoProcesso": "IPTU-2500-0754",
      "codigoLocalizacao": "01889",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1265-N - QD 24 LT 20 - PROHAB - 1482",
      "cadastroPrefeitura": "13610",
      "matricula": "11475",
      "codigoProcesso": "IPTU-2500-0669",
      "codigoLocalizacao": "01806",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1270-N - QD 30 LT 2 - PROHAB - 1566",
      "cadastroPrefeitura": "13501",
      "matricula": "11660",
      "codigoProcesso": "IPTU-2500-0755",
      "codigoLocalizacao": "01890",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1275-N - QD 24 LT 19 - PROHAB - 1481",
      "cadastroPrefeitura": "13609",
      "matricula": "11474",
      "codigoProcesso": "IPTU-2500-0668",
      "codigoLocalizacao": "01805",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1280-N - QD 30 LT 3 - PROHAB - 1567",
      "cadastroPrefeitura": "13502",
      "matricula": "11661",
      "codigoProcesso": "IPTU-2500-0756",
      "codigoLocalizacao": "01891",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1285-N - QD 24 LT 18 - PROHAB - 1480",
      "cadastroPrefeitura": "13608",
      "matricula": "11473",
      "codigoProcesso": "IPTU-2500-0667",
      "codigoLocalizacao": "01804",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1290-N - QD 30 LT 4 - PROHAB - 1568",
      "cadastroPrefeitura": "13503",
      "matricula": "11662",
      "codigoProcesso": "IPTU-2500-0757",
      "codigoLocalizacao": "01892",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1295-N - QD 24 LT 17 - PROHAB - 1479",
      "cadastroPrefeitura": "13607",
      "matricula": "11472",
      "codigoProcesso": "IPTU-2500-0665",
      "codigoLocalizacao": "01803",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1300-N - QD 30 LT 5 - PROHAB - 1569",
      "cadastroPrefeitura": "13504",
      "matricula": "11663",
      "codigoProcesso": "IPTU-2500-0758",
      "codigoLocalizacao": "01893",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1305-N - QD 24 LT 16 - PROHAB - 1478",
      "cadastroPrefeitura": "13606",
      "matricula": "11471",
      "codigoProcesso": "IPTU-2500-0664",
      "codigoLocalizacao": "01802",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1310-N - QD 30 LT 6 - PROHAB - 1570",
      "cadastroPrefeitura": "13505",
      "matricula": "11664",
      "codigoProcesso": "IPTU-2500-0759",
      "codigoLocalizacao": "01894",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1315-N - QD 24 LT 15 - PROHAB - 1477",
      "cadastroPrefeitura": "13605",
      "matricula": "11470",
      "codigoProcesso": "IPTU-2500-0663",
      "codigoLocalizacao": "01801",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1320-N - QD 30 LT 7 - PROHAB - 1571",
      "cadastroPrefeitura": "13506",
      "matricula": "11665",
      "codigoProcesso": "IPTU-2500-1046",
      "codigoLocalizacao": "00785",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1325-N - QD 24 LT 14 - PROHAB - 1476",
      "cadastroPrefeitura": "13604",
      "matricula": "11469",
      "codigoProcesso": "IPTU-2500-0662",
      "codigoLocalizacao": "01800",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1330-N - QD 30 LT 8 - PROHAB - 1571",
      "cadastroPrefeitura": "13507",
      "matricula": "11666",
      "codigoProcesso": "IPTU-2500-0760",
      "codigoLocalizacao": "01895",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1335-N - QD 24 LT 13 - PROHAB - 1475",
      "cadastroPrefeitura": "13603",
      "matricula": "11468",
      "codigoProcesso": "IPTU-2500-0661",
      "codigoLocalizacao": "01799",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1340-N - QD 30 LT 9 - PROHAB - 1572",
      "cadastroPrefeitura": "13508",
      "matricula": "11667",
      "codigoProcesso": "IPTU-2500-0761",
      "codigoLocalizacao": "01896",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1345-N - QD 24 LT 12 - PROHAB - 1474",
      "cadastroPrefeitura": "13602",
      "matricula": "11467",
      "codigoProcesso": "IPTU-2500-0660",
      "codigoLocalizacao": "01798",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1350-N - QD 30 LT 10 - PROHAB - 1573",
      "cadastroPrefeitura": "13509",
      "matricula": "11668",
      "codigoProcesso": "IPTU-2500-0762",
      "codigoLocalizacao": "01897",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1355-N - QD 24 LT 11 - PROHAB - 1473",
      "cadastroPrefeitura": "13601",
      "matricula": "11466",
      "codigoProcesso": "IPTU-2500-0659",
      "codigoLocalizacao": "01797",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1360-N - QD 30 LT 11 - PROHAB - 1574",
      "cadastroPrefeitura": "13510",
      "matricula": "11669",
      "codigoProcesso": "IPTU-2500-0763",
      "codigoLocalizacao": "01898",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1365-N - QD 24 LT 10 - PROHAB - 1472",
      "cadastroPrefeitura": "13600",
      "matricula": "11465",
      "codigoProcesso": "IPTU-2500-0658",
      "codigoLocalizacao": "01796",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1370-N - QD 30 LT 12 - PROHAB - 1575",
      "cadastroPrefeitura": "13511",
      "matricula": "11670",
      "codigoProcesso": "IPTU-2500-0764",
      "codigoLocalizacao": "01899",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1380-N - QD 30 LT 13 - PROHAB - 1576",
      "cadastroPrefeitura": "13512",
      "matricula": "11671",
      "codigoProcesso": "IPTU-2500-0765",
      "codigoLocalizacao": "01900",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1390-N - QD 30 LT 14 - PROHAB - 1577",
      "cadastroPrefeitura": "13513",
      "matricula": "11672",
      "codigoProcesso": "IPTU-2500-0766",
      "codigoLocalizacao": "01901",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1400-N - QD 30 LT 15 - PROHAB - 1578",
      "cadastroPrefeitura": "13514",
      "matricula": "11673",
      "codigoProcesso": "IPTU-2500-0767",
      "codigoLocalizacao": "01902",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1410-N - QD 30 LT 16 - PROHAB - 1579",
      "cadastroPrefeitura": "13515",
      "matricula": "11674",
      "codigoProcesso": "IPTU-2500-0768",
      "codigoLocalizacao": "01903",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1420-N - QD 30 LT 17 - PROHAB - 1580",
      "cadastroPrefeitura": "13516",
      "matricula": "11675",
      "codigoProcesso": "IPTU-2500-0770",
      "codigoLocalizacao": "01904",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 1430-N - QD 30 LT 18 - PROHAB - 1581",
      "cadastroPrefeitura": "13517",
      "matricula": "11676",
      "codigoProcesso": "IPTU-2500-0771",
      "codigoLocalizacao": "01905",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 274-N - QD 25 LT 2 - PROHAB - 1484",
      "cadastroPrefeitura": "13541",
      "matricula": "11477",
      "codigoProcesso": "IPTU-2500-0671",
      "codigoLocalizacao": "01808",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 281-N - QD 19 LT 19 - PROHAB - 1390",
      "cadastroPrefeitura": "13216",
      "matricula": "11296",
      "codigoProcesso": "IPTU-2500-0572",
      "codigoLocalizacao": "01714",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 291-N - QD 19 LT 18 - PROHAB - 1389",
      "cadastroPrefeitura": "13215",
      "matricula": "11295",
      "codigoProcesso": "IPTU-2500-0570",
      "codigoLocalizacao": "01713",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 301-N - QD 19 LT 17 - PROHAB - 1388",
      "cadastroPrefeitura": "13214",
      "matricula": "11294",
      "codigoProcesso": "IPTU-2500-0569",
      "codigoLocalizacao": "01712",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 331-N - QD 19 LT 14 - PROHAB - 1385",
      "cadastroPrefeitura": "13211",
      "matricula": "11291",
      "codigoProcesso": "IPTU-2500-0568",
      "codigoLocalizacao": "01709",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 381-N - QD 20 LT 40 - PROHAB - 1411",
      "cadastroPrefeitura": "13198",
      "matricula": "11337",
      "codigoProcesso": "IPTU-2500-0594",
      "codigoLocalizacao": "01735",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 384-N - QD 26 LT 1 - PROHAB - 1486",
      "cadastroPrefeitura": "13340",
      "matricula": "11499",
      "codigoProcesso": "IPTU-2500-0672",
      "codigoLocalizacao": "01810",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 391-N - QD 20 LT 39 - PROHAB - 1410",
      "cadastroPrefeitura": "13197",
      "matricula": "11336",
      "codigoProcesso": "IPTU-2500-0593",
      "codigoLocalizacao": "01734",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 394-N - QD 26 LT 2 - PROHAB - 1487",
      "cadastroPrefeitura": "13341",
      "matricula": "11500",
      "codigoProcesso": "IPTU-2500-0673",
      "codigoLocalizacao": "01811",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 401-N - QD 20 LT 38 - PROHAB - 1409",
      "cadastroPrefeitura": "13196",
      "matricula": "11335",
      "codigoProcesso": "IPTU-2500-0591",
      "codigoLocalizacao": "01733",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 404-N - QD 26 LT 3 - PROHAB - 1488",
      "cadastroPrefeitura": "13342",
      "matricula": "11501",
      "codigoProcesso": "IPTU-2500-0674",
      "codigoLocalizacao": "01812",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 411-N - QD 20 LT 37 - PROHAB - 1408",
      "cadastroPrefeitura": "13195",
      "matricula": "11334",
      "codigoProcesso": "IPTU-2500-0590",
      "codigoLocalizacao": "01732",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 414-N - QD 26 LT 4 - PROHAB - 1489",
      "cadastroPrefeitura": "13343",
      "matricula": "11502",
      "codigoProcesso": "IPTU-2500-0675",
      "codigoLocalizacao": "01813",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 421-N - QD 20 LT 36 - PROHAB - 1407",
      "cadastroPrefeitura": "13194",
      "matricula": "11333",
      "codigoProcesso": "IPTU-2500-0589",
      "codigoLocalizacao": "01731",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 424-N - QD 26 LT 5 - PROHAB - 1490",
      "cadastroPrefeitura": "13344",
      "matricula": "11503",
      "codigoProcesso": "IPTU-2500-0676",
      "codigoLocalizacao": "01814",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 431-N - QD 20 LT 35 - PROHAB - 1406",
      "cadastroPrefeitura": "13193",
      "matricula": "11332",
      "codigoProcesso": "IPTU-2500-0588",
      "codigoLocalizacao": "01730",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 434-N - QD 26 LT 6 - PROHAB - 1491",
      "cadastroPrefeitura": "13345",
      "matricula": "11504",
      "codigoProcesso": "IPTU-2500-0677",
      "codigoLocalizacao": "01815",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 441-N - QD 20 LT 34 - PROHAB - 1405",
      "cadastroPrefeitura": "13192",
      "matricula": "11331",
      "codigoProcesso": "IPTU-2500-0587",
      "codigoLocalizacao": "01729",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 444-N - QD 26 LT 7 - PROHAB - 1491",
      "cadastroPrefeitura": "13346",
      "matricula": "11505",
      "codigoProcesso": "IPTU-2500-0967",
      "codigoLocalizacao": "00704",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 451-N - QD 20 LT 33 - PROHAB - 1404",
      "cadastroPrefeitura": "13191",
      "matricula": "11330",
      "codigoProcesso": "IPTU-2500-0586",
      "codigoLocalizacao": "01728",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 454-N - QD 26 LT 8 - PROHAB - 1492",
      "cadastroPrefeitura": "13347",
      "matricula": "11506",
      "codigoProcesso": "IPTU-2500-0678",
      "codigoLocalizacao": "01816",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 461-N - QD 20 LT 32 - PROHAB - 1403",
      "cadastroPrefeitura": "13190",
      "matricula": "11329",
      "codigoProcesso": "IPTU-2500-0585",
      "codigoLocalizacao": "01727",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 464-N - QD 26 LT 9 - PROHAB - 1493",
      "cadastroPrefeitura": "13348",
      "matricula": "11507",
      "codigoProcesso": "IPTU-2500-0679",
      "codigoLocalizacao": "01817",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 471-N - QD 20 LT 31 - PROHAB - 1402",
      "cadastroPrefeitura": "13189",
      "matricula": "11328",
      "codigoProcesso": "IPTU-2500-0584",
      "codigoLocalizacao": "01726",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 474-N - QD 26 LT 10 - PROHAB - 1494",
      "cadastroPrefeitura": "13349",
      "matricula": "11508",
      "codigoProcesso": "IPTU-2500-0680",
      "codigoLocalizacao": "01818",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 481-N - QD 20 LT 30 - PROHAB - 1401",
      "cadastroPrefeitura": "13188",
      "matricula": "11327",
      "codigoProcesso": "IPTU-2500-0583",
      "codigoLocalizacao": "01725",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 484-N - QD 26 LT 11 - PROHAB - 1495",
      "cadastroPrefeitura": "13350",
      "matricula": "11509",
      "codigoProcesso": "IPTU-2500-0681",
      "codigoLocalizacao": "01819",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 491-N - QD 20 LT 29 - PROHAB - 1400",
      "cadastroPrefeitura": "13187",
      "matricula": "11326",
      "codigoProcesso": "IPTU-2500-0582",
      "codigoLocalizacao": "01724",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 494-N - QD 26 LT 12 - PROHAB - 1496",
      "cadastroPrefeitura": "13351",
      "matricula": "11510",
      "codigoProcesso": "IPTU-2500-0682",
      "codigoLocalizacao": "01820",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 501-N - QD 20 LT 28 - PROHAB - 1399",
      "cadastroPrefeitura": "13186",
      "matricula": "11325",
      "codigoProcesso": "IPTU-2500-0579",
      "codigoLocalizacao": "01723",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 504-N - QD 26 LT 13 - PROHAB - 1497",
      "cadastroPrefeitura": "13352",
      "matricula": "11511",
      "codigoProcesso": "IPTU-2500-0683",
      "codigoLocalizacao": "01821",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 511-N - QD 20 LT 27 - PROHAB - 1398",
      "cadastroPrefeitura": "13185",
      "matricula": "11324",
      "codigoProcesso": "IPTU-2500-0578",
      "codigoLocalizacao": "01722",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 514-N - QD 26 LT 14 - PROHAB - 1498",
      "cadastroPrefeitura": "13353",
      "matricula": "11512",
      "codigoProcesso": "IPTU-2500-0684",
      "codigoLocalizacao": "01822",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 521-N - QD 20 LT 26 - PROHAB - 1397",
      "cadastroPrefeitura": "13184",
      "matricula": "11323",
      "codigoProcesso": "IPTU-2500-0577",
      "codigoLocalizacao": "01721",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 524-N - QD 26 LT 15 - PROHAB - 1499",
      "cadastroPrefeitura": "13354",
      "matricula": "11513",
      "codigoProcesso": "IPTU-2500-0685",
      "codigoLocalizacao": "01823",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 531-N - QD 20 LT 25 - PROHAB - 1396",
      "cadastroPrefeitura": "13183",
      "matricula": "11322",
      "codigoProcesso": "IPTU-2500-0576",
      "codigoLocalizacao": "01720",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 534-N - QD 26 LT 16 - PROHAB - 1500",
      "cadastroPrefeitura": "13355",
      "matricula": "11514",
      "codigoProcesso": "IPTU-2500-0688",
      "codigoLocalizacao": "01824",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 541-N - QD 20 LT 24 - PROHAB - 1395",
      "cadastroPrefeitura": "13182",
      "matricula": "11321",
      "codigoProcesso": "IPTU-2500-0575",
      "codigoLocalizacao": "01719",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 544-N - QD 26 LT 17 - PROHAB - 1501",
      "cadastroPrefeitura": "13356",
      "matricula": "11515",
      "codigoProcesso": "IPTU-2500-0689",
      "codigoLocalizacao": "01825",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 551-N - QD 20 LT 23 - PROHAB - 1394",
      "cadastroPrefeitura": "13181",
      "matricula": "11320",
      "codigoProcesso": "IPTU-2500-0574",
      "codigoLocalizacao": "01718",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 554-N - QD 26 LT 18 - PROHAB - 1502",
      "cadastroPrefeitura": "13357",
      "matricula": "11516",
      "codigoProcesso": "IPTU-2500-0690",
      "codigoLocalizacao": "01826",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 561-N - QD 20 LT 22 - PROHAB - 1393",
      "cadastroPrefeitura": "13180",
      "matricula": "11319",
      "codigoProcesso": "IPTU-2500-0573",
      "codigoLocalizacao": "01717",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 564-N - QD 26 LT 19 - PROHAB - 1503",
      "cadastroPrefeitura": "13358",
      "matricula": "11517",
      "codigoProcesso": "IPTU-2500-0691",
      "codigoLocalizacao": "01827",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 574-N - QD 26 LT 20 - PROHAB - 1504",
      "cadastroPrefeitura": "13359",
      "matricula": "11518",
      "codigoProcesso": "IPTU-2500-0692",
      "codigoLocalizacao": "01828",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 600-N - QD 27 LT 1 - PROHAB - 1505",
      "cadastroPrefeitura": "13380",
      "matricula": "11539",
      "codigoProcesso": "IPTU-2500-0693",
      "codigoLocalizacao": "01829",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 605-N - QD 21 LT 39 - PROHAB - 1430",
      "cadastroPrefeitura": "13257",
      "matricula": "11376",
      "codigoProcesso": "IPTU-2500-0614",
      "codigoLocalizacao": "01754",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 610-N - QD 27 LT 2 - PROHAB - 1506",
      "cadastroPrefeitura": "13381",
      "matricula": "11540",
      "codigoProcesso": "IPTU-2500-0694",
      "codigoLocalizacao": "01830",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 615-N - QD 21 LT 38 - PROHAB - 1429",
      "cadastroPrefeitura": "13256",
      "matricula": "11375",
      "codigoProcesso": "IPTU-2500-0612",
      "codigoLocalizacao": "01753",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 620-N - QD 27 LT 3 - PROHAB - 1507",
      "cadastroPrefeitura": "13382",
      "matricula": "11541",
      "codigoProcesso": "IPTU-2500-0695",
      "codigoLocalizacao": "01831",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 625-N - QD 21 LT 37 - PROHAB - 1428",
      "cadastroPrefeitura": "13255",
      "matricula": "11374",
      "codigoProcesso": "IPTU-2500-0611",
      "codigoLocalizacao": "01752",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 630-N - QD 27 LT 4 - PROHAB - 1508",
      "cadastroPrefeitura": "13383",
      "matricula": "11542",
      "codigoProcesso": "IPTU-2500-0696",
      "codigoLocalizacao": "01832",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 635-N - QD 21 LT 36 - PROHAB - 1427",
      "cadastroPrefeitura": "13254",
      "matricula": "11373",
      "codigoProcesso": "IPTU-2500-0610",
      "codigoLocalizacao": "01751",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 640-N - QD 27 LT 5 - PROHAB - 1509",
      "cadastroPrefeitura": "13384",
      "matricula": "11543",
      "codigoProcesso": "IPTU-2500-0697",
      "codigoLocalizacao": "01833",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 645-N - QD 21 LT 35 - PROHAB - 1426",
      "cadastroPrefeitura": "13253",
      "matricula": "11372",
      "codigoProcesso": "IPTU-2500-0609",
      "codigoLocalizacao": "01750",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 650-N - QD 27 LT 6 - PROHAB - 1510",
      "cadastroPrefeitura": "13385",
      "matricula": "11544",
      "codigoProcesso": "IPTU-2500-0699",
      "codigoLocalizacao": "01834",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 655-N - QD 21 LT 34 - PROHAB - 1425",
      "cadastroPrefeitura": "13252",
      "matricula": "11371",
      "codigoProcesso": "IPTU-2500-0608",
      "codigoLocalizacao": "01749",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 660-N - QD 27 LT 7 - PROHAB - 1511",
      "cadastroPrefeitura": "13386",
      "matricula": "11545",
      "codigoProcesso": "IPTU-2500-0700",
      "codigoLocalizacao": "01835",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 665-N - QD 21 LT 33 - PROHAB - 1424",
      "cadastroPrefeitura": "13251",
      "matricula": "11370",
      "codigoProcesso": "IPTU-2500-0607",
      "codigoLocalizacao": "01748",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 670-N - QD 27 LT 8 - PROHAB - 1512",
      "cadastroPrefeitura": "13387",
      "matricula": "11546",
      "codigoProcesso": "IPTU-2500-0701",
      "codigoLocalizacao": "01836",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 675-N - QD 21 LT 32 - PROHAB - 1423",
      "cadastroPrefeitura": "13250",
      "matricula": "11369",
      "codigoProcesso": "IPTU-2500-0606",
      "codigoLocalizacao": "01747",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 680-N - QD 27 LT 9 - PROHAB - 1513",
      "cadastroPrefeitura": "13388",
      "matricula": "11547",
      "codigoProcesso": "IPTU-2500-0091",
      "codigoLocalizacao": "01837",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 685-N - QD 21 LT 31 - PROHAB - 1422",
      "cadastroPrefeitura": "13249",
      "matricula": "11368",
      "codigoProcesso": "IPTU-2500-0605",
      "codigoLocalizacao": "01746",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 690-N - QD 27 LT 10 - PROHAB - 1514",
      "cadastroPrefeitura": "13389",
      "matricula": "11548",
      "codigoProcesso": "IPTU-2500-0702",
      "codigoLocalizacao": "01838",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 695-N - QD 21 LT 30 - PROHAB - 1421",
      "cadastroPrefeitura": "13248",
      "matricula": "11367",
      "codigoProcesso": "IPTU-2500-0604",
      "codigoLocalizacao": "01745",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 700-N - QD 27 LT 11 - PROHAB - 1515",
      "cadastroPrefeitura": "13390",
      "matricula": "11549",
      "codigoProcesso": "IPTU-2500-0703",
      "codigoLocalizacao": "01839",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 705-N - QD 21 LT 29 - PROHAB - 1420",
      "cadastroPrefeitura": "13247",
      "matricula": "11366",
      "codigoProcesso": "IPTU-2500-0603",
      "codigoLocalizacao": "01744",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 710-N - QD 27 LT 12 - PROHAB - 1516",
      "cadastroPrefeitura": "13391",
      "matricula": "11550",
      "codigoProcesso": "IPTU-2500-0704",
      "codigoLocalizacao": "01840",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 715-N - QD 21 LT 28 - PROHAB - 1419",
      "cadastroPrefeitura": "13246",
      "matricula": "11365",
      "codigoProcesso": "IPTU-2500-0601",
      "codigoLocalizacao": "01743",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 720-N - QD 27 LT 13 - PROHAB - 1517",
      "cadastroPrefeitura": "13392",
      "matricula": "11551",
      "codigoProcesso": "IPTU-2500-0705",
      "codigoLocalizacao": "01841",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 725-N - QD 21 LT 27 - PROHAB - 1418",
      "cadastroPrefeitura": "13245",
      "matricula": "11364",
      "codigoProcesso": "IPTU-2500-0600",
      "codigoLocalizacao": "01742",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 730-N - QD 27 LT 14 - PROHAB - 1518",
      "cadastroPrefeitura": "13393",
      "matricula": "11552",
      "codigoProcesso": "IPTU-2500-0706",
      "codigoLocalizacao": "01842",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 735-N - QD 21 LT 26 - PROHAB - 1417",
      "cadastroPrefeitura": "13244",
      "matricula": "11363",
      "codigoProcesso": "IPTU-2500-0599",
      "codigoLocalizacao": "01741",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 740-N - QD 27 LT 15 - PROHAB - 1519",
      "cadastroPrefeitura": "13394",
      "matricula": "11553",
      "codigoProcesso": "IPTU-2500-0707",
      "codigoLocalizacao": "01843",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 745-N - QD 21 LT 25 - PROHAB - 1416",
      "cadastroPrefeitura": "13243",
      "matricula": "11362",
      "codigoProcesso": "IPTU-2500-0072",
      "codigoLocalizacao": "01740",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 750-N - QD 27 LT 16 - PROHAB - 1520",
      "cadastroPrefeitura": "13395",
      "matricula": "11554",
      "codigoProcesso": "IPTU-2500-0709",
      "codigoLocalizacao": "01844",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 755-N - QD 21 LT 24 - PROHAB - 1415",
      "cadastroPrefeitura": "13242",
      "matricula": "11361",
      "codigoProcesso": "IPTU-2500-0598",
      "codigoLocalizacao": "01739",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 760-N - QD 27 LT 17 - PROHAB - 1521",
      "cadastroPrefeitura": "13396",
      "matricula": "11555",
      "codigoProcesso": "IPTU-2500-0710",
      "codigoLocalizacao": "01845",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 765-N - QD 21 LT 23 - PROHAB - 1414",
      "cadastroPrefeitura": "13241",
      "matricula": "11360",
      "codigoProcesso": "IPTU-2500-0597",
      "codigoLocalizacao": "01738",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 770-N - QD 27 LT 18 - PROHAB - 1522",
      "cadastroPrefeitura": "13397",
      "matricula": "11556",
      "codigoProcesso": "IPTU-2500-0711",
      "codigoLocalizacao": "01846",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 775-N - QD 21 LT 22 - PROHAB - 1413",
      "cadastroPrefeitura": "13240",
      "matricula": "11359",
      "codigoProcesso": "IPTU-2500-0596",
      "codigoLocalizacao": "01737",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 780-N - QD 27 LT 19 - PROHAB - 1523",
      "cadastroPrefeitura": "13398",
      "matricula": "11557",
      "codigoProcesso": "IPTU-2500-0712",
      "codigoLocalizacao": "01847",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 785-N - QD 21 LT 21 - PROHAB - 1412",
      "cadastroPrefeitura": "13239",
      "matricula": "11358",
      "codigoProcesso": "IPTU-2500-0595",
      "codigoLocalizacao": "01736",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 790-N - QD 27 LT 20 - PROHAB - 1524",
      "cadastroPrefeitura": "13399",
      "matricula": "11558",
      "codigoProcesso": "IPTU-2500-0713",
      "codigoLocalizacao": "01848",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 814-N - QD 28 LT 1 - PROHAB - 1525",
      "cadastroPrefeitura": "13420",
      "matricula": "11579",
      "codigoProcesso": "IPTU-2500-0714",
      "codigoLocalizacao": "01849",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 821-N - QD 22 LT 40 - PROHAB - 1451",
      "cadastroPrefeitura": "13298",
      "matricula": "11417",
      "codigoProcesso": "IPTU-2500-0636",
      "codigoLocalizacao": "01775",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 831-N - QD 22 LT 39 - PROHAB - 1450",
      "cadastroPrefeitura": "13297",
      "matricula": "11416",
      "codigoProcesso": "IPTU-2500-0635",
      "codigoLocalizacao": "01774",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 834-N - QD 28 LT 3 - PROHAB - 1527",
      "cadastroPrefeitura": "13422",
      "matricula": "11581",
      "codigoProcesso": "IPTU-2500-0715",
      "codigoLocalizacao": "01851",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 841-N - QD 22 LT 38 - PROHAB - 1449",
      "cadastroPrefeitura": "13296",
      "matricula": "11415",
      "codigoProcesso": "IPTU-2500-0633",
      "codigoLocalizacao": "01773",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 844-N - QD 28 LT 4 - PROHAB - 1528",
      "cadastroPrefeitura": "13423",
      "matricula": "11582",
      "codigoProcesso": "IPTU-2500-0716",
      "codigoLocalizacao": "01852",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 851-N - QD 22 LT 37 - PROHAB - 1448",
      "cadastroPrefeitura": "13295",
      "matricula": "11414",
      "codigoProcesso": "IPTU-2500-0632",
      "codigoLocalizacao": "01772",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 854-N - QD 28 LT 5 - PROHAB - 1529",
      "cadastroPrefeitura": "13424",
      "matricula": "11583",
      "codigoProcesso": "IPTU-2500-0717",
      "codigoLocalizacao": "01853",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 861-N - QD 22 LT 36 - PROHAB - 1447",
      "cadastroPrefeitura": "13294",
      "matricula": "11413",
      "codigoProcesso": "IPTU-2500-0631",
      "codigoLocalizacao": "01771",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 864-N - QD 28 LT 6 - PROHAB - 1530",
      "cadastroPrefeitura": "13425",
      "matricula": "11584",
      "codigoProcesso": "IPTU-2500-0718",
      "codigoLocalizacao": "01854",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 871-N - QD 22 LT 35 - PROHAB - 1446",
      "cadastroPrefeitura": "13293",
      "matricula": "11412",
      "codigoProcesso": "IPTU-2500-0630",
      "codigoLocalizacao": "01770",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 874-N - QD 28 LT 7 - PROHAB - 1531",
      "cadastroPrefeitura": "13426",
      "matricula": "11585",
      "codigoProcesso": "IPTU-2500-0719",
      "codigoLocalizacao": "01855",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 881-N - QD 22 LT 34 - PROHAB - 1445",
      "cadastroPrefeitura": "13292",
      "matricula": "11411",
      "codigoProcesso": "IPTU-2500-0629",
      "codigoLocalizacao": "01769",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 884-N - QD 28 LT 8 - PROHAB - 1532",
      "cadastroPrefeitura": "13427",
      "matricula": "11586",
      "codigoProcesso": "IPTU-2500-0720",
      "codigoLocalizacao": "01856",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 891-N - QD 22 LT 33 - PROHAB - 1444",
      "cadastroPrefeitura": "13291",
      "matricula": "11410",
      "codigoProcesso": "IPTU-2500-0628",
      "codigoLocalizacao": "01768",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 894-N - QD 28 LT 9 - PROHAB - 1533",
      "cadastroPrefeitura": "13428",
      "matricula": "11587",
      "codigoProcesso": "IPTU-2500-0721",
      "codigoLocalizacao": "01857",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 901-N - QD 22 LT 32 - PROHAB - 1443",
      "cadastroPrefeitura": "13290",
      "matricula": "11409",
      "codigoProcesso": "IPTU-2500-0627",
      "codigoLocalizacao": "01767",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 904-N - QD 28 LT 10 - PROHAB - 1534",
      "cadastroPrefeitura": "13429",
      "matricula": "11588",
      "codigoProcesso": "IPTU-2500-0722",
      "codigoLocalizacao": "01858",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 911N - QD 22 LT 31 - PROHAB - 1442",
      "cadastroPrefeitura": "13289",
      "matricula": "11408",
      "codigoProcesso": "IPTU-2500-0626",
      "codigoLocalizacao": "01766",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 914-N - QD 28 LT 11 - PROHAB - 1535",
      "cadastroPrefeitura": "13430",
      "matricula": "11589",
      "codigoProcesso": "IPTU-2500-0723",
      "codigoLocalizacao": "01859",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 921-N - QD 22 LT 30 - PROHAB - 1441",
      "cadastroPrefeitura": "13288",
      "matricula": "11407",
      "codigoProcesso": "IPTU-2500-0625",
      "codigoLocalizacao": "01765",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 924-N - QD 28 LT 12 - PROHAB - 1536",
      "cadastroPrefeitura": "13431",
      "matricula": "11590",
      "codigoProcesso": "IPTU-2500-0724",
      "codigoLocalizacao": "01860",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 931-N - QD 22 LT 29 - PROHAB - 1440",
      "cadastroPrefeitura": "13287",
      "matricula": "11406",
      "codigoProcesso": "IPTU-2500-0624",
      "codigoLocalizacao": "01764",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 934-N - QD 28 LT 13 - PROHAB - 1537",
      "cadastroPrefeitura": "13432",
      "matricula": "11591",
      "codigoProcesso": "IPTU-2500-0725",
      "codigoLocalizacao": "01861",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 941-N - QD 22 LT 28 - PROHAB - 1439",
      "cadastroPrefeitura": "13286",
      "matricula": "11405",
      "codigoProcesso": "IPTU-2500-0622",
      "codigoLocalizacao": "01763",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 951-N - QD 22 LT 27 - PROHAB - 1438",
      "cadastroPrefeitura": "13285",
      "matricula": "11404",
      "codigoProcesso": "IPTU-2500-0621",
      "codigoLocalizacao": "01762",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 954-N - QD 28 LT 15 - PROHAB - 1539",
      "cadastroPrefeitura": "13434",
      "matricula": "11593",
      "codigoProcesso": "IPTU-2500-0726",
      "codigoLocalizacao": "01863",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 961-N - QD 22 LT 26 - PROHAB - 1437",
      "cadastroPrefeitura": "13284",
      "matricula": "11403",
      "codigoProcesso": "IPTU-2500-0620",
      "codigoLocalizacao": "01761",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 964-N - QD 28 LT 16 - PROHAB - 1540",
      "cadastroPrefeitura": "13435",
      "matricula": "11594",
      "codigoProcesso": "IPTU-2500-0728",
      "codigoLocalizacao": "01864",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 971-N - QD 22 LT 25 - PROHAB - 1436",
      "cadastroPrefeitura": "13283",
      "matricula": "11402",
      "codigoProcesso": "IPTU-2500-0619",
      "codigoLocalizacao": "01760",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 974-N - QD 28 LT 17 - PROHAB - 1541",
      "cadastroPrefeitura": "13436",
      "matricula": "11595",
      "codigoProcesso": "IPTU-2500-0729",
      "codigoLocalizacao": "01865",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 981-N - QD 22 LT 24 - PROHAB - 1435",
      "cadastroPrefeitura": "13282",
      "matricula": "11401",
      "codigoProcesso": "IPTU-2500-0618",
      "codigoLocalizacao": "01759",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 991-N - QD 22 LT 23 - PROHAB - 1434",
      "cadastroPrefeitura": "13281",
      "matricula": "11400",
      "codigoProcesso": "IPTU-2500-0617",
      "codigoLocalizacao": "01758",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TURQUESA 994-N - QD 28 LT 19 - PROHAB - 1543",
      "cadastroPrefeitura": "13438",
      "matricula": "11597",
      "codigoProcesso": "IPTU-2500-0730",
      "codigoLocalizacao": "01867",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SAFIRA 1724-N - QD 53 LT 17 - PROHAB - 1081",
      "cadastroPrefeitura": "11671",
      "matricula": "12254",
      "codigoProcesso": "IPTU-2500-0258",
      "codigoLocalizacao": "01405",
      "situacao": "Encerrado",
      "centroCusto": "387280979 - HABITACAO - LRV",
      "destinacao": "VENDIDO"
    }
  ],
  "marau-rs": [
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001001",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1597",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001026",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1622",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001005",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1601",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001015",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1611",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001022",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1618",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001011",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1607",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001004",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1600",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001027",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1623",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001024",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1620",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001014",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1610",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001021",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1617",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001023",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1619",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001025",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1621",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001013",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1609",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001018",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1614",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01013320447001",
      "matricula": "19818",
      "codigoProcesso": "IPTU-2500-1627",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01013320411001",
      "matricula": "19813",
      "codigoProcesso": "IPTU-2500-1625",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01013320377001",
      "matricula": "19814",
      "codigoProcesso": "IPTU-2500-1626",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001028",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1624",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001016",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1612",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001008",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1604",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001002",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1599",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001006",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1602",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001010",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1606",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001017",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1613",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001012",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1608",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001007",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1603",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001009",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1605",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001020",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1616",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001019",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1615",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - AVES",
      "cadastroPrefeitura": "01012960001003",
      "matricula": "14190",
      "codigoProcesso": "IPTU-2500-1598",
      "codigoLocalizacao": "00149",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "554 - GER. UNIDADE - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01012230742001",
      "matricula": "10862",
      "codigoProcesso": "IPTU-2500-1630",
      "codigoLocalizacao": "00150",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01015590131001",
      "matricula": "23101",
      "codigoProcesso": "IPTU-2500-1632",
      "codigoLocalizacao": "00150",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01015590119001",
      "matricula": "23100",
      "codigoProcesso": "IPTU-2500-1631",
      "codigoLocalizacao": "00150",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01012230888001",
      "matricula": "7250",
      "codigoProcesso": "IPTU-2500-1629",
      "codigoLocalizacao": "00150",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01012230692001",
      "matricula": "25836",
      "codigoProcesso": "IPTU-2500-1640",
      "codigoLocalizacao": "00150",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01015590240001",
      "matricula": "23108",
      "codigoProcesso": "IPTU-2500-1639",
      "codigoLocalizacao": "00150",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01012230789001",
      "matricula": "49230",
      "codigoProcesso": "IPTU-2500-1642",
      "codigoLocalizacao": "00150",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01015590203001",
      "matricula": "23107",
      "codigoProcesso": "IPTU-2500-1638",
      "codigoLocalizacao": "00150",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01015590179001",
      "matricula": "23105",
      "codigoProcesso": "IPTU-2500-1636",
      "codigoLocalizacao": "00150",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01015590191001",
      "matricula": "23106",
      "codigoProcesso": "IPTU-2500-1637",
      "codigoLocalizacao": "00150",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01015590143001",
      "matricula": "23102",
      "codigoProcesso": "IPTU-2500-1633",
      "codigoLocalizacao": "00150",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01015590155001",
      "matricula": "23103",
      "codigoProcesso": "IPTU-2500-1634",
      "codigoLocalizacao": "00150",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - INCUBATÓRIO",
      "cadastroPrefeitura": "01015590167001",
      "matricula": "23104",
      "codigoProcesso": "IPTU-2500-1635",
      "codigoLocalizacao": "00150",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2035 - AGRO. INCUBATORIO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - RAÇÕES",
      "cadastroPrefeitura": "01010080001001",
      "matricula": "12337",
      "codigoProcesso": "IPTU-2500-1645",
      "codigoLocalizacao": "00151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2312 - PROD. RACAO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - RAÇÕES",
      "cadastroPrefeitura": "01010090850001",
      "matricula": "20278",
      "codigoProcesso": "IPTU-2500-2435",
      "codigoLocalizacao": "00151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2312 - PROD. RACAO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - RAÇÕES",
      "cadastroPrefeitura": "01010091000001",
      "matricula": "20396",
      "codigoProcesso": "IPTU-2500-2436",
      "codigoLocalizacao": "00151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2312 - PROD. RACAO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - RAÇÕES",
      "cadastroPrefeitura": "01010081529001",
      "matricula": "47080",
      "codigoProcesso": "IPTU-2500-1649",
      "codigoLocalizacao": "00151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2312 - PROD. RACAO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - RAÇÕES",
      "cadastroPrefeitura": "01010081511001",
      "matricula": "47081",
      "codigoProcesso": "IPTU-2500-1650",
      "codigoLocalizacao": "00151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2312 - PROD. RACAO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - RAÇÕES",
      "cadastroPrefeitura": "01010081493001",
      "matricula": "47082",
      "codigoProcesso": "IPTU-2500-1651",
      "codigoLocalizacao": "00151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2312 - PROD. RACAO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - RAÇÕES",
      "cadastroPrefeitura": "01010090986001",
      "matricula": "46863",
      "codigoProcesso": "IPTU-2500-1648",
      "codigoLocalizacao": "00151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2312 - PROD. RACAO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - RAÇÕES",
      "cadastroPrefeitura": "01010090954001",
      "matricula": "46861",
      "codigoProcesso": "IPTU-2500-1646",
      "codigoLocalizacao": "00151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2312 - PROD. RACAO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - RAÇÕES",
      "cadastroPrefeitura": "01010090970001",
      "matricula": "46862",
      "codigoProcesso": "IPTU-2500-1647",
      "codigoLocalizacao": "00151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2312 - PROD. RACAO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - RAÇÕES",
      "cadastroPrefeitura": "01010081475001",
      "matricula": "47083",
      "codigoProcesso": "IPTU-2500-1652",
      "codigoLocalizacao": "00151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2312 - PROD. RACAO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - RAÇÕES",
      "cadastroPrefeitura": "01010080500001",
      "matricula": "225",
      "codigoProcesso": "IPTU-2500-1644",
      "codigoLocalizacao": "00151",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "2312 - PROD. RACAO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - SUÍNOS",
      "cadastroPrefeitura": "01010510372001",
      "matricula": "14224",
      "codigoProcesso": "IPTU-2500-1653",
      "codigoLocalizacao": "00152",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "501 - ADM. PROD. - SUINO - MRU",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MARAU - SUÍNOS",
      "cadastroPrefeitura": "01010511155001",
      "matricula": "48040",
      "codigoProcesso": "IPTU-2500-1654",
      "codigoLocalizacao": "00152",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "501 - ADM. PROD. - SUINO - MRU",
      "destinacao": "PRÓPRIO"
    }
  ],
  "mariopolis-pr": [
    {
      "nomeImovel": "MARIÓPOLIS - SEM USO",
      "cadastroPrefeitura": "1628",
      "matricula": "6912",
      "codigoProcesso": "IPTU-2500-1655",
      "codigoLocalizacao": "00153",
      "situacao": "Encerrado",
      "centroCusto": "25260227 - DESMOBILIZAÇÃO LACTEOS - OPERACAO",
      "destinacao": "VENDIDO"
    }
  ],
  "medianeira-pr": [
    {
      "nomeImovel": "GRÃOS MEDIANEIRA",
      "cadastroPrefeitura": "580330",
      "matricula": "2704",
      "codigoProcesso": "IPTU-2500-0149",
      "codigoLocalizacao": "02884",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4310270408 - COMPRA DE COMMODITIES - MDA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "GRÃOS MEDIANEIRA",
      "cadastroPrefeitura": "1573999",
      "matricula": "2705",
      "codigoProcesso": "IPTU-2500-2437",
      "codigoLocalizacao": "02884",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4310270408 - COMPRA DE COMMODITIES - MDA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "GRÃOS MEDIANEIRA",
      "cadastroPrefeitura": "574520",
      "matricula": "14164",
      "codigoProcesso": "IPTU-2500-2438",
      "codigoLocalizacao": "02884",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "4310270408 - COMPRA DE COMMODITIES - MDA",
      "destinacao": "LOCADO"
    }
  ],
  "mineiros-go": [
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 2 LT 12 - PROHAB - RESIDENCIAL PERDIZES - 142",
      "cadastroPrefeitura": "33434",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1946",
      "codigoLocalizacao": "02047",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 2 LT 13 - PROHAB - RESIDENCIAL PERDIZES - 6",
      "cadastroPrefeitura": "33435",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1925",
      "codigoLocalizacao": "01911",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 2 LT 14 - PROHAB - RESIDENCIAL PERDIZES - 96",
      "cadastroPrefeitura": "33436",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1941",
      "codigoLocalizacao": "02001",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 4 LT 1 - PROHAB - RESIDENCIAL PERDIZES - 80",
      "cadastroPrefeitura": "33452",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1939",
      "codigoLocalizacao": "01985",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 4 LT 2 - PROHAB - RESIDENCIAL PERDIZES - 55",
      "cadastroPrefeitura": "33453",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1935",
      "codigoLocalizacao": "01960",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 4 LT 3 - PROHAB - RESIDENCIAL PERDIZES - 67",
      "cadastroPrefeitura": "33454",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1936",
      "codigoLocalizacao": "01972",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 4 LT 4 - PROHAB - RESIDENCIAL PERDIZES - 25",
      "cadastroPrefeitura": "33455",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1932",
      "codigoLocalizacao": "01930",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 4 LT 5 - PROHAB - RESIDENCIAL PERDIZES - 17",
      "cadastroPrefeitura": "33456",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1930",
      "codigoLocalizacao": "01922",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 5 LT 22 - PROHAB - RESIDENCIAL PERDIZES - 152",
      "cadastroPrefeitura": "33503",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1947",
      "codigoLocalizacao": "02057",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 5 LT 23 - PROHAB - RESIDENCIAL PERDIZES - 114",
      "cadastroPrefeitura": "33504",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1945",
      "codigoLocalizacao": "02019",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 5 LT 24 - PROHAB - RESIDENCIAL PERDIZES - 110",
      "cadastroPrefeitura": "33505",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1944",
      "codigoLocalizacao": "02015",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 5 LT 25 - PROHAB - RESIDENCIAL PERDIZES - 109",
      "cadastroPrefeitura": "33506",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1943",
      "codigoLocalizacao": "02014",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 5 LT 26 - PROHAB - RESIDENCIAL PERDIZES - 101",
      "cadastroPrefeitura": "33507",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1942",
      "codigoLocalizacao": "02006",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 6 LT 21 - PROHAB - RESIDENCIAL PERDIZES - 84",
      "cadastroPrefeitura": "33548",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1940",
      "codigoLocalizacao": "01989",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 6 LT 22 - PROHAB - RESIDENCIAL PERDIZES - 70",
      "cadastroPrefeitura": "33549",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1938",
      "codigoLocalizacao": "01975",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 6 LT 23 - PROHAB - RESIDENCIAL PERDIZES - 16",
      "cadastroPrefeitura": "33550",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1929",
      "codigoLocalizacao": "01921",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 6 LT 24 - PROHAB - RESIDENCIAL PERDIZES - 13",
      "cadastroPrefeitura": "33551",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1928",
      "codigoLocalizacao": "01918",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 6 LT 25 - PROHAB - RESIDENCIAL PERDIZES - 11",
      "cadastroPrefeitura": "33552",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1926",
      "codigoLocalizacao": "01916",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 7 LT 1 - PROHAB - RESIDENCIAL PERDIZES - 49",
      "cadastroPrefeitura": "33572",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1934",
      "codigoLocalizacao": "01954",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 7 LT 2 - PROHAB - RESIDENCIAL PERDIZES - 68",
      "cadastroPrefeitura": "33573",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1937",
      "codigoLocalizacao": "01973",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 7 LT 3 - PROHAB - RESIDENCIAL PERDIZES - 20",
      "cadastroPrefeitura": "33574",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1931",
      "codigoLocalizacao": "01925",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 7 LT 4 - PROHAB - RESIDENCIAL PERDIZES - 12",
      "cadastroPrefeitura": "33575",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1927",
      "codigoLocalizacao": "01917",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA JOAQUIM JOSE DE SOUZA - QD 7 LT 5 - PROHAB - RESIDENCIAL PERDIZES - 47",
      "cadastroPrefeitura": "33576",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1933",
      "codigoLocalizacao": "01952",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 2 LT 25 - PROHAB - RESIDENCIAL PERDIZES - 174",
      "cadastroPrefeitura": "33447",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1950",
      "codigoLocalizacao": "02079",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 2 LT 26 - PROHAB - RESIDENCIAL PERDIZES - 175",
      "cadastroPrefeitura": "33448",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1951",
      "codigoLocalizacao": "02080",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 2 LT 27 - PROHAB - RESIDENCIAL PERDIZES - 173",
      "cadastroPrefeitura": "33449",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1949",
      "codigoLocalizacao": "02078",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 3 LT  - PROHAB - RESIDENCIAL PERDIZES - 1",
      "cadastroPrefeitura": "33450",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1948",
      "codigoLocalizacao": "01906",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 4 LT 16 - PROHAB - RESIDENCIAL PERDIZES - 208",
      "cadastroPrefeitura": "33467",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1960",
      "codigoLocalizacao": "02113",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 4 LT 17 - PROHAB - RESIDENCIAL PERDIZES - 206",
      "cadastroPrefeitura": "33468",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1958",
      "codigoLocalizacao": "02111",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 4 LT 18 - PROHAB - RESIDENCIAL PERDIZES - 180",
      "cadastroPrefeitura": "33469",
      "matricula": "84,28",
      "codigoProcesso": "IPTU-2500-1956",
      "codigoLocalizacao": "02085",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 4 LT 18 - PROHAB - RESIDENCIAL PERDIZES - 180",
      "cadastroPrefeitura": "33469",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1956",
      "codigoLocalizacao": "02085",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 4 LT 19 - PROHAB - RESIDENCIAL PERDIZES - 178",
      "cadastroPrefeitura": "33470",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1954",
      "codigoLocalizacao": "02083",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 4 LT 20 - PROHAB - RESIDENCIAL PERDIZES - 176",
      "cadastroPrefeitura": "33471",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1952",
      "codigoLocalizacao": "02081",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 7 LT 16 - PROHAB - RESIDENCIAL PERDIZES - 209",
      "cadastroPrefeitura": "33587",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1961",
      "codigoLocalizacao": "02114",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 7 LT 17 - PROHAB - RESIDENCIAL PERDIZES - 207",
      "cadastroPrefeitura": "33588",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1959",
      "codigoLocalizacao": "02112",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 7 LT 18 - PROHAB - RESIDENCIAL PERDIZES - 181",
      "cadastroPrefeitura": "33589",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1957",
      "codigoLocalizacao": "02086",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 7 LT 19 - PROHAB - RESIDENCIAL PERDIZES - 179",
      "cadastroPrefeitura": "33590",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1955",
      "codigoLocalizacao": "02084",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "AVENIDA SADI JOSE DE MORAES - QD 7 LT 20 - PROHAB - RESIDENCIAL PERDIZES - 177",
      "cadastroPrefeitura": "33591",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1953",
      "codigoLocalizacao": "02082",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MINEIROS - INDÚSTRIA",
      "cadastroPrefeitura": "26500",
      "matricula": "47560",
      "codigoProcesso": "IPTU-2500-1663",
      "codigoLocalizacao": "00159",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1765 - GER. UNIDADE - MNE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MINEIROS - PROHAB - RESIDENCIAL ARARAS - 97",
      "cadastroPrefeitura": "13572",
      "matricula": "22289",
      "codigoProcesso": "IPTU-2500-1664",
      "codigoLocalizacao": "02211",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1765 - GER. UNIDADE - MNE",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "MINEIROS - RAÇÕES",
      "cadastroPrefeitura": "25995",
      "matricula": "42817",
      "codigoProcesso": "IPTU-2500-1669",
      "codigoLocalizacao": "00160",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1480 - PROD. RACAO - MNE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MINEIROS - RAÇÕES",
      "cadastroPrefeitura": "46438",
      "matricula": "42712",
      "codigoProcesso": "IPTU-2500-1667",
      "codigoLocalizacao": "00160",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1480 - PROD. RACAO - MNE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MINEIROS - RAÇÕES",
      "cadastroPrefeitura": "46699",
      "matricula": "47855",
      "codigoProcesso": "IPTU-2500-1670",
      "codigoLocalizacao": "00160",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1480 - PROD. RACAO - MNE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MINEIROS - RAÇÕES",
      "cadastroPrefeitura": "46439",
      "matricula": "42715",
      "codigoProcesso": "IPTU-2500-1668",
      "codigoLocalizacao": "00160",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1480 - PROD. RACAO - MNE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 4 LT 10 - PROHAB - RESIDENCIAL PERDIZES - 61",
      "cadastroPrefeitura": "33461",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1971",
      "codigoLocalizacao": "01966",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 4 LT 11 - PROHAB - RESIDENCIAL PERDIZES - 40",
      "cadastroPrefeitura": "33462",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1966",
      "codigoLocalizacao": "01945",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 4 LT 12 - PROHAB - RESIDENCIAL PERDIZES - 182",
      "cadastroPrefeitura": "33463",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2013",
      "codigoLocalizacao": "02087",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 4 LT 13 - PROHAB - RESIDENCIAL PERDIZES - 183",
      "cadastroPrefeitura": "33464",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2014",
      "codigoLocalizacao": "02088",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 4 LT 14 - PROHAB - RESIDENCIAL PERDIZES - 184",
      "cadastroPrefeitura": "33465",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2015",
      "codigoLocalizacao": "02089",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 4 LT 15 - PROHAB - RESIDENCIAL PERDIZES - 185",
      "cadastroPrefeitura": "33466",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2016",
      "codigoLocalizacao": "02090",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 4 LT 6- PROHAB - RESIDENCIAL PERDIZES - 46",
      "cadastroPrefeitura": "33457",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1970",
      "codigoLocalizacao": "01951",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 4 LT 7 - PROHAB - RESIDENCIAL PERDIZES - 33",
      "cadastroPrefeitura": "33458",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1964",
      "codigoLocalizacao": "01938",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 4 LT 8 - PROHAB - RESIDENCIAL PERDIZES - 45",
      "cadastroPrefeitura": "33459",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1969",
      "codigoLocalizacao": "01950",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 4 LT 9 - PROHAB - RESIDENCIAL PERDIZES - 43",
      "cadastroPrefeitura": "33460",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1968",
      "codigoLocalizacao": "01948",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 1 - PROHAB - RESIDENCIAL PERDIZES - 2",
      "cadastroPrefeitura": "33482",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1962",
      "codigoLocalizacao": "01907",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 10 - PROHAB - RESIDENCIAL PERDIZES - 125",
      "cadastroPrefeitura": "33491",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1989",
      "codigoLocalizacao": "02030",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 11 - PROHAB - RESIDENCIAL PERDIZES - 143",
      "cadastroPrefeitura": "33492",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1998",
      "codigoLocalizacao": "02048",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 12 - PROHAB - RESIDENCIAL PERDIZES - 126",
      "cadastroPrefeitura": "33493",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1990",
      "codigoLocalizacao": "02031",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 13 - PROHAB - RESIDENCIAL PERDIZES - 162",
      "cadastroPrefeitura": "33494",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2009",
      "codigoLocalizacao": "02067",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 14 - PROHAB - RESIDENCIAL PERDIZES - 150",
      "cadastroPrefeitura": "33495",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2001",
      "codigoLocalizacao": "02055",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 15 - PROHAB - RESIDENCIAL PERDIZES - 129",
      "cadastroPrefeitura": "33496",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1992",
      "codigoLocalizacao": "02034",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 16 - PROHAB - RESIDENCIAL PERDIZES - 103",
      "cadastroPrefeitura": "33497",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1974",
      "codigoLocalizacao": "02008",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 17 - PROHAB - RESIDENCIAL PERDIZES - 111",
      "cadastroPrefeitura": "33498",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1978",
      "codigoLocalizacao": "02016",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 18 - PROHAB - RESIDENCIAL PERDIZES - 112",
      "cadastroPrefeitura": "33499",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1979",
      "codigoLocalizacao": "02017",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 19 - PROHAB - RESIDENCIAL PERDIZES - 118",
      "cadastroPrefeitura": "33500",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1983",
      "codigoLocalizacao": "02023",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 2 - PROHAB - RESIDENCIAL PERDIZES - 135",
      "cadastroPrefeitura": "33483",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1994",
      "codigoLocalizacao": "02040",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 20 - PROHAB - RESIDENCIAL PERDIZES - 117",
      "cadastroPrefeitura": "33501",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1982",
      "codigoLocalizacao": "02022",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 21 - PROHAB - RESIDENCIAL PERDIZES - 165",
      "cadastroPrefeitura": "33502",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2010",
      "codigoLocalizacao": "02070",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 3 - PROHAB - RESIDENCIAL PERDIZES - 146",
      "cadastroPrefeitura": "33484",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1999",
      "codigoLocalizacao": "02051",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 4 - PROHAB - RESIDENCIAL PERDIZES - 168",
      "cadastroPrefeitura": "33485",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2012",
      "codigoLocalizacao": "02073",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 5 - PROHAB - RESIDENCIAL PERDIZES - 140",
      "cadastroPrefeitura": "33486",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1997",
      "codigoLocalizacao": "02045",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 6 - PROHAB - RESIDENCIAL PERDIZES - 106",
      "cadastroPrefeitura": "33487",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1975",
      "codigoLocalizacao": "02011",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 7 - PROHAB - RESIDENCIAL PERDIZES - 157",
      "cadastroPrefeitura": "33488",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2005",
      "codigoLocalizacao": "02062",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 8 - PROHAB - RESIDENCIAL PERDIZES - 120",
      "cadastroPrefeitura": "33489",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1985",
      "codigoLocalizacao": "02025",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 5 LT 9 - PROHAB - RESIDENCIAL PERDIZES - 158",
      "cadastroPrefeitura": "33490",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2006",
      "codigoLocalizacao": "02063",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 26 - PROHAB - RESIDENCIAL PERDIZES - 115",
      "cadastroPrefeitura": "33553",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1981",
      "codigoLocalizacao": "02020",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 27 - PROHAB - RESIDENCIAL PERDIZES - 121",
      "cadastroPrefeitura": "33554",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1986",
      "codigoLocalizacao": "02026",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 28 - PROHAB - RESIDENCIAL PERDIZES - 166",
      "cadastroPrefeitura": "33555",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2011",
      "codigoLocalizacao": "02071",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 29 - PROHAB - RESIDENCIAL PERDIZES - 107",
      "cadastroPrefeitura": "33556",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1976",
      "codigoLocalizacao": "02012",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 30 - PROHAB - RESIDENCIAL PERDIZES - 153",
      "cadastroPrefeitura": "33557",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2002",
      "codigoLocalizacao": "02058",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 31 - PROHAB - RESIDENCIAL PERDIZES - 123",
      "cadastroPrefeitura": "33558",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1988",
      "codigoLocalizacao": "02028",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 32 - PROHAB - RESIDENCIAL PERDIZES - 156",
      "cadastroPrefeitura": "33559",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2004",
      "codigoLocalizacao": "02061",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 33 - PROHAB - RESIDENCIAL PERDIZES - 149",
      "cadastroPrefeitura": "33560",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2000",
      "codigoLocalizacao": "02054",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 34 - PROHAB - RESIDENCIAL PERDIZES - 154",
      "cadastroPrefeitura": "33561",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2003",
      "codigoLocalizacao": "02059",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 35 - PROHAB - RESIDENCIAL PERDIZES - 113",
      "cadastroPrefeitura": "33562",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1980",
      "codigoLocalizacao": "02018",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 36 - PROHAB - RESIDENCIAL PERDIZES - 127",
      "cadastroPrefeitura": "33563",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1991",
      "codigoLocalizacao": "02032",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 37 - PROHAB - RESIDENCIAL PERDIZES - 122",
      "cadastroPrefeitura": "33564",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1987",
      "codigoLocalizacao": "02027",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 38 - PROHAB - RESIDENCIAL PERDIZES - 138",
      "cadastroPrefeitura": "33565",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1995",
      "codigoLocalizacao": "02043",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 39 - PROHAB - RESIDENCIAL PERDIZES - 139",
      "cadastroPrefeitura": "33566",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1996",
      "codigoLocalizacao": "02044",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 40 - PROHAB - RESIDENCIAL PERDIZES - 159",
      "cadastroPrefeitura": "33567",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2007",
      "codigoLocalizacao": "02064",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 41 - PROHAB - RESIDENCIAL PERDIZES - 119",
      "cadastroPrefeitura": "33568",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1984",
      "codigoLocalizacao": "02024",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 42 - PROHAB - RESIDENCIAL PERDIZES - 108",
      "cadastroPrefeitura": "33569",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1977",
      "codigoLocalizacao": "02013",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 43 - PROHAB - RESIDENCIAL PERDIZES - 160",
      "cadastroPrefeitura": "33570",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2008",
      "codigoLocalizacao": "02065",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 6 LT 44 - PROHAB - RESIDENCIAL PERDIZES - 131",
      "cadastroPrefeitura": "33571",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1993",
      "codigoLocalizacao": "02036",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 7 LT 21 - PROHAB - RESIDENCIAL PERDIZES - 195",
      "cadastroPrefeitura": "33592",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2017",
      "codigoLocalizacao": "02100",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 7 LT 22 - PROHAB - RESIDENCIAL PERDIZES - 196",
      "cadastroPrefeitura": "33593",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2018",
      "codigoLocalizacao": "02101",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 7 LT 23 - PROHAB - RESIDENCIAL PERDIZES - 197",
      "cadastroPrefeitura": "33594",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2019",
      "codigoLocalizacao": "02102",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 7 LT 24 - PROHAB - RESIDENCIAL PERDIZES - 198",
      "cadastroPrefeitura": "33595",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2020",
      "codigoLocalizacao": "02103",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 7 LT 25 - PROHAB - RESIDENCIAL PERDIZES - 199",
      "cadastroPrefeitura": "33596",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2021",
      "codigoLocalizacao": "02104",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 7 LT 26 - PROHAB - RESIDENCIAL PERDIZES - 62",
      "cadastroPrefeitura": "33597",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1972",
      "codigoLocalizacao": "01967",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 7 LT 27 - PROHAB - RESIDENCIAL PERDIZES - 41",
      "cadastroPrefeitura": "33598",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1967",
      "codigoLocalizacao": "01946",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 7 LT 28 - PROHAB - RESIDENCIAL PERDIZES - 32",
      "cadastroPrefeitura": "33599",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1963",
      "codigoLocalizacao": "01937",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 7 LT 29 - PROHAB - RESIDENCIAL PERDIZES - 89",
      "cadastroPrefeitura": "33600",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1973",
      "codigoLocalizacao": "01994",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA IPES - QD 7 LT 30 - PROHAB - RESIDENCIAL PERDIZES - 37",
      "cadastroPrefeitura": "33601",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1965",
      "codigoLocalizacao": "01942",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA JOAQUIM BARCELOS - QD 1 LT 16 - PROHAB - RESIDENCIAL PERDIZES - 172",
      "cadastroPrefeitura": "33431",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2024",
      "codigoLocalizacao": "02077",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA JOAQUIM BARCELOS - QD 1 LT 17 - PROHAB - RESIDENCIAL PERDIZES - 171",
      "cadastroPrefeitura": "33432",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2023",
      "codigoLocalizacao": "02076",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA JOAQUIM BARCELOS - QD 1 LT 18 - PROHAB - RESIDENCIAL PERDIZES - 170",
      "cadastroPrefeitura": "33433",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2022",
      "codigoLocalizacao": "02075",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 1 - PROHAB - RESIDENCIAL PERDIZES - 3",
      "cadastroPrefeitura": "33528",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2025",
      "codigoLocalizacao": "01908",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 10 - PROHAB - RESIDENCIAL PERDIZES - 56",
      "cadastroPrefeitura": "33537",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2054",
      "codigoLocalizacao": "01961",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 11 - PROHAB - RESIDENCIAL PERDIZES - 24",
      "cadastroPrefeitura": "33538",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2036",
      "codigoLocalizacao": "01929",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 11 - PROHAB - RESIDENCIAL PERDIZES - 24",
      "cadastroPrefeitura": "33626",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2440",
      "codigoLocalizacao": "01929",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 12 - PROHAB - RESIDENCIAL PERDIZES - 29",
      "cadastroPrefeitura": "33539",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2040",
      "codigoLocalizacao": "01934",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 13 - PROHAB - RESIDENCIAL PERDIZES - 52",
      "cadastroPrefeitura": "33540",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2051",
      "codigoLocalizacao": "01957",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 14 - PROHAB - RESIDENCIAL PERDIZES - 79",
      "cadastroPrefeitura": "33541",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2067",
      "codigoLocalizacao": "01984",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 15 - PROHAB - RESIDENCIAL PERDIZES - 15",
      "cadastroPrefeitura": "33542",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2030",
      "codigoLocalizacao": "01920",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 16 - PROHAB - RESIDENCIAL PERDIZES - 64",
      "cadastroPrefeitura": "33543",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2058",
      "codigoLocalizacao": "01969",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 17 - PROHAB - RESIDENCIAL PERDIZES - 26",
      "cadastroPrefeitura": "33544",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2037",
      "codigoLocalizacao": "01931",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 18 - PROHAB - RESIDENCIAL PERDIZES - 76",
      "cadastroPrefeitura": "33545",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2065",
      "codigoLocalizacao": "01981",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 19 - PROHAB - RESIDENCIAL PERDIZES - 87",
      "cadastroPrefeitura": "33546",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2073",
      "codigoLocalizacao": "01992",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 2 - PROHAB - RESIDENCIAL PERDIZES - 50",
      "cadastroPrefeitura": "33529",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2050",
      "codigoLocalizacao": "01955",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 20 - PROHAB - RESIDENCIAL PERDIZES - 65",
      "cadastroPrefeitura": "33547",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2059",
      "codigoLocalizacao": "01970",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 3 - PROHAB - RESIDENCIAL PERDIZES - 36",
      "cadastroPrefeitura": "33530",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2045",
      "codigoLocalizacao": "01941",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 4 - PROHAB - RESIDENCIAL PERDIZES - 23",
      "cadastroPrefeitura": "33531",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2035",
      "codigoLocalizacao": "01928",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 5 - PROHAB - RESIDENCIAL PERDIZES - 54",
      "cadastroPrefeitura": "33532",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2053",
      "codigoLocalizacao": "01959",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 6 - PROHAB - RESIDENCIAL PERDIZES - 73",
      "cadastroPrefeitura": "33533",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2063",
      "codigoLocalizacao": "01978",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 7 - PROHAB - RESIDENCIAL PERDIZES - 31",
      "cadastroPrefeitura": "33534",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2042",
      "codigoLocalizacao": "01936",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 8 - PROHAB - RESIDENCIAL PERDIZES - 71",
      "cadastroPrefeitura": "33535",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2061",
      "codigoLocalizacao": "01976",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 6 LT 9 - PROHAB - RESIDENCIAL PERDIZES - 38",
      "cadastroPrefeitura": "33536",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2046",
      "codigoLocalizacao": "01943",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 7 LT 10 - PROHAB - RESIDENCIAL PERDIZES - 88",
      "cadastroPrefeitura": "33581",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2074",
      "codigoLocalizacao": "01993",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 7 LT 11 - PROHAB - RESIDENCIAL PERDIZES - 190",
      "cadastroPrefeitura": "33582",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2077",
      "codigoLocalizacao": "02095",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 7 LT 12 - PROHAB - RESIDENCIAL PERDIZES - 191",
      "cadastroPrefeitura": "33583",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2078",
      "codigoLocalizacao": "02096",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 7 LT 13 - PROHAB - RESIDENCIAL PERDIZES - 192",
      "cadastroPrefeitura": "33584",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2079",
      "codigoLocalizacao": "02097",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 7 LT 14 - PROHAB - RESIDENCIAL PERDIZES - 193",
      "cadastroPrefeitura": "33585",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2080",
      "codigoLocalizacao": "02098",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 7 LT 15 - PROHAB - RESIDENCIAL PERDIZES - 194",
      "cadastroPrefeitura": "33586",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2081",
      "codigoLocalizacao": "02099",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 7 LT 6 - PROHAB - RESIDENCIAL PERDIZES - 34",
      "cadastroPrefeitura": "33577",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2043",
      "codigoLocalizacao": "01939",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 7 LT 7 - PROHAB - RESIDENCIAL PERDIZES - 82",
      "cadastroPrefeitura": "33578",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2069",
      "codigoLocalizacao": "01987",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 7 LT 8 - PROHAB - RESIDENCIAL PERDIZES - 72",
      "cadastroPrefeitura": "33579",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2062",
      "codigoLocalizacao": "01977",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 7 LT 9 - PROHAB - RESIDENCIAL PERDIZES - 75",
      "cadastroPrefeitura": "33580",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2064",
      "codigoLocalizacao": "01980",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 1 - PROHAB - RESIDENCIAL PERDIZES - 8",
      "cadastroPrefeitura": "33602",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2028",
      "codigoLocalizacao": "01913",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 10 - PROHAB - RESIDENCIAL PERDIZES - 202",
      "cadastroPrefeitura": "33611",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2084",
      "codigoLocalizacao": "02107",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 11 - PROHAB - RESIDENCIAL PERDIZES - 203",
      "cadastroPrefeitura": "33612",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2085",
      "codigoLocalizacao": "02108",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 12 - PROHAB - RESIDENCIAL PERDIZES - 204",
      "cadastroPrefeitura": "33613",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2086",
      "codigoLocalizacao": "02109",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 13 - PROHAB - RESIDENCIAL PERDIZES - 205",
      "cadastroPrefeitura": "33614",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2087",
      "codigoLocalizacao": "02110",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 14 - PROHAB - RESIDENCIAL PERDIZES - 98",
      "cadastroPrefeitura": "33615",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2076",
      "codigoLocalizacao": "02003",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 2 - PROHAB - RESIDENCIAL PERDIZES - 21",
      "cadastroPrefeitura": "33603",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2033",
      "codigoLocalizacao": "01926",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 3 - PROHAB - RESIDENCIAL PERDIZES - 19",
      "cadastroPrefeitura": "33604",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2032",
      "codigoLocalizacao": "01924",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 4 - PROHAB - RESIDENCIAL PERDIZES - 44",
      "cadastroPrefeitura": "33605",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2048",
      "codigoLocalizacao": "01949",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 5 - PROHAB - RESIDENCIAL PERDIZES - 90",
      "cadastroPrefeitura": "33606",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2075",
      "codigoLocalizacao": "01995",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 6 - PROHAB - RESIDENCIAL PERDIZES - 77",
      "cadastroPrefeitura": "33607",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2066",
      "codigoLocalizacao": "01982",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 7 - PROHAB - RESIDENCIAL PERDIZES - 85",
      "cadastroPrefeitura": "33608",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2071",
      "codigoLocalizacao": "01990",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 8 - PROHAB - RESIDENCIAL PERDIZES - 200",
      "cadastroPrefeitura": "33609",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2082",
      "codigoLocalizacao": "02105",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 8 LT 9 - PROHAB - RESIDENCIAL PERDIZES - 201",
      "cadastroPrefeitura": "33610",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2083",
      "codigoLocalizacao": "02106",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 1 - PROHAB - RESIDENCIAL PERDIZES - 5",
      "cadastroPrefeitura": "33616",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2026",
      "codigoLocalizacao": "01910",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 10 - PROHAB - RESIDENCIAL PERDIZES - 59",
      "cadastroPrefeitura": "33625",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2056",
      "codigoLocalizacao": "01964",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 12 - PROHAB - RESIDENCIAL PERDIZES - 81",
      "cadastroPrefeitura": "33627",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2068",
      "codigoLocalizacao": "01986",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 13 - PROHAB - RESIDENCIAL PERDIZES - 83",
      "cadastroPrefeitura": "33628",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2070",
      "codigoLocalizacao": "01988",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 14 - PROHAB - RESIDENCIAL PERDIZES - 86",
      "cadastroPrefeitura": "33629",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2072",
      "codigoLocalizacao": "01991",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 15 - PROHAB - RESIDENCIAL PERDIZES - 69",
      "cadastroPrefeitura": "33630",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2060",
      "codigoLocalizacao": "01974",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 16 - PROHAB - RESIDENCIAL PERDIZES - 57",
      "cadastroPrefeitura": "33631",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2055",
      "codigoLocalizacao": "01962",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 17 - PROHAB - RESIDENCIAL PERDIZES - 27",
      "cadastroPrefeitura": "33632",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2038",
      "codigoLocalizacao": "01932",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 18 - PROHAB - RESIDENCIAL PERDIZES - 22",
      "cadastroPrefeitura": "33633",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2034",
      "codigoLocalizacao": "01927",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 19 - PROHAB - RESIDENCIAL PERDIZES - 28",
      "cadastroPrefeitura": "33634",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2039",
      "codigoLocalizacao": "01933",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 2 - PROHAB - RESIDENCIAL PERDIZES - 53",
      "cadastroPrefeitura": "33617",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2052",
      "codigoLocalizacao": "01958",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 20 - PROHAB - RESIDENCIAL PERDIZES - 7",
      "cadastroPrefeitura": "33635",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2027",
      "codigoLocalizacao": "01912",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 3 - PROHAB - RESIDENCIAL PERDIZES - 30",
      "cadastroPrefeitura": "33618",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2041",
      "codigoLocalizacao": "01935",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 4 - PROHAB - RESIDENCIAL PERDIZES - 14",
      "cadastroPrefeitura": "33619",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2029",
      "codigoLocalizacao": "01919",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 5 - PROHAB - RESIDENCIAL PERDIZES - 42",
      "cadastroPrefeitura": "33620",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2047",
      "codigoLocalizacao": "01947",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 6 - PROHAB - RESIDENCIAL PERDIZES - 18",
      "cadastroPrefeitura": "33621",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2031",
      "codigoLocalizacao": "01923",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 7 - PROHAB - RESIDENCIAL PERDIZES - 48",
      "cadastroPrefeitura": "33622",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2049",
      "codigoLocalizacao": "01953",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 8 - PROHAB - RESIDENCIAL PERDIZES - 60",
      "cadastroPrefeitura": "33623",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2057",
      "codigoLocalizacao": "01965",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA LARANJEIRAS - QD 9 LT 9 - PROHAB - RESIDENCIAL PERDIZES - 35",
      "cadastroPrefeitura": "33624",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2044",
      "codigoLocalizacao": "01940",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 1 LT 11 - PROHAB - RESIDENCIAL PERDIZES - 4",
      "cadastroPrefeitura": "33426",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2088",
      "codigoLocalizacao": "01909",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 1 LT 12 - PROHAB - RESIDENCIAL PERDIZES - 100",
      "cadastroPrefeitura": "33427",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2103",
      "codigoLocalizacao": "02005",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 1 LT 13 - PROHAB - RESIDENCIAL PERDIZES - 102",
      "cadastroPrefeitura": "33428",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2104",
      "codigoLocalizacao": "02007",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 1 LT 15 - PROHAB - RESIDENCIAL PERDIZES - 104",
      "cadastroPrefeitura": "33430",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2441",
      "codigoLocalizacao": "02009",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 1 LT 15 - PROHAB - RESIDENCIAL PERDIZES - 105",
      "cadastroPrefeitura": "33429",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2105",
      "codigoLocalizacao": "02010",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 2 LT 15 - PROHAB - RESIDENCIAL PERDIZES - 95",
      "cadastroPrefeitura": "33437",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2100",
      "codigoLocalizacao": "02000",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 2 LT 16 - PROHAB - RESIDENCIAL PERDIZES - 93",
      "cadastroPrefeitura": "33438",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2098",
      "codigoLocalizacao": "01998",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 2 LT 17 - PROHAB - RESIDENCIAL PERDIZES - 97",
      "cadastroPrefeitura": "33439",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2101",
      "codigoLocalizacao": "02002",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 2 LT 18 - PROHAB - RESIDENCIAL PERDIZES - 91",
      "cadastroPrefeitura": "33440",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2096",
      "codigoLocalizacao": "01996",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 2 LT 19 - PROHAB - RESIDENCIAL PERDIZES - 92",
      "cadastroPrefeitura": "33441",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2097",
      "codigoLocalizacao": "01997",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 2 LT 20 - PROHAB - RESIDENCIAL PERDIZES - 99",
      "cadastroPrefeitura": "33442",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2439",
      "codigoLocalizacao": "02004",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 2 LT 20 - PROHAB - RESIDENCIAL PERDIZES - 99",
      "cadastroPrefeitura": "33445",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2102",
      "codigoLocalizacao": "02004",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 2 LT 21 - PROHAB - RESIDENCIAL PERDIZES - 9",
      "cadastroPrefeitura": "33443",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2089",
      "codigoLocalizacao": "01914",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 2 LT 22 - PROHAB - RESIDENCIAL PERDIZES - 94",
      "cadastroPrefeitura": "33444",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2099",
      "codigoLocalizacao": "01999",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 2 LT 24 - PROHAB - RESIDENCIAL PERDIZES - 169",
      "cadastroPrefeitura": "33446",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2126",
      "codigoLocalizacao": "02074",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 4 LT 21 - PROHAB - RESIDENCIAL PERDIZES - 186",
      "cadastroPrefeitura": "33472",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2127",
      "codigoLocalizacao": "02091",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 4 LT 22 - PROHAB - RESIDENCIAL PERDIZES - 187",
      "cadastroPrefeitura": "33473",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2128",
      "codigoLocalizacao": "02092",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 4 LT 23 - PROHAB - RESIDENCIAL PERDIZES - 188",
      "cadastroPrefeitura": "33474",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2129",
      "codigoLocalizacao": "02093",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 4 LT 24 - PROHAB - RESIDENCIAL PERDIZES - 189",
      "cadastroPrefeitura": "33475",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2130",
      "codigoLocalizacao": "02094",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 4 LT 25 - PROHAB - RESIDENCIAL PERDIZES - 63",
      "cadastroPrefeitura": "33476",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2092",
      "codigoLocalizacao": "01968",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 4 LT 26 - PROHAB - RESIDENCIAL PERDIZES - 78",
      "cadastroPrefeitura": "33477",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2095",
      "codigoLocalizacao": "01983",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 4 LT 27 - PROHAB - RESIDENCIAL PERDIZES - 66",
      "cadastroPrefeitura": "33478",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2093",
      "codigoLocalizacao": "01971",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 4 LT 28 - PROHAB - RESIDENCIAL PERDIZES - 74",
      "cadastroPrefeitura": "33479",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2094",
      "codigoLocalizacao": "01979",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 4 LT 29 - PROHAB - RESIDENCIAL PERDIZES - 51",
      "cadastroPrefeitura": "33480",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2090",
      "codigoLocalizacao": "01956",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 4 LT 30 - PROHAB - RESIDENCIAL PERDIZES - 58",
      "cadastroPrefeitura": "33481",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2091",
      "codigoLocalizacao": "01963",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 27 - PROHAB - RESIDENCIAL PERDIZES - 137",
      "cadastroPrefeitura": "33508",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2114",
      "codigoLocalizacao": "02042",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 28 - PROHAB - RESIDENCIAL PERDIZES - 141",
      "cadastroPrefeitura": "33509",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2115",
      "codigoLocalizacao": "02046",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 29 - PROHAB - RESIDENCIAL PERDIZES - 134",
      "cadastroPrefeitura": "33510",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2112",
      "codigoLocalizacao": "02039",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 30 - PROHAB - RESIDENCIAL PERDIZES - 155",
      "cadastroPrefeitura": "33511",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2121",
      "codigoLocalizacao": "02060",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 31 - PROHAB - RESIDENCIAL PERDIZES - 128",
      "cadastroPrefeitura": "33512",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2108",
      "codigoLocalizacao": "02033",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 32 - PROHAB - RESIDENCIAL PERDIZES - 116",
      "cadastroPrefeitura": "33513",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2106",
      "codigoLocalizacao": "02021",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 33 - PROHAB - RESIDENCIAL PERDIZES - 147",
      "cadastroPrefeitura": "33514",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2118",
      "codigoLocalizacao": "02052",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 34 - PROHAB - RESIDENCIAL PERDIZES - 133",
      "cadastroPrefeitura": "33515",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2111",
      "codigoLocalizacao": "02038",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 35 - PROHAB - RESIDENCIAL PERDIZES - 136",
      "cadastroPrefeitura": "33516",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2113",
      "codigoLocalizacao": "02041",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 36 - PROHAB - RESIDENCIAL PERDIZES - 132",
      "cadastroPrefeitura": "33517",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2110",
      "codigoLocalizacao": "02037",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 37 - PROHAB - RESIDENCIAL PERDIZES - 163",
      "cadastroPrefeitura": "33518",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2123",
      "codigoLocalizacao": "02068",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 38 - PROHAB - RESIDENCIAL PERDIZES - 144",
      "cadastroPrefeitura": "33519",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2116",
      "codigoLocalizacao": "02049",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 39 - PROHAB - RESIDENCIAL PERDIZES - 167",
      "cadastroPrefeitura": "33520",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2125",
      "codigoLocalizacao": "02072",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 40 - PROHAB - RESIDENCIAL PERDIZES - 148",
      "cadastroPrefeitura": "33521",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2119",
      "codigoLocalizacao": "02053",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 41 - PROHAB - RESIDENCIAL PERDIZES - 145",
      "cadastroPrefeitura": "33522",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2117",
      "codigoLocalizacao": "02050",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 42 - PROHAB - RESIDENCIAL PERDIZES - 161",
      "cadastroPrefeitura": "33523",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2122",
      "codigoLocalizacao": "02066",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 43 - PROHAB - RESIDENCIAL PERDIZES - 164",
      "cadastroPrefeitura": "33524",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2124",
      "codigoLocalizacao": "02069",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 44 - PROHAB - RESIDENCIAL PERDIZES - 151",
      "cadastroPrefeitura": "33525",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2120",
      "codigoLocalizacao": "02056",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 45 - PROHAB - RESIDENCIAL PERDIZES - 130",
      "cadastroPrefeitura": "33526",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2109",
      "codigoLocalizacao": "02035",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RUA PAINEIRAS - QD 5 LT 46 - PROHAB - RESIDENCIAL PERDIZES - 124",
      "cadastroPrefeitura": "33527",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2107",
      "codigoLocalizacao": "02029",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "580221071 - CONJUNTO HABITACIONAL MNE - PROHAB",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "MINEIROS - RESIDENCIAL ARARAS - AP 402 - BLOCO 03 QUADRA 38",
      "cadastroPrefeitura": "44233",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-1665",
      "codigoLocalizacao": "02226",
      "situacao": "Encerrado",
      "centroCusto": "1765 - GER. UNIDADE - MNE",
      "destinacao": "VENDIDO"
    }
  ],
  "mirassol-d-oeste-mt": [
    {
      "nomeImovel": "MIRASSOL D'OESTE - TERRENO",
      "cadastroPrefeitura": "12598",
      "matricula": "20411",
      "codigoProcesso": "IPTU-2500-1671",
      "codigoLocalizacao": "00161",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "8707 - DESMOBILIZAÇÃO TCD / OUTROS",
      "destinacao": "PRÓPRIO"
    }
  ],
  "nazare-paulista-sp": [
    {
      "nomeImovel": "NAZARÉ PAULISTA - TERRENO",
      "cadastroPrefeitura": "2958",
      "matricula": "92449",
      "codigoProcesso": "IPTU-2500-1672",
      "codigoLocalizacao": "00162",
      "situacao": "Encerrado",
      "centroCusto": "5351490931 - GER. FIL. SPC 1  - AS",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "NAZARÉ PAULISTA - TERRENO",
      "cadastroPrefeitura": "2959",
      "matricula": "92450",
      "codigoProcesso": "IPTU-2500-1673",
      "codigoLocalizacao": "00162",
      "situacao": "Encerrado",
      "centroCusto": "5351490931 - GER. FIL. SPC 1  - AS",
      "destinacao": "VENDIDO"
    }
  ],
  "nova-mutum-mt": [
    {
      "nomeImovel": "RESIDENCIAL ALPHAVILLE",
      "cadastroPrefeitura": "1480",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2634",
      "codigoLocalizacao": "03497",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL CAMPO LARGO",
      "cadastroPrefeitura": "14154",
      "matricula": "16048",
      "codigoProcesso": "IPTU-2500-2635",
      "codigoLocalizacao": "02910",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL CEREJEIRAS",
      "cadastroPrefeitura": "1465",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2636",
      "codigoLocalizacao": "02908",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL JARDIM ORQUÍDEAS",
      "cadastroPrefeitura": "8963",
      "matricula": "9450",
      "codigoProcesso": "IPTU-2500-2639",
      "codigoLocalizacao": "03305",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL JARDIM ORQUÍDEAS",
      "cadastroPrefeitura": "8964",
      "matricula": "9450",
      "codigoProcesso": "IPTU-2500-2642",
      "codigoLocalizacao": "03305",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL JARDIM ORQUÍDEAS",
      "cadastroPrefeitura": "8965",
      "matricula": "9450",
      "codigoProcesso": "IPTU-2500-2641",
      "codigoLocalizacao": "03305",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL JARDIM ORQUÍDEAS",
      "cadastroPrefeitura": "8962",
      "matricula": "9450",
      "codigoProcesso": "IPTU-2500-2638",
      "codigoLocalizacao": "03305",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL JARDIM ORQUÍDEAS",
      "cadastroPrefeitura": "8961",
      "matricula": "9450",
      "codigoProcesso": "IPTU-2500-2644",
      "codigoLocalizacao": "03305",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL JARDIM ORQUÍDEAS",
      "cadastroPrefeitura": "8960",
      "matricula": "9450",
      "codigoProcesso": "IPTU-2500-2643",
      "codigoLocalizacao": "03305",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL JARDIM ORQUÍDEAS",
      "cadastroPrefeitura": "8959",
      "matricula": "9450",
      "codigoProcesso": "IPTU-2500-2640",
      "codigoLocalizacao": "03305",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL MANGUEIRAS",
      "cadastroPrefeitura": "1661",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2637",
      "codigoLocalizacao": "03300",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL SERINGUEIRAS",
      "cadastroPrefeitura": "1238",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2645",
      "codigoLocalizacao": "02907",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RESIDENCIAL VERBENIAS",
      "cadastroPrefeitura": "7154",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2646",
      "codigoLocalizacao": "02909",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "NOVA MUTUM - INDÚSTRIA",
      "cadastroPrefeitura": "12632",
      "matricula": "3455",
      "codigoProcesso": "IPTU-2500-1674",
      "codigoLocalizacao": "00166",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270179 - GER. UNIDADE - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE l - 1",
      "cadastroPrefeitura": "12630",
      "matricula": "8183",
      "codigoProcesso": "IPTU-2500-2131",
      "codigoLocalizacao": "02277",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE l - 1",
      "cadastroPrefeitura": "12630",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2131",
      "codigoLocalizacao": "02277",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 1",
      "cadastroPrefeitura": "13211",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2132",
      "codigoLocalizacao": "02548",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 10",
      "cadastroPrefeitura": "13220",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2141",
      "codigoLocalizacao": "02557",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 100",
      "cadastroPrefeitura": "13311",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2231",
      "codigoLocalizacao": "02647",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 101",
      "cadastroPrefeitura": "13312",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2232",
      "codigoLocalizacao": "02648",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 102",
      "cadastroPrefeitura": "13313",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2233",
      "codigoLocalizacao": "02649",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 103",
      "cadastroPrefeitura": "13314",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2234",
      "codigoLocalizacao": "02650",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 104",
      "cadastroPrefeitura": "13315",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2235",
      "codigoLocalizacao": "02651",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 105",
      "cadastroPrefeitura": "13316",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2236",
      "codigoLocalizacao": "02652",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 106",
      "cadastroPrefeitura": "13317",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2237",
      "codigoLocalizacao": "02653",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 107",
      "cadastroPrefeitura": "13318",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2238",
      "codigoLocalizacao": "02654",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 108",
      "cadastroPrefeitura": "13319",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2239",
      "codigoLocalizacao": "02655",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 109",
      "cadastroPrefeitura": "13320",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2240",
      "codigoLocalizacao": "02656",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 11",
      "cadastroPrefeitura": "13221",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2142",
      "codigoLocalizacao": "02558",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 110",
      "cadastroPrefeitura": "13321",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2241",
      "codigoLocalizacao": "02657",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 111",
      "cadastroPrefeitura": "13322",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2242",
      "codigoLocalizacao": "02658",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 112",
      "cadastroPrefeitura": "13323",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2243",
      "codigoLocalizacao": "02659",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 113",
      "cadastroPrefeitura": "13324",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2244",
      "codigoLocalizacao": "02660",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 114",
      "cadastroPrefeitura": "13325",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2245",
      "codigoLocalizacao": "02661",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 115",
      "cadastroPrefeitura": "13326",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2246",
      "codigoLocalizacao": "02662",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 116",
      "cadastroPrefeitura": "13327",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2247",
      "codigoLocalizacao": "02663",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 117",
      "cadastroPrefeitura": "13328",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2248",
      "codigoLocalizacao": "02664",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 118",
      "cadastroPrefeitura": "13329",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2249",
      "codigoLocalizacao": "02665",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 119",
      "cadastroPrefeitura": "13330",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2250",
      "codigoLocalizacao": "02666",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 12",
      "cadastroPrefeitura": "13222",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2143",
      "codigoLocalizacao": "02559",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 120",
      "cadastroPrefeitura": "13331",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2251",
      "codigoLocalizacao": "02667",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 121",
      "cadastroPrefeitura": "13332",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2252",
      "codigoLocalizacao": "02668",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 122",
      "cadastroPrefeitura": "13333",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2253",
      "codigoLocalizacao": "02669",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 123",
      "cadastroPrefeitura": "13334",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2254",
      "codigoLocalizacao": "02670",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 124",
      "cadastroPrefeitura": "13335",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2255",
      "codigoLocalizacao": "02671",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 125",
      "cadastroPrefeitura": "13336",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2256",
      "codigoLocalizacao": "02672",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 126",
      "cadastroPrefeitura": "13337",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2257",
      "codigoLocalizacao": "02673",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 127",
      "cadastroPrefeitura": "13338",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2258",
      "codigoLocalizacao": "02674",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 128",
      "cadastroPrefeitura": "13339",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2259",
      "codigoLocalizacao": "02675",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 129",
      "cadastroPrefeitura": "13340",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2260",
      "codigoLocalizacao": "02676",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 13",
      "cadastroPrefeitura": "13223",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2144",
      "codigoLocalizacao": "02560",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 130",
      "cadastroPrefeitura": "13341",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2261",
      "codigoLocalizacao": "02677",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 131",
      "cadastroPrefeitura": "13342",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2262",
      "codigoLocalizacao": "02678",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 132",
      "cadastroPrefeitura": "13343",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2263",
      "codigoLocalizacao": "02679",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 133",
      "cadastroPrefeitura": "13344",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2264",
      "codigoLocalizacao": "02680",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 134",
      "cadastroPrefeitura": "13345",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2265",
      "codigoLocalizacao": "02681",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 135",
      "cadastroPrefeitura": "13346",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2266",
      "codigoLocalizacao": "02682",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 136",
      "cadastroPrefeitura": "13347",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2267",
      "codigoLocalizacao": "02683",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 137",
      "cadastroPrefeitura": "13348",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2268",
      "codigoLocalizacao": "02684",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 138",
      "cadastroPrefeitura": "13349",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2269",
      "codigoLocalizacao": "02685",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 139",
      "cadastroPrefeitura": "13350",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2270",
      "codigoLocalizacao": "02686",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 14",
      "cadastroPrefeitura": "13224",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2145",
      "codigoLocalizacao": "02561",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 140",
      "cadastroPrefeitura": "13351",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2271",
      "codigoLocalizacao": "02687",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 141",
      "cadastroPrefeitura": "13352",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2272",
      "codigoLocalizacao": "02688",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 142",
      "cadastroPrefeitura": "13354",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2273",
      "codigoLocalizacao": "02689",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 143",
      "cadastroPrefeitura": "13355",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2274",
      "codigoLocalizacao": "02690",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 144",
      "cadastroPrefeitura": "13356",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2275",
      "codigoLocalizacao": "02691",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 145",
      "cadastroPrefeitura": "13357",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2276",
      "codigoLocalizacao": "02692",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 146",
      "cadastroPrefeitura": "13358",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2277",
      "codigoLocalizacao": "02693",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 147",
      "cadastroPrefeitura": "13359",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2278",
      "codigoLocalizacao": "02694",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 148",
      "cadastroPrefeitura": "13360",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2279",
      "codigoLocalizacao": "02695",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 149",
      "cadastroPrefeitura": "13361",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2280",
      "codigoLocalizacao": "02696",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 15",
      "cadastroPrefeitura": "13225",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2146",
      "codigoLocalizacao": "02562",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 150",
      "cadastroPrefeitura": "13362",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2281",
      "codigoLocalizacao": "02697",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 151",
      "cadastroPrefeitura": "13363",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2282",
      "codigoLocalizacao": "02698",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 152",
      "cadastroPrefeitura": "13364",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2283",
      "codigoLocalizacao": "02699",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 153",
      "cadastroPrefeitura": "13365",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2284",
      "codigoLocalizacao": "02700",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 154",
      "cadastroPrefeitura": "13366",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2285",
      "codigoLocalizacao": "02701",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 155",
      "cadastroPrefeitura": "13367",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2286",
      "codigoLocalizacao": "02702",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 156",
      "cadastroPrefeitura": "13368",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2287",
      "codigoLocalizacao": "02703",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 157",
      "cadastroPrefeitura": "13369",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2288",
      "codigoLocalizacao": "02704",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 158",
      "cadastroPrefeitura": "13370",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2289",
      "codigoLocalizacao": "02705",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 159",
      "cadastroPrefeitura": "13371",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2290",
      "codigoLocalizacao": "02706",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 16",
      "cadastroPrefeitura": "13226",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2147",
      "codigoLocalizacao": "02563",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 160",
      "cadastroPrefeitura": "13372",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2291",
      "codigoLocalizacao": "02707",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 161",
      "cadastroPrefeitura": "13373",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2292",
      "codigoLocalizacao": "02708",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 162",
      "cadastroPrefeitura": "13374",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2293",
      "codigoLocalizacao": "02709",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 163",
      "cadastroPrefeitura": "13375",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2294",
      "codigoLocalizacao": "02710",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 164",
      "cadastroPrefeitura": "13376",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2295",
      "codigoLocalizacao": "02711",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 164",
      "cadastroPrefeitura": "13376",
      "matricula": "14914",
      "codigoProcesso": "IPTU-2500-2295",
      "codigoLocalizacao": "02711",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 165",
      "cadastroPrefeitura": "13377",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2296",
      "codigoLocalizacao": "02712",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 166",
      "cadastroPrefeitura": "13378",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2297",
      "codigoLocalizacao": "02713",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 167",
      "cadastroPrefeitura": "13379",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2298",
      "codigoLocalizacao": "02714",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 168",
      "cadastroPrefeitura": "13380",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2299",
      "codigoLocalizacao": "02715",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 169",
      "cadastroPrefeitura": "13381",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2300",
      "codigoLocalizacao": "02716",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 17",
      "cadastroPrefeitura": "13227",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2148",
      "codigoLocalizacao": "02564",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 170",
      "cadastroPrefeitura": "13382",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2301",
      "codigoLocalizacao": "02717",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 171",
      "cadastroPrefeitura": "13383",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2302",
      "codigoLocalizacao": "02718",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 172",
      "cadastroPrefeitura": "13384",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2303",
      "codigoLocalizacao": "02719",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 173",
      "cadastroPrefeitura": "13385",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2304",
      "codigoLocalizacao": "02720",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 174",
      "cadastroPrefeitura": "13386",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2305",
      "codigoLocalizacao": "02721",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 175",
      "cadastroPrefeitura": "13387",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2306",
      "codigoLocalizacao": "02722",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 176",
      "cadastroPrefeitura": "13388",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2307",
      "codigoLocalizacao": "02723",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 177",
      "cadastroPrefeitura": "13389",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2308",
      "codigoLocalizacao": "02724",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 178",
      "cadastroPrefeitura": "13390",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2309",
      "codigoLocalizacao": "02725",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 179",
      "cadastroPrefeitura": "13391",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2310",
      "codigoLocalizacao": "02726",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 18",
      "cadastroPrefeitura": "13228",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2149",
      "codigoLocalizacao": "02565",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 180",
      "cadastroPrefeitura": "13392",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2311",
      "codigoLocalizacao": "02727",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 181",
      "cadastroPrefeitura": "13393",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2312",
      "codigoLocalizacao": "02728",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 182",
      "cadastroPrefeitura": "13394",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2313",
      "codigoLocalizacao": "02729",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 183",
      "cadastroPrefeitura": "13395",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2314",
      "codigoLocalizacao": "02730",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 184",
      "cadastroPrefeitura": "13396",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2315",
      "codigoLocalizacao": "02731",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 185",
      "cadastroPrefeitura": "13397",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2316",
      "codigoLocalizacao": "02732",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 186",
      "cadastroPrefeitura": "13398",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2317",
      "codigoLocalizacao": "02733",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 187",
      "cadastroPrefeitura": "13399",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2318",
      "codigoLocalizacao": "02734",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 188",
      "cadastroPrefeitura": "13400",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2319",
      "codigoLocalizacao": "02735",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 189",
      "cadastroPrefeitura": "13401",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2320",
      "codigoLocalizacao": "02736",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 19",
      "cadastroPrefeitura": "13229",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2150",
      "codigoLocalizacao": "02566",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 190",
      "cadastroPrefeitura": "13402",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2321",
      "codigoLocalizacao": "02737",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 191",
      "cadastroPrefeitura": "13403",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2322",
      "codigoLocalizacao": "02738",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 192",
      "cadastroPrefeitura": "13404",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2323",
      "codigoLocalizacao": "02739",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 193",
      "cadastroPrefeitura": "13405",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2324",
      "codigoLocalizacao": "02740",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 194",
      "cadastroPrefeitura": "13406",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2325",
      "codigoLocalizacao": "02741",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 195",
      "cadastroPrefeitura": "13407",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2326",
      "codigoLocalizacao": "02742",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 196",
      "cadastroPrefeitura": "13408",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2327",
      "codigoLocalizacao": "02743",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 197",
      "cadastroPrefeitura": "13409",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2328",
      "codigoLocalizacao": "02744",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 198",
      "cadastroPrefeitura": "13410",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2329",
      "codigoLocalizacao": "02745",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 199",
      "cadastroPrefeitura": "13411",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2330",
      "codigoLocalizacao": "02746",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 2",
      "cadastroPrefeitura": "13212",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2133",
      "codigoLocalizacao": "02549",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 20",
      "cadastroPrefeitura": "13230",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2151",
      "codigoLocalizacao": "02567",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 200",
      "cadastroPrefeitura": "13412",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2331",
      "codigoLocalizacao": "02747",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 201",
      "cadastroPrefeitura": "13413",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2332",
      "codigoLocalizacao": "02748",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 202",
      "cadastroPrefeitura": "13414",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2333",
      "codigoLocalizacao": "02749",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 203",
      "cadastroPrefeitura": "13415",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2334",
      "codigoLocalizacao": "02750",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 204",
      "cadastroPrefeitura": "13416",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2335",
      "codigoLocalizacao": "02751",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 205",
      "cadastroPrefeitura": "13417",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2336",
      "codigoLocalizacao": "02752",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 206",
      "cadastroPrefeitura": "13418",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2337",
      "codigoLocalizacao": "02753",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 207",
      "cadastroPrefeitura": "13419",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2338",
      "codigoLocalizacao": "02754",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 208",
      "cadastroPrefeitura": "13420",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2339",
      "codigoLocalizacao": "02755",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 209",
      "cadastroPrefeitura": "13421",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2340",
      "codigoLocalizacao": "02756",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 21",
      "cadastroPrefeitura": "13231",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2152",
      "codigoLocalizacao": "02568",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 210",
      "cadastroPrefeitura": "13422",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2341",
      "codigoLocalizacao": "02757",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 211",
      "cadastroPrefeitura": "13423",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2342",
      "codigoLocalizacao": "02758",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 212",
      "cadastroPrefeitura": "13424",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2343",
      "codigoLocalizacao": "02759",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 213",
      "cadastroPrefeitura": "13425",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2344",
      "codigoLocalizacao": "02760",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 214",
      "cadastroPrefeitura": "13426",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2345",
      "codigoLocalizacao": "02761",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 215",
      "cadastroPrefeitura": "13427",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2346",
      "codigoLocalizacao": "02762",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 216",
      "cadastroPrefeitura": "13428",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2347",
      "codigoLocalizacao": "02763",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 217",
      "cadastroPrefeitura": "13429",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2348",
      "codigoLocalizacao": "02764",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 218",
      "cadastroPrefeitura": "13430",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2349",
      "codigoLocalizacao": "02765",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 219",
      "cadastroPrefeitura": "13431",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2350",
      "codigoLocalizacao": "02766",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 22",
      "cadastroPrefeitura": "13232",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2153",
      "codigoLocalizacao": "02569",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 220",
      "cadastroPrefeitura": "13432",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2351",
      "codigoLocalizacao": "02767",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 221",
      "cadastroPrefeitura": "13433",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2352",
      "codigoLocalizacao": "02768",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 222",
      "cadastroPrefeitura": "13434",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2353",
      "codigoLocalizacao": "02769",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 223",
      "cadastroPrefeitura": "13435",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2354",
      "codigoLocalizacao": "02770",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 224",
      "cadastroPrefeitura": "13436",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2355",
      "codigoLocalizacao": "02771",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 225",
      "cadastroPrefeitura": "13437",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2356",
      "codigoLocalizacao": "02772",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 226",
      "cadastroPrefeitura": "13438",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2357",
      "codigoLocalizacao": "02773",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 227",
      "cadastroPrefeitura": "13439",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2358",
      "codigoLocalizacao": "02774",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 228",
      "cadastroPrefeitura": "13440",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2359",
      "codigoLocalizacao": "02775",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 229",
      "cadastroPrefeitura": "13441",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2360",
      "codigoLocalizacao": "02776",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 23",
      "cadastroPrefeitura": "13233",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2154",
      "codigoLocalizacao": "02570",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 230",
      "cadastroPrefeitura": "13442",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2361",
      "codigoLocalizacao": "02777",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 231",
      "cadastroPrefeitura": "13443",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2362",
      "codigoLocalizacao": "02778",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 232",
      "cadastroPrefeitura": "13444",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2363",
      "codigoLocalizacao": "02779",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 233",
      "cadastroPrefeitura": "13445",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2364",
      "codigoLocalizacao": "02780",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 234",
      "cadastroPrefeitura": "13446",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2365",
      "codigoLocalizacao": "02781",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 235",
      "cadastroPrefeitura": "13447",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2366",
      "codigoLocalizacao": "02782",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 236",
      "cadastroPrefeitura": "13448",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2367",
      "codigoLocalizacao": "02783",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 237",
      "cadastroPrefeitura": "13449",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2368",
      "codigoLocalizacao": "02784",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 238",
      "cadastroPrefeitura": "13450",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2369",
      "codigoLocalizacao": "02785",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 239",
      "cadastroPrefeitura": "13451",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2370",
      "codigoLocalizacao": "02786",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 24",
      "cadastroPrefeitura": "13234",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2155",
      "codigoLocalizacao": "02571",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 240",
      "cadastroPrefeitura": "13452",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2371",
      "codigoLocalizacao": "02787",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 241",
      "cadastroPrefeitura": "13453",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2372",
      "codigoLocalizacao": "02788",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 242",
      "cadastroPrefeitura": "13454",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2373",
      "codigoLocalizacao": "02789",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 243",
      "cadastroPrefeitura": "13455",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2374",
      "codigoLocalizacao": "02790",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 244",
      "cadastroPrefeitura": "13456",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2375",
      "codigoLocalizacao": "02791",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 245",
      "cadastroPrefeitura": "13457",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2376",
      "codigoLocalizacao": "02792",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 246",
      "cadastroPrefeitura": "13458",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2377",
      "codigoLocalizacao": "02793",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 247",
      "cadastroPrefeitura": "13459",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2378",
      "codigoLocalizacao": "02794",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 248",
      "cadastroPrefeitura": "13460",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2379",
      "codigoLocalizacao": "02795",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 249",
      "cadastroPrefeitura": "13461",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2380",
      "codigoLocalizacao": "02796",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 25",
      "cadastroPrefeitura": "13235",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2156",
      "codigoLocalizacao": "02572",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 250",
      "cadastroPrefeitura": "13462",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2381",
      "codigoLocalizacao": "02797",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 251",
      "cadastroPrefeitura": "13463",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2382",
      "codigoLocalizacao": "02798",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 252",
      "cadastroPrefeitura": "13464",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2383",
      "codigoLocalizacao": "02799",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 253",
      "cadastroPrefeitura": "13465",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2384",
      "codigoLocalizacao": "02800",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 254",
      "cadastroPrefeitura": "13466",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2385",
      "codigoLocalizacao": "02801",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 255",
      "cadastroPrefeitura": "13467",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2386",
      "codigoLocalizacao": "02802",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 256",
      "cadastroPrefeitura": "13468",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2387",
      "codigoLocalizacao": "02803",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 257",
      "cadastroPrefeitura": "13469",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2388",
      "codigoLocalizacao": "02804",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 258",
      "cadastroPrefeitura": "13470",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2389",
      "codigoLocalizacao": "02805",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 259",
      "cadastroPrefeitura": "13471",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2390",
      "codigoLocalizacao": "02806",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 26",
      "cadastroPrefeitura": "13236",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2157",
      "codigoLocalizacao": "02573",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 260",
      "cadastroPrefeitura": "13472",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2391",
      "codigoLocalizacao": "02807",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 261",
      "cadastroPrefeitura": "13473",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2392",
      "codigoLocalizacao": "02808",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 262",
      "cadastroPrefeitura": "13474",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2393",
      "codigoLocalizacao": "02809",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 263",
      "cadastroPrefeitura": "13475",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2394",
      "codigoLocalizacao": "02810",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 264",
      "cadastroPrefeitura": "13476",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2395",
      "codigoLocalizacao": "02811",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 265",
      "cadastroPrefeitura": "13477",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2396",
      "codigoLocalizacao": "02812",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 266",
      "cadastroPrefeitura": "13478",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2397",
      "codigoLocalizacao": "02813",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 267",
      "cadastroPrefeitura": "13479",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2398",
      "codigoLocalizacao": "02814",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 268",
      "cadastroPrefeitura": "13480",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2399",
      "codigoLocalizacao": "02815",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 269",
      "cadastroPrefeitura": "13481",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2400",
      "codigoLocalizacao": "02816",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 27",
      "cadastroPrefeitura": "13237",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2158",
      "codigoLocalizacao": "02574",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 270",
      "cadastroPrefeitura": "13482",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2401",
      "codigoLocalizacao": "02817",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 271",
      "cadastroPrefeitura": "13483",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2402",
      "codigoLocalizacao": "02818",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 272",
      "cadastroPrefeitura": "13484",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2403",
      "codigoLocalizacao": "02819",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 273",
      "cadastroPrefeitura": "13485",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2404",
      "codigoLocalizacao": "02820",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 274",
      "cadastroPrefeitura": "13486",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2405",
      "codigoLocalizacao": "02821",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 275",
      "cadastroPrefeitura": "13487",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2406",
      "codigoLocalizacao": "02822",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 276",
      "cadastroPrefeitura": "13488",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2407",
      "codigoLocalizacao": "02823",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 277",
      "cadastroPrefeitura": "13489",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2408",
      "codigoLocalizacao": "02824",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 278",
      "cadastroPrefeitura": "13490",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2409",
      "codigoLocalizacao": "02825",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 279",
      "cadastroPrefeitura": "13491",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2410",
      "codigoLocalizacao": "02826",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 28",
      "cadastroPrefeitura": "13238",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2159",
      "codigoLocalizacao": "02575",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 280",
      "cadastroPrefeitura": "13492",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2411",
      "codigoLocalizacao": "02827",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 281",
      "cadastroPrefeitura": "13493",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2412",
      "codigoLocalizacao": "02828",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 282",
      "cadastroPrefeitura": "13494",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2413",
      "codigoLocalizacao": "02829",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 283",
      "cadastroPrefeitura": "13495",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2414",
      "codigoLocalizacao": "02830",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 284",
      "cadastroPrefeitura": "17005",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2415",
      "codigoLocalizacao": "02831",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 285",
      "cadastroPrefeitura": "17006",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2416",
      "codigoLocalizacao": "02832",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 286",
      "cadastroPrefeitura": "17007",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2417",
      "codigoLocalizacao": "02833",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 29",
      "cadastroPrefeitura": "13239",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2160",
      "codigoLocalizacao": "02576",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 3",
      "cadastroPrefeitura": "13213",
      "matricula": "14372",
      "codigoProcesso": "IPTU-2500-2134",
      "codigoLocalizacao": "02550",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 30",
      "cadastroPrefeitura": "13240",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2161",
      "codigoLocalizacao": "02577",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 31",
      "cadastroPrefeitura": "13241",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2162",
      "codigoLocalizacao": "02578",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 32",
      "cadastroPrefeitura": "13242",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2163",
      "codigoLocalizacao": "02579",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 33",
      "cadastroPrefeitura": "13243",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2164",
      "codigoLocalizacao": "02580",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 34",
      "cadastroPrefeitura": "13244",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2165",
      "codigoLocalizacao": "02581",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 35",
      "cadastroPrefeitura": "13245",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2166",
      "codigoLocalizacao": "02582",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 36",
      "cadastroPrefeitura": "13246",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2167",
      "codigoLocalizacao": "02583",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 37",
      "cadastroPrefeitura": "13247",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2168",
      "codigoLocalizacao": "02584",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 38",
      "cadastroPrefeitura": "13248",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2169",
      "codigoLocalizacao": "02585",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 39",
      "cadastroPrefeitura": "13249",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2170",
      "codigoLocalizacao": "02586",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 4",
      "cadastroPrefeitura": "13214",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2135",
      "codigoLocalizacao": "02551",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 40",
      "cadastroPrefeitura": "13250",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2171",
      "codigoLocalizacao": "02587",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 41",
      "cadastroPrefeitura": "13251",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2172",
      "codigoLocalizacao": "02588",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 42",
      "cadastroPrefeitura": "13252",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2173",
      "codigoLocalizacao": "02589",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 43",
      "cadastroPrefeitura": "13253",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2174",
      "codigoLocalizacao": "02590",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 44",
      "cadastroPrefeitura": "13254",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2175",
      "codigoLocalizacao": "02591",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 45",
      "cadastroPrefeitura": "13255",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2176",
      "codigoLocalizacao": "02592",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 46",
      "cadastroPrefeitura": "13256",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2177",
      "codigoLocalizacao": "02593",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 47",
      "cadastroPrefeitura": "13257",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2178",
      "codigoLocalizacao": "02594",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 48",
      "cadastroPrefeitura": "13258",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2179",
      "codigoLocalizacao": "02595",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 49",
      "cadastroPrefeitura": "13259",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2180",
      "codigoLocalizacao": "02596",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 5",
      "cadastroPrefeitura": "13215",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2136",
      "codigoLocalizacao": "02552",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 50",
      "cadastroPrefeitura": "13260",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2181",
      "codigoLocalizacao": "02597",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 51",
      "cadastroPrefeitura": "13261",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2182",
      "codigoLocalizacao": "02598",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 52",
      "cadastroPrefeitura": "13262",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2183",
      "codigoLocalizacao": "02599",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 53",
      "cadastroPrefeitura": "13263",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2184",
      "codigoLocalizacao": "02600",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 54",
      "cadastroPrefeitura": "13264",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2185",
      "codigoLocalizacao": "02601",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 55",
      "cadastroPrefeitura": "13265",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2186",
      "codigoLocalizacao": "02602",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 56",
      "cadastroPrefeitura": "13266",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2187",
      "codigoLocalizacao": "02603",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 57",
      "cadastroPrefeitura": "13267",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2188",
      "codigoLocalizacao": "02604",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 58",
      "cadastroPrefeitura": "13268",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2189",
      "codigoLocalizacao": "02605",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 59",
      "cadastroPrefeitura": "13269",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2190",
      "codigoLocalizacao": "02606",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 6",
      "cadastroPrefeitura": "13216",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2137",
      "codigoLocalizacao": "02553",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 60",
      "cadastroPrefeitura": "13270",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2191",
      "codigoLocalizacao": "02607",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 61",
      "cadastroPrefeitura": "13271",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2192",
      "codigoLocalizacao": "02608",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 62",
      "cadastroPrefeitura": "13272",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2193",
      "codigoLocalizacao": "02609",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 63",
      "cadastroPrefeitura": "13273",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2194",
      "codigoLocalizacao": "02610",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 64",
      "cadastroPrefeitura": "13274",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2195",
      "codigoLocalizacao": "02611",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 65",
      "cadastroPrefeitura": "13275",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2196",
      "codigoLocalizacao": "02612",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 66",
      "cadastroPrefeitura": "13277",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2197",
      "codigoLocalizacao": "02613",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 67",
      "cadastroPrefeitura": "13278",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2198",
      "codigoLocalizacao": "02614",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 68",
      "cadastroPrefeitura": "13279",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2199",
      "codigoLocalizacao": "02615",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 69",
      "cadastroPrefeitura": "13280",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2200",
      "codigoLocalizacao": "02616",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 7",
      "cadastroPrefeitura": "13217",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2138",
      "codigoLocalizacao": "02554",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 70",
      "cadastroPrefeitura": "13281",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2201",
      "codigoLocalizacao": "02617",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 71",
      "cadastroPrefeitura": "13282",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2202",
      "codigoLocalizacao": "02618",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 72",
      "cadastroPrefeitura": "13283",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2203",
      "codigoLocalizacao": "02619",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 73",
      "cadastroPrefeitura": "13284",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2204",
      "codigoLocalizacao": "02620",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 74",
      "cadastroPrefeitura": "13285",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2205",
      "codigoLocalizacao": "02621",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 75",
      "cadastroPrefeitura": "13286",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2206",
      "codigoLocalizacao": "02622",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 76",
      "cadastroPrefeitura": "13287",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2207",
      "codigoLocalizacao": "02623",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 77",
      "cadastroPrefeitura": "13288",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2208",
      "codigoLocalizacao": "02624",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 78",
      "cadastroPrefeitura": "13289",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2209",
      "codigoLocalizacao": "02625",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 79",
      "cadastroPrefeitura": "13290",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2210",
      "codigoLocalizacao": "02626",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 8",
      "cadastroPrefeitura": "13218",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2139",
      "codigoLocalizacao": "02555",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 80",
      "cadastroPrefeitura": "13291",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2211",
      "codigoLocalizacao": "02627",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 81",
      "cadastroPrefeitura": "13292",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2212",
      "codigoLocalizacao": "02628",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 82",
      "cadastroPrefeitura": "13293",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2213",
      "codigoLocalizacao": "02629",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 83",
      "cadastroPrefeitura": "13294",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2214",
      "codigoLocalizacao": "02630",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 84",
      "cadastroPrefeitura": "13295",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2215",
      "codigoLocalizacao": "02631",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 85",
      "cadastroPrefeitura": "13296",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2216",
      "codigoLocalizacao": "02632",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 86",
      "cadastroPrefeitura": "13297",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2217",
      "codigoLocalizacao": "02633",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 87",
      "cadastroPrefeitura": "13298",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2218",
      "codigoLocalizacao": "02634",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 88",
      "cadastroPrefeitura": "13299",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2219",
      "codigoLocalizacao": "02635",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 89",
      "cadastroPrefeitura": "13300",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2220",
      "codigoLocalizacao": "02636",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 9",
      "cadastroPrefeitura": "13219",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2140",
      "codigoLocalizacao": "02556",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 90",
      "cadastroPrefeitura": "13301",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2221",
      "codigoLocalizacao": "02637",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 91",
      "cadastroPrefeitura": "13302",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2222",
      "codigoLocalizacao": "02638",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 92",
      "cadastroPrefeitura": "13303",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2223",
      "codigoLocalizacao": "02639",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 93",
      "cadastroPrefeitura": "13304",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2224",
      "codigoLocalizacao": "02640",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 94",
      "cadastroPrefeitura": "13305",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2225",
      "codigoLocalizacao": "02641",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 95",
      "cadastroPrefeitura": "13306",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2226",
      "codigoLocalizacao": "02642",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 96",
      "cadastroPrefeitura": "13307",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2227",
      "codigoLocalizacao": "02643",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 97",
      "cadastroPrefeitura": "13308",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2228",
      "codigoLocalizacao": "02644",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 98",
      "cadastroPrefeitura": "13309",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2229",
      "codigoLocalizacao": "02645",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "NOVA MUTUM - PROHAB - CONDOMÍNIO NOVO HORIZONTE ll - 99",
      "cadastroPrefeitura": "13310",
      "matricula": "14376",
      "codigoProcesso": "IPTU-2500-2230",
      "codigoLocalizacao": "02646",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "879270853 - HABITACAO - NVM",
      "destinacao": "PRÓPRIO"
    }
  ],
  "nova-ponte-mg": [
    {
      "nomeImovel": "GRÃOS NOVA PONTE",
      "cadastroPrefeitura": "4246",
      "matricula": "15566",
      "codigoProcesso": "IPTU-2500-0150",
      "codigoLocalizacao": "02887",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "428179371 - COMPRA DE COMMODITIES - NPE",
      "destinacao": "LOCADO"
    }
  ],
  "paranagua-pr": [
    {
      "nomeImovel": "ADMINISTRATIVO PARANAGUÁ NOVO",
      "cadastroPrefeitura": "241156",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2589",
      "codigoLocalizacao": "03302",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "5173 - PR Ports Coord. - BRF",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARANAGUÁ NOVO",
      "cadastroPrefeitura": "241067",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2588",
      "codigoLocalizacao": "03302",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "5173 - PR Ports Coord. - BRF",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARANAGUÁ NOVO",
      "cadastroPrefeitura": "241245",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2590",
      "codigoLocalizacao": "03302",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "5173 - PR Ports Coord. - BRF",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO PARANAGUÁ",
      "cadastroPrefeitura": "57921",
      "matricula": "53877",
      "codigoProcesso": "IPTU-2500-0055",
      "codigoLocalizacao": "02852",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "102440130 - Operacao Logistica CD - FILIAL VENDAS PNG",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "PARANAGUÁ - INDÚSTRIA",
      "cadastroPrefeitura": "57846",
      "matricula": "54812",
      "codigoProcesso": "IPTU-2500-1675",
      "codigoLocalizacao": "00170",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "364280026 - GER. UNIDADE - PNG",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "PARANAGUÁ/PR COLÔNIA SANTA RITA",
      "cadastroPrefeitura": "255009",
      "matricula": "62190",
      "codigoProcesso": "IPTU-2500-1806",
      "codigoLocalizacao": "03123",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "364280026 - GER. UNIDADE - PNG",
      "destinacao": "VENDIDO"
    }
  ],
  "passo-fundo-rs": [
    {
      "nomeImovel": "PASSO FUNDO - TERRENO",
      "cadastroPrefeitura": "56205",
      "matricula": "18850",
      "codigoProcesso": "IPTU-2500-1676",
      "codigoLocalizacao": "00172",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "8707 - DESMOBILIZAÇÃO TCD / OUTROS",
      "destinacao": "PRÓPRIO"
    }
  ],
  "pato-branco-pr": [
    {
      "nomeImovel": "GRÃOS PATO BRANCO",
      "cadastroPrefeitura": "550634000",
      "matricula": "20104",
      "codigoProcesso": "IPTU-2500-0151",
      "codigoLocalizacao": "02888",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "2332 - COMPRA DE COMMODITIES - PTO P.PEDRA",
      "destinacao": "LOCADO"
    }
  ],
  "ponta-grossa-pr": [
    {
      "nomeImovel": "PONTA GROSSA - INDÚSTRIA",
      "cadastroPrefeitura": "57047",
      "matricula": "74663",
      "codigoProcesso": "IPTU-2500-1677",
      "codigoLocalizacao": "00174",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "375280022 - GER. UNIDADE - PTG",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "PONTA GROSSA - INDÚSTRIA",
      "cadastroPrefeitura": "191709",
      "matricula": "74664",
      "codigoProcesso": "IPTU-2500-1678",
      "codigoLocalizacao": "00174",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "375280022 - GER. UNIDADE - PTG",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "PONTA GROSSA/PR",
      "cadastroPrefeitura": "56842",
      "matricula": "1772",
      "codigoProcesso": "IPTU-2500-1807",
      "codigoLocalizacao": "03132",
      "situacao": "Encerrado",
      "centroCusto": "375280022 - GER. UNIDADE - PTG",
      "destinacao": "VENDIDO"
    }
  ],
  "porto-alegre-rs": [
    {
      "nomeImovel": "PORTO ALEGRE - BECO DO CEGO",
      "cadastroPrefeitura": "1332538",
      "matricula": "1856",
      "codigoProcesso": "IPTU-2500-1679",
      "codigoLocalizacao": "00176",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25386557 - PROJ. VENDA DE ATIVOS",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "PORTO ALEGRE - BECO DO CEGO",
      "cadastroPrefeitura": "1332511",
      "matricula": "1856",
      "codigoProcesso": "IPTU-2500-2442",
      "codigoLocalizacao": "00176",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25386557 - PROJ. VENDA DE ATIVOS",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "PORTO ALEGRE - LAMI",
      "cadastroPrefeitura": "5801834",
      "matricula": "3994",
      "codigoProcesso": "IPTU-2500-1680",
      "codigoLocalizacao": "00178",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3761 - PROD. PREMIX - LAM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "PORTO ALEGRE - LAMI",
      "cadastroPrefeitura": "8954798",
      "matricula": "3994",
      "codigoProcesso": "IPTU-2500-1681",
      "codigoLocalizacao": "00178",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "3761 - PROD. PREMIX - LAM",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "PRÉDIO AVIPAL CONSTRUTORA E INCORPORADORA - PORTO ALEGRE/RS",
      "cadastroPrefeitura": "",
      "matricula": "121695",
      "codigoProcesso": "IPTU-2500-2600",
      "codigoLocalizacao": "03147",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "8707 - DESMOBILIZAÇÃO TCD / OUTROS",
      "destinacao": "VENDIDO"
    }
  ],
  "quilombo-sc": [
    {
      "nomeImovel": "QUILOMBO - TERRENO",
      "cadastroPrefeitura": "748",
      "matricula": "3211",
      "codigoProcesso": "IPTU-2500-1682",
      "codigoLocalizacao": "00182",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "8570 - GESTAO DE CONTROLADORIA",
      "destinacao": "PRÓPRIO"
    }
  ],
  "recife-pe": [
    {
      "nomeImovel": "FILIAL DE VENDAS RECIFE",
      "cadastroPrefeitura": "7278462",
      "matricula": "49221",
      "codigoProcesso": "IPTU-2500-0096",
      "codigoLocalizacao": "02878",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25489690 - Diretoria Regional NE",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "FILIAL DE VENDAS RECIFE",
      "cadastroPrefeitura": "7278551",
      "matricula": "49221",
      "codigoProcesso": "IPTU-2500-0097",
      "codigoLocalizacao": "02878",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25489690 - Diretoria Regional NE",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "FILIAL DE VENDAS RECIFE",
      "cadastroPrefeitura": "7278470",
      "matricula": "49221",
      "codigoProcesso": "IPTU-2500-0098",
      "codigoLocalizacao": "02878",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25489690 - Diretoria Regional NE",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "FILIAL DE VENDAS RECIFE",
      "cadastroPrefeitura": "7278489",
      "matricula": "49221",
      "codigoProcesso": "IPTU-2500-0099",
      "codigoLocalizacao": "02878",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25489690 - Diretoria Regional NE",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "FILIAL DE VENDAS RECIFE",
      "cadastroPrefeitura": "7278497",
      "matricula": "49221",
      "codigoProcesso": "IPTU-2500-0100",
      "codigoLocalizacao": "02878",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25489690 - Diretoria Regional NE",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "FILIAL DE VENDAS RECIFE",
      "cadastroPrefeitura": "7278500",
      "matricula": "49221",
      "codigoProcesso": "IPTU-2500-0101",
      "codigoLocalizacao": "02878",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25489690 - Diretoria Regional NE",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "FILIAL DE VENDAS RECIFE",
      "cadastroPrefeitura": "7278519",
      "matricula": "49221",
      "codigoProcesso": "IPTU-2500-0102",
      "codigoLocalizacao": "02878",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25489690 - Diretoria Regional NE",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "FILIAL DE VENDAS RECIFE",
      "cadastroPrefeitura": "7278527",
      "matricula": "49221",
      "codigoProcesso": "IPTU-2500-0103",
      "codigoLocalizacao": "02878",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25489690 - Diretoria Regional NE",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "FILIAL DE VENDAS RECIFE",
      "cadastroPrefeitura": "7278535",
      "matricula": "49221",
      "codigoProcesso": "IPTU-2500-0104",
      "codigoLocalizacao": "02878",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25489690 - Diretoria Regional NE",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "FILIAL DE VENDAS RECIFE",
      "cadastroPrefeitura": "7278543",
      "matricula": "49221",
      "codigoProcesso": "IPTU-2500-0105",
      "codigoLocalizacao": "02878",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "25489690 - Diretoria Regional NE",
      "destinacao": "LOCADO"
    }
  ],
  "ribeirao-das-neves-mg": [
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO RIBEIRÃO DAS NEVES",
      "cadastroPrefeitura": "87816",
      "matricula": "24293",
      "codigoProcesso": "IPTU-2500-0056",
      "codigoLocalizacao": "02853",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "1626482567 - OPERACAO LOGISTICA CD - BHZ",
      "destinacao": "LOCADO"
    }
  ],
  "rio-claro-sp": [
    {
      "nomeImovel": "RIO CLARO - INCUBATÓRIO",
      "cadastroPrefeitura": "73461",
      "matricula": "4240",
      "codigoProcesso": "IPTU-2500-1683",
      "codigoLocalizacao": "00184",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2203 - AGRO. INCUBATORIO - RCO",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RIO CLARO - INCUBATÓRIO",
      "cadastroPrefeitura": "73462",
      "matricula": "4240",
      "codigoProcesso": "IPTU-2500-1684",
      "codigoLocalizacao": "00184",
      "situacao": "Encerrado",
      "centroCusto": "2201 - SERVICOS APOIO - RCO",
      "destinacao": "PRÓPRIO"
    }
  ],
  "rio-de-janeiro-rj": [
    {
      "nomeImovel": "FILIAL DE VENDAS JACAREPAGUA",
      "cadastroPrefeitura": "3.269.478-8",
      "matricula": "425343",
      "codigoProcesso": "IPTU-2500-0095",
      "codigoLocalizacao": "02876",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1031467111 - GPPF - RJ",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RIO DE JANEIRO - BOLSA DE GÊNEROS - 1",
      "cadastroPrefeitura": "1.915.011-9",
      "matricula": "146386",
      "codigoProcesso": "IPTU-2500-1685",
      "codigoLocalizacao": "00186",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1031467111 - GPPF - RJ",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RIO DE JANEIRO - BOLSA DE GÊNEROS - 2",
      "cadastroPrefeitura": "1.915.093-7",
      "matricula": "146488",
      "codigoProcesso": "IPTU-2500-1686",
      "codigoLocalizacao": "00187",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1031467111 - GPPF - RJ",
      "destinacao": "PRÓPRIO"
    }
  ],
  "rio-verde-go": [
    {
      "nomeImovel": "RESIDENCIAL INTERLAGOS",
      "cadastroPrefeitura": "53343",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2591",
      "codigoLocalizacao": "03306",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1504 - GER. UNIDADE - RVE",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "RIO VERDE - INDÚSTRIA",
      "cadastroPrefeitura": "48407",
      "matricula": "68834",
      "codigoProcesso": "IPTU-2500-1687",
      "codigoLocalizacao": "00191",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1504 - GER. UNIDADE - RVE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "RIO VERDE/GO JARDIM MONDALE (PRÓPRIO)",
      "cadastroPrefeitura": "7110",
      "matricula": "",
      "codigoProcesso": "IPTU-2500-2566",
      "codigoLocalizacao": "03169",
      "situacao": "Encerrado",
      "centroCusto": "",
      "destinacao": "VENDIDO"
    }
  ],
  "salvador-ba": [
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO SALVADOR",
      "cadastroPrefeitura": "637.150-7",
      "matricula": "449483",
      "codigoProcesso": "IPTU-2500-0057",
      "codigoLocalizacao": "02854",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "5742 - APOIO ADM - CD SVD",
      "destinacao": "LOCADO"
    }
  ],
  "sao-bernardo-do-campo-sp": [
    {
      "nomeImovel": "MERCATO SADIA PRESTES MAIA",
      "cadastroPrefeitura": "",
      "matricula": "169609",
      "codigoProcesso": "IPTU-2500-1660",
      "codigoLocalizacao": "02897",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1705444210 - MERCATO PRESTES MAIA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "MERCATO SADIA PRESTES MAIA",
      "cadastroPrefeitura": "",
      "matricula": "169610",
      "codigoProcesso": "IPTU-2500-2443",
      "codigoLocalizacao": "02897",
      "situacao": "Encerrado",
      "centroCusto": "1705444210 - MERCATO PRESTES MAIA",
      "destinacao": "LOCADO"
    }
  ],
  "sao-caetano-do-sul-sp": [
    {
      "nomeImovel": "MERCATO SADIA GOIÁS",
      "cadastroPrefeitura": "03.005.0006",
      "matricula": "6618",
      "codigoProcesso": "IPTU-2500-1656",
      "codigoLocalizacao": "02892",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1699440681 - MERCATO GOIAS",
      "destinacao": "LOCADO"
    }
  ],
  "sao-jose-dos-campos-sp": [
    {
      "nomeImovel": "TSP SÃO JOSÉ DOS CAMPOS",
      "cadastroPrefeitura": "",
      "matricula": "122994",
      "codigoProcesso": "IPTU-2500-1688",
      "codigoLocalizacao": "02903",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1610483003 - ADM. LOGISTICA TSP SJ CAMPOS - SJC",
      "destinacao": "PRÓPRIO"
    }
  ],
  "sao-jose-dos-pinhais-pr": [
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO SÃO JOSÉ DOS PINHAIS - PET",
      "cadastroPrefeitura": "",
      "matricula": "63047",
      "codigoProcesso": "IPTU-4144-0014",
      "codigoLocalizacao": "03362",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6413435260 - Expedicao - SSP",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO SÃO JOSÉ DOS PINHAIS",
      "cadastroPrefeitura": "",
      "matricula": "67299",
      "codigoProcesso": "IPTU-2500-2594",
      "codigoLocalizacao": "02855",
      "situacao": "Encerrado",
      "centroCusto": "6413435260 - Expedicao - SSP",
      "destinacao": "LOCADO"
    }
  ],
  "sao-paulo-sp": [
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0913-7",
      "matricula": "449486",
      "codigoProcesso": "IPTU-2500-2592",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0897-1",
      "matricula": "449470",
      "codigoProcesso": "IPTU-2500-0002",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0901-3",
      "matricula": "449474",
      "codigoProcesso": "IPTU-2500-0006",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0905-6",
      "matricula": "449478",
      "codigoProcesso": "IPTU-2500-0010",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0909-9",
      "matricula": "449482",
      "codigoProcesso": "IPTU-2500-0014",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0907-2",
      "matricula": "449480",
      "codigoProcesso": "IPTU-2500-0012",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0903-1",
      "matricula": "449476",
      "codigoProcesso": "IPTU-2500-0008",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0899-8",
      "matricula": "449472",
      "codigoProcesso": "IPTU-2500-0004",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0900-5",
      "matricula": "449473",
      "codigoProcesso": "IPTU-2500-0005",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0904-8",
      "matricula": "449477",
      "codigoProcesso": "IPTU-2500-0009",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0908-0",
      "matricula": "449481",
      "codigoProcesso": "IPTU-2500-0013",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0914-5",
      "matricula": "449487",
      "codigoProcesso": "IPTU-2500-2593",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0906-4",
      "matricula": "449479",
      "codigoProcesso": "IPTU-2500-0011",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0910-2",
      "matricula": "449483",
      "codigoProcesso": "IPTU-2500-0015",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0902-1",
      "matricula": "449475",
      "codigoProcesso": "IPTU-2500-0007",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "ADMINISTRATIVO PARQUE DA CIDADE",
      "cadastroPrefeitura": "085.591.0898-1",
      "matricula": "449471",
      "codigoProcesso": "IPTU-2500-0003",
      "codigoLocalizacao": "02839",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1002321100 - FACILITIES HUNGRIA - SPO",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "MERCATO SADIA LEOPOLDINA",
      "cadastroPrefeitura": "097.039.0060-7",
      "matricula": "103031",
      "codigoProcesso": "IPTU-2500-1658",
      "codigoLocalizacao": "02894",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1689440680 - MERCATO BRF SP VILA LEOPOLDINA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "MERCATO SADIA PANAMBY",
      "cadastroPrefeitura": "170.014.0001-6",
      "matricula": "73616",
      "codigoProcesso": "IPTU-2500-1659",
      "codigoLocalizacao": "02895",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1698440680 - MERCATO PANAMBY",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "MERCATO SADIA WHITAKER",
      "cadastroPrefeitura": "045.323.0124-6",
      "matricula": "58185",
      "codigoProcesso": "IPTU-2500-1662",
      "codigoLocalizacao": "02900",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "1693440680 - MERCATO WHITAKER",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "MERCATO SADIA ACLIMAÇÃO",
      "cadastroPrefeitura": "033.074.0008-8",
      "matricula": "99946",
      "codigoProcesso": "IPTU-2500-2477",
      "codigoLocalizacao": "02891",
      "situacao": "Encerrado",
      "centroCusto": "1694440682 - MERCATO AVENIDA ACLIMAÇÃO",
      "destinacao": "LOCADO"
    }
  ],
  "serafina-correa-rs": [
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11411",
      "matricula": "9737",
      "codigoProcesso": "IPTU-2500-1741",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11387",
      "matricula": "9710",
      "codigoProcesso": "IPTU-2500-1715",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11357",
      "matricula": "9680",
      "codigoProcesso": "IPTU-2500-1691",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11386",
      "matricula": "9709",
      "codigoProcesso": "IPTU-2500-1714",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11406",
      "matricula": "9729",
      "codigoProcesso": "IPTU-2500-1736",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11405",
      "matricula": "9728",
      "codigoProcesso": "IPTU-2500-1734",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11366",
      "matricula": "9689",
      "codigoProcesso": "IPTU-2500-1692",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11404",
      "matricula": "9727",
      "codigoProcesso": "IPTU-2500-1733",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11367",
      "matricula": "9690",
      "codigoProcesso": "IPTU-2500-1693",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11403",
      "matricula": "9726",
      "codigoProcesso": "IPTU-2500-1732",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11368",
      "matricula": "9691",
      "codigoProcesso": "IPTU-2500-1694",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11385",
      "matricula": "9708",
      "codigoProcesso": "IPTU-2500-1712",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11384",
      "matricula": "9707",
      "codigoProcesso": "IPTU-2500-1711",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11402",
      "matricula": "9725",
      "codigoProcesso": "IPTU-2500-1731",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11369",
      "matricula": "9692",
      "codigoProcesso": "IPTU-2500-1695",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11410",
      "matricula": "9733",
      "codigoProcesso": "IPTU-2500-1740",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11401",
      "matricula": "9724",
      "codigoProcesso": "IPTU-2500-1730",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11370",
      "matricula": "9693",
      "codigoProcesso": "IPTU-2500-1696",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11383",
      "matricula": "9706",
      "codigoProcesso": "IPTU-2500-1710",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11379",
      "matricula": "9702",
      "codigoProcesso": "IPTU-2500-1706",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11380",
      "matricula": "9703",
      "codigoProcesso": "IPTU-2500-1707",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11381",
      "matricula": "9704",
      "codigoProcesso": "IPTU-2500-1708",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11382",
      "matricula": "9705",
      "codigoProcesso": "IPTU-2500-1709",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11378",
      "matricula": "9701",
      "codigoProcesso": "IPTU-2500-1705",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11365",
      "matricula": "9688",
      "codigoProcesso": "IPTU-2500-1745",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11364",
      "matricula": "9687",
      "codigoProcesso": "IPTU-2500-1744",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11362",
      "matricula": "9685",
      "codigoProcesso": "IPTU-2500-1742",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11363",
      "matricula": "9686",
      "codigoProcesso": "IPTU-2500-1743",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11394",
      "matricula": "9717",
      "codigoProcesso": "IPTU-2500-1722",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11395",
      "matricula": "9718",
      "codigoProcesso": "IPTU-2500-1723",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11396",
      "matricula": "9719",
      "codigoProcesso": "IPTU-2500-1725",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11397",
      "matricula": "9720",
      "codigoProcesso": "IPTU-2500-1726",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11398",
      "matricula": "9721",
      "codigoProcesso": "IPTU-2500-1727",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11399",
      "matricula": "9722",
      "codigoProcesso": "IPTU-2500-1728",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11400",
      "matricula": "9723",
      "codigoProcesso": "IPTU-2500-1729",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11371",
      "matricula": "9694",
      "codigoProcesso": "IPTU-2500-1697",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11377",
      "matricula": "9700",
      "codigoProcesso": "IPTU-2500-1704",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11376",
      "matricula": "9699",
      "codigoProcesso": "IPTU-2500-1703",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11372",
      "matricula": "9695",
      "codigoProcesso": "IPTU-2500-1698",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11373",
      "matricula": "9696",
      "codigoProcesso": "IPTU-2500-1699",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11374",
      "matricula": "9697",
      "codigoProcesso": "IPTU-2500-1700",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11375",
      "matricula": "9698",
      "codigoProcesso": "IPTU-2500-1701",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11361",
      "matricula": "9684",
      "codigoProcesso": "IPTU-2500-1735",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11407",
      "matricula": "9730",
      "codigoProcesso": "IPTU-2500-1737",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11408",
      "matricula": "9731",
      "codigoProcesso": "IPTU-2500-1738",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11409",
      "matricula": "9732",
      "codigoProcesso": "IPTU-2500-1739",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11360",
      "matricula": "9683",
      "codigoProcesso": "IPTU-2500-1724",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11388",
      "matricula": "9711",
      "codigoProcesso": "IPTU-2500-1716",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11389",
      "matricula": "9712",
      "codigoProcesso": "IPTU-2500-1717",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11390",
      "matricula": "9713",
      "codigoProcesso": "IPTU-2500-1718",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11391",
      "matricula": "9714",
      "codigoProcesso": "IPTU-2500-1719",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11392",
      "matricula": "9715",
      "codigoProcesso": "IPTU-2500-1720",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11393",
      "matricula": "9716",
      "codigoProcesso": "IPTU-2500-1721",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11359",
      "matricula": "9682",
      "codigoProcesso": "IPTU-2500-1713",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - COOHAL",
      "cadastroPrefeitura": "11358",
      "matricula": "9681",
      "codigoProcesso": "IPTU-2500-1702",
      "codigoLocalizacao": "00201",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - INDÚSTRIA",
      "cadastroPrefeitura": "9036",
      "matricula": "1522",
      "codigoProcesso": "IPTU-2500-1746",
      "codigoLocalizacao": "00256",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - MERCADO BRF",
      "cadastroPrefeitura": "1375",
      "matricula": "3704",
      "codigoProcesso": "IPTU-2500-1747",
      "codigoLocalizacao": "00257",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 1",
      "cadastroPrefeitura": "1376",
      "matricula": "94",
      "codigoProcesso": "IPTU-2500-1748",
      "codigoLocalizacao": "00258",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 10",
      "cadastroPrefeitura": "1377",
      "matricula": "13160",
      "codigoProcesso": "IPTU-2500-2597",
      "codigoLocalizacao": "00259",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 10",
      "cadastroPrefeitura": "2372",
      "matricula": "13160",
      "codigoProcesso": "IPTU-2500-2595",
      "codigoLocalizacao": "00259",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 10",
      "cadastroPrefeitura": "1378",
      "matricula": "13160",
      "codigoProcesso": "IPTU-2500-2598",
      "codigoLocalizacao": "00259",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 10",
      "cadastroPrefeitura": "4525",
      "matricula": "13160",
      "codigoProcesso": "IPTU-2500-2596",
      "codigoLocalizacao": "00259",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 10",
      "cadastroPrefeitura": "5562",
      "matricula": "1615",
      "codigoProcesso": "IPTU-2500-0069",
      "codigoLocalizacao": "00259",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 16",
      "cadastroPrefeitura": "4327",
      "matricula": "5530",
      "codigoProcesso": "IPTU-2500-1752",
      "codigoLocalizacao": "00265",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 2",
      "cadastroPrefeitura": "4328",
      "matricula": "5531",
      "codigoProcesso": "IPTU-2500-1753",
      "codigoLocalizacao": "00266",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 3",
      "cadastroPrefeitura": "4329",
      "matricula": "5532",
      "codigoProcesso": "IPTU-2500-1754",
      "codigoLocalizacao": "00267",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 4",
      "cadastroPrefeitura": "4330",
      "matricula": "5533",
      "codigoProcesso": "IPTU-2500-1755",
      "codigoLocalizacao": "00268",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 5",
      "cadastroPrefeitura": "4331",
      "matricula": "5534",
      "codigoProcesso": "IPTU-2500-1756",
      "codigoLocalizacao": "00269",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "SERAFINA CORRÊA - SEM USO - 6",
      "cadastroPrefeitura": "4332",
      "matricula": "5535",
      "codigoProcesso": "IPTU-2500-1757",
      "codigoLocalizacao": "00270",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "820 - ADM. PROD. - FRANGO - SEC",
      "destinacao": "PRÓPRIO"
    }
  ],
  "sorriso-mt": [
    {
      "nomeImovel": "SORRISO - FAZENDA 404",
      "cadastroPrefeitura": "",
      "matricula": "63787",
      "codigoProcesso": "IPTU-2500-1760",
      "codigoLocalizacao": "00275",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "744171504 - AGRO. INTEGRACAO FRANGO MATRIZ - LRV",
      "destinacao": "PRÓPRIO"
    }
  ],
  "tatui-sp": [
    {
      "nomeImovel": "TATUÍ - INDÚSTRIA - 1",
      "cadastroPrefeitura": "16157",
      "matricula": "76957",
      "codigoProcesso": "IPTU-2500-1766",
      "codigoLocalizacao": "00283",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "392280027 - GER. UNIDADE - TTI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TATUÍ - INDÚSTRIA - 1",
      "cadastroPrefeitura": "18144",
      "matricula": "53880",
      "codigoProcesso": "IPTU-2500-1763",
      "codigoLocalizacao": "00283",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "392280027 - GER. UNIDADE - TTI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TATUÍ - INDÚSTRIA - 1",
      "cadastroPrefeitura": "18184",
      "matricula": "53879",
      "codigoProcesso": "IPTU-2500-1762",
      "codigoLocalizacao": "00283",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "392280027 - GER. UNIDADE - TTI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TATUÍ - INDÚSTRIA - 1",
      "cadastroPrefeitura": "18142",
      "matricula": "53878",
      "codigoProcesso": "IPTU-2500-1761",
      "codigoLocalizacao": "00283",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "392280027 - GER. UNIDADE - TTI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TATUÍ - INDÚSTRIA - 1",
      "cadastroPrefeitura": "18146",
      "matricula": "53882",
      "codigoProcesso": "IPTU-2500-1764",
      "codigoLocalizacao": "00283",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "392280027 - GER. UNIDADE - TTI",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TATUÍ - INDÚSTRIA - 1",
      "cadastroPrefeitura": "49946",
      "matricula": "70813",
      "codigoProcesso": "IPTU-2500-1765",
      "codigoLocalizacao": "00283",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "392280027 - GER. UNIDADE - TTI",
      "destinacao": "PRÓPRIO"
    }
  ],
  "toledo-pr": [
    {
      "nomeImovel": "TOLEDO - ESTACIONAMENTO",
      "cadastroPrefeitura": "53938",
      "matricula": "8884",
      "codigoProcesso": "IPTU-2500-1767",
      "codigoLocalizacao": "00285",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "355280027 - GER. UNIDADE - TOL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOLEDO - GRÃOS VILA NOVA",
      "cadastroPrefeitura": "83543",
      "matricula": "43281",
      "codigoProcesso": "IPTU-2500-2607",
      "codigoLocalizacao": "00291",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "417279353 - COMPRA DE COMMODITIES - VLN",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOLEDO - INDÚSTRIA",
      "cadastroPrefeitura": "40759",
      "matricula": "44290",
      "codigoProcesso": "IPTU-2500-1768",
      "codigoLocalizacao": "00292",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "355280027 - GER. UNIDADE - TOL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOLEDO - MERCADO",
      "cadastroPrefeitura": "25772",
      "matricula": "6687",
      "codigoProcesso": "IPTU-2500-1769",
      "codigoLocalizacao": "00293",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "355280027 - GER. UNIDADE - TOL",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "TOLEDO - POUSO 5",
      "cadastroPrefeitura": "44993",
      "matricula": "53479",
      "codigoProcesso": "IPTU-2500-1770",
      "codigoLocalizacao": "00294",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "355280027 - GER. UNIDADE - TOL",
      "destinacao": "PRÓPRIO"
    }
  ],
  "uberlandia-mg": [
    {
      "nomeImovel": "GRÃOS UBERLÂNDIA",
      "cadastroPrefeitura": "286408",
      "matricula": "111862",
      "codigoProcesso": "IPTU-2500-0152",
      "codigoLocalizacao": "02889",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "426179374 - COMPRA DE COMMODITIES - UDI",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "UBERLÂNDIA - AVES",
      "cadastroPrefeitura": "30058",
      "matricula": "75357",
      "codigoProcesso": "IPTU-2500-1772",
      "codigoLocalizacao": "00295",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "376280026 - GER. UNIDADE - UBE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "UBERLÂNDIA - CAPTAÇÃO DE AGUA",
      "cadastroPrefeitura": "31057",
      "matricula": "76160",
      "codigoProcesso": "IPTU-2500-1773",
      "codigoLocalizacao": "00296",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "376280026 - GER. UNIDADE - UBE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "UBERLÂNDIA - INCUBATÓRIO DIAMANTE",
      "cadastroPrefeitura": "43079",
      "matricula": "15647",
      "codigoProcesso": "IPTU-2500-1774",
      "codigoLocalizacao": "00303",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "189173173 - AGRO. INCUBATORIO FRANGO - UBE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "UBERLÂNDIA - SUBESTAÇÃO",
      "cadastroPrefeitura": "37507",
      "matricula": "87008",
      "codigoProcesso": "IPTU-2500-1778",
      "codigoLocalizacao": "00306",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "376280026 - GER. UNIDADE - UBE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "UBERLÂNDIA - SUBESTAÇÃO",
      "cadastroPrefeitura": "38516",
      "matricula": "81268",
      "codigoProcesso": "IPTU-2500-1777",
      "codigoLocalizacao": "00306",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "376280026 - GER. UNIDADE - UBE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "UBERLÂNDIA - SUBESTAÇÃO",
      "cadastroPrefeitura": "309701",
      "matricula": "81267",
      "codigoProcesso": "IPTU-2500-1776",
      "codigoLocalizacao": "00306",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "376280026 - GER. UNIDADE - UBE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "UBERLÂNDIA - SUÍNOS",
      "cadastroPrefeitura": "38513",
      "matricula": "50610",
      "codigoProcesso": "IPTU-2500-1779",
      "codigoLocalizacao": "00307",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "376280026 - GER. UNIDADE - UBE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "UBERLÂNDIA - SUÍNOS",
      "cadastroPrefeitura": "38514",
      "matricula": "63892",
      "codigoProcesso": "IPTU-2500-1780",
      "codigoLocalizacao": "00307",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "376280026 - GER. UNIDADE - UBE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "UBERLÂNDIA - SUÍNOS",
      "cadastroPrefeitura": "37508",
      "matricula": "81487",
      "codigoProcesso": "IPTU-2500-1781",
      "codigoLocalizacao": "00307",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "376280026 - GER. UNIDADE - UBE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "UBERLÂNDIA/MG LOTE N° 25 DA QUADRA N° 10B",
      "cadastroPrefeitura": "2017",
      "matricula": "66653",
      "codigoProcesso": "IPTU-2500-1808",
      "codigoLocalizacao": "03231",
      "situacao": "Encerrado",
      "centroCusto": "376280026 - GER. UNIDADE - UBE",
      "destinacao": "VENDIDO"
    }
  ],
  "varzea-grande-mt": [
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21098",
      "matricula": "79543",
      "codigoProcesso": "IPTU-2500-2459",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21098",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2459",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21085",
      "matricula": "79543",
      "codigoProcesso": "IPTU-2500-2445",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21102",
      "matricula": "79543",
      "codigoProcesso": "IPTU-2500-2463",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21103",
      "matricula": "79543",
      "codigoProcesso": "IPTU-2500-2464",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21100",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2461",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21101",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2462",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21090",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2450",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21085",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2445",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21102",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2463",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21103",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2464",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21099",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2460",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21093",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2454",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21089",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2449",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21091",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2451",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "120594",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2452",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21092",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2453",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21086",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2446",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21087",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2447",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21088",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2448",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21097",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2458",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21096",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2457",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21095",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2456",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VARZEA GRANDE",
      "cadastroPrefeitura": "21094",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2455",
      "codigoLocalizacao": "02856",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "6167 - APOIO ADM - CD CBA",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "VÁRZEA GRANDE/MT FABRICA INDUSTRIALIZADOS",
      "cadastroPrefeitura": "35976",
      "matricula": "",
      "codigoProcesso": "IPTU-2500-2567",
      "codigoLocalizacao": "03248",
      "situacao": "Encerrado",
      "centroCusto": "",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "VÁRZEA GRANDE/MT FABRICA INDUSTRIALIZADOS",
      "cadastroPrefeitura": "630044",
      "matricula": "",
      "codigoProcesso": "IPTU-2500-2568",
      "codigoLocalizacao": "03248",
      "situacao": "Encerrado",
      "centroCusto": "",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "VÁRZEA GRANDE/MT FABRICA INDUSTRIALIZADOS",
      "cadastroPrefeitura": "630045",
      "matricula": "",
      "codigoProcesso": "IPTU-2500-2571",
      "codigoLocalizacao": "03248",
      "situacao": "Encerrado",
      "centroCusto": "",
      "destinacao": "VENDIDO"
    },
    {
      "nomeImovel": "VÁRZEA GRANDE/MT FABRICA INDUSTRIALIZADOS",
      "cadastroPrefeitura": "35977",
      "matricula": "",
      "codigoProcesso": "IPTU-2500-2572",
      "codigoLocalizacao": "03248",
      "situacao": "Encerrado",
      "centroCusto": "",
      "destinacao": "VENDIDO"
    }
  ],
  "viana-es": [
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VIANA",
      "cadastroPrefeitura": "4742",
      "matricula": "0",
      "codigoProcesso": "IPTU-2500-2478",
      "codigoLocalizacao": "02857",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "1622482562 - Operacao Logistica CD - VTR",
      "destinacao": "LOCADO"
    },
    {
      "nomeImovel": "CENTRO DE DISTRIBUIÇÃO VIANA",
      "cadastroPrefeitura": "4742",
      "matricula": "2582",
      "codigoProcesso": "IPTU-2500-2478",
      "codigoLocalizacao": "02857",
      "situacao": "IPTU quitado e vigente",
      "centroCusto": "1622482562 - Operacao Logistica CD - VTR",
      "destinacao": "LOCADO"
    }
  ],
  "videira-sc": [
    {
      "nomeImovel": "VIDEIRA - CASA VIVABRF - 1",
      "cadastroPrefeitura": "88048",
      "matricula": "1725",
      "codigoProcesso": "IPTU-2500-1782",
      "codigoLocalizacao": "00309",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "165 - GER. UNIDADE - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - CASA VIVABRF - 2",
      "cadastroPrefeitura": "87360",
      "matricula": "12313",
      "codigoProcesso": "IPTU-2500-1784",
      "codigoLocalizacao": "00310",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "165 - GER. UNIDADE - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - ENERGIA",
      "cadastroPrefeitura": "41726",
      "matricula": "8060",
      "codigoProcesso": "IPTU-2500-1785",
      "codigoLocalizacao": "00311",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "165 - GER. UNIDADE - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - FÁBRICA DE RAÇÕES",
      "cadastroPrefeitura": "64998",
      "matricula": "10329",
      "codigoProcesso": "IPTU-2500-1786",
      "codigoLocalizacao": "00312",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2326 - ADM. AGRO. - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - FÁBRICA DE RAÇÕES",
      "cadastroPrefeitura": "250163",
      "matricula": "41742",
      "codigoProcesso": "IPTU-2500-2466",
      "codigoLocalizacao": "00312",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2326 - ADM. AGRO. - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - FÁBRICA DE RAÇÕES",
      "cadastroPrefeitura": "489689",
      "matricula": "10329",
      "codigoProcesso": "IPTU-2500-2647",
      "codigoLocalizacao": "00312",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2326 - ADM. AGRO. - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - INCUBATÓRIO RIO DAS PEDRAS",
      "cadastroPrefeitura": "278440",
      "matricula": "11703",
      "codigoProcesso": "IPTU-2500-1788",
      "codigoLocalizacao": "00314",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2030 - AGRO. INCUBATORIO RIO DAS PEDRAS - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - INDÚSTRIA",
      "cadastroPrefeitura": "144193",
      "matricula": "10330",
      "codigoProcesso": "IPTU-2500-1790",
      "codigoLocalizacao": "00315",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "165 - GER. UNIDADE - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - INDÚSTRIA",
      "cadastroPrefeitura": "241814",
      "matricula": "10330",
      "codigoProcesso": "IPTU-2500-1789",
      "codigoLocalizacao": "00315",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "165 - GER. UNIDADE - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - LABORATÓRIO RIO DAS PEDRAS",
      "cadastroPrefeitura": "254053",
      "matricula": "5065",
      "codigoProcesso": "IPTU-2500-1791",
      "codigoLocalizacao": "00316",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "220271081 - LABORATÓRIO SAÚDE ANIMAL - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - PARQUE ECOLOGICO",
      "cadastroPrefeitura": "115070",
      "matricula": "37824",
      "codigoProcesso": "IPTU-2500-2605",
      "codigoLocalizacao": "00317",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "165 - GER. UNIDADE - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - PARQUE ECOLOGICO",
      "cadastroPrefeitura": "322113",
      "matricula": "20152",
      "codigoProcesso": "IPTU-2500-2606",
      "codigoLocalizacao": "00317",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "165 - GER. UNIDADE - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - SANTA GEMA",
      "cadastroPrefeitura": "240664",
      "matricula": "38157",
      "codigoProcesso": "IPTU-2500-2604",
      "codigoLocalizacao": "00319",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "2326 - ADM. AGRO. - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA - SEM USO - 1",
      "cadastroPrefeitura": "87432",
      "matricula": "188",
      "codigoProcesso": "IPTU-2500-1793",
      "codigoLocalizacao": "00320",
      "situacao": "Efetuar Pagamento",
      "centroCusto": "165 - GER. UNIDADE - VDA",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "VIDEIRA/SC VENDIDO",
      "cadastroPrefeitura": "3208",
      "matricula": "30208",
      "codigoProcesso": "IPTU-2500-2465",
      "codigoLocalizacao": "03259",
      "situacao": "Encerrado",
      "centroCusto": "165 - GER. UNIDADE - VDA",
      "destinacao": "VENDIDO"
    }
  ],
  "vitoria-de-santo-antao-pe": [
    {
      "nomeImovel": "VITÓRIA DE SANTO ANTÃO - INDÚSTRIA",
      "cadastroPrefeitura": "",
      "matricula": "21484",
      "codigoProcesso": "IPTU-2500-1921",
      "codigoLocalizacao": "00323",
      "situacao": "Encerrado",
      "centroCusto": "390280020 - GER. UNIDADE - VSA",
      "destinacao": "PRÓPRIO"
    }
  ],
  "xanxere-sc": [
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "8275",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-1794",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27884",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2651",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27911",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2678",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27909",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2676",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27910",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2677",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27906",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2673",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27907",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2674",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27908",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2675",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27885",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2652",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27882",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2649",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27883",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2650",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27886",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2653",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27887",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2654",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27888",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2655",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27889",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2656",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27890",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2657",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27891",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2658",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27892",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2659",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27893",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2660",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27894",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2661",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27895",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2662",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27896",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2663",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27897",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2664",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27898",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2665",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27899",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2666",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27900",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2667",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27901",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2668",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27902",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2669",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27903",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2670",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27904",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2671",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    },
    {
      "nomeImovel": "XANXERÊ - GRÃOS",
      "cadastroPrefeitura": "27905",
      "matricula": "93",
      "codigoProcesso": "IPTU-2500-2672",
      "codigoLocalizacao": "00324",
      "situacao": "Analisar dados do tributo",
      "centroCusto": "415279356 - COMPRA DE COMMODITIES - XXE",
      "destinacao": "PRÓPRIO"
    }
  ]
};
