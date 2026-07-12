export function evaluate(pokemon, category, operator, value)
{
    const data = pokemon[category];

    switch (operator)
	{
        case "=":
            return data === value;

        case "includes":
            return Array.isArray(data) && data.includes(value);

			case "notIncludes":
    	return Array.isArray(data) && !data.includes(value);

        case "startsWith":
            return typeof data === "string" && data.startsWith(value);

        case "length":
            return Array.isArray(data) && data.length === value;

        case "notEmpty":
            return Array.isArray(data) && data.length > 0;

		case "empty":
    		return Array.isArray(data) && data.length === 0;

        case "<":
            return data < value;

        case "<=":
            return data <= value;

        case ">":
            return data > value;

        case ">=":
            return data >= value;

		case "!=":
    		return data !== value;

        default:
            console.warn(`Operador desconocido: ${operator}`);
            return false;
    }
}
