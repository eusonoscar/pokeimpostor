import { categories } from "./categories.js";
import { evaluate } from "./evaluator.js";

// Elige una categoría aleatoria
export function pickCategory()
{
    return categories[Math.floor(Math.random() * categories.length)];
}

// Elige una regla aleatoria de la categoría
export function pickRule(category)
{
    return category.rules[Math.floor(Math.random() * category.rules.length)];
}

// Elige un valor aleatorio para una regla
export function pickValue(allPokemon, category, rule)
{
    // La regla ya fija un valor (true, false, etc.)
    if (rule.value !== undefined)
	{
        return rule.value;
    }

    const values = new Set();

    for (const pokemon of allPokemon)
	{
        const data = pokemon[category.id];

        switch (rule.operator)
		{
            case "=":
                values.add(data);
                break;

            case "includes":
                for (const value of data)
				{
                    values.add(value);
                }
                break;

            case "startsWith":
                values.add(data[0]);
                break;

            case "length":
                values.add(data.length);
                break;

            case "notEmpty":
                return undefined;
        }
    }

    const array = [...values];

    return array[Math.floor(Math.random() * array.length)];
}

// Construye el pool de Pokémon válidos
export function buildPool(allPokemon, category, rule, value)
{
    let pool = allPokemon.filter(pokemon => evaluate(pokemon, category.id, rule.operator, value));

    if (rule.poolFilters)
	{
        for (const filter of rule.poolFilters)
		{
            pool = pool.filter(pokemon =>evaluate(pokemon, filter.category, filter.operator, filter.value));
        }
    }

    return pool;
}

// Construye el pool de posibles impostores
export function buildImpostorPool(allPokemon, category, rule, value)
{
    let pool = allPokemon.filter(pokemon => !evaluate(pokemon, category.id, rule.operator, value));

    if (rule.impostorFilters)
	{
        for (const filter of rule.impostorFilters)
		{
            pool = pool.filter(pokemon =>evaluate(pokemon, filter.category, filter.operator, filter.value));
        }
    }

    return pool;
}

// Genera una nueva ronda
export function generateRound(allPokemon)
{
	//const category = categories.find(c => c.id === "evolution_methods");
    const category = pickCategory();
    const rule = pickRule(category);
    const value = pickValue(allPokemon, category, rule);

    const pool = buildPool(allPokemon, category, rule, value);
	const impostorPool = buildImpostorPool(allPokemon, category, rule, value);

    const cards = pickRandom(pool, 5);
    const impostor = pickRandom(impostorPool);

    cards.push(impostor);
    shuffle(cards);

    return { cards, impostor, category, rule, value };
}

// Helpers
function pickRandom(array, amount = 1)
{
    const copy = [...array];
    shuffle(copy);

    return amount === 1 ? copy[0] : copy.slice(0, amount);
}

function shuffle(array)
{
    for (let i = array.length - 1; i > 0; i--)
	{
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
