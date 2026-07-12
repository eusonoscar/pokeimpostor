import { generateRound } from "./generator.js";

import
{
    showLoader,
    hideLoader,
    renderPokemonGrid,
    updateLives,
    updateRound,
    showNeutralMessage,
    showSuccess,
    showFailure,
    showTryAgain,
    revealCards,
    disableSelection,
    disablePokemonCard,
    showGameOver,
    hideGameOver,
    onNext,
    onReset
} from "./ui.js";

let allPokemon = [];

let round = 1;
let lives = 3;
let currentRound = null;

init();

async function init()
{
    showLoader();

    const response = await fetch("./data/pokemon.json");
    allPokemon = await response.json();

    updateLives(lives);
    updateRound(round);

    onNext(nextRound);
    onReset(resetGame);

    await startRound();
}

// Empezar ronda
async function startRound()
{
    showLoader();
	do
	{
    	currentRound = generateRound(allPokemon);
	}
	while (currentRound.cards.length !== 6 || !currentRound.impostor);

    hideLoader();
    showNeutralMessage();
    renderPokemonGrid(currentRound.cards, handlePokemonClick);
}


// Click sobre un Pokémon
function handlePokemonClick(pokemon)
{
    const correct = pokemon.id === currentRound.impostor.id;

    if (correct)
    {
        disableSelection();
        revealCards(currentRound.impostor.id, pokemon.id);
        showSuccess(`${pokemon.name} was the impostor - ${currentRound.rule.message(currentRound.value)}`);
    }

    else
    {
        lives--;
        updateLives(lives);
        disablePokemonCard(pokemon.id);

        if (lives === 0)
        {
            disableSelection();
            revealCards(currentRound.impostor.id, pokemon.id);
            showFailure(`The impostor was ${currentRound.impostor.name} - ${currentRound.rule.message(currentRound.value)}`);
            showGameOver(round);
        }

        else
        {
            showTryAgain(pokemon.name);
        }
    }
}


// Siguiente ronda
async function nextRound()
{
    round++;
    updateRound(round);
    lives = Math.min(3, lives + 1);
    updateLives(lives);
    await startRound();
}


// Reiniciar
function resetGame()
{
    hideGameOver();

    round = 1;
    lives = 3;

    updateRound(round);
    updateLives(lives);

    showNeutralMessage();

    startRound();
}
