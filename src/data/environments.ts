export const environments = {
  circulacao: { image: '/assets/circulacao.webp', title: 'Áreas comuns', description: 'Vista da circulação interna da academia.', alt: 'Circulação interna com iluminação azul e violeta e um sofá ao fundo', position: '36% 55%' },
  recepcao: { image: '/assets/recepcao.webp', title: 'Recepção', description: 'O ponto de atendimento a alunos e visitantes.', alt: 'Balcão da recepção com letreiro iluminado da Upper Fit', position: 'center 57%' },
  descanso: { image: '/assets/descanso.webp', title: 'Área de descanso', description: 'Sofá, poltronas e mesa de apoio em uma área comum.', alt: 'Sofá e poltronas na área de descanso da academia', position: 'center 55%' },
  infantil: { image: '/assets/infantil.webp', title: 'Espaço kids', description: 'Parquinho infantil com escorregadores e piso emborrachado. Consulte a recepção sobre o uso.', alt: 'Playground infantil com escorregadores e piso emborrachado', position: 'center 50%' },
  entrada: { image: '/assets/entrada.webp', title: 'Entrada', description: 'O letreiro azul orienta a chegada pelo estacionamento.', alt: 'Entrada da Upper Fit com fachada de vidro e letreiro azul', position: 'center 49%' },
} as const;
export type Environment = typeof environments[keyof typeof environments];
