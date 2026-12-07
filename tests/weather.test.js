import test from 'node:test';
import assert from 'node:assert/strict';
import { currentHourIndex, describeWeather, getOutfitSuggestion, weatherIcon } from '../src/weather.js';

test('describes common WMO weather codes and picks matching icons', () => {
  assert.equal(describeWeather(0), 'Clear sky');
  assert.equal(describeWeather(61), 'Rain showers');
  assert.equal(describeWeather(95), 'Thunderstorms');
  assert.equal(describeWeather(999), 'Changing skies');
  assert.equal(weatherIcon(0), 'sun');
  assert.equal(weatherIcon(3), 'cloud');
  assert.equal(weatherIcon(71), 'snow');
});

test('suggests warmer layers when it is cold and breathable pieces when hot', () => {
  assert.match(getOutfitSuggestion({ temperature: 2 }).items.join(' '), /warm coat/i);
  assert.match(getOutfitSuggestion({ temperature: 31 }).description, /Warm conditions/i);
});

test('rain overrides the base outfit and recommends wet weather gear', () => {
  const suggestion = getOutfitSuggestion({ temperature: 24, code: 61, precipitation: 80 });
  assert.match(suggestion.title, /rain-ready/i);
  assert.match(suggestion.items.join(' '), /waterproof jacket/i);
  assert.match(suggestion.tip, /umbrella/i);
});

test('snow suggests warm water-resistant layers and shoes with grip', () => {
  const suggestion = getOutfitSuggestion({ temperature: -2, code: 71 });
  assert.match(suggestion.title, /snowy weather/i);
  assert.match(suggestion.items.join(' '), /water-resistant coat/i);
  assert.match(suggestion.items.join(' '), /good grip/i);
});

test('wind and high UV add relevant practical tips', () => {
  assert.match(getOutfitSuggestion({ temperature: 14, wind: 35 }).items.join(' '), /wind-resistant/i);
  assert.match(getOutfitSuggestion({ temperature: 24, uv: 8 }).tip, /sunscreen/i);
});

test('matches hourly precipitation probability to current local forecast time', () => {
  assert.equal(currentHourIndex(['2026-12-07T09:00', '2026-12-07T10:00', '2026-12-07T11:00'], '2026-12-07T10:12'), 1);
  assert.equal(currentHourIndex(['2026-12-07T09:00'], 'invalid'), -1);
  assert.equal(currentHourIndex([], '2026-12-07T09:00'), -1);
});
