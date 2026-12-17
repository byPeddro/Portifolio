const traducoes = {
  '.nav-links li:nth-child(1) a': 'about',
  '.nav-links li:nth-child(2) a': 'skills',
  '.nav-links li:nth-child(3) a': 'interests',
  '.nav-links li:nth-child(4) a': 'projects',
  '.hero-tag': 'available for projects',
  '.hero h1': "Hey, I'm<br><span>Pedro</span> 👋",
  '.hero-desc': 'Tech enthusiast, web developer and automation lover. Building cool things with code.',
  '.btn-primary': 'get in touch',
  '.btn-ghost': 'see skills →',
  '#skills .section-label': 'skills',
  '#skills h2': 'What I can do',
  '.skills-grid .skill-chip:nth-child(5)': '<span class="skill-dot"></span>Automation',
  '.skills-grid .skill-chip:nth-child(6)': '<span class="skill-dot"></span>Robotics (LEGO)',
  '#skills > div > .section-label': 'languages',
  '.lang-bar-wrap .lang-item:nth-child(1) .lang-name': 'Portuguese',
  '.lang-bar-wrap .lang-item:nth-child(1) .lang-level': 'Native',
  '.lang-bar-wrap .lang-item:nth-child(2) .lang-name': 'English',
  '.lang-bar-wrap .lang-item:nth-child(2) .lang-level': 'B2 — Upper intermediate',
  '.lang-bar-wrap .lang-item:nth-child(3) .lang-name': 'German',
  '.lang-bar-wrap .lang-item:nth-child(3) .lang-level': 'Learning soon...',
  '#interesses .section-label': 'interests',
  '#interesses h2': 'What drives me',
  '.interest-card:nth-child(1) h3': 'Web Development',
  '.interest-card:nth-child(1) p': 'Building interfaces and systems that solve real problems.',
  '.interest-card:nth-child(2) h3': 'Automation',
  '.interest-card:nth-child(2) p': 'Let the machine do the work. Repetitive tasks? Never again.',
  '.interest-card:nth-child(3) h3': 'Artificial Intelligence',
  '.interest-card:nth-child(3) p': "Exploring what's possible with AI in the real world.",
  '.interest-card:nth-child(4) p': 'Future goal: master pipelines, containers and infrastructure as code.',
  '#contato .section-label': 'contact',
  '#contato h2': "Let's talk?",
  'footer': 'Made by Pedro <a href="mailto:pedrogrinbaum@gmail.com  ">Send email</a>'
};

const traducoesProjetos = {
  '.nav-links li:nth-child(1) a': 'about',
  '.nav-links li:nth-child(2) a': 'skills',
  '.nav-links li:nth-child(3) a': 'interests',
  '.nav-links li:nth-child(4) a': 'projects',
  '.hero-tag': 'upcoming projects',
  '.hero h1': 'Ideas<br><span>in the works</span> 🚀',
  '.hero-desc': "I'm planning new projects to turn ideas into real things. I'll share updates here soon.",
  '.btn-primary': 'back to home',
  'section .section-label': 'on the horizon',
  'section h2': "What's coming",
  '.interest-card:nth-child(1) h3': 'Web experiences',
  '.interest-card:nth-child(1) p': 'New interfaces and tools to explore ideas and solve problems.',
  '.interest-card:nth-child(2) h3': 'Automation',
  '.interest-card:nth-child(2) p': 'Small projects to simplify tasks and make work smarter.',
  '.interest-card:nth-child(3) h3': 'AI experiments',
  '.interest-card:nth-child(3) p': 'Ideas to explore how artificial intelligence can help in everyday life.',
  'footer': 'Made by Pedro <a href="mailto:pedrogrinbaum@gmail.com  ">Send email</a>'
};

const estaNaPaginaDeProjetos = document.body.dataset.page === 'projetos';
const traducoesAtuais = estaNaPaginaDeProjetos ? traducoesProjetos : traducoes;
const elementosTraduziveis = {};
const textosOriginais = {};

for (const seletor of Object.keys(traducoesAtuais)) {
  const elemento = document.querySelector(seletor);
  if (!elemento) {
    throw new Error(`Elemento de tradução não encontrado: ${seletor}`);
  }
  elementosTraduziveis[seletor] = elemento;
  textosOriginais[seletor] = elemento.innerHTML;
}

const tituloOriginal = document.title;
const tituloEmIngles = estaNaPaginaDeProjetos
  ? 'Future Projects | Pedro'
  : 'Pedro | Dev & Automation';
let idiomaAtual = 'pt';

function toggleLang() {
  idiomaAtual = idiomaAtual === 'pt' ? 'en' : 'pt';
  document.documentElement.lang = idiomaAtual === 'en' ? 'en' : 'pt-BR';
  document.title = idiomaAtual === 'en' ? tituloEmIngles : tituloOriginal;
  document.querySelector('.lang-toggle').textContent = idiomaAtual === 'en' ? 'PT' : 'EN';

  for (const seletor of Object.keys(traducoesAtuais)) {
    elementosTraduziveis[seletor].innerHTML =
      idiomaAtual === 'en' ? traducoesAtuais[seletor] : textosOriginais[seletor];
  }
}