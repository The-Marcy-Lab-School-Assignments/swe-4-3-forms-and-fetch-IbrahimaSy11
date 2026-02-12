import { getRandomPokemon, postDiscoveredPokemon } from "./fetch-helpers.js";
import { renderPokemon, renderError, renderSuccess } from "./dom-helpers.js";

const discoverBtn = document.querySelector("#discover-button");
const captureForm = document.querySelector("#capture-form");

async function fetchAndShowPokemon() {
  const { data, error } = await getRandomPokemon();

  if (error) {
    renderSuccess("");
    renderError(error.message);
    return;
  }

  renderError("");
  renderPokemon(data);
  renderSuccess(`${data.name} was discovered!`);
}

discoverBtn.addEventListener("click", fetchAndShowPokemon);

captureForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(captureForm);
  const values = Object.fromEntries(formData);

  values.isFavorite = captureForm.elements.isFavorite.checked;

  const { data, error } = await postDiscoveredPokemon(values);

  if (error) {
    renderSuccess("");
    renderError("Error: unable to capture Pokémon. Please try again later.");
    return;
  }

  renderError("");
  renderSuccess(`${values.name} (${values.types}) has been captured!`);
  captureForm.reset();
});

fetchAndShowPokemon();
