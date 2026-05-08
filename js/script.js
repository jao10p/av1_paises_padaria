const apiURL = 'https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,cca3';
const cardContainer = document.getElementById('countries-container');
const statusContainer = document.getElementById('status-container');

async function fetchCountries() {
  try {
    showLoading('Buscando países...');
    const response = await fetch(apiURL);
    if (!response.ok) {
      throw new Error('Erro ao carregar dados da API.');
    }
    const countries = await response.json();
    renderCountryCards(countries);
  } catch (error) {
    showError('Não foi possível carregar os países. Tente novamente mais tarde.');
    console.error(error);
  }
}

function showLoading(message) {
  statusContainer.innerHTML = `
    <div class="status-box d-flex flex-column align-items-center justify-content-center text-secondary">
      <div class="spinner-border text-primary mb-3" role="status"><span class="visually-hidden">Carregando...</span></div>
      <p class="mb-0">${message}</p>
    </div>
  `;
}

function showError(message) {
  statusContainer.innerHTML = `
    <div class="status-box alert alert-danger d-flex align-items-center justify-content-center" role="alert">
      <div>${message}</div>
    </div>
  `;
}

function renderCountryCards(countries) {
  if (!countries || countries.length === 0) {
    showError('Nenhum país encontrado.');
    return;
  }
  statusContainer.innerHTML = '';
  const sorted = countries.sort((a, b) => a.name.common.localeCompare(b.name.common, 'pt-BR'));
  const cards = sorted.map(createCountryCard).join('');
  cardContainer.innerHTML = cards;
}

function createCountryCard(country) {
  const name = country.name.common || '—';
  const capital = Array.isArray(country.capital) ? country.capital[0] : '—';
  const region = country.region || '—';
  const population = country.population ? numberWithSeparator(country.population) : '—';
  const flag = country.flags?.svg || country.flags?.png || '';
  const countryCode = country.cca3 || '';

  return `
    <div class="col-sm-6 col-lg-4">
      <article class="card card-country h-100 shadow-sm border-0">
        <img src="${flag}" class="card-img-top" alt="Bandeira de ${name}" loading="lazy">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${name}</h5>
          <p class="card-text mb-1"><strong>Capital:</strong> ${capital}</p>
          <p class="card-text mb-1"><strong>Região:</strong> ${region}</p>
          <p class="card-text mb-3"><strong>População:</strong> ${population}</p>
          <div class="mt-auto">
            <a href="detalhes.html?code=${countryCode}" class="btn btn-primary w-100">Ver detalhes</a>
          </div>
        </div>
      </article>
    </div>
  `;
}

function numberWithSeparator(value) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

fetchCountries();
