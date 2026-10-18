
import { defineStore } from 'pinia'

import escorregarImg from '@/assets/escorrega.jpeg'
import fragarariaImg from '@/assets/fragaria.jpeg'
import pinhaoImg from '@/assets/pinhao-assado.jpeg'
import conquistaImg from '@/assets/conquista.jpeg'
import engenhoImg from '@/assets/engenho-serra.jpeg'

import escorrega1 from '@/assets/Escorrega1.jpeg'
import escorrega2 from '@/assets/Escorrega2.jpeg'
import escorrega3 from '@/assets/Escorrega3.jpeg'
import fragaria1 from '@/assets/Fragaria1.jpeg'
import fragaria2 from '@/assets/Fragaria2.jpeg'
import fragaria3 from '@/assets/Fragaria3.jpeg'
import pinhao1 from '@/assets/Pinhão1.jpeg'
import pinhao2 from '@/assets/Pinhão2.jpeg'
import pinhao3 from '@/assets/Pinhão3.jpeg'
import conquista1 from '@/assets/Conquista1.jpeg'
import conquista2 from '@/assets/Conquista2.jpeg'
import conquista3 from '@/assets/Conquista3.jpeg'
import engenho1 from '@/assets/Engenho1.jpeg'
import engenho2 from '@/assets/Engenho2.jpeg'
import engenho3 from '@/assets/Engenho3.jpeg'

