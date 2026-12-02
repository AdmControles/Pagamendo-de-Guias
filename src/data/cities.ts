export interface CityEntry {
  id: string;
  nome: string;
  uf: string;
  hasData: boolean;
  inscricaoPadrao?: string;
}

const RAW_CITIES: Array<[string, string]> = [
  ['Salvador', 'BA'],
  ['Campinas', 'SP'],
  ['Rio Verde', 'GO'],
  ['Curitiba', 'PR'],
  ['Ponta Grossa', 'PR'],
  ['Concórdia', 'SC'],
  ['Uberlândia', 'MG'],
  ['Embu das Artes', 'SP'],
  ['Toledo', 'PR'],
  ['Jundiaí', 'SP'],
  ['Videira', 'SC'],
  ['Chapecó', 'SC'],
  ['Duque de Caxias', 'RJ'],
  ['Mineiros', 'GO'],
  ['Dourados', 'MS'],
  ['Paranaguá', 'PR'],
  ['Capinzal', 'SC'],
  ['Tatuí', 'SP'],
  ['Lajeado', 'RS'],
  ['Guarulhos', 'SP'],
  ['São Paulo', 'SP'],
  ['Marau', 'RS'],
  ['Itajaí', 'SC'],
  ['Nova Mutum', 'MT'],
  ['Francisco Beltrão', 'PR'],
  ['Buriti Alegre', 'GO'],
  ['Rio de Janeiro', 'RJ'],
  ['São José dos Campos', 'SP'],
  ['Campo Grande', 'MS'],
  ['Arroio do Meio', 'RS'],
  ["Herval d'Oeste", 'SC'],
  ['Rio Claro', 'SP'],
  ['São Bernardo do Campo', 'SP'],
  ['Gaurama', 'RS'],
  ['Jataí', 'GO'],
  ['Caxias do Sul', 'RS'],
  ['Carambeí', 'PR'],
  ['Porto Alegre', 'RS'],
  ['Viana', 'ES'],
  ['Bastos', 'SP'],
  ['São Caetano do Sul', 'SP'],
  ['Bauru', 'SP'],
  ['Xanxerê', 'SC'],
  ['Erval Velho', 'SC'],
  ['São José dos Pinhais', 'PR'],
  ['Florianópolis', 'SC'],
  ['Recife', 'PE'],
  ['Sorriso', 'MT'],
  ['Pato Branco', 'PR'],
  ['Cuiabá', 'MT'],
  ['Itabuna', 'BA'],
  ['Várzea Grande', 'MT'],
  ['Passo Fundo', 'RS'],
  ['Quilombo', 'SC'],
];

function slugifyCity(nome: string, uf: string): string {
  return `${nome}-${uf}`
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const CITIES: CityEntry[] = RAW_CITIES.map(([nome, uf]) => {
  const isFloripa = nome === 'Florianópolis' && uf === 'SC';
  return {
    id: isFloripa ? 'florianopolis' : slugifyCity(nome, uf),
    nome,
    uf,
    hasData: isFloripa,
    inscricaoPadrao: isFloripa ? '51.67.067.0627.001.047' : undefined,
  };
}).sort((a, b) => {
  if (a.hasData !== b.hasData) return a.hasData ? -1 : 1;
  return a.nome.localeCompare(b.nome, 'pt-BR');
});
