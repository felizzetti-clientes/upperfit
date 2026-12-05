export const days = ['Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
const [F,C,Z,RL,Y,G,P,FD,J,R,M,JJ,S] = ['Funcional','Calistenia','Zumba','Ritmos Latinos','Yoga','GAP','Pilates','Fit Dance','Jump','Ritmos','Muay Thai','Jiu-jítsu','Spinning'];

export type Slot = [string, ...Array<string | null>];
export const schedules: [string, Slot[]][] = [
  ['Coletivas', [
    ['06:30',F,C,F,C,F,null], ['07:30',null,Z,null,Z,null,null], ['08:00',RL,null,RL,null,Y,null],
    ['08:15',null,F,null,F,null,null], ['09:00',G,P,G,P,RL,RL], ['10:00',FD,FD,FD,FD,FD,F],
    ['11:00',F,null,F,null,F,null], ['12:15',F,F,F,F,F,null], ['15:15',P,Y,P,Y,P,null],
    ['18:00',null,null,null,null,FD,null], ['18:15',G,F,G,F,null,null], ['19:00',J,R,J,R,null,null],
    ['20:00',FD,RL,FD,RL,null,null], ['21:00',null,P,null,P,null,null]
  ]],
  ['Lutas', [
    ['09:00',Y,null,null,null,null,null], ['11:00',null,null,null,null,null,M],
    ['12:00',null,M,null,M,null,null], ['19:00',M,M,M,M,M,null], ['20:00',JJ,JJ,JJ,JJ,null,null]
  ]],
  ['Spinning', [['12:15',null,S,null,S,S,null], ['18:15',S,null,S,null,null,null]]]
];

export const scheduleSource = { file: 'Grade Horário de Coletivas 10.26.pdf', pending: ['Confirmar vigência. Yoga consta na grade de lutas de segunda às 09:00.'] };
