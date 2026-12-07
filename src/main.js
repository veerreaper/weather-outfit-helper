import './styles.css';
import { currentHourIndex, describeWeather, getOutfitSuggestion, weatherIcon } from './weather.js';

const root = document.querySelector('#app');
const state = { unit: 'C', place: null, weather: null, loading: false, error: '', query: '' };
let activeController;
const icon = (name, size = 20) => {
  const paths = {
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    cloud: '<path d="M20 16.2A4.8 4.8 0 0 0 18 7h-1.2A7 7 0 1 0 5 17h13a3 3 0 0 0 2- .8Z"/>',
    rain: '<path d="M20 15.5A4.5 4.5 0 0 0 18 7h-1.1A7 7 0 1 0 5 17h13a3 3 0 0 0 2-1.5Z"/><path d="m8 19-1 3m6-3-1 3m6-3-1 3"/>',
    snow: '<path d="M20 16.2A4.8 4.8 0 0 0 18 7h-1.2A7 7 0 1 0 5 17h13a3 3 0 0 0 2- .8Z"/><path d="m8 19 1 1m-1 0 1-1m5 0 1 1m-1 0 1-1m4 0 1 1m-1 0 1-1"/>',
    wind: '<path d="M3 8h12a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h7a3 3 0 1 1-3 3"/>',
    drop: '<path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z"/>',
    sparkle: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1 2.5 2 1-2 1L19 21l-1-2.5-2-1 2-1L19 14Z"/>',
    arrow: '<path d="M7 17 17 7M7 7h10v10"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.sparkle}</svg>`;
};

function render() {
  const weather = state.weather;
  const suggestion = weather ? getOutfitSuggestion(weather) : null;
  const temp = weather ? Math.round(state.unit === 'C' ? weather.temperature : weather.temperature * 9 / 5 + 32) : null;
  const apparent = weather ? Math.round(state.unit === 'C' ? weather.apparent : weather.apparent * 9 / 5 + 32) : null;
  root.innerHTML = `
    <header class="topbar"><a class="brand" href="#" aria-label="Dayform home"><span class="brand-mark">${icon('sun', 19)}</span>dayform</a><span class="topline">A little help getting dressed</span><div class="unit-switch" aria-label="Temperature units"><button data-unit="C" class="${state.unit === 'C' ? 'selected' : ''}" aria-pressed="${state.unit === 'C'}">°C</button><button data-unit="F" class="${state.unit === 'F' ? 'selected' : ''}" aria-pressed="${state.unit === 'F'}">°F</button></div></header>
    <main class="page">
      <section class="intro"><p class="eyebrow">YOUR DAY, DRESSED WELL</p><h1>What’s the weather<br/>asking you to wear?</h1><p class="intro-copy">A quick forecast, a thoughtful outfit idea,<br class="desktop-break"/> and a little more ease before you head out.</p></section>
    <form class="search-card" id="search-form"><label for="city">Where are you getting dressed?</label><div class="search-row"><span class="search-icon">${icon('pin', 19)}</span><input id="city" name="city" type="search" placeholder="Search a city — e.g. Jaipur" autocomplete="off" maxlength="80" value="${escapeAttr(state.query || state.place?.name || '')}" required/><button class="search-button" type="submit" ${state.loading ? 'disabled' : ''}>${state.loading ? '<span class="spinner"></span>Checking' : `${icon('search', 17)}<span>Get my outfit</span>`}</button></div><p class="search-hint">${state.place ? `${escapeHtml(state.place.name)}${state.place.country ? `, ${escapeHtml(state.place.country)}` : ''}` : 'We use your city only to look up its forecast.'}</p></form>
      ${state.error ? `<div class="error-banner" role="alert">${escapeHtml(state.error)}</div>` : ''}
      ${weather && suggestion ? `<section class="results" aria-live="polite"><div class="weather-card"><div class="weather-top"><div><p class="eyebrow">RIGHT NOW IN ${escapeHtml((state.place?.name || 'YOUR CITY').toUpperCase())}</p><h2>${describeWeather(weather.code)}</h2></div><div class="weather-glyph">${icon(weatherIcon(weather.code), 48)}</div></div><div class="temperature-row"><strong>${temp}°</strong><span>${describeWeather(weather.code)}<small>Feels like ${apparent}°${state.unit}</small></span></div><div class="weather-meta"><div>${icon('wind', 18)}<span><b>${Math.round(weather.wind)} km/h</b><small>Wind</small></span></div><div>${icon('drop', 18)}<span><b>${Math.round(weather.precipitation)}%</b><small>Rain chance</small></span></div><div>${icon('sun', 18)}<span><b>${Math.round(weather.uv)}</b><small>UV today</small></span></div></div><p class="updated">Forecast via Open-Meteo · ${escapeHtml(weather.timeLabel)}</p></div>
      <article class="outfit-card"><div class="outfit-heading"><span class="outfit-icon">${icon('sparkle', 21)}</span><div><p class="eyebrow">A SIMPLE OUTFIT IDEA</p><span class="confidence">Made for today’s conditions</span></div></div><h2>${escapeHtml(suggestion.title)}</h2><p class="outfit-copy">${escapeHtml(suggestion.description)}</p><div class="outfit-list">${suggestion.items.map((item, index) => `<div class="outfit-item"><span class="item-number">0${index + 1}</span><span>${escapeHtml(item)}</span></div>`).join('')}</div><div class="tip">${icon('sparkle', 16)}<p><b>One more thing</b>${escapeHtml(suggestion.tip)}</p></div><p class="gentle-note">A suggestion, not a rule. Wear what feels like you.</p></article></section>` : `
      <section class="empty-state"><div class="empty-illustration"><div class="sun-disc"></div><div class="cloud-shape"></div><span class="tiny-star star-a">✳</span><span class="tiny-star star-b">✧</span></div><h2>Your forecast, with a little style.</h2><p>Search for a city to see the weather<br/>and get an outfit idea for the day.</p><div class="example-chips"><span>☀︎ Sunny days</span><span>☂ Rainy plans</span><span>✳ Breezy mornings</span></div></section>`}
      <footer class="footer"><span>DAYFORM</span><span class="footer-dot">·</span><span>Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo ${icon('arrow', 11)}</a></span><span class="footer-note">Dress for the day you have.</span></footer>
    </main>`;
  root.querySelectorAll('[data-unit]').forEach(button => button.addEventListener('click', () => { state.unit = button.dataset.unit; render(); }));
  root.querySelector('#search-form').addEventListener('submit', submitSearch);
}

function escapeHtml(value) { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char])); }
function escapeAttr(value) { return escapeHtml(value); }

