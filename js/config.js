/*
 * ============================================================
 *  CONFIGURAÇÃO DO SITE VERÔNICA VENTURA · edite só este arquivo
 * ============================================================
 *  - Contato: troque whatsapp e instagram aqui; todos os botões do site
 *    passam a usar os novos dados.
 *  - Fotos: coloque o arquivo em img/ e informe o caminho, por exemplo
 *    "img/ve-hero.jpg". Deixe "" para mostrar o quadro provisório com o
 *    monograma "Vê" (ele já é bonito, não quebra o layout).
 *  - Eventos, resultados e galeria: copie um bloco { ... } da lista
 *    e troque os dados. Resultados vazios ([]) somem do site.
 *  - Textos longos estão nas páginas (index, servicos, metodo, sobre,
 *    contato .html), marcados com comentários "EDITAR".
 *  - O formulário da página Contato monta a mensagem e abre o WhatsApp.
 */
window.SITE_CONFIG = {
  whatsapp: "5531998471638",            // DDI + DDD + número, só dígitos
  instagram: "veronicaventura.mkt",     // sem @
  dominio: "",                          // ex.: "veronicaventura.com.br" quando houver

  // Meta Pixel (Gerenciador de Eventos). Deixe "" para desligar.
  metaPixelId: "",

  mensagens: {
    // CTA principal: "Quero uma análise do meu perfil"
    analise: "Olá, Vê! Vim pelo site e quero uma análise do meu perfil. Meu Instagram é: @",
    // Botões gerais (menu, rodapé, botão flutuante)
    padrao: "Olá, Vê! Vim pelo site e quero conversar sobre o marketing do meu negócio.",
    // Prefixo usado pelo raio-x (a lista marcada pela visitante entra depois)
    raioX: "Olá, Vê! Fiz o raio-x no seu site e quero uma análise do meu perfil. O que mais me trava hoje:",
    // Abertura da mensagem do formulário de contato
    formulario: "Olá, Vê! Preenchi o formulário do seu site."
  },

  imagens: {
    hero: "",        // retrato vertical 4:5 da Vê (ex.: "img/ve-hero.jpg")
    sobre: "",       // retrato vertical 4:5, de preferência em bastidor
    metodo: ""       // opcional: foto horizontal de trabalho/reunião
  },

  // Eventos e palcos. foto: "" mostra o quadro provisório.
  eventos: [
    { nome: "Legacy Business Experience", sigla: "LBE",
      texto: "Imersão de negócios para empresárias. A Vê esteve no palco do evento.",
      foto: "" },
    { nome: "Conexão Social Media", sigla: "CSM",
      texto: "Encontro de profissionais de social media e marketing digital.",
      foto: "" },
    { nome: "Sebrae Play", sigla: "SP",
      texto: "Conteúdo de empreendedorismo e marketing com o Sebrae.",
      foto: "" },
    { nome: "Emprende BH", sigla: "EBH",
      texto: "Evento de empreendedorismo de Belo Horizonte.",
      foto: "" }
  ],

  // Resultados e depoimentos de clientes. Lista vazia esconde o bloco.
  // Exemplo:
  // { nome: "Ana Souza", negocio: "Studio de sobrancelhas", cidade: "BH",
  //   texto: "Em 3 meses a agenda...", foto: "img/clientes/ana.jpg" }
  // Também aceita instagram: "anasouza.studio" (sem @) para linkar o perfil.
  resultados: [],

  // ---------- Blocos de prova (todos somem do site enquanto a lista estiver vazia) ----------

  // Números da trajetória, embaixo dos botões do início. Use só números reais.
  // Exemplo: { valor: "+6 anos", rotulo: "de marketing" }, { valor: "+80", rotulo: "marcas atendidas" }
  numeros: [],

  // Faixa "Marcas que confiam" (início). Logo em img/marcas/, de preferência PNG ou SVG sem fundo.
  // Sem logo, aparece o nome escrito.
  // Exemplo: { nome: "Studio Ana Souza", logo: "img/marcas/ana-souza.png" }
  marcas: [],

  // Portfólio: perfis que a Vê cuida (início). Peça autorização à cliente antes.
  // avatar: foto do perfil (img/perfis/...). posts: até 3 prints de posts (opcional).
  // Exemplo:
  // { usuario: "studioanasouza", nome: "Studio Ana Souza", nicho: "Sobrancelhas",
  //   bio: "Design de sobrancelhas em BH\nAgenda pelo link", seguidores: "12,4 mil",
  //   avatar: "img/perfis/ana.jpg", posts: ["img/perfis/ana-1.jpg", "img/perfis/ana-2.jpg", "img/perfis/ana-3.jpg"] }
  perfis: [],

  // Vídeos produzidos (início), separados por nicho.
  // arquivo: vídeo .mp4 em img/videos/ (toca no próprio site)  OU  link: endereço do reel no Instagram.
  // capa: imagem vertical 9:16 (opcional; sem capa aparece um quadro com o nicho).
  // Exemplo: { nicho: "Estética", titulo: "Bastidores da clínica", capa: "img/videos/estetica.jpg",
  //            arquivo: "img/videos/estetica.mp4" }
  videos: [],

  // Perguntas extras na página Contato, para respostas comerciais.
  // Sugestões para a Vê responder: "Tem fidelidade ou contrato mínimo?",
  // "Qual o horário de atendimento?", "Como eu acompanho as entregas e aprovo os posts?",
  // "Vocês atendem fora de BH?"
  // Exemplo: { pergunta: "Tem fidelidade?", resposta: "O contrato mínimo é de 3 meses..." }
  perguntas: [],

  // Galeria (página Sobre). Coloque as fotos em img/galeria/.
  // Exemplo: { foto: "img/galeria/01.jpg", alt: "Vê gravando conteúdo com cliente", legenda: "Gravação no estúdio" }
  // Lista vazia mostra os quadros provisórios abaixo (galeriaProvisoria).
  galeria: [],
  galeriaProvisoria: ["Bastidores", "Eventos", "Gravações", "Reuniões", "Palco", "Rotina"]
};
