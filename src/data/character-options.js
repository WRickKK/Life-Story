export const accents = [
  {
    id: 'azul',
    name: 'Azul-noite',
    value: '#7fb6d9',
    deep: '#1c3c55',
    note: 'Silencioso e constante.',
  },
  {
    id: 'dourado',
    name: 'Dourado',
    value: '#c9aa79',
    deep: '#4a3a23',
    note: 'Feito para os refletores.',
  },
  {
    id: 'prata',
    name: 'Prata',
    value: '#b7c6d4',
    deep: '#333f4b',
    note: 'Discreto, mas impossível de ignorar.',
  },
  {
    id: 'vinho',
    name: 'Vinho',
    value: '#bc7c83',
    deep: '#482a2f',
    note: 'Tudo o que não se diz em voz alta.',
  },
];

export const emblems = [
  {
    id: 'chama',
    name: 'Chama',
    icon: 'flame',
    note: 'Intensidade',
  },
  {
    id: 'montanha',
    name: 'Montanha',
    icon: 'mountain',
    note: 'Persistência',
  },
  {
    id: 'estrela',
    name: 'Estrela',
    icon: 'star',
    note: 'Ambição',
  },
  {
    id: 'onda',
    name: 'Onda',
    icon: 'wave',
    note: 'Adaptação',
  },
];

export function findAccent(id) {
  return accents.find((accent) => accent.id === id) ?? accents[0];
}

export function findEmblem(id) {
  return emblems.find((emblem) => emblem.id === id) ?? emblems[0];
}
