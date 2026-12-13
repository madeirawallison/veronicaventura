/*
 * ============================================================
 *  CONFIGURAÇÃO DO SITE AGÊNCIA VÊ.R · edite só este arquivo
 * ============================================================
 *  - Contato: troque whatsapp e instagram aqui; todos os botões do site
 *    passam a usar os novos dados.
 *  - Fotos: coloque o arquivo em img/ e informe o caminho, por exemplo
 *    "img/veronica.jpg". Deixe "" para mostrar o quadro provisório.
 *  - Listas (números, marcas, perfis, vídeos, depoimentos, perguntas):
 *    copie o exemplo comentado, troque os dados e salve.
 *  - Textos dos serviços, do processo e da fundadora estão no index.html,
 *    marcados com comentários "EDITAR".
 */
window.SITE_CONFIG = {
  whatsapp: "5531998471638",            // DDI + DDD + número, só dígitos
  instagram: "veronicaventura.mkt",     // sem @ (troque quando o @ da agência mudar)
  dominio: "",                          // "veronicaventura.com.br" quando estiver registrado

  // Modo rascunho: true mostra os blocos ainda sem material (números, marcas,
  // perfis, vídeos, depoimentos e perguntas) com um exemplo apagado e o aviso
  // "Espaço reservado". Troque para false quando o site for divulgado de verdade:
  // aí bloco sem dados some.
  rascunho: true,

  // Meta Pixel (Gerenciador de Eventos). Deixe "" para desligar.
  metaPixelId: "",

  mensagens: {
    // Caminho 1: análise de perfil
    analise: "Olá! Vim pelo site da Agência Vê.R e quero uma análise do meu perfil. Meu Instagram é: @",
    // Caminho 2: gestão de redes
    gestao: "Olá! Vim pelo site da Agência Vê.R e quero que a agência cuide das minhas redes sociais. Meu Instagram é: @",
    // Botões gerais (menu, rodapé, botão flutuante)
    padrao: "Olá! Vim pelo site da Agência Vê.R e quero conversar sobre o marketing do meu negócio.",
    // "Pedir proposta" de cada serviço. {servico} vira o nome do serviço.
    servico: "Olá! Vim pelo site da Agência Vê.R e quero uma proposta de {servico}.",
    // Prefixo do bloco "Se você se identifica" (a lista marcada entra depois)
    raioX: "Olá! Vim pelo site da Agência Vê.R e me identifiquei com estes pontos:"
  },

  imagens: {
    fundadora: ""    // retrato vertical 4:5 da Verônica (ex.: "img/veronica.jpg")
  },

  // Eventos e palcos (aparecem como etiquetas na seção da fundadora)
  eventos: ["Legacy Business Experience", "Conexão Social Media", "Sebrae Play", "Emprende BH"],

  // Números da trajetória (topo). Use só números reais.
  // Exemplo: { valor: "+6 anos", rotulo: "de marketing" }, { valor: "+80", rotulo: "marcas atendidas" }
  numeros: [],

  // Faixa "Marcas que confiam" (abaixo do topo). Logo em img/marcas/, PNG ou SVG sem fundo.
  // Sem logo, aparece o nome escrito.
  // Exemplo: { nome: "Studio Ana Souza", logo: "img/marcas/ana-souza.png" }
  marcas: [],

  // Portfólio: perfis que a agência cuida. Peça autorização à cliente antes.
  // avatar: foto do perfil (img/perfis/...). posts: até 3 prints de posts (opcional).
  // Exemplo:
  // { usuario: "studioanasouza", nome: "Studio Ana Souza", nicho: "Sobrancelhas",
  //   bio: "Design de sobrancelhas em BH\nAgenda pelo link", seguidores: "12,4 mil",
  //   avatar: "img/perfis/ana.jpg", posts: ["img/perfis/ana-1.jpg", "img/perfis/ana-2.jpg", "img/perfis/ana-3.jpg"] }
  perfis: [],

  // Vídeos produzidos, separados por nicho.
  // arquivo: vídeo .mp4 em img/videos/ (toca no próprio site)  OU  link: endereço do reel no Instagram.
  // capa: imagem vertical 9:16 (opcional).
  // Exemplo: { nicho: "Estética", titulo: "Bastidores da clínica", capa: "img/videos/estetica.jpg",
  //            arquivo: "img/videos/estetica.mp4" }
  videos: [],

  // Depoimentos de clientes.
  // Exemplo: { nome: "Ana Souza", negocio: "Studio de sobrancelhas", cidade: "BH",
  //            instagram: "studioanasouza", texto: "Em 3 meses a agenda...", foto: "img/clientes/ana.jpg" }
  resultados: [],

  // Perguntas extras em "Dúvidas", para respostas comerciais.
  // Exemplo: { pergunta: "Tem fidelidade?", resposta: "O contrato mínimo é de 3 meses..." }
  perguntas: []
};
