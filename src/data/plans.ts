type PlanId = 'basic' | 'dupla' | 'mensal' | 'upper' | 'teen' | 'senior' | 'familia';
export type Plan = { id: PlanId; name: string; price: string; terms: string; description: string; benefits?: readonly string[] };

export const evo: Record<PlanId, string | null> = {
  basic: null, dupla: null, mensal: null, upper: null, teen: null, senior: null, familia: null,
};

const shared = ['Musculação livre', 'Aulas coletivas livres', 'Sem taxa de manutenção', 'Sem renovação automática'];
const freeze = '30 dias para congelamento';
const extended = ['Spinning', 'Lutas'];

export const conventional: (Omit<Plan, 'description'> & { people: number; duration?: string; badge?: string })[] = [
  {id:'basic',name:'Basic',price:'39,90',terms:'No 1º mês + 11× de R$ 119,90/mês',people:1,duration:'12 meses',benefits:[...shared,freeze]},
  {id:'dupla',name:'Em Dupla',price:'199,90',terms:'',people:2,duration:'12 meses',benefits:[...shared,freeze]},
  {id:'mensal',name:'Mensal',price:'179,90',terms:'',people:1,duration:'Apenas 30 dias',benefits:[...shared,...extended]},
  {id:'upper',name:'Upper',price:'149,90',terms:'',people:1,duration:'12 meses',badge:'Plano Completo',benefits:[...shared,...extended,freeze]},
];

export const comparisonRows = [
  {id:'duration',label:'Duração',values:conventional.map(plan => plan.duration)},
  {id:'people',label:'Pessoas',values:conventional.map(plan => String(plan.people))},
  ...[...shared, ...extended, freeze].map((benefit, index) => ({
    id:'benefit-' + index,
    label:benefit === freeze ? 'Congelamento' : benefit,
    values:conventional.map(plan => plan.benefits?.includes(benefit) ? benefit === freeze ? '30 dias' : 'Confirmado' : undefined),
  })),
];

export const special: Plan[] = [
  {id:'teen',name:'Teen',price:'79,90',terms:'12× de R$ 79,90',description:'Para quem tem até 18 anos.'},
  {id:'senior',name:'Sênior',price:'84,90',terms:'12× de R$ 84,90',description:'Para pessoas acima de 60 anos.'},
  {id:'familia',name:'Upper Família',price:'249,90',terms:'11× de R$ 249,90',description:'Três pessoas treinam durante 12 meses.'},
];

export const planSources = {
  conventional: 'Booking 2025.pdf',
  special: 'Plano Senior e Teen 2027.pdf',
  family: 'Arte Upper Família de inauguração',
  pending: ['Confirmar condições, forma de cobrança e vigência.', 'Confirmar disponibilidade da campanha Upper Família.'],
};
