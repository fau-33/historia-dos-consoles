export type ConsoleId = 'xbox' | 'playstation' | 'nintendo';

export type SpecIconId = 'cpu' | 'gpu' | 'ram' | 'hdd';

export type GameMetricIconId = 'sales' | 'revenue' | 'approval' | 'remake';

export interface SpecCardContent {
  id: SpecIconId;
  label: string;
  title: string;
  subtitle: string;
}

export interface GameMetricCardContent {
  id: GameMetricIconId;
  title: string;
  subtitle: string;
}

export interface ConsoleContent {
  id: ConsoleId;
  tabTitle: string;
  historyTitle: string;
  historyParagraphs: string[];
  specs: {
    title: string;
    subtitle: string;
    items: SpecCardContent[];
  };
  game: {
    title: string;
    paragraphs: string[];
    metrics: GameMetricCardContent[];
  };
  conclusion: {
    title: string;
    text: string;
  };
}

export const CONSOLES_CONTENT: Record<ConsoleId, ConsoleContent> = {
  xbox: {
    id: 'xbox',
    tabTitle: 'Xbox',
    historyTitle: 'História do Xbox',
    historyParagraphs: [
      'A Microsoft começou sua história com o público gamer em 2001, com o lançamento do Xbox. Lançado na época para concorrer com o PS2 da Sony e o Game Cube da Nintendo. O Xbox oferecia um hardware mais poderoso que o dos seus concorrentes.',
      'E para mostrar a capacidade desse novo console super poderoso a Microsoft precisava de um jogo que usasse todo esse potencial, e foi aí que surgiu Halo, que fez um enorme sucesso atingindo uma imensa base de fãs, principalmente nos Estados Unidos.',
    ],
    specs: {
      title: 'Especificações Técnicas',
      subtitle: 'Confira a seguir as especificações técnicas do Xbox de 2001.',
      items: [
        {
          id: 'cpu',
          label: 'Processador',
          title: 'Intel Pentium 3',
          subtitle: '733 MHz',
        },
        {
          id: 'gpu',
          label: 'GPU',
          title: 'nVidia NV2A',
          subtitle: '233 MHz',
        },
        {
          id: 'ram',
          label: 'RAM',
          title: '64 MB DDR SDRAM',
          subtitle: '200 MHz',
        },
        {
          id: 'hdd',
          label: 'Armazenamento',
          title: 'HD 8GB',
          subtitle: '5400 RPM',
        },
      ],
    },
    game: {
      title: 'O fenômeno Halo',
      paragraphs: [
        'Halo: Combat Evolved foi desenvolvido pela Bungie e lançado para o Xbox no dia 15 de novembro de 2001. O game foi um sucesso e em dois meses já estava presente em 50% da base de consoles Xbox.',
        'Halo é até hoje um dos jogos mais importantes do Xbox e da indústria como um tudo. Confira a seguir alguns dados sobre o primeiro título da principal franquia do Xbox.',
      ],
      metrics: [
        {
          id: 'sales',
          title: '4.7 milhões de cópias',
          subtitle: 'Até Julho de 2006',
        },
        {
          id: 'revenue',
          title: 'US$ 170 milhões',
          subtitle: 'Apenas nos EUA',
        },
        {
          id: 'approval',
          title: '97% de Aprovação',
          subtitle: 'Metacritic',
        },
        {
          id: 'remake',
          title: 'Remake em 2014',
          subtitle: 'Para o Xbox One',
        },
      ],
    },
    conclusion: {
      title: 'Conclusão',
      text: 'A Microsoft conseguiu criar com o Xbox uma grande base de fãs em todo mundo que jogam suas franquias diariamente. O que começou como uma tentativa de defender o territórios dos PCs nas salas se tornou um dos produtos mais vendidos da companhia e parte de um dos setores mais lucrativos da industria do entretenimento.',
    },
  },
  playstation: {
    id: 'playstation',
    tabTitle: 'PlayStation',
    historyTitle: 'História do PlayStation',
    historyParagraphs: [
      'A Sony iniciou sua jornada no mundo dos consoles de vídeo games em 1994, com a chegada do PS1 ao Japão. A expansão não demorou e em Setembro de 1995 o aparelho chegou aos Estados Unidos. Naquela época, duas outras gigantes japonesas, Sega e Nintendo, dominavam o mercado de jogos eletrônicos, e ninguém esperava que um terceiro player pudesse mudar isso.',
      'Quando o PS1 foi anunciado nos Estados Unidos por U$$ 299, isso mexeu com o mercado já que alguns dias antes a sega havia anunciado o Saturn por $399, o que somado com os diversos problemas causados pelo lançamento as pressas do Saturn, consolidaram a posição do PlayStation no mercado de jogos.',
      'Isso tudo foi somado com o fato do Saturn ser focado em jogos 2D, enquanto o PS1 chegou com a proposta de ser um console totalmente em 3D, o que o tornava ainda mais interessante, por ser um console mais poderoso e mais barato que o seu concorrente.',
    ],
    specs: {
      title: 'Especificações Técnicas',
      subtitle: 'Confira a seguir as especificações técnicas do PlayStation, lançado em 1994.',
      items: [
        {
          id: 'cpu',
          label: 'Processador',
          title: 'Sony CXD8530BQ',
          subtitle: '33.8688 MHz',
        },
        {
          id: 'gpu',
          label: 'GPU',
          title: 'Sony CXD8514Q',
          subtitle: '1MB VRAM',
        },
        {
          id: 'ram',
          label: 'RAM',
          title: '2 MB EDO DRAM',
          subtitle: '33 MHz',
        },
        {
          id: 'hdd',
          label: 'Armazenamento',
          title: 'Drive de CD-ROM',
          subtitle: '660 MB / disco',
        },
      ],
    },
    game: {
      title: 'Final Fantasy VII',
      paragraphs: [
        'Um dos jogos mais aclamados do PS1 sem dúvida é Final Fantasy VII. Desenvolvido pela Square e Lançado em 1997 Final Fantasy VII foi um sucesso comercial absoluto, além de ter sido muito bem recebido pelo público e pela crítica especializada.',
        'Final Fantasy VII foi um lançamento muito importante para a Sony, isso porque semanas antes do lançamento os consoles PlayStation estavam esgotados por todo Japão, tamanho era o interesse dos jogadores pelo novo título da franquia. Alcançando marcas incríveis, como podem ser vistas a seguir:',
      ],
      metrics: [
        {
          id: 'sales',
          title: '2 milhões de cópias',
          subtitle: 'Em 2 dias no Japão',
        },
        {
          id: 'revenue',
          title: 'US$ 115 milhões',
          subtitle: 'Em 2 dias no Japão',
        },
        {
          id: 'approval',
          title: '92% de Aprovação',
          subtitle: 'Metacritic',
        },
        {
          id: 'remake',
          title: 'Remake em 2020',
          subtitle: 'Para o PS4',
        },
      ],
    },
    conclusion: {
      title: 'Conclusão',
      text: 'A Sony construiu com o PlayStation algo que para muita gente era impensável, não apenas por mostrar que era possível construir um produto barato e de qualidade, mas também por ter conseguido vencer uma das líderes de mercado na época de seu lançamento na briga pela fidelidade dos consumidores.',
    },
  },
  nintendo: {
    id: 'nintendo',
    tabTitle: 'Nintendo',
    historyTitle: 'História do Nintendo Entertainment System',
    historyParagraphs: [
      'Um dos consoles mais emblemáticos da Nintendo até hoje foi lançado em 1983 no Japão com o nome de Famicom (Family Computer), mas só em 1985 o console chegou aos Estados Unidos, com um visual totalmente reformulado e um novo nome, Nintendo Entertainment System (NES).',
      'O NES ajudou a revitalizar a indústria de vídeo games após a quebra da mesma devido a uma saturação de mercado com diversos consoles de baixa qualidade disponíveis. A nintendo mirou e acertou em cheio, trazendo com o NES um console barato, simples e de alta qualidade para as mãos dos consumidores.',
      'O console foi lançado no dia 15 de Julho de 1983 no japão, juntamente com os jogos Donkey Kong, Donkey Kong Jr. e Popey, todos feitos pela Nintendo para arcade. Ao final de 1984 o Famicom já era console mais vendido do país. O console chegou em Nova York, nos Estados Unidos, em 1985 mas o lançamento a nível nacional só ocorreu em Fevereiro de 1986, contando com 17 jogos disponíveis no lançamento.',
    ],
    specs: {
      title: 'Especificações Técnicas',
      subtitle: 'Confira a seguir as especificações técnicas do NES, lançado em 1983.',
      items: [
        {
          id: 'cpu',
          label: 'Processador',
          title: 'Ricoh 2A03',
          subtitle: 'Processador 8-bit',
        },
        {
          id: 'gpu',
          label: 'GPU',
          title: '52 Cores',
          subtitle: '256 x 240',
        },
        {
          id: 'ram',
          label: 'RAM',
          title: '2KB RAM',
          subtitle: 'Memória',
        },
        {
          id: 'hdd',
          label: 'Armazenamento',
          title: 'Cartucho',
          subtitle: 'Proprietário',
        },
      ],
    },
    game: {
      title: 'Super Mario bros',
      paragraphs: [
        'Apesar de não estar disponível no lançamento do console, Super Mario Bros foi o jogo mais vendido do NES e é uma das franquias de jogos mais populares até os dias de hoje.',
        'A franquia foi tão popular na época, que 3 jogos da série Super Mario ocupam o top 4 de jogos mais vendidos do NES, com Super Mario Bros em primeiro, Super Mario Bros 3 em segundo e Super Mario Bros 2 em quarto lugar. Confira mais informações sobre o primeiro jogo da franquia Super Mario Bros:',
      ],
      metrics: [
        {
          id: 'sales',
          title: '40 milhões de cópias',
          subtitle: 'Até 1994',
        },
        {
          id: 'revenue',
          title: 'US$ 72 milhões',
          subtitle: 'Primeiros 4 meses',
        },
        {
          id: 'approval',
          title: '95% de Aprovação',
          subtitle: 'Revista CVG',
        },
        {
          id: 'remake',
          title: 'Remake em 1993',
          subtitle: 'Para o SNES',
        },
      ],
    },
    conclusion: {
      title: 'Conclusão',
      text: 'A Nintendo é uma das empresas mais icônicas da indústria de jogos eletrônicos e até hoje atrai milhares de fãs com seus consoles e franquias como Super Mario, The Legend of Zelda, Pokémon, dentre muitas outras séries adoradas pelos fãs. A Nintendo conseguiu crescer em meio a crise dos vídeo games de 1983 e transformar o que parecia ser o fim da indústria em um recomeço extremamente lucrativo.',
    },
  },
};
