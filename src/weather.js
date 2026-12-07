export function describeWeather(code) {
  if (code === 0) return 'Clear sky';
  if (code === 1) return 'Mostly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code === 45 || code === 48) return 'Misty';
  if ([51, 53, 55, 56, 57].includes(code)) return 'Light drizzle';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rain showers';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snowfall';
  if ([95, 96, 99].includes(code)) return 'Thunderstorms';
  return 'Changing skies';
}

export function weatherIcon(code) {
  if (code === 0 || code === 1) return 'sun';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code)) return 'rain';
  return 'cloud';
}

export function getOutfitSuggestion(weather) {
  const { temperature, code = 0, wind = 0, precipitation = 0, uv = 0 } = weather;
  const snow = [71, 73, 75, 77, 85, 86].includes(code);
  const wetWeather = precipitation >= 35 || snow || [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(code);
  let base;
  if (temperature < 5) base = { title: 'Bundle up, nice and warm.', description: 'It’s properly chilly out there. A few cozy layers will make the trip much nicer.', items: ['A warm coat with a scarf', 'A sweater over a base layer', 'Closed shoes and warm socks'] };
  else if (temperature < 12) base = { title: 'Bring a cozy extra layer.', description: 'Cool air calls for a jacket you can take off if the day warms up.', items: ['A light-to-medium jacket', 'A long-sleeve top or knit', 'Comfortable closed-toe shoes'] };
  else if (temperature < 19) base = { title: 'Light layers are your friend.', description: 'A comfortable in-between day. Layering gives you options as the temperature shifts.', items: ['A light overshirt or cardigan', 'A breathable top', 'Everyday shoes you can walk in'] };
  else if (temperature < 27) base = { title: 'Keep it light and easy.', description: 'Comfortable weather for simple, breathable pieces and a relaxed layer just in case.', items: ['A cotton or linen top', 'Lightweight trousers or a skirt', 'A thin layer for shady spots'] };
  else base = { title: 'Choose cool, breathable pieces.', description: 'Warm conditions are easier with loose-fitting clothes and fabrics that let air through.', items: ['A loose cotton or linen outfit', 'Light colors if you like them', 'Sandals or airy shoes'] };

  const items = [...base.items];
  let tip = 'Check how it feels outside before you leave, and adjust for your own comfort.';
  if (wetWeather) {
    if (snow) {
      base.title = 'Warm, grippy layers for snowy weather.';
      base.description = 'Snow can make it feel colder and slippery underfoot. Choose warmth and shoes with grip.';
      items[0] = 'A warm, water-resistant coat';
      items[2] = 'Water-resistant shoes with good grip';
      tip = 'A hat and gloves can make time outside more comfortable.';
    } else {
      base.title = 'A rain-ready layer will help.';
      base.description = 'There may be showers around, so a light waterproof layer makes plans easier.';
      items[0] = 'A light waterproof jacket';
      items[2] = 'Shoes that can handle a wet sidewalk';
      tip = 'A compact umbrella is a handy backup if you have room to carry one.';
    }
  } else if (wind >= 30) {
    items[0] = temperature >= 19 ? 'A light wind-resistant overshirt' : 'A wind-resistant jacket';
    tip = 'A layer that closes at the neck can feel more comfortable in gusts.';
  }
  if (uv >= 6 && !wetWeather) tip = 'Sunglasses, shade, and sunscreen can make a bright day more comfortable.';
  else if (uv >= 3 && !wetWeather) tip = 'Sunglasses can be useful during the brighter parts of the day.';
  return { ...base, items, tip };
}

export function currentHourIndex(hourlyTimes, currentTime) {
  if (!Array.isArray(hourlyTimes) || !hourlyTimes.length || typeof currentTime !== 'string') return -1;
  const target = Date.parse(currentTime);
  if (!Number.isFinite(target)) return -1;
  let best = -1; let difference = Infinity;
  hourlyTimes.forEach((time, index) => {
    const value = Date.parse(time);
    const delta = Math.abs(value - target);
    if (Number.isFinite(value) && delta < difference) { best = index; difference = delta; }
  });
  return difference <= 90 * 60 * 1000 ? best : -1;
}
