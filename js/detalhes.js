const detailContent = document.getElementById('detail-content');
const detailStatus = document.getElementById('detail-status');
const backButton = document.getElementById('back-button');

backButton.addEventListener('click', () => {
  window.history.back();
});

async function fetchCountryByCode(code) {
  const url = `https://restcountries.com/v3.1/alpha/${encodeURIComponent(code)}?fields=name,flags,capital,region,subregion,population,area,languages,currencies,continents,maps`;
  try {
    showLoading('Carregando detalhes do país...');
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Dados não encontrados.');
    }
    const result = await response.json();
    const country = Array.isArray(result) ? result[0] : result;
    if (!country) {
      throw new Error('País não disponível.');
    }
    renderCountryDetail(country);
  } catch (error) {
    console.error(error);
    showError('Não foi possível carregar os dados deste país. Verifique o código ou tente novamente.');
  }
}

function showLoading(message) {
  detailContent.innerHTML = '';
  detailStatus.innerHTML = `
    <div class="status-box d-flex flex-column align-items-center justify-content-center text-secondary">
      <div class="spinner-border text-primary mb-3" role="status"><span class="visually-hidden">Carregando...</span></div>
      <p class="mb-0">${message}</p>
    </div>
  `;
}

function showError(message) {
  detailStatus.innerHTML = `
    <div class="status-box alert alert-danger d-flex align-items-center justify-content-center" role="alert">
      <div>${message}</div>
    </div>
  `;
}

function renderCountryDetail(country) {
  detailStatus.innerHTML = '';
  const officialName = country.name?.official || '—';
  const flag = country.flags?.svg || country.flags?.png || '';
  const capital = Array.isArray(country.capital) ? country.capital.join(', ') : '—';
  const population = country.population ? numberWithSeparator(country.population) : '—';
  const region = country.region || '—';
  const subregion = country.subregion || '—';
  const area = country.area ? `${numberWithSeparator(country.area)} km²` : '—';
  const continent = Array.isArray(country.continents) ? country.continents.join(', ') : country.continents || '—';
  const languages = country.languages ? Object.values(country.languages).join(', ') : '—';
  const currencies = country.currencies ? formatCurrencies(country.currencies) : '—';
  const googleMapsUrl = country.maps?.googleMaps || '';
  const mapUrl = createMapUrl(googleMapsUrl, officialName);

  detailContent.innerHTML = `
    <div class="col-12 col-lg-5">
      <div class="card shadow-sm border-0">
        <img src="${flag}" class="card-img-top" alt="Bandeira de ${officialName}">
        <div class="card-body">
          <h2 class="card-title mb-3">${officialName}</h2>
          <p class="card-text mb-2"><span class="detail-label">Capital:</span> ${capital}</p>
          <p class="card-text mb-2"><span class="detail-label">Região:</span> ${region}</p>
          <p class="card-text mb-2"><span class="detail-label">Sub-região:</span> ${subregion}</p>
          <p class="card-text mb-2"><span class="detail-label">População:</span> ${population}</p>
          <p class="card-text mb-2"><span class="detail-label">Área:</span> ${area}</p>
          <p class="card-text mb-2"><span class="detail-label">Continente:</span> ${continent}</p>
          <p class="card-text mb-2"><span class="detail-label">Idiomas:</span> ${languages}</p>
          <p class="card-text mb-0"><span class="detail-label">Moedas:</span> ${currencies}</p>
        </div>
      </div>
    </div>
    <div class="col-12 col-lg-7">
      <div class="card shadow-sm border-0 h-100">
        <div class="card-body d-flex flex-column">
          <h3 class="mb-3">Localização</h3>
          <iframe class="map-frame" src="${mapUrl}" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </div>
  `;
}

function numberWithSeparator(value) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function formatCurrencies(currencies) {
  return Object.values(currencies)
    .map((currency) => `${currency.name} (${currency.symbol || ''})`.trim())
    .join(', ');
}

function createMapUrl(googleMapsUrl, countryName) {
  if (googleMapsUrl) {
    return googleMapsUrl;
  }
  return `https://www.google.com/maps?q=${encodeURIComponent(countryName)}&z=3&output=embed`;
}

function getCountryCodeFromQuery() {
  const params = new URLSearchParams(window.location.search);
  return params.get('code');
}

const countryCode = getCountryCodeFromQuery();
if (!countryCode) {
  showError('Parâmetro de código do país não encontrado na URL. Volte para a lista e selecione um país.');
} else {
  fetchCountryByCode(countryCode);
}