const pontos = [
  {
    id: 1,
    nome: 'Cachoeira do Escorrega',
    cidade: 'Itamonte, MG',
    localizacao: 'BAIRRO MORRO GRANDE · 14 KM DO CENTRO',
    tipo: 'cachoeira',
    dif: 'facil',
    dificuldadeNivel: 1,
    status: 'ABERTA',
    entrada: 'R$ 5,00',
    trilha: '~800m',
    clima: 'Qualquer',
    foto: escorregarImg,
    descricao: 'Com um nome bem sugestivo, esta cachoeira é um verdadeiro playground natural. Sua principal característica é uma enorme e lisa parede de pedra por onde a água desliza, formando um escorregador natural e divertido para crianças e adultos. O cenário é de muita vegetação, com águas geladas e cristalinas formando piscinas rasas. Acessibilidade: fácil acesso por estrada de terra, com estacionamento próximo (custo de cerca de R$ 5,00) e mesas para piquenique.',
    horarios: '08h às 17h',
    precos: 'R$ 5,00',
    maps: 'https://www.google.com/maps/dir//Cachoeira+do+Escorrega,+Itamonte+-+MG,+37466-000/@-22.2756864,-44.8724992,14z/data=!4m8!4m7!1m0!1m5!1m1!1s0x9e105023521673:0x5bdb042f0af0a551!2m2!1d-44.8212985!2d-22.2204448?entry=ttu',
    lat: -22.2204448, lng: -44.8212985,
    galeria: [escorrega1, escorrega2, escorrega3]
  },
  {
    id: 2,
    nome: 'Cachoeira da Fragária',
    cidade: 'Itamonte, MG',
    localizacao: 'BAIRRO CAMPO REDONDO · 33 KM DO CENTRO',
    tipo: 'cachoeira',
    dif: 'facil',
    dificuldadeNivel: 2,
    status: 'ABERTA',
    entrada: 'Gratuita',
    trilha: '~1.2km',
    clima: 'Qualquer',
    foto: fragarariaImg,
    descricao: 'Prepare a câmera! Esta é a queridinha das fotos e, sem dúvida, a mais grandiosa da lista. Com mais de 100 metros de queda, a Cachoeira da Fragária despenha-se por um majestoso cânion, criando um cenário digno de cinema. A força da água e a paisagem ao redor são impressionantes e causam um impacto visual imediato em qualquer visitante.',
    horarios: '08h às 17h',
    precos: 'Gratuito',
    maps: 'https://www.google.com/maps/place/Cachoeira+da+Frag%C3%A1ria/data=!4m2!3m1!1s0x9e6d4cd75c20d5:0x6a3e546965c6b36d',
    lat: -22.2089, lng: -44.7756,
    galeria: [fragaria1, fragaria2, fragaria3]
  },
  {
    id: 3,
    nome: 'Circuito do Pinhão Assado',
    cidade: 'Itamonte, MG',
    localizacao: 'INSTITUTO ALTO MONTANA · BR-354',
    tipo: 'cachoeira',
    dif: 'facil',
    dificuldadeNivel: 1,
    status: 'ABERTA',
    entrada: 'R$ 30,00',
    trilha: '~2km',
    clima: 'Seco/Ameno',
    foto: pinhaoImg,
    descricao: 'Ideal para quem busca sossego e um visual de tirar o fôlego. Diferente das mais movimentadas, esta cachoeira costuma oferecer um ambiente mais reservado, com quedas d\'água que se espalham pelas pedras, formando piscinas naturais ideais para um mergulho relaxante e revigorante. A sombra das árvores e o canto dos pássaros completam a experiência.',
    horarios: '06h às 16h',
    precos: 'R$ 30,00',
    maps: 'https://www.google.com/maps/dir/-22.2756864,-44.8724992/Cachoeira+Pinh%C3%A3o+Assado,+BR+354,+Av.+20+de+Junho,+Bairro+-+KM+768-769+-+Engenho+da+Serra,+Itamonte+-+MG,+37466-000/@-22.324266,-44.9254647,11.75z',
    lat: -22.3567599, lng: -44.7970986,
    galeria: [pinhao1, pinhao2, pinhao3]
  },
  {
    id: 4,
    nome: 'Cachoeira Engenho de Serra',
    cidade: 'Itamonte, MG',
    localizacao: 'BAIRRO ENGENHO DE SERRA',
    tipo: 'cachoeira',
    dif: 'medio',
    dificuldadeNivel: 3,
    status: 'ABERTA',
    entrada: 'Gratuita',
    trilha: '~800m',
    clima: 'Qualquer',
    foto: engenhoImg,
    descricao: 'Localizada na zona rural, ela não é apenas um espetáculo natural, mas também um mergulho na história. Pertinho dali fica o casarão do Engenho de Serra, uma construção do século XVIII que, segundo a tradição local, foi visitada pela Princesa Isabel. A cachoeira oferece um visual bucólico e uma energia especial, unindo o frescor das águas ao charme do passado mineiro.',
    horarios: '08h às 17h',
    precos: 'Gratuito',
    maps: 'https://www.google.com/maps/place/Cachoeira+Engenho+de+Serra/@-22.3525069,-44.781418,17z',
    lat: -22.3525069, lng: -44.781418,
    galeria: [engenho1, engenho2, engenho3]
  },
  {
    id: 5,
    nome: 'Cachoeira da Conquista',
    cidade: 'Itamonte, MG',
    localizacao: 'SERRA DA MANTIQUEIRA · ~10 KM DO CENTRO',
    tipo: 'cachoeira',
    dif: 'medio',
    dificuldadeNivel: 4,
    status: 'ABERTA',
    entrada: 'Gratuita',
    trilha: '~3km',
    clima: 'Seco',
    foto: conquistaImg,
    descricao: 'Prepare-se para a aventura! O nome já diz tudo: chegar até aqui é uma verdadeira conquista pessoal. Considerada uma das mais belas da região, seu acesso é difícil e exige disposição. A trilha, que em alguns trechos é feita literalmente dentro do rio (com água pelo pescoço), recompensa os aventureiros com um espetáculo de quedas imponentes e privacidade total.',
    horarios: '08h às 17h',
    precos: 'Gratuito',
    maps: 'https://www.google.com/maps/place/Cachoeira+da+Conquista/@-22.2515849,-44.8066369,17z',
    lat: -22.2515849, lng: -44.8066369,
    galeria: [conquista1, conquista2, conquista3]
  },
]

export const usePontoStore = defineStore('ponto', {
  state: () => ({
    pontos
  }),
  getters: {
    getAllPontos: (state) => state.pontos,
    getPontoById: (state) => (id) => state.pontos.find(p => p.id === Number(id)) || null
  },
  actions: {
    async buscarPontoPorId(id) {
      return pontos.find(p => p.id === Number(id)) || null
    }
  }
})
