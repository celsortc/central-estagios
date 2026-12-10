const candidates = [
  {
    name: 'Ana Exemplo', neighborhood: 'Centro', availability: 'Manhã',
    interests: 'Centro, Torninos', education: 'Ensino médio · 2º ano',
    phone: '(00) 00000-0000', birth: '15/03/2009', delivered: '10/12/2026',
  },
  {
    name: 'Bruno Exemplo', neighborhood: 'Fazenda Velha', availability: 'Tarde',
    interests: 'Fazenda Velha', education: 'Administração · 3º semestre',
    phone: '(00) 00000-0000', birth: '22/07/2005', delivered: '09/12/2026',
  },
  {
    name: 'Carla Exemplo', neighborhood: 'Torninos', availability: 'Manhã e tarde',
    interests: 'Torninos, Centro', education: 'Pedagogia · 2º semestre',
    phone: '(00) 00000-0000', birth: '08/11/2006', delivered: '08/12/2026',
  },
];

const tableBody = document.querySelector('#candidates');
for (const candidate of candidates) {
  const row = document.createElement('tr');
  for (const value of Object.values(candidate)) {
    const cell = document.createElement('td');
    cell.textContent = value;
    row.append(cell);
  }
  tableBody.append(row);
}

function navigate() {
  const page = location.hash === '#visao-geral' ? 'visao-geral' : 'lista';
  document.querySelectorAll('main section').forEach(section => {
    section.hidden = section.id !== page;
  });
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === `#${page}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', navigate);
navigate();
