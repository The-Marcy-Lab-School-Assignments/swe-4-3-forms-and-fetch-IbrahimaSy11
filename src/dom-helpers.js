const listEl = document.querySelector('#discovered-list');
const errorEl = document.querySelector('#error');
const successEl = document.querySelector('#success');

export function renderPokemon(pokemon) {
  const li = document.createElement('li');
  const img = document.createElement('img');
  const nameEl = document.createElement('p');
  const typesEl = document.createElement('p');

  img.setAttribute('src', pokemon.sprite);
  img.setAttribute('alt', pokemon.name);

  nameEl.textContent = pokemon.name;
  typesEl.textContent = pokemon.types;

  li.append(img);
  li.append(nameEl);
  li.append(typesEl);

  listEl.append(li);
}

export function renderError(message) {
  errorEl.textContent = message;
}

export function renderSuccess(message) {
  successEl.textContent = message;
}
