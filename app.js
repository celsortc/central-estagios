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
const availabilityFilter = document.querySelector('#availability');
const interestFilter = document.querySelector('#interest');
const nameSearch = document.querySelector('#name-search');
const sortOrder = document.querySelector('#sort-order');
const filters = document.querySelector('.filters');
const locations = ['Torninos', 'Fazenda Velha', 'Centro'];
for (const location of locations) {
  const option = document.createElement('option');
  option.value = location;
  option.textContent = location;
  interestFilter.append(option);
}

function normalizeName(value) {
  return value.trim().toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function renderCandidates() {
  const availability = availabilityFilter.value;
  const interest = interestFilter.value;
  const search = normalizeName(nameSearch.value);
  const filtered = candidates.filter(candidate => {
    const matchesTime = !availability || candidate.availability === availability ||
      (candidate.availability === 'Manhã e tarde' && availability !== 'Manhã e tarde');
    const matchesPlace = !interest || candidate.interests.split(', ').includes(interest);
    const matchesName = normalizeName(candidate.name).includes(search);
    return matchesTime && matchesPlace && matchesName;
  });
  filtered.sort((first, second) => {
    if (sortOrder.value === 'name-asc') return first.name.localeCompare(second.name, 'pt-BR');
    if (sortOrder.value === 'name-desc') return second.name.localeCompare(first.name, 'pt-BR');
    const firstDate = first.delivered.split('/').reverse().join('-');
    const secondDate = second.delivered.split('/').reverse().join('-');
    return sortOrder.value === 'oldest'
      ? firstDate.localeCompare(secondDate)
      : secondDate.localeCompare(firstDate);
  });
  tableBody.replaceChildren();
  for (const candidate of filtered) {
    const row = document.createElement('tr');
    for (const value of Object.values(candidate)) {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    }
    tableBody.append(row);
  }
  if (filtered.length === 0) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 8;
    cell.textContent = 'Nenhum candidato encontrado para a busca e os filtros selecionados.';
    row.append(cell);
    tableBody.append(row);
  }
  document.querySelector('#candidate-count').textContent = `${filtered.length} de ${candidates.length} candidatos`;
}
filters.addEventListener('change', renderCandidates);
nameSearch.addEventListener('input', renderCandidates);
filters.addEventListener('submit', event => event.preventDefault());
filters.addEventListener('reset', () => {
  nameSearch.value = '';
  sortOrder.value = 'newest';
  availabilityFilter.value = '';
  interestFilter.value = '';
  renderCandidates();
});
renderCandidates();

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
