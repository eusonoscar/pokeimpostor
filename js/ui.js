
// DOM
const loader = document.getElementById("loader");
const game = document.getElementById("game");

const pokemonGrid = document.getElementById("pokemon-grid");

const resultBanner = document.getElementById("result-banner");
const resultTitle = document.getElementById("result-title");
const resultSubtitle = document.getElementById("result-subtitle");

const nextBtn = document.getElementById("next-btn");

const roundDesktop = document.getElementById("round-display");
const roundMobile = document.getElementById("round-display-mobile");

const livesDesktop = document.getElementById("lives-display");
const livesMobile = document.getElementById("lives-display-mobile");

const gameOverModal = document.getElementById("gameover-modal");
const gameOverRounds = document.getElementById("gameover-rounds");
const resetBtn = document.getElementById("reset-btn");


// Loader
export function showLoader()
{
    loader.classList.remove("hidden");
    game.classList.add("hidden");
}

export function hideLoader()
{
    loader.classList.add("hidden");
    game.classList.remove("hidden");
}


// HUD
export function updateRound(round)
{
    roundDesktop.textContent = round;
    roundMobile.textContent = round;
}

export function updateLives(lives)
{
    const hearts = "❤️".repeat(lives);

    livesDesktop.textContent = hearts;
    livesMobile.textContent = hearts;
}


// Grid
export function renderPokemonGrid(cards, onClick)
{
    pokemonGrid.innerHTML = "";

    cards.forEach(pokemon => {

        const card = document.createElement("button");
        card.className = "pokemon-card bg-gray-800 border border-gray-700 rounded-xl p-3 hover:border-yellow-400 transition-all";
        card.dataset.id = pokemon.id;

        card.innerHTML = `
            <img src="${pokemon.sprite}" alt="${pokemon.name}" class="w-28 h-28 mx-auto object-contain mb-2 pointer-events-none">
            <p class="pixel-font text-white text-xs text-center capitalize mt-1 pointer-events-none">${pokemon.name}</p>`;

        card.addEventListener("click", () => onClick(pokemon));

        pokemonGrid.appendChild(card);

    });
}


// Bloquear selección
export function disableSelection()
{
    pokemonGrid.querySelectorAll("button").forEach(card => {

        card.disabled = true;
        card.classList.add("cursor-default");

    });
}

export function disablePokemonCard(id)
{
    const card = document.querySelector(`[data-id="${id}"]`);

    if (!card) return;

    card.disabled = true;
    card.classList.add("opacity-40", "grayscale","cursor-default");
}


// Mostrar resultado
export function showNeutralMessage()
{
    resultBanner.className ="result-banner mb-6 rounded-xl px-6 py-4 text-center bg-gray-800 border border-gray-700";

    resultTitle.textContent = "Find the impostor";
	resultSubtitle.textContent = "All Pokémon share one trait... except one.";

    nextBtn.classList.add("hidden");
}

export function showSuccess(message)
{
    resultBanner.className = "result-banner mb-6 rounded-xl px-6 py-4 text-center bg-green-900 border border-green-500";

    resultTitle.textContent = "¡Correct!";
    resultSubtitle.textContent = message;

    nextBtn.classList.remove("hidden");
}

export function showFailure(message)
{
    resultBanner.className = "result-banner mb-6 rounded-xl px-6 py-4 text-center bg-red-900 border border-red-500";

    resultTitle.textContent = "¡Game Over!";
    resultSubtitle.textContent = message;

    nextBtn.classList.remove("hidden");
}

export function showTryAgain(name)
{
    resultBanner.className = "result-banner mb-6 rounded-xl px-6 py-4 text-center bg-yellow-900 border border-yellow-500";

    resultTitle.textContent = "¡Keep trying!";
    resultSubtitle.textContent = `${name} is not the impostor.`;

    nextBtn.classList.add("hidden");
}


// Marcar cartas
export function revealCards(impostorId, selectedId)
{
    pokemonGrid.querySelectorAll("button").forEach(card => {

        const id = Number(card.dataset.id);

        if (id === impostorId)
		{
            card.classList.add("border-green-500", "ring-4","ring-green-500");
        }

		else
		{
            card.classList.add("opacity-50");
        }

        if (id === selectedId && id !== impostorId)
		{
            card.classList.remove("opacity-50");
            card.classList.add("border-red-500", "ring-4", "ring-red-500");
        }
    });
}


// Game Over
export function showGameOver(round)
{
    gameOverRounds.textContent = round;
    gameOverModal.classList.remove("hidden");
}

export function hideGameOver()
{
    gameOverModal.classList.add("hidden");
}


// Eventos
export function onNext(callback)
{
    nextBtn.onclick = callback;
}

export function onReset(callback)
{
    resetBtn.onclick = callback;
}
