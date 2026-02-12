const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

export async function getRandomPokemon() {
  try {
    const id = Math.floor(Math.random() * 150) + 1;

    const res = await fetch(`${BASE_URL}/${id}`);

    if (!res.ok) {
      throw new Error(`Request failed: ${res.status}`);
    }

    const json = await res.json();

    const typeList = json.types
      .map((item) => item.type.name)
      .join(', ');

    const pokemon = {
      name: json.name,
      types: typeList,
      sprite: json.sprites.front_default,
    };

    return { data: pokemon, error: null };
  } catch (err) {
    console.error(err);
    return { data: null, error: err };
  }
}

export async function postDiscoveredPokemon(values) {
  try {
    const res = await fetch('https://formspree.io/f/maqdqzlk', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(values),
    });

    if (!res.ok) {
      throw new Error(`Request failed: ${res.status}`);
    }

    const json = await res.json();
    return { data: json, error: null };
  } catch (err) {
    return { data: null, error: err };
  }
}
