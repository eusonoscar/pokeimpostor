export const categories = [

    // Nombre
    {
        id: "name",
        rules: [
            {
                id: "startsWith",
                operator: "startsWith",
                message: value => `All Pokémon start with the letter ${value.toUpperCase()}`,
				poolFilters: [
					{ category: "is_mythical", operator: "=", value: false },
					{ category: "is_legendary", operator: "=", value: false }
                ]
            }
        ]
    },

    // Tipos
	{
		id: "types",
		rules: [
			{
				id: "includes",
				operator: "includes",
				message: value => `All Pokémon are of type ${value}`,
				poolFilters: [
					{ category: "is_mythical", operator: "=", value: false },
					{ category: "is_legendary", operator: "=", value: false }
                ],
				impostorFilters: [
					{ category: "is_mythical", operator: "=", value: false },
					{ category: "is_legendary", operator: "=", value: false }
                ]
			}
		]
	},

	// Número de tipos
	{
		id: "type_count",
		rules: [
			{
				id: "equals",
				operator: "=",
				message: value => `All Pokémon have ${value} type${value > 1 ? "s" : ""}`,
				poolFilters: [
					{ category: "is_mythical", operator: "=", value: false },
					{ category: "is_legendary", operator: "=", value: false }
                ]
			}
		]
	},

    // Debilidades x2
    {
        id: "weaknesses_x2",
        rules: [
            {
                id: "includes",
                operator: "includes",
                message: value => `All Pokémon are 2x weak to ${value}`,
				poolFilters: [
					{ category: "is_mythical", operator: "=", value: false },
					{ category: "is_legendary", operator: "=", value: false }
                ]
            }
        ]
    },

    // Debilidades x4
    {
        id: "weaknesses_x4",
        rules: [
            {
                id: "notEmpty",
                operator: "notEmpty",
                message: () => `All Pokémon have some 4x weakness`
            },

            {
                id: "includes",
                operator: "includes",
                message: value => `All Pokémon are 4x weak to ${value}`
            }
        ]
    },

    // Habilidades
    {
        id: "abilities",
        rules: [
            {
                id: "includes",
                operator: "includes",
                message: value => `All Pokémon have the ability ${value}`
            }
        ]
    },

    // Generación
    {
        id: "generation",
        rules: [
            {
                id: "equals",
                operator: "=",
                message: value => `All Pokémon belong to generation ${value}`,
				poolFilters: [
					{ category: "is_mythical", operator: "=", value: false },
					{ category: "is_legendary", operator: "=", value: false }
                ],
            }
        ]
    },

    // Género
    {
        id: "gender",
        rules: [
            {
                id: "equals",
                operator: "=",
                message: value => `All Pokémon have gender ${value}`,
				poolFilters: [
                    { category: "gender", operator: "!=", value: "both" },
					{ category: "is_mythical", operator: "=", value: false },
					{ category: "is_legendary", operator: "=", value: false }
                ],
				impostorFilters: [
					{ category: "gender", operator: "!=", value: "both" }
				]
            }
        ]
    },

    // Legendario
    {
        id: "is_legendary",
        rules: [
            {
                id: "true",
                operator: "=",
                value: true,
                message: () => `All Pokémon are legendary`,
                impostorFilters: [
                    { category: "is_mythical", operator: "=", value: true }
                ]
            }
        ]
    },

    // Singular
    {
        id: "is_mythical",
        rules: [
            {
                id: "true",
                operator: "=",
                value: true,
                message: () => `All Pokémon are mythical`,
                impostorFilters: [
                    { category: "is_legendary", operator: "=", value: true }
                ]
            }
        ]
    },

    // Bebé
    {
        id: "is_baby",
        rules: [
            {
                id: "true",
                operator: "=",
                value: true,
                message: () => `All are baby Pokémon.`,
                impostorFilters: [
                    { category: "evolution_stage", operator: "=", value: 1 },
                    { category: "evolution_line_length", operator: "=", value: 3 }
                ]
            }
        ]
    },

    // Inicial
    {
        id: "is_starter",
        rules: [
            {
                id: "true",
                operator: "=",
                value: true,
                message: () => `All Pókemon are starters`,
				impostorFilters: [
                    { category: "is_legendary", operator: "=", value: false },
                    { category: "is_mythical", operator: "=", value: false }
                ]
            }
        ]
    },

    // Evolución
    {
        id: "has_evolution",
        rules: [
            {
                id: "true",
                operator: "=",
                value: true,
                message: () => `All can evolve`,
				poolFilters: [
                    { category: "evolution_line_length", operator: "=", value: 3 },
					{ category: "evolution_stage", operator: "=", value: 1 }
                ],
				impostorFilters: [
                    { category: "evolution_line_length", operator: "=", value: 1 },
					{ category: "is_legendary", operator: "=", value: false },
                    { category: "is_mythical", operator: "=", value: false }
                ]
            },

            {
                id: "false",
                operator: "=",
                value: false,
                message: () => `None can evolve`,
                poolFilters: [
                    { category: "evolution_line_length", operator: "=", value: 1 },
                    { category: "is_legendary", operator: "=", value: false },
                    { category: "is_mythical", operator: "=", value: false }
                ]
            }
        ]
    },

    // Etapa evolutiva
    {
        id: "evolution_stage",
        rules: [
            {
                id: "equals",
                operator: "=",
               	message: value => `All are in evolution stage ${value}`,
				poolFilters: [
                    { category: "evolution_line_length", operator: "=", value: 3 },
                    { category: "is_legendary", operator: "=", value: false },
                    { category: "is_mythical", operator: "=", value: false }
                ],
				impostorFilters: [
                    { category: "is_legendary", operator: "=", value: false },
                    { category: "is_mythical", operator: "=", value: false }
                ]
            }
        ]
    },

    // Formas regionales
    {
        id: "regional_forms",
        rules: [
            {
                id: "notEmpty",
                operator: "notEmpty",
                message: () => `All have some regional form`,
				impostorFilters: [
                    { category: "paradox_forms", operator: "notIncludes", value: "past" },
					{ category: "paradox_forms", operator: "notIncludes", value: "future" },
					{ category: "has_special_forms", operator: "=", value: "false" }
                ]
            },

            {
                id: "includes",
                operator: "includes",
                message: value => `All have a regional form of ${value}`,
				impostorFilters: [
                    { category: "paradox_forms", operator: "notIncludes", value: "past" },
					{ category: "paradox_forms", operator: "notIncludes", value: "future" },
					{ category: "has_special_forms", operator: "=", value: "false" }
                ]
            }
        ]
    },

    // Formas Paradoja
    {
        id: "paradox_forms",
        rules: [
            {
                id: "notEmpty",
                operator: "notEmpty",
                message: () => `All have a Paradox form`,
				impostorFilters: [
                    { category: "evolution_stage", operator: "=", value: 3 }
                ]
            },

            {
                id: "includes",
                operator: "includes",
                message: value => `All have a ${value} Paradox form`,
				impostorFilters: [
                    { category: "evolution_stage", operator: "=", value: 3 }
                ]
            }
        ]
    },

	// Métodos de evolucion
	{
		id: "evolution_methods",
		rules: [
			{
				id: "includes",
				operator: "includes",
				message: value => `All evolve by method ${value}`,
				poolFilters: [
					{ category: "evolution_methods", operator: "notIncludes", value: "level_up" },
					{ category: "evolution_methods", operator: "notIncludes", value: "other" },
					{ category: "evolution_methods", operator: "notIncludes", value: "item_consumable" }
				],
				impostorFilters: [
					{ category: "evolution_methods", operator: "notIncludes", value: "other" },
					{ category: "evolution_methods", operator: "notIncludes", value: "item_consumable" },
					{ category: "evolution_stage", operator: "<", value: 3 },
					{ category: "is_legendary", operator: "=", value: false },
                    { category: "is_mythical", operator: "=", value: false }
				]
			}
		]
	},

	//Condiciones de evolucion
	{
		id: "evolution_conditions",
		rules: [
			{
				id: "includes",
				operator: "includes",
				message: value => `All meet the evolution condition ${value}`,
				poolFilters: [
					{ category: "evolution_conditions", operator: "notIncludes", value: "location" },
					{ category: "evolution_conditions", operator: "notIncludes", value: "other" }
				],
				impostorFilters: [
					{ category: "evolution_conditions", operator: "notIncludes", value: "location" },
					{ category: "evolution_conditions", operator: "notIncludes", value: "other" },
					{ category: "evolution_stage", operator: "<", value: 3 },
					{ category: "is_legendary", operator: "=", value: false },
                    { category: "is_mythical", operator: "=", value: false }
				]
			}
		]
	},

	//Tags
	{
		id: "tags",
		rules: [
			{
				id: "includes",
				operator: "includes",
				message: value => `All Pokémon have the tag ${value}`
			}
		]
	},

	// Inmunidades
	{
		id: "immunities",
		rules: [
			{
				id: "includes",
				operator: "includes",
				message: value => `All are immune to the ${value} type`
			}
		]
	}
];