async function submitSearch(event) {
  event.preventDefault();
  const input = root.querySelector('#city'); const city = input.value.trim();
  if (!city) { input.focus(); return; }
  state.query = city; activeController?.abort(); activeController = new AbortController();
  const { signal } = activeController; state.loading = true; state.error = ''; render();
  try {
    const geoUrl = new URL('https://geocoding-api.open-meteo.com/v1/search');
    geoUrl.search = new URLSearchParams({ name: city, count: '1', language: 'en', format: 'json' });
    const geoResponse = await fetch(geoUrl, { signal });
    if (!geoResponse.ok) throw new Error('City search is unavailable right now. Please try again.');
    const geo = await geoResponse.json(); const place = geo.results?.[0];
    if (!place) throw new Error('We couldn’t find that city. Check the spelling or try a nearby city.');
    const forecastUrl = new URL('https://api.open-meteo.com/v1/forecast');
    forecastUrl.search = new URLSearchParams({ latitude: String(place.latitude), longitude: String(place.longitude), current: 'temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m', hourly: 'precipitation_probability', daily: 'uv_index_max', forecast_days: '1', timezone: 'auto' });
    const forecastResponse = await fetch(forecastUrl, { signal });
    if (!forecastResponse.ok) throw new Error('The forecast could not load. Please try again in a moment.');
    const forecast = await forecastResponse.json();
    if (!forecast.current || !Number.isFinite(forecast.current.temperature_2m)) throw new Error('The forecast response was incomplete. Please try another city.');
    if (signal.aborted) return;
    state.place = { name: place.name, country: place.country || '' }; state.query = place.name;
    const hour = currentHourIndex(forecast.hourly?.time, forecast.current.time);
    state.weather = { temperature: forecast.current.temperature_2m, apparent: forecast.current.apparent_temperature, code: forecast.current.weather_code, wind: forecast.current.wind_speed_10m, precipitation: hour >= 0 ? forecast.hourly?.precipitation_probability?.[hour] ?? 0 : 0, uv: forecast.daily?.uv_index_max?.[0] ?? 0, timeLabel: forecast.current.time?.replace('T', ' ') || 'Current conditions' };
  } catch (error) {
    if (error.name !== 'AbortError') state.error = error instanceof TypeError ? 'Could not reach the weather service. Check your internet connection and try again.' : error.message;
  } finally {
    if (!signal.aborted) { state.loading = false; render(); }
  }
}

render();
