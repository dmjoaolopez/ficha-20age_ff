const databaseLocal = {
    racas: {
        "Humano": {
            nome: "Humano",
            descricao: "Humanos são a raça mais jovem, versátil e expansiva de Garnet. Sem os instintos aguçados dos demi-humanos, eles compensam com engenhosidade, diplomacia e inovação. Enquanto os Demi-Humanos são mais ligados ao instinto, ao corpo e à sobrevivência, os humanos são movidos pela curiosidade, pela mente e pela magia. Foram responsáveis pela fundação de grandes centros urbanos — como Lucis e Gaia — e pelo florescimento da tecnologia a vapor, engenharia arcana e avanços políticos que moldaram o reino moderno. A força dos humanos não está em sua herança, mas em sua capacidade infinita de aprender, adaptar-se e construir.",
            acoes_raca: [],
            talentos_raca: [
                "erudicao_humana",
                "afinidade_com_tecnologia",
                "espirito_social"
            ]
        },
        "Demi-Humano": {
            nome: "Demi-Humano",
            descricao: "Demi-humanos são uma raça diversa de humanoides que carregam traços animais herdados de antigas linhagens selvagens e espirituais. Suas formas variam amplamente — alguns possuem orelhas alongadas de felinos ou lagomorfos, outros exibem caudas flexíveis, escamas discretas, chifres pequenos ou plumagens brilhantes. A aparência, embora marcante, nunca os afasta completamente da humanidade: falam, pensam e sentem como qualquer outra pessoa, mas carregam instintos aguçados e uma vitalidade singular. Seus povos se espalharam por Garnet ao longo dos séculos, muitos vivendo como caçadores, errantes, artistas, místicos ou batedores. Alguns se integram às grandes cidades como Lucis e Gaia; outros preferem comunidades isoladas próximas à natureza, como bosques ou penhascos. Demi-humanos são curiosos, inquietos e sensíveis a energias sutis do mundo. Muitos possuem afinidade natural com a espiritualidade e com artes marciais que imitam movimentos de feras ancestrais. Cada indivíduo é único, mas todos compartilham o mesmo elo: o equilíbrio entre a razão humana e o instinto primal.",
            acoes_raca: [],
            talentos_raca: [
                "afinidade_feral",
                "visao_noturna",
                "ataques_naturais"
            ]
        }
    },
    talentos: {
        "erudicao_humana": {
            nome: "Erudição Humana",
            origem: "Raça: Humano",
            descricao: "Deve escolher entre Mental ou Social e distribuir um bônus de +2 e um bônus de +1 nos testes de sua preferência."
        },
        "afinidade_com_tecnologia": {
            nome: "Afinidade com Tecnologia",
            origem: "Raça: Humano",
            descricao: "Possui vantagens em testes para identificar ou interagir com dispositivos tecnológicos."
        },
        "espirito_social": {
            nome: "Espírito Social",
            origem: "Raça: Humano",
            descricao: "Humanos se saem bem em negociações, diplomacias e intrigas políticas, permite um teste com vantagem de Persuasão, Intimidação ou Enganação (1x por descanso longo)."
        },
        "afinidade_feral": {
            nome: "Afinidade Feral",
            origem: "Raça: Demi-Humano",
            descricao: "Deve escolher entre Físico ou Cognitivo e distribuir um bônus de +2 e um bônus de +1 nos testes de sua preferência (que faça sentido com o traço feral do personagem)."
        },
        "visao_noturna": {
            nome: "Visão Noturna",
            origem: "Raça: Demi-Humano",
            descricao: "Acostumado a ambientes selvagens, túneis ou noites profundas, você possui Visão no Escuro com alcance de 18 metros; Você enxerga na penumbra como se fosse luz plena, e no escuro como se fosse penumbra; No entanto, você só consegue discernir tons de cinza no escuro."
        },
        "ataques_naturais": {
            nome: "Ataques Naturais",
            origem: "Raça: Demi-Humano",
            descricao: "Você possui traços físicos herdados de sua linhagem bestial — garras, presas, chifres ou outra característica semelhante. Você pode usar estes traços como uma arma natural ao utilizar uma ação Briga, mas causando o dano equivalente a sua Força ou Precisão de acordo com seu traço feral."
        }
    },
    classes: {
        /* ÁGUA */
        "Agua - Black Magic_1": { acoes_classe: ["blizzard"], talentos_classe: [] },
        "Agua - Black Magic_2": { acoes_classe: ["blizzard", "aqualung"], talentos_classe: [] },
        "Agua - Black Magic_3": { acoes_classe: ["blizzard", "aqualung", "blizzara"], talentos_classe: [] },
        "Agua - Black Magic_4": { acoes_classe: ["blizzard", "aqualung", "blizzara", "freeze"], talentos_classe: [] },
        "Agua - Black Magic_5": { acoes_classe: ["blizzard", "aqualung", "blizzara", "freeze", "blizzaga"], talentos_classe: [] },

        "Agua - White Magic_1": { acoes_classe: ["cure"], talentos_classe: [] },
        "Agua - White Magic_2": { acoes_classe: ["cure", "regen"], talentos_classe: [] },
        "Agua - White Magic_3": { acoes_classe: ["cure", "regen", "cura"], talentos_classe: [] },
        "Agua - White Magic_4": { acoes_classe: ["cure", "regen", "cura", "whitewind"], talentos_classe: [] },
        "Agua - White Magic_5": { acoes_classe: ["cure", "regen", "cura", "whitewind", "curaga"], talentos_classe: [] },

        "Agua - Tecnica_1": { acoes_classe: ["sense"], talentos_classe: [] },
        "Agua - Tecnica_2": { acoes_classe: ["sense", "flirt"], talentos_classe: [] },
        "Agua - Tecnica_3": { acoes_classe: ["sense", "flirt", "charge"], talentos_classe: [] },
        "Agua - Tecnica_4": { acoes_classe: ["sense", "flirt", "charge", "sing"], talentos_classe: [] },
        "Agua - Tecnica_5": { acoes_classe: ["sense", "flirt", "charge", "sing", "dualcast"], talentos_classe: [] },

        /* FOGO */
        "Fogo - Black Magic_1": { acoes_classe: ["fire"], talentos_classe: [] },
        "Fogo - Black Magic_2": { acoes_classe: ["fire", "drain"], talentos_classe: [] },
        "Fogo - Black Magic_3": { acoes_classe: ["fire", "drain", "fira"], talentos_classe: [] },
        "Fogo - Black Magic_4": { acoes_classe: ["fire", "drain", "fira", "flare"], talentos_classe: [] },
        "Fogo - Black Magic_5": { acoes_classe: ["fire", "drain", "fira", "flare", "firaga"], talentos_classe: [] },

        "Fogo - White Magic_1": { acoes_classe: ["esuna"], talentos_classe: [] },
        "Fogo - White Magic_2": { acoes_classe: ["esuna", "dispell"], talentos_classe: [] },
        "Fogo - White Magic_3": { acoes_classe: ["esuna", "dispell", "spell_absorb"], talentos_classe: [] },
        "Fogo - White Magic_4": { acoes_classe: ["esuna", "dispell", "spell_absorb", "boost"], talentos_classe: [] },
        "Fogo - White Magic_5": { acoes_classe: ["esuna", "dispell", "spell_absorb", "boost", "immunity"], talentos_classe: [] },

        "Fogo - Tecnica_1": { acoes_classe: ["magic_hammer"], talentos_classe: [] },
        "Fogo - Tecnica_2": { acoes_classe: ["magic_hammer", "grenade"], talentos_classe: [] },
        "Fogo - Tecnica_3": { acoes_classe: ["magic_hammer", "grenade", "dash"], talentos_classe: [] },
        "Fogo - Tecnica_4": { acoes_classe: ["magic_hammer", "grenade", "dash", "rapid_fire"], talentos_classe: [] },
        "Fogo - Tecnica_5": { acoes_classe: ["magic_hammer", "grenade", "dash", "rapid_fire", "roulette"], talentos_classe: [] },

        /* VENTO */
        "Vento - Black Magic_1": { acoes_classe: ["aero"], talentos_classe: [] },
        "Vento - Black Magic_2": { acoes_classe: ["aero", "bio"], talentos_classe: [] },
        "Vento - Black Magic_3": { acoes_classe: ["aero", "bio", "aerora"], talentos_classe: [] },
        "Vento - Black Magic_4": { acoes_classe: ["aero", "bio", "aerora", "tornado"], talentos_classe: [] },
        "Vento - Black Magic_5": { acoes_classe: ["aero", "bio", "aerora", "tornado", "aeroga"], talentos_classe: [] },

        "Vento - White Magic_1": { acoes_classe: ["slow"], talentos_classe: [] },
        "Vento - White Magic_2": { acoes_classe: ["slow", "float"], talentos_classe: [] },
        "Vento - White Magic_3": { acoes_classe: ["slow", "float", "haste"], talentos_classe: [] },
        "Vento - White Magic_4": { acoes_classe: ["slow", "float", "haste", "blink"], talentos_classe: [] },
        "Vento - White Magic_5": { acoes_classe: ["slow", "float", "haste", "blink", "quick"], talentos_classe: [] },

        "Vento - Tecnica_1": { acoes_classe: ["steal"], talentos_classe: [] },
        "Vento - Tecnica_2": { acoes_classe: ["steal", "evade"], talentos_classe: [] },
        "Vento - Tecnica_3": { acoes_classe: ["steal", "evade", "kick"], talentos_classe: [] },
        "Vento - Tecnica_4": { acoes_classe: ["steal", "evade", "kick", "double_attack"], talentos_classe: [] },
        "Vento - Tecnica_5": { acoes_classe: ["steal", "evade", "kick", "double_attack", "bad_breath"], talentos_classe: [] },

        /* TERRA */
        "Terra - Black Magic_1": { acoes_classe: ["stone"], talentos_classe: [] },
        "Terra - Black Magic_2": { acoes_classe: ["stone", "petrify"], talentos_classe: [] },
        "Terra - Black Magic_3": { acoes_classe: ["stone", "petrify", "stonera"], talentos_classe: [] },
        "Terra - Black Magic_4": { acoes_classe: ["stone", "petrify", "stonera", "quake"], talentos_classe: [] },
        "Terra - Black Magic_5": { acoes_classe: ["stone", "petrify", "stonera", "quake", "stonega"], talentos_classe: [] },

        "Terra - White Magic_1": { acoes_classe: ["barrier"], talentos_classe: [] },
        "Terra - White Magic_2": { acoes_classe: ["barrier", "shell"], talentos_classe: [] },
        "Terra - White Magic_3": { acoes_classe: ["barrier", "shell", "berserk"], talentos_classe: [] },
        "Terra - White Magic_4": { acoes_classe: ["barrier", "shell", "berserk", "reflect"], talentos_classe: [] },
        "Terra - White Magic_5": { acoes_classe: ["barrier", "shell", "berserk", "reflect", "wall"], talentos_classe: [] },

        "Terra - Tecnica_1": { acoes_classe: ["provoke"], talentos_classe: [] },
        "Terra - Tecnica_2": { acoes_classe: ["provoke", "cover"], talentos_classe: [] },
        "Terra - Tecnica_3": { acoes_classe: ["provoke", "cover", "power_break"], talentos_classe: [] },
        "Terra - Tecnica_4": { acoes_classe: ["provoke", "cover", "power_break", "armor_break"], talentos_classe: [] },
        "Terra - Tecnica_5": { acoes_classe: ["provoke", "cover", "power_break", "armor_break", "magic_break"], talentos_classe: [] },

        /* LUZ */
        "Luz - Black Magic_1": { acoes_classe: ["thunder"], talentos_classe: [] },
        "Luz - Black Magic_2": { acoes_classe: ["thunder", "blind"], talentos_classe: [] },
        "Luz - Black Magic_3": { acoes_classe: ["thunder", "blind", "thundara"], talentos_classe: [] },
        "Luz - Black Magic_4": { acoes_classe: ["thunder", "blind", "thundara", "luminaire"], talentos_classe: [] },
        "Luz - Black Magic_5": { acoes_classe: ["thunder", "blind", "thundara", "luminaire", "thundaga"], talentos_classe: [] },

        "Luz - White Magic_1": { acoes_classe: ["teleport"], talentos_classe: [] },
        "Luz - White Magic_2": { acoes_classe: ["teleport", "life"], talentos_classe: [] },
        "Luz - White Magic_3": { acoes_classe: ["teleport", "life", "holy"], talentos_classe: [] },
        "Luz - White Magic_4": { acoes_classe: ["teleport", "life", "holy", "preach"], talentos_classe: [] },
        "Luz - White Magic_5": { acoes_classe: ["teleport", "life", "holy", "preach", "auto_life"], talentos_classe: [] },

        "Luz - Tecnica_1": { acoes_classe: ["blitz"], talentos_classe: [] },
        "Luz - Tecnica_2": { acoes_classe: ["blitz", "scare"], talentos_classe: [] },
        "Luz - Tecnica_3": { acoes_classe: ["blitz", "scare", "counter"], talentos_classe: [] },
        "Luz - Tecnica_4": { acoes_classe: ["blitz", "scare", "counter", "matra"], talentos_classe: [] },
        "Luz - Tecnica_5": { acoes_classe: ["blitz", "scare", "counter", "matra", "jump"], talentos_classe: [] },

        /* SOMBRAS */
        "Sombras - Black Magic_1": { acoes_classe: ["gravity"], talentos_classe: [] },
        "Sombras - Black Magic_2": { acoes_classe: ["gravity", "death"], talentos_classe: [] },
        "Sombras - Black Magic_3": { acoes_classe: ["gravity", "death", "gravira"], talentos_classe: [] },
        "Sombras - Black Magic_4": { acoes_classe: ["gravity", "death", "gravira", "ultima"], talentos_classe: [] },
        "Sombras - Black Magic_5": { acoes_classe: ["gravity", "death", "gravira", "ultima", "graviga"], talentos_classe: [] },

        "Sombras - White Magic_1": { acoes_classe: ["spellblade"], talentos_classe: [] },
        "Sombras - White Magic_2": { acoes_classe: ["spellblade", "geomancy"], talentos_classe: [] },
        "Sombras - White Magic_3": { acoes_classe: ["spellblade", "geomancy", "unspell"], talentos_classe: [] },
        "Sombras - White Magic_4": { acoes_classe: ["spellblade", "geomancy", "unspell", "transform"], talentos_classe: [] },
        "Sombras - White Magic_5": { acoes_classe: ["spellblade", "geomancy", "unspell", "transform", "night"], talentos_classe: [] },

        "Sombras - Tecnica_1": { acoes_classe: ["deathblow"], talentos_classe: [] },
        "Sombras - Tecnica_2": { acoes_classe: ["deathblow", "minus_strike"], talentos_classe: [] },
        "Sombras - Tecnica_3": { acoes_classe: ["deathblow", "minus_strike", "beastmaster"], talentos_classe: [] },
        "Sombras - Tecnica_4": { acoes_classe: ["deathblow", "minus_strike", "beastmaster", "demi"], talentos_classe: [] },
        "Sombras - Tecnica_5": { acoes_classe: ["deathblow", "minus_strike", "beastmaster", "demi", "sacrifice"], talentos_classe: [] }
    },
    acoes: {
		/* BASICO */
		"movimentacao": { "nome": "Movimentação", "tipo": "Auxiliar", "origem": "Basico", "natureza": "Fisico", "defesa": "N/A", "teste": "N/A", "ade": "Utilizador", "gasto": "N/A", "formula": "N/A", "critico": "N/A", "descricao": "O personagem desloca-se no campo/grid uma quantia em m² menor ou igual ao seu deslocamento." },
        "trocar_equipamento": { "nome": "Trocar Equipamento", "tipo": "Auxiliar", "origem": "Basico", "natureza": "Fisico", "defesa": "N/A", "teste": "N/A", "ade": "Utilizador", "gasto": "N/A", "formula": "N/A", "critico": "N/A", "descricao": "Troca um item equipado por outro do inventário." },
        "acrobacia": { "nome": "Acrobacia", "tipo": "Auxiliar", "origem": "Basico", "natureza": "Fisico", "defesa": "N/A", "teste": "Atletismo", "ade": "Utilizador", "gasto": "N/A", "formula": "N/A", "critico": "N/A", "descricao": "Ações acrobáticas como escaladas e saltos." },
        "utilizar_itens": { "nome": "Utilizar Itens", "tipo": "Principal", "origem": "Basico", "natureza": "Fisico", "defesa": "N/A", "teste": "N/A", "ade": "Utilizador", "gasto": "N/A", "formula": "N/A", "critico": "N/A", "descricao": "Utiliza consumíveis do inventário." },
        "posicionamento": { "nome": "Posicionamento", "tipo": "Auxiliar", "origem": "Basico", "natureza": "Fisico", "defesa": "N/A", "teste": "Furtividade", "ade": "Utilizador", "gasto": "N/A", "formula": "N/A", "critico": "N/A", "descricao": "Busca vantagem de posicionamento." },
        "ataque_oportunidade": { "nome": "Ataque Oportunidade", "tipo": "Reacao", "origem": "Basico", "natureza": "Fisico", "defesa": "N/A", "teste": "N/A", "ade": "Utilizador", "gasto": "N/A", "formula": "N/A", "critico": "N/A", "descricao": "Reação ao oponente passar pelo alcance." },
        "briga": { "nome": "Briga", "tipo": "Principal", "origem": "Basico", "natureza": "Fisico - Impacto", "defesa": "Defesa Fisica", "teste": "Forca", "ade": "Alvo unico (1m²)", "gasto": "N/A", "formula": "Forca / 2", "critico": "D.D.", "descricao": "Ataque desarmado básico." },
        "empurrao": { "nome": "Empurrão", "tipo": "Principal", "origem": "Basico", "natureza": "Fisico - Impacto", "defesa": "Defesa Fisica", "teste": "Forca", "ade": "Alvo unico (1m²)", "gasto": "N/A", "formula": "N/A", "critico": "N/A", "descricao": "Afasta o oponente até 2m²." },
        "agarrao": { "nome": "Agarrão", "tipo": "Principal", "origem": "Basico", "natureza": "Fisico", "defesa": "Defesa Fisica", "teste": "Forca", "ade": "Alvo unico (1m²)", "gasto": "N/A", "formula": "N/A", "critico": "N/A", "descricao": "Segura um alvo, deixando ambos vulneráveis." },

        /* FEITIÇO BÁSICO */
        "flash": { nome: "Flash", tipo: "Principal", origem: "Feitiço Básico", natureza: "Mágico", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "N/A", formula: "N/A", critico: "Cegueira", descricao: "Dispara uma luz cegante em um alvo á longo alcance, deixando-o na condição vulnerável, porém não causa danos." },
        "luzes_dancantes": { nome: "Luzes dançantes", tipo: "Principal", origem: "Feitiço Básico", natureza: "Mágico", defesa: "N/A", teste: "N/A", ade: "Utilizador", gasto: "N/A", formula: "N/A", critico: "N/A", descricao: "Invoca focos de luz azul ao redor do utilizador que iluminam até 10m² o ambiente." },
        "estilhacos_magicos": { nome: "Estilhaços mágicos", tipo: "Principal", origem: "Feitiço Básico", natureza: "Mágico", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Conjuracao/2)+ModArmaMP", critico: "Double Damage", descricao: "Dispara uma pequena quantia de fagulhas mágicas em um alvo dentro do alcance." },
        "explosao_arcana": { nome: "Explosão Arcana", tipo: "Principal", origem: "Feitiço Básico", natureza: "Mágico", defesa: "Def. Mágica", teste: "Conjuração", ade: "Area 3x3m² (no entorno)", gasto: "N/A", formula: "(Conjuracao/2)+ModArmaMP", critico: "Double Damage", descricao: "Bate o cabo do cajado no chão, gerando uma pequena explosão no entorno do conjurador, causando dano e afastando em 2m² os alvos dentro do alcance." },
        "maos_magicas": { nome: "Mãos mágicas", tipo: "Principal", origem: "Feitiço Básico", natureza: "Mágico", defesa: "N/A", teste: "N/A", ade: "Utilizador", gasto: "N/A", formula: "N/A", critico: "N/A", descricao: "Invoca uma mão mágica invisível (podendo ser revelada através de teste de intuição) que flutua e serve para manipular e interagir com objetos." },
        "telecinese_basica": { nome: "Telecinese básica", tipo: "Principal", origem: "Feitiço Básico", natureza: "Mágico", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "N/A", formula: "N/A", critico: "N/A", descricao: "Pode usar um feitiço de telecine básico para empurrar ou puxar um alvo em até 3m²" },
        "raio_elemental": { nome: "Raio elemental", tipo: "Principal", origem: "Feitiço Básico", natureza: "Mágico – Elemento escolhido", defesa: "Defesa Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Conjuracao/2)+ModArmaMP", critico: "Double Damage", descricao: "Faz um raio mágico de acordo com o elemento do personagem, causando dano em um alvo á escolha." },
		
        /* ÁGUA - BLACK MAGIC */
        "blizzard": { nome: "Blizzard", tipo: "Principal", origem: "Água - Black Magic - 1", natureza: "Mágico - Água", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "5", formula: "Conjuracao*2", critico: "Congelado", descricao: "Conjura uma rajada gélida contra um único alvo, causando dano mágico de Gelo." },
        "aqualung": { nome: "Aqualung", tipo: "Principal", origem: "Água - Black Magic – 2", natureza: "Mágico - Água", defesa: "Def. Mágica", teste: "Conjuração", ade: "Área 3x3m² (á escolha)", gasto: "10", formula: "Conjuracao*2", critico: "Double Damage", descricao: "Uma poderosa rajada de alta pressão de água que atinge uma pequena área, causando dano mágico de Água." },
        "blizzara": { nome: "Blizzara", tipo: "Principal", origem: "Água - Black Magic - 3", natureza: "Mágico - Água", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "15", formula: "Conjuracao*3", critico: "Congelado", descricao: "Libera uma explosão de gelo mais intensa que Blizzard, atingindo um único alvo e causando dano mágico de Gelo moderado." },
        "freeze": { nome: "Freeze", tipo: "Principal", origem: "Água - Black Magic - 4", natureza: "Mágico - Água", defesa: "Def. Mágica", teste: "Conjuração", ade: "Área 3x3m² (á escolha)", gasto: "20", formula: "Conjuracao*2", critico: "N/A", descricao: "Conjura um frio extremo em uma pequena área causando uma pequena quantia de dano, porém deixando todos os alvos na condição Congelado." },
        "blizzaga": { nome: "Blizzaga", tipo: "Turno Completo", origem: "Água - Black Magic - 5", natureza: "Mágico - Água", defesa: "Def. Mágica", teste: "Conjuração", ade: "Área 3x3m² (á escolha)", gasto: "25", formula: "Conjuracao*5", critico: "Congelado", descricao: "Invoca uma tempestade devastadora de gelo que explode em fragmentos afiados ao redor da área alvo, causando alto dano de Gelo em área e causando lentidão nos inimigos atingidos devido ao frio extremo." },

        /* ÁGUA - WHITE MAGIC */
        "cure": { nome: "Cure", tipo: "Principal", origem: "Água - White Magic - 1", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "5", formula: "Sabedoria*2", critico: "Double Damage", descricao: "Canaliza energia mágica restauradora para curar uma quantidade moderada de Pontos de Vida de um único aliado." },
        "regen": { nome: "Regen", tipo: "Principal", origem: "Água - White Magic - 2", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "10", formula: "N/A", critico: "N/A", descricao: "Concede a um aliado um efeito contínuo de cura, aplicando a condição Regeneração." },
        "cura": { nome: "Cura", tipo: "Principal", origem: "Água - White Magic - 3", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "15", formula: "Sabedoria*4", critico: "Double Damage", descricao: "Restaura uma quantidade moderada de Pontos de Vida de um único aliado, usando energia mágica pura." },
        "whitewind": { nome: "Whitewind", tipo: "Principal", origem: "Água - White Magic - 4", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Equipe", gasto: "20", formula: "N/A", critico: "N/A", descricao: "Libera uma rajada mágica de ar curativo que restaura Pontos de Vida a todos os aliados igual aos pontos de vida atual do usuário. Ideal para curas amplas e emergenciais." },
        "curaga": { nome: "Curaga", tipo: "Turno Completo", origem: "Água - White Magic - 5", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único 20m²", gasto: "25", formula: "N/A", critico: "N/A", descricao: "Uma poderosa magia de luz que restaura todos os pontos de vida de um único aliado, curando ferimentos graves e deixando o alvo em sua condição máxima." },

        /* ÁGUA - TÉCNICAS */
        "sense": { nome: "Sense", tipo: "Principal", origem: "Água - Técnica - 1", natureza: "Física", defesa: "Def. Física", teste: "Intuição", ade: "Alvo único (20m²)", gasto: "5", formula: "N/A", critico: "N/A", descricao: "Habilidade que permite analisar um inimigo, revelando informações básicas como Pontos de Vida, fraquezas e Defesas." },
        "flirt": { nome: "Flirt", tipo: "Principal", origem: "Água - Técnica - 2", natureza: "Física", defesa: "Malícia", teste: "Persuasão", ade: "Alvo único (20m²)", gasto: "10", formula: "N/A", critico: "N/A", descricao: "Uma habilidade que tenta distrair ou desestabilizar emocionalmente um inimigo, causando a condição Confusão no alvo." },
        "charge": { nome: "Charge", tipo: "Principal", origem: "Água - Técnica - 3", natureza: "Física", defesa: "N/A", teste: "Persuasão", ade: "Alvo único (20m²)", gasto: "15", formula: "N/A", critico: "N/A", descricao: "Fornece um bônus de energia para si ou para um aliado, aumentando o multiplicador da fórmula daquele personagem em +1 para sua próxima ação ofensiva." },
        "sing": { nome: "Sing", tipo: "Principal", origem: "Água - Técnica - 4", natureza: "Física", defesa: "Malícia", teste: "Persuasão", ade: "Equipe", gasto: "20", formula: "N/A", critico: "N/A", descricao: "O personagem entoa uma canção mágica que afeta aliados concedendo-lhes Vantagem nos próximos 2 turnos." },
        "dualcast": { nome: "Dualcast", tipo: "Extra", origem: "Água - Técnica - 5", natureza: "Físico", defesa: "N/A", teste: "N/A", ade: "Utilizador", gasto: "25", formula: "N/A", critico: "N/A", descricao: "Ao declarar uma ação de magia, pode declarar esta permitindo-lhe conjurar duas magias em uma única ação. O gasto da segunda magia não deve ser descontado, porém não pode ser superior ao desta ação (dualcast)." },

        /* FOGO - BLACK MAGIC */
        "fire": { nome: "Fire", tipo: "Principal", origem: "Fogo – Black Magic - 1", natureza: "Mágico - Fogo", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "5", formula: "Conjuracao*2", critico: "Queimadura", descricao: "Conjura uma chama concentrada que atinge um único alvo, causando dano mágico de fogo. Pode incendiar materiais inflamáveis e é especialmente eficaz contra inimigos vulneráveis ao elemento fogo." },
        "drain": { nome: "Drain", tipo: "Principal", origem: "Fogo – Black Magic - 2", natureza: "Mágico", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "10", formula: "Conjuracao*2", critico: "Double Damage", descricao: "Drena a energia vital de um inimigo, causando dano mágico e restaurando Pontos de Vida do conjurador em valor proporcional ao dano causado. Ineficaz contra mortos-vivos ou criaturas sem força vital." },
        "fira": { nome: "Fira", tipo: "Principal", origem: "Fogo – Black Magic - 3", natureza: "Mágico – Fogo", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "15", formula: "Conjuracao*3", critico: "Queimadura", descricao: "Conjura uma explosão de fogo mais poderosa que Fire, causando dano mágico de fogo moderado a um inimigo. É a versão intermediária das magias ígneas, capaz de incinerar defesas comuns e espalhar calor intenso ao redor do alvo." },
        "flare": { nome: "Flare", tipo: "Principal", origem: "Fogo – Black Magic - 4", natureza: "Mágico – Fogo", defesa: "Def. Mágica", teste: "Conjuração", ade: "Linha reta 3x3", gasto: "20", formula: "Conjuracao*3", critico: "Double Damage", descricao: "Libera uma imensa descarga de energia arcana concentrada, causando dano mágico extremo a um único alvo. Flare ignora Defesas elementais comuns, representando o poder bruto da magia em seu estado mais puro." },
        "firaga": { nome: "Firaga", tipo: "Turno Completo", origem: "Fogo – Black Magic - 5", natureza: "Mágico – Fogo", defesa: "Def. Mágica", teste: "Conjuração", ade: "Área 3x3m² (á escolha)", gasto: "25", formula: "Conjuracao*5", critico: "Queuimadura", descricao: "Conjura uma explosão massiva de chamas intensas que atinge todos os inimigos em uma área, causando alto dano mágico de Fogo. As labaredas persistem por instantes, podendo incendiar o campo de batalha e sobrecarregar defesas mais fracas." },

        /* FOGO - WHITE MAGIC */
        "esuna": { nome: "Esuna", tipo: "Principal", origem: "Fogo – White Magic - 1", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "5", formula: "N/A", critico: "N/A", descricao: "Remove condições negativas de um aliado, como veneno, cegueira, silêncio, lentidão e efeitos similares, restaurando o corpo e a mente ao equilíbrio." },
        "dispell": { nome: "Dispell", tipo: "Principal", origem: "Fogo – White Magic - 2", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "10", formula: "N/A", critico: "N/A", descricao: "Remove efeitos mágicos ativos de um alvo, como aumentos de atributos, escudos ou encantamentos benéficos, dissipando a magia que o envolve." },
        "spell_absorb": { nome: "Spell Absorb", tipo: "Reação", origem: "Fogo – White Magic - 3", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Utilizador", gasto: "15", formula: "N/A", critico: "N/A", descricao: "Absorve uma magia direcionada ao utilizador e restaura pontos de energia com base na magia absorvida." },
        "boost": { nome: "Boost", tipo: "Principal", origem: "Fogo – White Magic - 4", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "20", formula: "N/A", critico: "N/A", descricao: "Aumenta temporariamente o poder de ataque físico (ou o dano da próxima ação ofensiva), concedendo bônus de +3 em quaisquer testes (+ dano) usados para ataques por 2 turnos." },
        "immunity": { nome: "Immunity", tipo: "Turno Completo", origem: "Fogo – White Magic - 5", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Equipe", gasto: "25", formula: "N/A", critico: "N/A", descricao: "Concede imunidade temporária a equipe contra quaisquer efeitos de condição adversas negativas (Veneno, silêncio, congelado, dormindo, etc)." },

        /* FOGO - TÉCNICA */
        "magic_hammer": { nome: "Magic Hammer", tipo: "Extra", origem: "Fogo – Técnica - 1", natureza: "Físico", defesa: "N/A", teste: "N/A", ade: "Alvo único (20m²)", gasto: "5", formula: "N/A", critico: "N/A", descricao: "Quando o utilizador finalizar um alvo, pode usar esta ação extra para restaurar pontos de energia de acordo com o alvo derrotado." },
        "grenade": { nome: "Grenade", tipo: "Principal", origem: "Fogo – Técnica - 2", natureza: "Físico", defesa: "Def. Física", teste: "Precisão", ade: "Área 3x3m²", gasto: "10", formula: "Precisao*2", critico: "Double Damage", descricao: "Arremessa um explosivo mágico no alvo, causando dano explosivo em área. Pode afetar múltiplos inimigos próximos, sendo eficaz contra grupos." },
        "dash": { nome: "Dash", tipo: "Principal", origem: "Fogo – Técnica - 3", natureza: "Físico", defesa: "Def. Física", teste: "Atletismo", ade: "Alvo único (20m²)", gasto: "15", formula: "N/A", critico: "N/A", descricao: "O personagem avança rapidamente em direção ao alvo, deslocando-se o máximo de sua movimentação e realizando um ataque direto, o ataque é um ataque simples com a arma em uso, mas adicionalmente faz com que o alvo seja aremessado para trás a mesma quantia do movimento realizado e ficando na condição caído." },
        "rapid_fire": { nome: "Rapid Fire", tipo: "Principal", origem: "Fogo – Técnica - 4", natureza: "Físico", defesa: "Def. Física", teste: "Precisão", ade: "Alvos múltiplos (20m²)", gasto: "20", formula: "N/A", critico: "N/A", descricao: "O personagem desfere uma sequência de quatro ataques à distância, disparando múltiplos projéteis contra um ou mais alvos." },
        "roulette": { nome: "Roulette", tipo: "Turno Completo", origem: "Fogo – Técnica – 5", natureza: "Física", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "25", formula: "N/A", critico: "N/A", descricao: "Uma técnica imprevisível que ao ser bem sucedida, derrota de imediato um alvo aleatório (ineficaz contra boss)." },

        /* VENTO - BLACK MAGIC */
        "aero": { nome: "Aero", tipo: "Principal", origem: "Vento – Black Magic - 1", natureza: "Mágico – Vento", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "5", formula: "Conjuracao*2", critico: "Caído", descricao: "Uma magia de vento que cria lâminas cortantes de ar comprimido, causando dano elemental de vento a um alvo." },
        "bio": { nome: "Bio", tipo: "Principal", origem: "Vento – Black Magic - 2", natureza: "Mágico", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "10", formula: "N/A", critico: "N/A", descricao: "Uma magia tóxica que causa dano contínuo ao alvo ao envenenar seu corpo com energia corrosiva, deixando-o na condição Envenenado." },
        "aerora": { nome: "Aerora", tipo: "Principal", origem: "Vento – Black Magic - 3", natureza: "Mágico - Vento", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "15", formula: "Conjuracao*3", critico: "Caído", descricao: "Uma versão mais poderosa de Aero, que invoca fortes correntes de vento giratório, causando dano elemental de vento aumentado a um único alvo." },
        "tornado": { nome: "Tornado", tipo: "Principal", origem: "Vento – Black Magic - 4", natureza: "Mágico – Vento", defesa: "Def. Mágica", teste: "Conjuração", ade: "Área 3x3m² (á escolha)", gasto: "20", formula: "N/A", critico: "N/A", descricao: "Invoca um vórtice devastador de ventos violentos que atinge uma área ampla, aremessando os alvos para fora da zona de combate (ineficaz contra boss e criaturas de escala grande ou maior)." },
        "aeroga": { nome: "Aeroga", tipo: "Turno Completo", origem: "Vento – Black Magic - 5", natureza: "Mágico – Vento", defesa: "Def. Mágica", teste: "Conjuração", ade: "Área 3x3m² (á escolha)", gasto: "25", formula: "Conjuracao*5", critico: "Caído", descricao: "A mais poderosa magia de vento, que libera uma explosão massiva de correntes cortantes, causando grande dano elemental de vento em área." },

        /* VENTO - WHITE MAGIC */
        "slow": { nome: "Slow", tipo: "Principal", origem: "Vento – White Magic - 1", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "5", formula: "N/A", critico: "N/A", descricao: "Reduz temporariamente a velocidade de ação do alvo, causando a condição lentidão" },
        "float": { nome: "Float", tipo: "Principal", origem: "Vento – White Magic - 2", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "10", formula: "N/A", critico: "N/A", descricao: "Concede ao alvo a capacidade de levitar acima do solo, aplicando a condição Levitação." },
        "haste": { nome: "Haste", tipo: "Principal", origem: "Vento – White Magic - 3", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "15", formula: "N/A", critico: "N/A", descricao: "Acelera o fluxo temporal ao redor do alvo, aumentando significativamente sua velocidade de ação, aplica a condição Acelerado." },
        "blink": { nome: "Blink", tipo: "Principal", origem: "Vento – White Magic - 4", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Equipe", gasto: "20", formula: "N/A", critico: "N/A", descricao: "Cria uma distorção temporal para todo o grupo, aplicando a condição Acelerado em todos." },
        "quick": { nome: "Quick", tipo: "Reação", origem: "Vento – White Magic - 5", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "N/A", gasto: "25", formula: "N/A", critico: "N/A", descricao: "Pode utilizar essa reação após qualquer declararação de ação ofensiva contra si ou seus aliados para rapidamente realizar uma ação antes do ataque do seu alvo." },

        /* VENTO - TÉCNICA */
        "steal": { nome: "Steal", tipo: "Principal", origem: "Vento – Técnica - 1", natureza: "Físico", defesa: "Malícia", teste: "Precisão", ade: "Alvo único(20m²)", gasto: "5", formula: "N/A", critico: "N/A", descricao: "Permite ao usuário tentar roubar um item de um inimigo sem causar dano." },
        "evade": { nome: "Evade", tipo: "Reação", origem: "Vento – Técnica - 2", natureza: "Físico", defesa: "Def. Física", teste: "Atletismo", ade: "Utilizador", gasto: "10", formula: "N/A", critico: "N/A", descricao: "Pode declarar esta reação para tentar esquivar-se de um ataque bem sucedido contra si." },
        "kick": { nome: "Kick", tipo: "Principal", origem: "Vento – Técnica - 3", natureza: "Físico", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (1m²)", gasto: "15", formula: "N/A", critico: "N/A", descricao: "Um ataque físico rápido e amplo, no qual o usuário gira e desfere um chute contra um alvo, o alvo é jogadora para fora da zona de combate." },
        "double_attack": { nome: "Double Attack", tipo: "Principal", origem: "Vento – Técnica - 4", natureza: "Físico", defesa: "Def. Física", teste: "N/A", ade: "Utilizador", gasto: "20", formula: "N/A", critico: "N/A", descricao: "Permite que o usuário ataque duas vezes consecutivas." },
        "bad_breath": { nome: "Bad Breath", tipo: "Turno Completo", origem: "Vento – Técnica - 5", natureza: "Físico", defesa: "Def. Física", teste: "Precisão", ade: "Área 3x3m² (á escolha)", gasto: "25", formula: "N/A", critico: "N/A", descricao: "Expele uma nuvem nauseante e tóxica que afeta todos os inimigos à frente, infligindo múltiplas condições negativas ao mesmo tempo: Veneno, Cegueira e Silêncio" },

        /* TERRA - BLACK MAGIC */
        "stone": { nome: "Stone", tipo: "Principal", origem: "Terra – Black Magic - 1", natureza: "Mágico - Terra", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "5", formula: "Conjuracao*2", critico: "Atordoado", descricao: "Uma magia de terra que aremessa fragmentos de rocha em um alvo." },
        "petrify": { nome: "Petrify", tipo: "Principal", origem: "Terra – Black Magic - 2", natureza: "Mágico", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "10", formula: "N/A", critico: "N/A", descricao: "Uma magia que aplica a condição Petrificado (não é eficaz contra boss)." },
        "stonera": { nome: "Stonera", tipo: "Principal", origem: "Terra – Black Magic - 3", natureza: "Mágico - Terra", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "15", formula: "Conjuracao*3", critico: "Atordoado", descricao: "Uma versão mais poderosa de Stone, que invoca fragmentos rochosos maciços para atingir o alvo, causando dano elemental de terra." },
        "quake": { nome: "Quake", tipo: "Principal", origem: "Terra – Black Magic - 4", natureza: "Mágico - Terra", defesa: "Def. Mágica", teste: "Conjuração", ade: "Campo (chão)", gasto: "20", formula: "Conjuracao*3", critico: "Double Damage", descricao: "Libera uma onda sísmica devastadora que faz o solo tremer violentamente, causando alto dano elemental de terra em área a todos os inimigos em contato com o chão." },
        "stonega": { nome: "Stonega", tipo: "Turno Completo", origem: "Terra – Black Magic - 5", natureza: "Mágico - Terra", defesa: "Def. Mágica", teste: "Conjuração", ade: "Área 3x3m² (á escolha)", gasto: "25", formula: "Conjuracao*5", critico: "Atordoado", descricao: "A mais poderosa magia de terra, que ergue e arremessa enormes massas rochosas contra uma área ampla, causando grande dano elemental de terra em área e uma alta chance de Petrificação nos alvos atingidos." },

        /* TERRA - WHITE MAGIC */
        "barrier": { nome: "Barrier", tipo: "Principal", origem: "Terra – White Magic - 1", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "5", formula: "N/A", critico: "N/A", descricao: "Cria um campo mágico protetor ao redor do alvo, aplicando a condição Proteção Física" },
        "shell": { nome: "Shell", tipo: "Principal", origem: "Terra – White Magic - 2", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "10", formula: "N/A", critico: "N/A", descricao: "Cria um campo mágico protetor ao redor do alvo, aplicando a condição Proteção Mágica" },
        "berserk": { nome: "Berserk", tipo: "Principal", origem: "Terra – White Magic - 3", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "15", formula: "N/A", critico: "N/A", descricao: "Coloca o alvo em um estado de fúria, aumentando seu poder de ataque físico, concedendo bônus de +4 pontos em Força e Precisão durante os próximos 3 turnos." },
        "reflect": { nome: "Reflect", tipo: "Principal", origem: "Terra – White Magic - 4", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "20", formula: "N/A", critico: "N/A", descricao: "Cria uma barreira espelhada de magia ao redor do alvo, fazendo com que magias direcionadas a ele sejam refletidas de volta ao conjurador por 3 turnos." },
        "wall": { nome: "Wall", tipo: "Principal", origem: "Terra – White Magic - 5", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "25", formula: "N/A", critico: "N/A", descricao: "Ergue uma barreira mágica suprema ao redor do alvo, combinando os efeitos de Barrier e Shell, ou seja, aplica as condições de Proteção Física e Proteção Mágica" },

        /* TERRA - TÉCNICAS */
        "provoke": { nome: "Provoke", tipo: "Principal", origem: "Terra – Técnica - 1", natureza: "Físico", defesa: "Malícia", teste: "Persuasão", ade: "Alvo único (20m²)", gasto: "5", formula: "N/A", critico: "N/A", descricao: "O utilizador provoca verbalmente o inimigo, forçando-o a focar seus ataques em si por 2 turnos, desviando a atenção de aliados mais frágeis." },
        "cover": { nome: "Cover", tipo: "Reação", origem: "Terra – Técnica - 2", natureza: "Físico", defesa: "Def. Física", teste: "Vontade", ade: "Alvo único (20m²)", gasto: "10", formula: "N/A", critico: "N/A", descricao: "Esta reação faz com que o utilizador se lance na frente de um aliado tomando o dano de uma ação em seu lugar." },
        "power_break": { nome: "Power Break", tipo: "Principal", origem: "Terra – Técnica - 3", natureza: "Físico", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "15", formula: "Forca*1", critico: "N/A", descricao: "Um ataque debilitante que reduz o poder do alvo, enfraquecendo seus golpes por 3 turnos. Durante os turnos de efeito, as ações ofensivas causam 50% do dano." },
        "armor_break": { nome: "Armor Break", tipo: "Principal", origem: "Terra – Técnica - 4", natureza: "Físico", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "20", formula: "Forca*1", critico: "N/A", descricao: "Um golpe direcionado que reduz a Def. Física de um alvo, deixando-o mais vulnerável a ataques físicos por 3 turnos. Durante os turnos de efeito, a Def. Física é reduzida em 50%, limitado a 10 pontos." },
        "magic_break": { nome: "Magic Break", tipo: "Principal", origem: "Terra – Técnica - 5", natureza: "Físico", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "25", formula: "Forca*1", critico: "N/A", descricao: "Um golpe direcionado que reduz a Def. Mágica de um alvo, deixando-o mais vulnerável a ataques mágicos por 3 turnos. Durante os turnos de efeito, a Def. Mágica é reduzida em 50%, limitado a 10 pontos." },

        /* LUZ - BLACK MAGIC */
        "thunder": { nome: "Thunder", tipo: "Principal", origem: "Luz – Black Magic - 1", natureza: "Mágico - Luz", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "5", formula: "Conjuracao*2", critico: "Paralisado", descricao: "Uma magia elétrica que invoca um raio veloz dos céus, causando dano elemental de trovão a um único alvo." },
        "blind": { nome: "Blind", tipo: "Principal", origem: "Luz – Black Magic - 2", natureza: "Mágico", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "10", formula: "N/A", critico: "Atordoado", descricao: "Afeta a visão do alvo, reduzindo drasticamente sua chance de acertar ataques físicos, causando a condição cegueira" },
        "thundara": { nome: "Thundara", tipo: "Principal", origem: "Luz – Black Magic - 3", natureza: "Mágico - Luz", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "15", formula: "Conjuracao*3", critico: "Paralisado", descricao: "Uma magia elétrica que invoca uma sequência de raios dos céus, causando dano elemental de trovão a um único alvo." },
        "luminaire": { nome: "Luminaire", tipo: "Principal", origem: "Luz – Black Magic - 4", natureza: "Mágico - Luz", defesa: "Def. Mágica", teste: "Conjuração", ade: "Área 3x3m² (á escolha)", gasto: "20", formula: "Conjuracao*3", critico: "Double Damage", descricao: "Uma grande explosão de luz que causa dano e cegueira em todos os alvos." },
        "thundaga": { nome: "Thundaga", tipo: "Turno Completo", origem: "Luz – Black Magic - 5", natureza: "Mágico - Luz", defesa: "Def. Mágica", teste: "Conjuração", ade: "Área 3x3m² (á escolha)", gasto: "25", formula: "Conjuracao*5", critico: "Paralisado", descricao: "Invoca uma tempestade elétrica no campo de batalha causando dano elemental de trovão a todos que estiverem em seu alcance." },

        /* LUZ - WHITE MAGIC */
        "teleport": { nome: "Teleport", tipo: "Principal/Reação", origem: "Luz – White Magic - 1", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Utilizador", gasto: "5", formula: "N/A", critico: "N/A", descricao: "Permite que o jogador se teletransporte para qualquer espaço dentro do grid de combate; pode ser usado como uma reação para se teleportar antes de ser atingido." },
        "life": { nome: "Life", tipo: "Principal", origem: "Luz – White Magic - 2", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único(20m²)", gasto: "10", formula: "N/A", critico: "N/A", descricao: "Revive um aliado, deixando-o com 1 Ponto de Vida." },
        "holy": { nome: "Holy", tipo: "Principal", origem: "Luz – White Magic - 3", natureza: "Mágico", defesa: "N/A", teste: "Sabedoria", ade: "Alvo único(20m²)", gasto: "15", formula: "Sabedoria*3", critico: "Double Damage", descricao: "Evoca uma luz sagrada que causa dano do tipo luz no alvo." },
        "preach": { nome: "Preach", tipo: "Principal", origem: "Luz – White Magic - 4", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único(20m²)", gasto: "20", formula: "N/A", critico: "N/A", descricao: "Dá a um aliado a condição de Abençoado." },
        "auto_life": { nome: "Auto-life", tipo: "Principal", origem: "Luz – White Magic - 5", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único(20m²)", gasto: "25", formula: "N/A", critico: "N/A", descricao: "Faz com que o alvo afetado ao ser nocauteado retorne imediatamente à vida com 1 PV. Ao utilizar o efeito a magia se desfaz." },

        /* LUZ - TÉCNICAS */
        "blitz": { nome: "Blitz", tipo: "Principal", origem: "Luz – Técnica - 1", natureza: "Físico", defesa: "Def. Física", teste: "Força", ade: "Área 3x3m² (no Centro)", gasto: "5", formula: "Forca*2", critico: "Atordoado", descricao: "Um golpe circular em torno do utilizador que causa dano e deixa os alvos na condição caído." },
        "scare": { nome: "Scare", tipo: "Principal", origem: "Luz – Técnica - 2", natureza: "Físico", defesa: "Malícia", teste: "Persuasão", ade: "Alvo único (20m²)", gasto: "10", formula: "N/A", critico: "Fuga do combate", descricao: "Deixa o alvo aterrorizado causando a condição paralisado, ou até mesmo fazendo que ele fuja do combate em caso de crítico" },
        "counter": { nome: "Counter", tipo: "Reação", origem: "Luz – Técnica - 3", natureza: "Físico", defesa: "Def. Física", teste: "Precisão", ade: "N/A", gasto: "15", formula: "N/A", critico: "N/A", descricao: "Permite realizar um ataque com sua arma em retaliação a um ataque recebido." },
        "matra": { nome: "Matra", tipo: "Principal", origem: "Luz – Técnica - 4", natureza: "Físico", defesa: "Malícia", teste: "Sorte", ade: "Alvo único (20m²)", gasto: "20", formula: "N/A", critico: "N/A", descricao: "Troca seus Pontos de Magia pelos Pontos de Magia de um alvo." },
        "jump": { nome: "Jump", tipo: "Turno Completo", origem: "Luz – Técnica - 5", natureza: "Físico", defesa: "Def. Física", teste: "Atletismo", ade: "Área 3x3m² (á escolha)", gasto: "25", formula: "Forca*4", critico: "Double Damage", descricao: "Realiza um salto a cerca de 3 metros de altura e cai somente no ínicio do seu próximo turno realizando um golpe em seu alvo, o personagem fica invulnerável até o turno de conclusão da ação." },

        /* SOMBRAS - BLACK MAGIC */
        "gravity": { nome: "Gravity", tipo: "Principal", origem: "Sombras – Black Magic - 1", natureza: "Mágico - Sombras", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "5", formula: "Conjuracao*2", critico: "Double Damage", descricao: "Cria um pequeno bolsão que altera a gravidade dentro dele, causando dano ao alvo." },
        "death": { nome: "Death", tipo: "Principal", origem: "Sombras – Black Magic - 2", natureza: "Mágico - Sombras", defesa: "N/A", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "10", formula: "N/A", critico: "Morte", descricao: "Causa a morte instantânea de um alvo caso seja um dano crítico (ineficaz contra boss)." },
        "gravira": { nome: "Gravira", tipo: "Principal", origem: "Sombras – Black Magic - 3", natureza: "Mágico - Sombras", defesa: "Def. Mágica", teste: "Conjuração", ade: "Alvo único (20m²)", gasto: "15", formula: "Conjuracao*3", critico: "Double Damage", descricao: "Cria um bolsão gravitacional que amplifica a gravidade de um alvo de forma moderada, causando dano a ele." },
        "ultima": { nome: "Ultima", tipo: "Turno Completo", origem: "Sombras – Black Magic - 4", natureza: "Mágico - Sombras", defesa: "Def. Mágica", teste: "Conjuração", ade: "Área 3x3m² (á escolha)", gasto: "20", formula: "Conjuracao*3", critico: "Double Damage", descricao: "Invoca uma cúpula de energia que explode causando dano massivo em uma área." },
        "graviga": { nome: "Graviga", tipo: "Turno Completo", origem: "Sombras – Black Magic - 5", natureza: "Mágico - Sombras", defesa: "Def. Mágica", teste: "Conjuração", ade: "Área 3x3m² (á escolha)", gasto: "25", formula: "Conjuracao*5", critico: "Lentidão", descricao: "Evoca um campo supermassivo que causa grandes danos com uma poderosa força gravitacional." },

        /* SOMBRAS - WHITE MAGIC */
        "spellblade": { nome: "Spellblade", tipo: "Principal", origem: "Sombras – White Magic - 1", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "5", formula: "N/A", critico: "N/A", descricao: "Uma magia que adiciona a propriedade elemental relacionada ao personagem alvo em sua respectiva arma pelos próximos 2 turnos." },
        "geomancy": { nome: "Geomancy", tipo: "Principal", origem: "Sombras – White Magic - 2", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Campo", gasto: "10", formula: "N/A", critico: "N/A", descricao: "Afeta o terreno, podendo escolher entre um elemento predominante (Água, Fogo, Terra, Ar, Luz, Sombras), ações de natureza relacionada ao elemento predominante são realizadas com vantagem e causam crítico a partir de 18 no dado." },
        "unspell": { nome: "Unspell", tipo: "Reação", origem: "Sombras – White Magic - 3", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "15", formula: "N/A", critico: "N/A", descricao: "Esta reação permite anular uma magia que esteja sendo conjurada por outra criatura, desde que o teste efetuado pelo jogador seja superior ao teste da magia em questão." },
        "transform": { nome: "Transform", tipo: "Principal", origem: "Sombras – White Magic - 4", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Alvo único (20m²)", gasto: "20", formula: "N/A", critico: "N/A", descricao: "Transforma um alvo em uma forma animal (geralmente um sapo) que o deixa incapacitado na condição Transformado." },
        "night": { nome: "Night", tipo: "Principal", origem: "Sombras – White Magic - 5", natureza: "Mágico", defesa: "Def. Mágica", teste: "Sabedoria", ade: "Campo", gasto: "25", formula: "N/A", critico: "N/A", descricao: "Magia que faz com que seus alvos caiam em sono profundo, causando a condição Dormindo." },

        /* SOMBRAS - TÉCNICAS */
        "deathblow": { nome: "Deathblow", tipo: "Principal", origem: "Sombras – Técnica - 1", natureza: "Físico", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "5", formula: "Forca*1", critico: "N/A", descricao: "Golpe físico que caso o inimigo esteja com 20% ou menos de PV ele será morto instantaneamente." },
        "minus_strike": { nome: "Minus Strike", tipo: "Principal", origem: "Sombras – Técnica - 2", natureza: "Físico", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "10", formula: "PV Total - PV Atual", critico: "Double Damage", descricao: "Um ataque físico que causa dano de acordo com a quantidade de Pontos de Vida do utilizador (quanto mais ferido, maior o dano)." },
        "beastmaster": { nome: "Beastmaster", tipo: "Principal", origem: "Sombras – Técnica - 3", natureza: "Físico", defesa: "Malícia", teste: "Persuasão", ade: "Alvo único (20m²)", gasto: "15", formula: "N/A", critico: "N/A", descricao: "Manipula a mente de um alvo, tomando o controle de uma criatura inimiga por dois turnos." },
        "demi": { nome: "Demi", tipo: "Principal", origem: "Sombras – Técnica - 4", natureza: "Físico", defesa: "Def. Física", teste: "Preci/Forca", ade: "Alvo único (20m²)", gasto: "20", formula: "N/A", critico: "N/A", descricao: "Um ataque físico que causa o equivalente a 50% da vida restante do alvo (só pode ser usado uma vez por criatura)" },
        "sacrifice": { nome: "Sacrifice", tipo: "Principal", origem: "Sombras – Técnica - 5", natureza: "Físico", defesa: "N/A", teste: "Vontade", ade: "Área 5x5m² (utilizador)", gasto: "25", formula: "N/A", critico: "N/A", descricao: "O utilizador se sacrifica gerando uma explosão que causa um dano massivo na área, porém este mesmo morre no processo (Fórmula original: [Teste à escolha]*8)." },

        /* AÇÕES: ADAGA */
        "golpe_de_adaga_mp": { nome: "Golpe de Adaga (Mão Principal)", tipo: "Principal", origem: "Arma - Adaga", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Um veloz golpe cortante utilizando a adaga equipada em mão principal." },
        "arremesso_de_adaga": { nome: "Aremesso de Adaga", tipo: "Principal", origem: "Arma - Adaga", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Sangramento", descricao: "Arremessa a adaga em um alvo dentro de seu alcance; Após o aremesso, o personagem deve buscar a arma antes de realizar outras ações com esta." },
        "golpe_de_adaga_ms": { nome: "Golpe de Adaga (Mão Secundária)", tipo: "Extra", origem: "Arma - Adaga", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/4)+ModArma", critico: "Sangramento", descricao: "Um veloz golpe cortante utilizando a adaga equipada em mão secundária; Esta ação só pode ser utilizada caso a ação utilizada no turno seja de origem arma utilizando a mão principal (ou seja, permitindo a utilização de duas armas)." },

        /* AÇÕES: ARMA DE FOGO (UMA MÃO) */
        "disparo_simples_fogo_um_mp": { nome: "Disparo Simples (Mão Principal)", tipo: "Principal", origem: "Arma - Arma de fogo (UM)", natureza: "Físico - Perfurante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Sangramento", descricao: "Dispara um projétil em um alvo dentro de seu alcance utilizando a arma de fogo equipada em mão principal (após cada tiro, para usar o disparo com a arma de fogo novamente é necessário recarregá-la com a ação recarregar)." },
        "coronhada_fogo_um": { nome: "Coronhada", tipo: "Principal", origem: "Arma - Arma de fogo (UM)", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/4)", critico: "Atordoamento", descricao: "Utiliza a coronha da arma para dar um golpe corpo-a-corpo." },
        "disparo_simples_fogo_um_ms": { nome: "Disparo Simples (Mão Secundária)", tipo: "Extra", origem: "Arma - Arma de fogo (UM)", natureza: "Físico - Perfurante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/4)+ModArma", critico: "Sangramento", descricao: "Dispara um projétil em um alvo dentro de seu alcance utilizando a arma de fogo equipada em mão secundária (após cada disparo, para usar o disparo com a arma de fogo novamente é necessário recarregá-la com a ação recarregar); Esta ação só pode ser utilizada caso a ação utilizada no turno seja de origem arma utilizando a mão principal (ou seja, permitindo a utilização de duas armas)." },
        "recarregar_fogo_um": { nome: "Recarregar", tipo: "Auxiliar", origem: "Arma - Arma de fogo (UM)", natureza: "Físico", defesa: "N/A", teste: "N/A", ade: "Utilizador", gasto: "N/A", formula: "N/A", critico: "N/A", descricao: "Recarrega a munição da arma de fogo (caso esteja com duas armas de fogo equipadas, esta ação recarregará ambas)." },

        /* AÇÕES: AZAGAIA */
        "golpe_de_azagaia": { nome: "Golpe de Azagaia", tipo: "Principal", origem: "Arma - Azagaia", natureza: "Físico - Perfurante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Sangramento", descricao: "Um golpe perfurante utilizando a azagaia." },
        "arremesso_de_azagaia": { nome: "Aremesso de Azagaia", tipo: "Principal", origem: "Arma - Azagaia", natureza: "Físico - Perfurante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Sangramento", descricao: "Aremessa a azagaia em um alvo dentro de seu alcance; Após o aremesso, o personagem deve buscar a arma antes de realizar outras ações com esta." },
        "golpe_desestabilizante": { nome: "Golpe desestabilizante", tipo: "Principal", origem: "Arma - Azagaia", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(ModArma/2)", critico: "Atordoamento", descricao: "Um golpe circular com a azagaia buscando atingir os calcanhares e pés de um oponente para derrubá-lo; O alvo derrubado fica na condição vulnerável." },

        /* AÇÕES: BESTA DE MÃO */
        "disparo_simples_besta_mao_mp": { nome: "Disparo Simples (Mão Principal)", tipo: "Principal", origem: "Arma - Besta de Mão", natureza: "Físico - Perfurante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Double Damage", descricao: "Dispara um projétil em um alvo dentro de seu alcance utilizando a besta de mão equipada em mão principal." },
        "coronhada_besta_mao": { nome: "Coronhada", tipo: "Principal", origem: "Arma - Besta de Mão", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Forca/4)", critico: "Atordoamento", descricao: "Utiliza a coronha da arma para dar um golpe corpo-a-corpo." },
        "disparo_simples_besta_mao_ms": { nome: "Disparo Simples (Mão Secundária)", tipo: "Extra", origem: "Arma - Besta de Mão", natureza: "Físico - Perfurante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/4)+ModArma", critico: "Double Damage", descricao: "Dispara um projétil em um alvo dentro de seu alcance utilizando a besta de mão equipada em mão secundária; Esta ação só pode ser utilizada caso a ação utilizada no turno seja de origem arma utilizando a mão principal (ou seja, permitindo a utilização de duas armas)." },

        /* AÇÕES: CLAVA/PORRETE */
        "golpe_comum_clava_porrete": { nome: "Golpe comum de Clava/Porrete", tipo: "Principal", origem: "Arma - Clava/Porrete", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Um golpe de impacto utilizando a clava/porrete." },
        "golpe_atordoante_clava_porrete": { nome: "Golpe atordoante de Clava/Porrete", tipo: "Principal", origem: "Arma - Clava/Porrete", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/4)+ModArma", critico: "Sangramento", descricao: "Golpe direcionado à um ponto de equílibrio do oponente com a intenção de atordoá-lo; o oponente atingido por este golpe deve fazer um teste de salva-guarda de Def. Física (ND=15) para não ficar atordoado." },
        "golpe_pesado_clava_porrete": { nome: "Golpe pesado de Clava/Porrete", tipo: "Turno Completo", origem: "Arma - Clava/Porrete", natureza: "Físico - Impacto", defesa: "Esquiva", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Vulnerável", descricao: "Um golpe pesado utilizando a clava/porrete, buscando quebrar a defesa do oponente." },

        /* AÇÕES: ESCUDO / ESCUDO DO CONJURADOR */
        "golpe_de_escudo": { nome: "Golpe de Escudo", tipo: "Principal", origem: "Arma - Escudo", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(ModArma)", critico: "Atordoamento", descricao: "Um golpe de impacto usando o escudo, não causa uma grande quantia de dano, mas pode deixar o alvo atordoado em caso de crítico." },
        "bloquear_escudo": { nome: "Bloquear", tipo: "Reação", origem: "Arma - Escudo", natureza: "Físico", defesa: "N/A", teste: "Vontade", ade: "Utilizador", gasto: "N/A", formula: "N/A", critico: "Vulnerável", descricao: "Permite ao jogador realizar um teste para tentar bloquear um ataque bem sucedido de um oponente à seu personagem (ND = Sucesso do ataque)." },

        /* AÇÕES: ESPADA */
        "golpe_de_espada_mp": { nome: "Golpe de Espada (Mão Principal)", tipo: "Principal", origem: "Arma - Espada", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Um golpe cortante utilizando a Espada equipada em mão principal." },
        "meia_lua_de_espada": { nome: "Meia-lua de Espada", tipo: "Principal", origem: "Arma - Espada", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "1m² frente (até 3 alvos)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Realiza um golpe semi-circular atingindo todos os alvos à sua frente, o dano do ataque é dividido entre os oponentes atingidos." },
        "golpe_de_espada_ms": { nome: "Golpe de Espada (Mão Secundária)", tipo: "Extra", origem: "Arma - Espada", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/4)+ModArma", critico: "Sangramento", descricao: "Um golpe cortante utilizando a espada equipada em mão secundária; Esta ação só pode ser utilizada caso a ação utilizada no turno seja de origem arma utilizando a mão principal (ou seja, permitindo a utilização de duas armas)." },

        /* AÇÕES: GRIMÓRIO */
        "golpe_desmoralizante": { nome: "Golpe desmoralizante", tipo: "Principal", origem: "Arma - Grimório", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/4)", critico: "Vulnerável", descricao: "Realiza um golpe utilizando o grimório para bater na cara de seu uponente (é sério isso?), este golpe não causa muito dano, mas deixa seu alvo claramente desmoralizado. Ao equipar um grimório, o jogador deve escolher dois feitiços básicos do “Anexo II – Listagem de Feitiços Básicos” como ações para se utilizar com o grimório." },

        /* AÇÕES: MACHADINHA */
        "golpe_de_machadinha_mp": { nome: "Golpe de Machadinha (Mão Principal)", tipo: "Principal", origem: "Arma - Machadinha", natureza: "Físico – Cortante", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Um golpe cortante utilizando a machadinha equipada em mão principal." },
        "arremesso_de_machadinha": { nome: "Arremesso de Machadinha", tipo: "Principal", origem: "Arma - Machadinha", natureza: "Físico – Cortante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Sangramento", descricao: "Arremessa a machadinha contra um alvo à escolha. Após o arremesso, a machadinha permanece no local atingido até ser recuperada." },
        "golpe_de_machadinha_ms": { nome: "Golpe de Machadinha (Mão Secundária)", tipo: "Extra", origem: "Arma - Machadinha", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/4)+ModArma", critico: "Sangramento", descricao: "Um golpe cortante utilizando a machadinha equipada em mão secundária; Esta ação só pode ser utilizada caso a ação utilizada no turno seja de origem arma utilizando a mão principal (ou seja, permitindo a utilização de duas armas)." },

        /* AÇÕES: MANGUAL */
        "golpe_comum_mangual": { nome: "Golpe comum de Mangual", tipo: "Principal", origem: "Arma - Mangual", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Um golpe de impacto utilizando o mangual." },
        "golpe_giratorio_mangual": { nome: "Golpe giratório do Mangual", tipo: "Principal", origem: "Arma - Mangual", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Área 3x3m² (no entorno)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Balança a corrente do mangual buscando acertar todos os alvos no entorno do utilizador, o dano do ataque é dividido entre os oponentes atingidos." },
        "golpe_de_corrente_mangual": { nome: "Golpe de corrente do Mangual", tipo: "Principal", origem: "Arma - Mangual", natureza: "Físico - Impacto", defesa: "Esquiva", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/4)+ModArma", critico: "Atordoado", descricao: "Utiliza a corrente do mangual para realizar um golpe buscando prender seu oponente, o alvo atingido fica na condição vulnerável;" },

        /* AÇÕES: MARTELO LEVE */
        "golpe_de_martelo_leve_mp": { nome: "Golpe de Martelo (Mão Principal)", tipo: "Principal", origem: "Arma – Martelo leve", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Atordoado", descricao: "Um golpe de impacto utilizando o martelo equipado em mão principal." },
        "golpe_pesado_martelo_leve": { nome: "Golpe pesado do martelo", tipo: "Turno Completo", origem: "Arma - Mangual", natureza: "Físico - Impacto", defesa: "Esquiva", teste: "Força", ade: "Álvo único (1m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Atordoado", descricao: "Um golpe frontal utilizando o martelo, buscando quebrar a defesa do oponente." },
        "golpe_de_martelo_leve_ms": { nome: "Golpe de Martelo (Mão Secundária)", tipo: "Extra", origem: "Arma – Martelo leve", natureza: "Físico- Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/4)+ModArma", critico: "Atordoado", descricao: "Um golpe de impacto utilizando o martelo equipado em mão secundária; Esta ação só pode ser utilizada caso a ação utilizada no turno seja de origem arma utilizando a mão principal (ou seja, permitindo a utilização de duas armas)." },

        /* AÇÕES: LUVAS/SOQUEIRA */
        "soco_luva_soqueira_mp": { nome: "Soco com luva/soqueira (Mão Principal)", tipo: "Principal", origem: "Arma – Luva/Soqueiras", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Atordoado", descricao: "Um soco direto utilizando a luva/soqueira equipada em mão principal." },
        "soco_rapido_luva_soqueira_mp": { nome: "Soco rápido com luva/soqueira (Mão Principal)", tipo: "Principal", origem: "Arma – Luva/Soqueiras", natureza: "Físico - Impacto", defesa: "Esquiva", teste: "Atletismo", ade: "Álvo único (1m²)", gasto: "N/A", formula: "(Forca/4)+ModArma", critico: "Atordoado", descricao: "Um soco veloz utilizando a luva/soqueira equipada em mão principal; Em caso de acerto, o golpe subsequente utilizando mão secundária com luva/soqueira é realizado com vantagem." },
        "soco_luva_soqueira_ms": { nome: "Soco com luva/soqueira (Mão Secundária)", tipo: "Extra", origem: "Arma – Luva/Soqueiras", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Atordoado", descricao: "Um soco direto utilizando a luva/soqueira equipada em mão secundária; Esta ação só pode ser utilizada caso a ação utilizada no turno seja de origem arma utilizando a mão principal (ou seja, permitindo a utilização de duas armas)." },

        /* AÇÕES: ARCO/BESTA */
        "tiro_simples_arco_besta": { nome: "Tiro simples com Arco/Besta", tipo: "Principal", origem: "Arma - Arco/Besta", natureza: "Físico - Perfurante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Double Damage", descricao: "Dispara um projétil em um alvo dentro de seu alcance utilizando o arco/besta." },
        "golpe_com_arco": { nome: "Golpe com Arco", tipo: "Principal", origem: "Arma - Arco/Besta", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/4)", critico: "Double Damage", descricao: "Usa o corpo do arco ou a coronha da besta para realiizar um golpe corpo-a-corpo." },

        /* AÇÕES: ARMA DE FOGO (DUAS MÃOS) */
        "tiro_simples_fogo_dm": { nome: "Tiro simples com Arma de fogo", tipo: "Principal", origem: "Arma – Arma de fogo (DM)", natureza: "Físico – Perfurante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Sangramento", descricao: "Dispara um projétil em um alvo dentro de seu alcance utilizando a arma de fogo (após cada tiro, para usar o disparo com a arma de fogo novamente é necessário recarregá-la com a ação recarregar)." },
        "coronhada_fogo_dm": { nome: "Coronhada", tipo: "Principal", origem: "Arma – Arma de fogo (DM)", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/4)", critico: "Double Damage", descricao: "Utiliza a coronha da arma para dar um golpe corpo-a-corpo." },
        "recarregar_fogo_dm": { nome: "Recarregar", tipo: "Auxiliar", origem: "Arma – Arma de fogo (DM)", natureza: "Físico", defesa: "N/A", teste: "N/A", ade: "Utilizador", gasto: "N/A", formula: "N/A", critico: "N/A", descricao: "Recarrega a munição da arma de fogo." },

        /* AÇÕES: CHICOTE */
        "golpe_de_chicote": { nome: "Golpe de Chicote", tipo: "Principal", origem: "Arma - Chicote", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (4m²)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Double Damage", descricao: "Utiliza o chicote para realizar um golpe de impacto em um alvo dentro de seu alcance." },
        "golpe_giratorio_chicote": { nome: "Golpe giratório com Chicote", tipo: "Principal", origem: "Arma - Chicote", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Precisão", ade: "Área 3x3m² (no entorno)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Double Damage", descricao: "Balança o chicote buscando acertar todos os alvos no entorno do utilizador." },
        "aprisionar_com_chicote": { nome: "Aprisionar com chicote", tipo: "Principal", origem: "Arma - Chicote", natureza: "Físico", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (4m²)", gasto: "N/A", formula: "ModArma", critico: "Double Damage", descricao: "Utiliza o chicote para prender as pernas de um openente, podendo escolher manté-lo na condição imobilizado(perdendo sua ação para manter a condição á cada turno) ou derrubá-lo causando a condição vulnerável." },

        /* AÇÕES: BASTÃO */
        "golpe_direto_bastao": { nome: "Golpe direto com bastão", tipo: "Principal", origem: "Arma - Bastão", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Atletismo", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Atletismo/2)+ModArma", critico: "Atordoado", descricao: "Utiliza o bastão para realizar um golpe direto em um alvo dentro de seu alcance." },
        "golpe_circular_bastao": { nome: "Golpe circular com bastão", tipo: "Principal", origem: "Arma - Bastão", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Atletismo", ade: "Área 3x3m² (no entorno)", gasto: "N/A", formula: "(Atletismo/4)+ModArma", critico: "Atordoado", descricao: "Utiliza o bastão para realizar um golpe circular, atingindo todos no entorno do utilizador." },
        "golpe_rapido_bastao": { nome: "Golpe rápido com bastão", tipo: "Principal", origem: "Arma - Bastão", natureza: "Físico - Impacto", defesa: "Esquiva", teste: "Atletismo", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Atletismo/4)+ModArma", critico: "Atordoado", descricao: "Utiliza o bastão para realizar um golpe rápido em um alvo dentro de seu alcance." },

        /* AÇÕES: BUMERANGUE/SHURIKEN */
        "golpe_distancia_bumer_shurik": { nome: "Golpe à distância com Bumerangue/Shuriken", tipo: "Principal", origem: "Arma - Bumer/Shurik", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Double Damage", descricao: "Aremessa o bumerangue/shuriken em um alvo á escolha, após a ação a arma volta ás mãos do utilizador." },
        "golpe_cac_bumer_shurik": { nome: "Golpe corpo-a-corpo com Bumerangue/Shuriken", tipo: "Principal", origem: "Arma - Bumer/Shurik", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Double Damage", descricao: "Utiliza bumerangue/shuriken para realizar um golpe corpo-a-corpo." },

        /* AÇÕES: CAJADO */
        "bater_com_cajado": { nome: "Bater com o Cajado", tipo: "Principal", origem: "Arma - Cajado", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (1m²)", gasto: "N/A", formula: "(Forca/4)", critico: "Double Damage", descricao: "Utiliza o cajado para atingir fisicamente um alvo. Ao equipar um cajado, o jogador deve escolher dois feitiços básicos do “Anexo II – Listagem de Feitiços Básicos” como ações para se utilizar com o cajado." },

        /* AÇÕES: ESPADA LONGA */
        "golpe_de_espada_longa": { nome: "Golpe de Espada longa", tipo: "Principal", origem: "Arma – Espada Longa", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Um golpe cortante utilizando a espada longa." },
        "giro_de_espada_longa": { nome: "Giro de Espada Longa", tipo: "Principal", origem: "Arma - Espada Longa", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "Area 3x3m² (no entorno)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Realiza um golpe circular atingindo todos os alvos em seu entorno." },
        "golpe_pesado_espada_longa": { nome: "Golpe Pesado de Espada longa", tipo: "Turno Completo", origem: "Arma - Espada Longa", natureza: "Físico - Cortante", defesa: "Esquiva", teste: "Força", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Um golpe pesado utilizando a Espada longa, buscando quebrar a defesa do oponente." },

        /* AÇÕES: LANÇA */
        "golpe_de_lanca": { nome: "Golpe de Lança", tipo: "Principal", origem: "Arma – Lança", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Um golpe perfurante simples utilizando a lança." },
        "estocada_lanca": { nome: "Estocada", tipo: "Turno Completo", origem: "Arma – Lança", natureza: "Físico - Perfurante", defesa: "Esquiva", teste: "Força", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Utiliza a lança para realizar um golpe de estocada com maior chance de crítico (19 ou 20)." },
        "rasteira_lanca": { nome: "Rasteira", tipo: "Principal", origem: "Arma – Lança", natureza: "Físico – Impacto", defesa: "Esquiva", teste: "Força", ade: "Alvo único (2m²)", gasto: "N/A", formula: "ModArma", critico: "Atordoado", descricao: "Realiza um golpe rápido ao girar a lança atingindo os membros inferiores do oponente, o alvo atingido fica na condição vulnerável." },

        /* AÇÕES: MACHADO DE GUERRA */
        "golpe_de_machado": { nome: "Golpe de Machado", tipo: "Principal", origem: "Arma – Machado de guerra", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Um golpe cortante utilizando a espada longa." },
        "meia_lua_de_machado": { nome: "Meia lua de Machado", tipo: "Principal", origem: "Arma – Machado de guerra", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Força", ade: "1m² frente (até 3 alvos)", gasto: "N/A", formula: "(Forca/3)+ModArma", critico: "Sangramento", descricao: "Realiza um golpe semi-circular com o machado, atingindo todos oponentes a frente do utilizador" },
        "golpe_pesado_machado": { nome: "Golpe Pesado de Machado", tipo: "Turno Completo", origem: "Arma – Machado de guerra", natureza: "Físico - Cortante", defesa: "Esquiva", teste: "Força", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Sangramento", descricao: "Um golpe pesado utilizando o Machado, buscando quebrar a defesa do oponente." },

        /* AÇÕES: MARTELO PESADO */
        "golpe_de_martelo_pesado": { nome: "Golpe de Martelo", tipo: "Principal", origem: "Arma – Martelo pesado", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Atordoado", descricao: "Um golpe de impacto em um alvo dentro do alcance utilizando o Martelo Pesado." },
        "tremor_martelo_pesado": { nome: "Tremor", tipo: "Principal", origem: "Arma – Martelo pesado", natureza: "Físico - Impacto", defesa: "Def. Física", teste: "Força", ade: "Área 3x3m² (no entorno)", gasto: "N/A", formula: "(Forca/4)+ModArma", critico: "Double Damage", descricao: "Realiza um golpe ao chão, causando um pequeno tremor que causa pouco dano, mas deixa os alvos no entorno na condição vulnerável." },
        "golpe_pesado_martelo_pesado": { nome: "Golpe Pesado de Martelo", tipo: "Turno Completo", origem: "Arma – Martelo pesado", natureza: "Físico - Impacto", defesa: "Esquiva", teste: "Força", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Forca/2)+ModArma", critico: "Atordoado", descricao: "Um golpe pesado utilizando o Martelo, buscando quebrar a defesa do oponente." },

        /* AÇÕES: ZARABATANA */
        "tiro_simples_zarabatana": { nome: "Tiro Simples de Zarabatana", tipo: "Principal", origem: "Arma – Zarabatana", natureza: "Físico - Perfurante", defesa: "Esquiva", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/4)+ModArma", critico: "Atordoado", descricao: "Utiliza a Zarabatana para disparar um projétil em um alvo dentro do alcance; em caso de ações furtivas o uso desta não entrega a posição de seu utilizador." },
        "tiro_especial_zarabatana": { nome: "Tiro especial de Zarabatana", tipo: "Principal", origem: "Arma – Zarabatana", natureza: "Físico - Perfurante", defesa: "Esquiva", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "(Precisao/4)+ModArma", critico: "Double Damage", descricao: "Partindo de uma posição furtiva, utiliza a Zarabatana para disparar um projétil especial que causa Dormindo, Envenenado ou Confuso (à escolha) em um alvo dentro do alcance; em caso de ações furtivas o uso desta não entrega a posição de seu utilizador." },
        "tiro_distrativo_zarabatana": { nome: "Tiro distrativo de Zarabatana", tipo: "Turno Completo", origem: "Arma – Zarabatana", natureza: "Físico - Perfurante", defesa: "Esquiva", teste: "Precisão", ade: "Alvo único (20m²)", gasto: "N/A", formula: "N/A", critico: "Atordoado", descricao: "Partindo de uma posição furtiva, utiliza a Zarabatana para disparar um projétil barulhento em um alvo ou local buscando distrair um oponente ou grupo próximo(até 10m²); ações contra os oponentes distraídos são realizados com vantagem." },

        /* AÇÕES: FOICE */
        "golpe_de_foice": { nome: "Golpe de Foice", tipo: "Principal", origem: "Arma – Foice", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Precisão", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Sangramento", descricao: "Utiliza a foice para realizar um golpe cortante em um alvo." },
        "puxao_com_foice": { nome: "Puxão com foice", tipo: "Principal", origem: "Arma – Foice", natureza: "Físico - Impacto", defesa: "Esquiva", teste: "Precisão", ade: "Alvo único (2m²)", gasto: "N/A", formula: "(Precisao/4)+ModArma", critico: "Atordoado", descricao: "Utiliza a lâmina curva da foice para enganchar um alvo e puxá-lo em direção ao utilizador, deixando-o na condição Caído." },
        "golpe_giratorio_foice": { nome: "Golpe giratório com a foice", tipo: "Turno Completo", origem: "Arma – Foice", natureza: "Físico - Cortante", defesa: "Def. Física", teste: "Precisão", ade: "Área 3x3m² (no entorno)", gasto: "N/A", formula: "(Precisao/2)+ModArma", critico: "Caído", descricao: "Realiza um golpe ao girar a foice ao redor do próprio corpo, criando uma zona de corte que atinge e afasta inimigos no entorno (em 1m²)." }
    },
    tipos_equipamento: {
        "adaga": {
            nome: "Adaga",
            tipo: "Uma Mão - Cortante",
            requisitos: "N/A",
            descricao: "Uma arma que se caracteriza por uma lâmina e empunhadura curta para um manuseio mais ágil e fácil.",
            acoes_arma: ["golpe_de_adaga_mp", "arremesso_de_adaga", "golpe_de_adaga_ms"]
        },
        "arma_de_fogo_um": {
            nome: "Arma de fogo (uma mão)",
            tipo: "Uma Mão - Perfurante",
            requisitos: "N/A",
            descricao: "Uma arma de cano curto que utiliza pólvora para disparar projéteis em alta velocidade.",
            acoes_arma: ["disparo_simples_fogo_um_mp", "coronhada_fogo_um", "disparo_simples_fogo_um_ms", "recarregar_fogo_um"]
        },
        "azagaia": {
            nome: "Azagaia",
            tipo: "Uma Mão - Perfurante",
            requisitos: "N/A",
            descricao: "Uma arma de haste leve feita para ser utilizada com apenas uma mão, que também pode ser aremessada em seus inimigos.",
            acoes_arma: ["golpe_de_azagaia", "arremesso_de_azagaia", "golpe_desestabilizante"]
        },
        "besta_de_mao": {
            nome: "Besta de Mão",
            tipo: "Uma Mão - Perfurante",
            requisitos: "N/A",
            descricao: "Uma arma de disparo de projéteis à longo alcance feita para ser utilizada com apenas uma mão.",
            acoes_arma: ["disparo_simples_besta_mao_mp", "coronhada_besta_mao", "disparo_simples_besta_mao_ms"]
        },
        "clava_porrete": {
            nome: "Clava/Porrete",
            tipo: "Uma Mão - Impacto",
            requisitos: "N/A",
            descricao: "Uma arma de curto alcance caracterizada por uma de suas extremidades ser mais volumosa e geralmente imbuída com espinhos ou similares para ferir seu oponente.",
            acoes_arma: ["golpe_comum_clava_porrete", "golpe_atordoante_clava_porrete", "golpe_pesado_clava_porrete"]
        },
        "escudo": {
            nome: "Escudo",
            tipo: "Uma Mão - Impacto",
            requisitos: "N/A",
            descricao: "Uma placa de madeira ou metal feita para ampliar a defesa de quem a utiliza, o escudo fornece bônus em defesa.",
            acoes_arma: ["golpe_de_escudo", "bloquear_escudo"]
        },
        "escudo_do_conjurador": {
            nome: "Escudo do Conjurador",
            tipo: "Uma Mão - Impacto",
            requisitos: "N/A",
            descricao: "Um escudo imbuído com magia feita para ampliar a defesa mágica de quem a utiliza, fornece bônus em defesa mágica.",
            acoes_arma: ["golpe_de_escudo", "bloquear_escudo"]
        },
        "espada": {
            nome: "Espada",
            tipo: "Uma Mão - Cortante",
            requisitos: "N/A",
            descricao: "A mais clássica arma utilizada em cenários de fantasia, a espada se caracteriza por uma lâmina média e sua empunhadura, sendo uma arma equilibrada entre agilidade e força.",
            acoes_arma: ["golpe_de_espada_mp", "meia_lua_de_espada", "golpe_de_espada_ms"]
        },
        "grimorio": {
            nome: "Grimório",
            tipo: "Uma Mão - Impacto",
            requisitos: "N/A",
            descricao: "Geralmente utilizado por magos e estudiosos, o grimório é um condutor mágico que ajuda seu utilizador a decorar e canalizar seus feitiços. Ao equipar um grimório, o jogador deve escolher dois feitiços básicos do “Anexo II – Listagem de Feitiços Básicos” como ações para se utilizar com o grimório.",
            acoes_arma: ["golpe_desmoralizante"]
        },
        "machadinha": {
            nome: "Machadinha",
            tipo: "Uma Mão - Cortante",
            requisitos: "N/A",
            descricao: "Pequenas ferramentas caracterizadas por uma empunhadura em madeira com uma cunha cortante em uma de suas pontas, o qual também pode ser aremessado.",
            acoes_arma: ["golpe_de_machadinha_mp", "arremesso_de_machadinha", "golpe_de_machadinha_ms"]
        },
        "mangual": {
            nome: "Mangual",
            tipo: "Uma Mão - Impacto",
            requisitos: "N/A",
            descricao: "O mangual se caracteriza por uma empunhadura interligada a uma corrente com um objeto cortante em sua extremidade.",
            acoes_arma: ["golpe_comum_mangual", "golpe_giratorio_mangual", "golpe_de_corrente_mangual"]
        },
        "martelo_leve": {
            nome: "Martelo Leve",
            tipo: "Uma Mão - Impacto",
            requisitos: "N/A",
            descricao: "Usada em sua maioria das vezes como uma ferramenta para golpear objetos e não como uma arma, o martelo é uma arma de impacto que consiste de um cabo ao qual se fixa a uma cabeça que pode ser de metal, aço, madeira, etc.",
            acoes_arma: ["golpe_de_martelo_leve_mp", "golpe_pesado_martelo_leve", "golpe_de_martelo_leve_ms"]
        },
        "varinha": {
            nome: "Varinha",
            tipo: "Uma mão",
            requisitos: "N/A",
            descricao: "Um condutor mágico que é constituído de um pequeno objeto do tamanho de um galho feito a partir de uma madeira junto a outros materiais mágicos. Ao equipar uma varinha, o jogador deve escolher dois feitiços básicos do “Anexo II – Listagem de Feitiços Básicos” como ações para se utilizar com a varinha.",
            acoes_arma: []
        },
        "luvas_soqueira": {
            nome: "Luvas/Soqueira",
            tipo: "Uma Mão - Impacto",
            requisitos: "N/A",
            descricao: "Um conjunto de luvas ou suporte para as mãos com quatro orifícios para se encaixar aos dedos como anéis, ela permite causar danos e ferimentos mais graves à vítima atingida por um soco.",
            acoes_arma: ["soco_luva_soqueira_mp", "soco_rapido_luva_soqueira_mp", "soco_luva_soqueira_ms"]
        },
        "arco_besta": {
            nome: "Arco/Besta",
            tipo: "Duas Mãos - Perfurante",
            requisitos: "N/A",
            descricao: "Tradicionais armas de longo alcance que utilizando de um suporte de madeira e uma corda firme aremessa projéteis (geralmente flechas) em seus adversários.",
            acoes_arma: ["tiro_simples_arco_besta", "golpe_com_arco"]
        },
        "arma_de_fogo": {
            nome: "Arma de Fogo",
            tipo: "Duas Mãos - Perfurante",
            requisitos: "N/A",
            descricao: "Uma arma de fogo de cano longo ou precisão que utiliza pólvora para disparar projéteis em alta velocidade.",
            acoes_arma: ["tiro_simples_fogo_dm", "coronhada_fogo_dm", "recarregar_fogo_dm"]
        },
        "chicote": {
            nome: "Chicote",
            tipo: "Uma Mão - Impacto",
            requisitos: "N/A",
            descricao: "Uma arma versátil feita com cordas ou correntes capaz de ferir seus inimigos ao brandi-la rapidamente.",
            acoes_arma: ["golpe_de_chicote", "golpe_giratorio_chicote", "aprisionar_com_chicote"]
        },
        "bastao": {
            nome: "Bastão",
            tipo: "Duas Mãos - Impacto",
            requisitos: "N/A",
            descricao: "Uma arma feita normalmente com uma vara de madeira, ferro ou similares, muito utilizada por monges.",
            acoes_arma: ["golpe_direto_bastao", "golpe_circular_bastao", "golpe_rapido_bastao"]
        },
        "bumerangue_shuriken": {
            nome: "Bumerangue/Shuriken",
            tipo: "Duas Mãos - Cortante",
            requisitos: "N/A",
            descricao: "Armas incomuns, geralmente utilizadas por ladinos ou ninjas, é caracterizada por ser um objeto de arremesso (cortante ou não) que retorna para seu utilizador após acertar um ou mais alvos.",
            acoes_arma: ["golpe_distancia_bumer_shurik", "golpe_cac_bumer_shurik"]
        },
        "cajado": {
            nome: "Cajado",
            tipo: "Duas Mãos - Impacto",
            requisitos: "N/A",
            descricao: "Geralmente feitos a partir de galhos de árvores mágicas, é um condutor mágico constituído por um cabo com ornamentos ou runas em sua ponta. Ao equipar um cajado, o jogador deve escolher dois feitiços básicos do “Anexo II – Listagem de Feitiços Básicos” como ações para se utilizar com o cajado.",
            acoes_arma: ["bater_com_cajado"]
        },
        "espada_longa": {
            nome: "Espada longa",
            tipo: "Duas Mãos - Cortante",
            requisitos: "N/A",
            descricao: "Com maior alcance e letalidade que as espadas comuns, esta arma é pesada e deve ser utilizada com as duas mãos para um maior efeito e precisão.",
            acoes_arma: ["golpe_de_espada_longa", "giro_de_espada_longa", "golpe_pesado_espada_longa"]
        },
        "lanca": {
            nome: "Lança",
            tipo: "Duas Mãos - Perfurante",
            requisitos: "N/A",
            descricao: "Uma arma de haste longas e pesadas, capazes de ferir inimigos á médio alcance.",
            acoes_arma: ["golpe_de_lanca", "estocada_lanca", "rasteira_lanca"]
        },
        "machado_de_guerra": {
            nome: "Machado de guerra",
            tipo: "Duas Mãos - Cortante",
            requisitos: "N/A",
            descricao: "Também conhecido como machado pesado são armas de duas mãos caracterizadas por uma empunhadura em madeira com uma cunha cortante em uma de suas pontas.",
            acoes_arma: ["golpe_de_machado", "meia_lua_de_machado", "golpe_pesado_machado"]
        },
        "martelo_pesado": {
            nome: "Martelo Pesado",
            tipo: "Duas Mãos - Impacto",
            requisitos: "N/A",
            descricao: "Usada em sua maioria das vezes como uma ferramenta para golpear objetos e não como uma arma, o martelo é uma arma de impacto que consiste de um cabo ao qual se fixa a uma cabeça que pode ser de metal, aço, madeira, etc.",
            acoes_arma: ["golpe_de_martelo_pesado", "tremor_martelo_pesado", "golpe_pesado_martelo_pesado"]
        },
        "zarabatana": {
            nome: "Zarabatana",
            tipo: "Duas Mãos - Perfurante",
            requisitos: "N/A",
            descricao: "Uma arma silenciosa e letal utilizada por povos antigos, se caracteriza por um tubo oco pelo qual são soprados pequenos dardos ou projéteis.",
            acoes_arma: ["tiro_simples_zarabatana", "tiro_especial_zarabatana", "tiro_distrativo_zarabatana"]
        },
        "foice": {
            nome: "Foice",
            tipo: "Duas Mãos",
            requisitos: "N/A",
            descricao: "Uma arma de haste caracterizada por uma lâmina longa e curvada fixada perpendicularmente na ponta de um cabo de madeira ou metal",
            acoes_arma: ["golpe_de_foice", "puxao_com_foice", "golpe_giratorio_foice"]
        }
    },
    itens: {
        /* CONSUMÍVEIS */
        "pocao_p": {
            nome: "Poção (P)",
            tipo: "Consumíveis",
            preco: 60,
            descricao: "Restaura 15 PV"
        },
        "pocao_m": {
            nome: "Poção (M)",
            tipo: "Consumíveis",
            preco: 90,
            descricao: "Restaura 30 PV"
        },
        "pocao_g": {
            nome: "Poção (G)",
            tipo: "Consumíveis",
            preco: 120,
            descricao: "Restaura 45 PV"
        },
        "eter_p": {
            nome: "Éter (P)",
            tipo: "Consumíveis",
            preco: 60,
            descricao: "Restaura 15 PP"
        },
        "eter_m": {
            nome: "Éter (M)",
            tipo: "Consumíveis",
            preco: 90,
            descricao: "Restaura 30 PP"
        },
        "eter_g": {
            nome: "Éter (G)",
            tipo: "Consumíveis",
            preco: 120,
            descricao: "Restaura 45 PP"
        },
        "elixir": {
            nome: "Elixir",
            tipo: "Consumíveis",
            preco: 150,
            descricao: "Restaura todos os pontos de vida e energia."
        },
        "medicamento": {
            nome: "Medicamento",
            tipo: "Consumíveis",
            preco: 60,
            descricao: "Remove um efeito de condição negativa à escolha."
        },
        "ascencao": {
            nome: "Ascenção",
            tipo: "Consumíveis",
            preco: 300,
            descricao: "Traz de volta à vida alguém que tenha acabado de falecer com 10 pontos de vida."
        },
        "banquete": {
            nome: "Banquete",
            tipo: "Consumíveis",
            preco: 120,
            descricao: "Consumido fora de combate para uma restauração completa de pontos de vida e energia para toda a equipe."
        },
        "municao_flechas": {
            nome: "Munição/Flechas",
            tipo: "Consumíveis",
            preco: 3,
            descricao: "Flechas ou munição/pólvora de armas de fogo utilizado para ataques de armas de longo alcance (preço por unidade)."
        },

        /* UTILITÁRIOS */
        "corda": {
            nome: "Corda",
            tipo: "Utilitários",
            preco: 10,
            descricao: "Uma corda comum de uso único que garante vantagem (ou sucesso imediato) em testes de atletismo que envolvam escaladas ou descidas, pode ser instalada por um jogador de uma posição elevada ou deve-se realizar um teste de precisão para arremessá-la."
        },
        "tocha": {
            nome: "Tocha",
            tipo: "Utilitários",
            preco: 10,
            descricao: "Uma tocha de madeira de uso único que fornece um pequeno campo de visão em local escuro."
        },
        "vara_de_pescar": {
            nome: "Vara de Pescar",
            tipo: "Utilitários",
            preco: 15,
            descricao: "Uma vara de pescar que permite o jogador realizar um teste de sobrevivência para obter peixe durante viagens; o peixe pode ser utilizado para cozinhar ou revendido em cidades."
        },
        "saco_de_dormir": {
            nome: "Saco de dormir",
            tipo: "Utilitários",
            preco: 20,
            descricao: "Um saco de dormir de uso único que fornece conforto mesmo em sonos curtos, quando usado, o descanso curto restaura o mesmo de um descanso longo."
        },
        "barraca": {
            nome: "Barraca",
            tipo: "Utilitários",
            preco: 30,
            descricao: "Uma barraca de uso único utilizada em acampamentos, garante vantagem para a equipe nos testes de sobrevivência e descanso"
        },
        "instrumento_musical": {
            nome: "Instrumento musical",
            tipo: "Utilitários",
            preco: 40,
            descricao: "Um instrumento musical variado utilizado em sua maioria das vezes por bardos para utilização de suas habilidades/canções."
        },
        "ferramentas_de_invasao": {
            nome: "Ferramentas de invasão",
            tipo: "Utilitários",
            preco: 15,
            descricao: "Ferramentas de uso único utilizadas para abrir portas e/ou baús, fornece vantagem ou sucesso imediato em testes de arrombamentos."
        },
        "utensilios_de_cozinha": {
            nome: "Utensílios de Cozinha",
            tipo: "Utilitários",
            preco: 20,
            descricao: "Pequenas panelas de barro, suporte e demais utensílios para cozinhar carne de caça ou peixe durante viagens"
        },
        "kit_de_disfarce": {
            nome: "Kit de disfarce",
            tipo: "Utilitários",
            preco: 30,
            descricao: "Conjunto de roupas e maquiagem para criar um disfarce."
        },
        "racao_de_viagem": {
            nome: "Ração de viagem",
            tipo: "Utilitários",
            preco: 10,
            descricao: "Um alimento de uso único não muito saboroso nem agradável consumido durante longas viagens (deve ser consumido um por dia na ausência de itens a serem cozinhados)."
        },

        /* ESPÓLIOS */
        "couro_pele_ruim": {
            nome: "Couro/Pele (Ruim)",
            tipo: "Espólios",
            preco: 150,
            descricao: "Qualidade: Ruim. Couro ou pele de um animal ou criatura abatida, pode ser revendido em cidades, utilizado em alfaiates ou ferrarias (em casos raros)."
        },
        "couro_pele_comum": {
            nome: "Couro/Pele (Comum)",
            tipo: "Espólios",
            preco: 250,
            descricao: "Qualidade: Comum. Couro ou pele de um animal ou criatura abatida, pode ser revendido em cidades, utilizado em alfaiates ou ferrarias (em casos raros)."
        },
        "couro_pele_bom": {
            nome: "Couro/Pele (Bom)",
            tipo: "Espólios",
            preco: 350,
            descricao: "Qualidade: Bom. Couro ou pele de um animal ou criatura abatida, pode ser revendido em cidades, utilizado em alfaiates ou ferrarias (em casos raros)."
        },
        "couro_pele_excelente": {
            nome: "Couro/Pele (Excelente)",
            tipo: "Espólios",
            preco: 450,
            descricao: "Qualidade: Excelente. Couro ou pele de um animal ou criatura abatida, pode ser revendido em cidades, utilizado em alfaiates ou ferrarias (em casos raros)."
        },
        "carne_peixe_pequeno": {
            nome: "Carne/Peixe (Pequeno)",
            tipo: "Espólios",
            preco: 30,
            descricao: "Tamanho: Pequeno. Carne de um animal ou criatura abatida, pode ser revendido em cidades ou utilizado para cozinhar."
        },
        "carne_peixe_medio": {
            nome: "Carne/Peixe (Médio)",
            tipo: "Espólios",
            preco: 60,
            descricao: "Tamanho: Médio. Carne de um animal ou criatura abatida, pode ser revendido em cidades ou utilizado para cozinhar."
        },
        "carne_peixe_grande": {
            nome: "Carne/Peixe (Grande)",
            tipo: "Espólios",
            preco: 90,
            descricao: "Tamanho: Grande. Carne de um animal ou criatura abatida, pode ser revendido em cidades ou utilizado para cozinhar."
        },
        "presas_garras_chifres_ruim": {
            nome: "Presas/Garras/Chifres (Ruim)",
            tipo: "Espólios",
            preco: 100,
            descricao: "Qualidade: Ruim. Presas, garras ou chifres de um animal ou criatura abatida, pode ser revendido em cidades e dependendo da sua raridade pode ser utilizada na confecção de armas."
        },
        "presas_garras_chifres_comum": {
            nome: "Presas/Garras/Chifres (Comum)",
            tipo: "Espólios",
            preco: 200,
            descricao: "Qualidade: Comum. Presas, garras ou chifres de um animal ou criatura abatida, pode ser revendido em cidades e dependendo da sua raridade pode ser utilizada na confecção de armas."
        },
        "presas_garras_chifres_bom": {
            nome: "Presas/Garras/Chifres (Bom)",
            tipo: "Espólios",
            preco: 300,
            descricao: "Qualidade: Bom. Presas, garras ou chifres de um animal ou criatura abatida, pode ser revendido em cidades e dependendo da sua raridade pode ser utilizada na confecção de armas."
        },
        "presas_garras_chifres_excelente": {
            nome: "Presas/Garras/Chifres (Excelente)",
            tipo: "Espólios",
            preco: 400,
            descricao: "Qualidade: Excelente. Presas, garras ou chifres de um animal ou criatura abatida, pode ser revendido em cidades e dependendo da sua raridade pode ser utilizada na confecção de armas."
        },
        "madeira_gasta_ruim": {
            nome: "Madeira gasta (Ruim)",
            tipo: "Espólios",
            preco: 10,
            descricao: "Qualidade: Ruim. Restos de madeira de um arco, varinha ou cajado, não possui reparo ou função, pode ser revendido em cidades."
        },
        "madeira_gasta_comum": {
            nome: "Madeira gasta (Comum)",
            tipo: "Espólios",
            preco: 20,
            descricao: "Qualidade: Comum. Restos de madeira de um arco, varinha ou cajado, não possui reparo ou função, pode ser revendido em cidades."
        },
        "madeira_gasta_bom": {
            nome: "Madeira gasta (Bom)",
            tipo: "Espólios",
            preco: 30,
            descricao: "Qualidade: Bom. Restos de madeira de um arco, varinha ou cajado, não possui reparo ou função, pode ser revendido em cidades."
        },
        "madeira_gasta_excelente": {
            nome: "Madeira gasta (Excelente)",
            tipo: "Espólios",
            preco: 40,
            descricao: "Qualidade: Excelente. Restos de madeira de um arco, varinha ou cajado, não possui reparo ou função, pode ser revendido em cidades."
        },
        "restos_de_couro_ruim": {
            nome: "Restos de couro (Ruim)",
            tipo: "Espólios",
            preco: 15,
            descricao: "Qualidade: Ruim. Restos de um colete ou armadura de couro, não possui reparo ou função, pode ser revendido em cidades."
        },
        "restos_de_couro_comum": {
            nome: "Restos de couro (Comum)",
            tipo: "Espólios",
            preco: 25,
            descricao: "Qualidade: Comum. Restos de um colete ou armadura de couro, não possui reparo ou função, pode ser revendido em cidades."
        },
        "restos_de_couro_bom": {
            nome: "Restos de couro (Bom)",
            tipo: "Espólios",
            preco: 35,
            descricao: "Qualidade: Bom. Restos de um colete ou armadura de couro, não possui reparo ou função, pode ser revendido em cidades."
        },
        "restos_de_couro_excelente": {
            nome: "Restos de couro (Excelente)",
            tipo: "Espólios",
            preco: 45,
            descricao: "Qualidade: Excelente. Restos de um colete ou armadura de couro, não possui reparo ou função, pode ser revendido em cidades."
        },
        "restos_de_metal_ruim": {
            nome: "Restos de metal (Ruim)",
            tipo: "Espólios",
            preco: 20,
            descricao: "Qualidade: Ruim. Restos de uma arma ou armadura de metal, não possui reparo ou função, pode ser revendido em cidades."
        },
        "restos_de_metal_comum": {
            nome: "Restos de metal (Comum)",
            tipo: "Espólios",
            preco: 30,
            descricao: "Qualidade: Comum. Restos de uma arma ou armadura de metal, não possui reparo ou função, pode ser revendido em cidades."
        },
        "restos_de_metal_bom": {
            nome: "Restos de metal (Bom)",
            tipo: "Espólios",
            preco: 40,
            descricao: "Qualidade: Bom. Restos de uma arma ou armadura de metal, não possui reparo ou função, pode ser revendido em cidades."
        },
        "restos_de_metal_excelente": {
            nome: "Restos de metal (Excelente)",
            tipo: "Espólios",
            preco: 50,
            descricao: "Qualidade: Excelente. Restos de uma arma ou armadura de metal, não possui reparo ou função, pode ser revendido em cidades."
        },
        "pedra_preciosa_minerio_ruim": {
            nome: "Pedra Preciosa (ou Minério) (Ruim)",
            tipo: "Espólios",
            preco: 200,
            descricao: "Qualidade: Ruim. Pedra preciosa ou minério geralmente encontrado em cavernas ou minas, pode ser revendido ou utilizado em ferrarias."
        },
        "pedra_preciosa_minerio_comum": {
            nome: "Pedra Preciosa (ou Minério) (Comum)",
            tipo: "Espólios",
            preco: 350,
            descricao: "Qualidade: Comum. Pedra preciosa ou minério geralmente encontrado em cavernas ou minas, pode ser revendido ou utilizado em ferrarias."
        },
        "pedra_preciosa_minerio_bom": {
            nome: "Pedra Preciosa (ou Minério) (Bom)",
            tipo: "Espólios",
            preco: 500,
            descricao: "Qualidade: Bom. Pedra preciosa ou minério geralmente encontrado em cavernas ou minas, pode ser revendido ou utilizado em ferrarias."
        },
        "pedra_preciosa_minerio_excelente": {
            nome: "Pedra Preciosa (ou Minério) (Excelente)",
            tipo: "Espólios",
            preco: 650,
            descricao: "Qualidade: Excelente. Pedra preciosa ou minério geralmente encontrado em cavernas ou minas, pode ser revendido ou utilizado em ferrarias."
        },
        "planta_erva_medicinal_ruim": {
            nome: "Planta/Erva Medicinal (Ruim)",
            tipo: "Espólios",
            preco: 20,
            descricao: "Qualidade: Ruim. Planta ou erva de fins medicinais geralmente encontrada em florestas, pode ser revendido ou utilizado em lojas de alquimia para a criação de poções e demais consumíveis."
        },
        "planta_erva_medicinal_comum": {
            nome: "Planta/Erva Medicinal (Comum)",
            tipo: "Espólios",
            preco: 30,
            descricao: "Qualidade: Comum. Planta ou erva de fins medicinais geralmente encontrada em florestas, pode ser revendido ou utilizado em lojas de alquimia para a criação de poções e demais consumíveis."
        },
        "planta_erva_medicinal_bom": {
            nome: "Planta/Erva Medicinal (Bom)",
            tipo: "Espólios",
            preco: 40,
            descricao: "Qualidade: Bom. Planta ou erva de fins medicinais geralmente encontrada em florestas, pode ser revendido ou utilizado em lojas de alquimia para a criação de poções e demais consumíveis."
        },
        "planta_erva_medicinal_excelente": {
            nome: "Planta/Erva Medicinal (Excelente)",
            tipo: "Espólios",
            preco: 50,
            descricao: "Qualidade: Excelente. Planta ou erva de fins medicinais geralmente encontrada em florestas, pode ser revendido ou utilizado em lojas de alquimia para a criação de poções e demais consumíveis."
        },

        /* EQUIPAMENTOS: ARMAS */
        "adaga_ruim": { nome: "Adaga (Ruim)", tipo: "Equipamento", preco: 70, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Cortante | Modificador: 2. Uma arma que se caracteriza por uma lâmina e empunhadura curta para um manuseio mais ágil e fácil." },
        "adaga_comum": { nome: "Adaga (Comum)", tipo: "Equipamento", preco: 160, descricao: "Qualidade: Comum | Tipo: Uma Mão - Cortante | Modificador: 3. Uma arma que se caracteriza por uma lâmina e empunhadura curta para um manuseio mais ágil e fácil." },
        "adaga_bom": { nome: "Adaga (Bom)", tipo: "Equipamento", preco: 250, descricao: "Qualidade: Bom | Tipo: Uma Mão - Cortante | Modificador: 4. Uma arma que se caracteriza por uma lâmina e empunhadura curta para um manuseio mais ágil e fácil." },
        "adaga_excelente": { nome: "Adaga (Excelente)", tipo: "Equipamento", preco: 340, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Cortante | Modificador: 5. Uma arma que se caracteriza por uma lâmina e empunhadura curta para um manuseio mais ágil e fácil." },

        "arma_de_fogo_um_ruim": { nome: "Arma de fogo (uma mão) (Ruim)", tipo: "Equipamento", preco: 150, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Perfurante | Modificador: 5. Uma arma de cano curto que utiliza pólvora para disparar projéteis em alta velocidade." },
        "arma_de_fogo_um_comum": { nome: "Arma de fogo (uma mão) (Comum)", tipo: "Equipamento", preco: 240, descricao: "Qualidade: Comum | Tipo: Uma Mão - Perfurante | Modificador: 6. Uma arma de cano curto que utiliza pólvora para disparar projéteis em alta velocidade." },
        "arma_de_fogo_um_bom": { nome: "Arma de fogo (uma mão) (Bom)", tipo: "Equipamento", preco: 330, descricao: "Qualidade: Bom | Tipo: Uma Mão - Perfurante | Modificador: 7. Uma arma de cano curto que utiliza pólvora para disparar projéteis em alta velocidade." },
        "arma_de_fogo_um_excelente": { nome: "Arma de fogo (uma mão) (Excelente)", tipo: "Equipamento", preco: 420, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Perfurante | Modificador: 8. Uma arma de cano curto que utiliza pólvora para disparar projéteis em alta velocidade." },

        "azagaia_ruim": { nome: "Azagaia (Ruim)", tipo: "Equipamento", preco: 60, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Perfurante | Modificador: 1. Uma arma de haste leve feita para ser utilizada com apenas uma mão, que também pode ser aremessada em seus inimigos." },
        "azagaia_comum": { nome: "Azagaia (Comum)", tipo: "Equipamento", preco: 150, descricao: "Qualidade: Comum | Tipo: Uma Mão - Perfurante | Modificador: 2. Uma arma de haste leve feita para ser utilizada com apenas uma mão, que também pode ser aremessada em seus inimigos." },
        "azagaia_bom": { nome: "Azagaia (Bom)", tipo: "Equipamento", preco: 240, descricao: "Qualidade: Bom | Tipo: Uma Mão - Perfurante | Modificador: 3. Uma arma de haste leve feita para ser utilizada com apenas uma mão, que também pode ser aremessada em seus inimigos." },
        "azagaia_excelente": { nome: "Azagaia (Excelente)", tipo: "Equipamento", preco: 330, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Perfurante | Modificador: 4. Uma arma de haste leve feita para ser utilizada com apenas uma mão, que também pode ser aremessada em seus inimigos." },

        "besta_de_mao_ruim": { nome: "Besta de Mão (Ruim)", tipo: "Equipamento", preco: 90, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Perfurante | Modificador: 1. Uma arma de disparo de projéteis à longo alcance feita para ser utilizada com apenas uma mão." },
        "besta_de_mao_comum": { nome: "Besta de Mão (Comum)", tipo: "Equipamento", preco: 180, descricao: "Qualidade: Comum | Tipo: Uma Mão - Perfurante | Modificador: 2. Uma arma de disparo de projéteis à longo alcance feita para ser utilizada com apenas uma mão." },
        "besta_de_mao_bom": { nome: "Besta de Mão (Bom)", tipo: "Equipamento", preco: 270, descricao: "Qualidade: Bom | Tipo: Uma Mão - Perfurante | Modificador: 3. Uma arma de disparo de projéteis à longo alcance feita para ser utilizada com apenas uma mão." },
        "besta_de_mao_excelente": { nome: "Besta de Mão (Excelente)", tipo: "Equipamento", preco: 360, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Perfurante | Modificador: 4. Uma arma de disparo de projéteis à longo alcance feita para ser utilizada com apenas uma mão." },

        "clava_porrete_ruim": { nome: "Clava/Porrete (Ruim)", tipo: "Equipamento", preco: 100, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Impacto | Modificador: 3. Uma arma de curto alcance caracterizada por uma de suas extremidades ser mais volumosa e geralmente imbuída com espinhos ou similares para ferir seu oponente." },
        "clava_porrete_comum": { nome: "Clava/Porrete (Comum)", tipo: "Equipamento", preco: 190, descricao: "Qualidade: Comum | Tipo: Uma Mão - Impacto | Modificador: 4. Uma arma de curto alcance caracterizada por uma de suas extremidades ser mais volumosa e geralmente imbuída com espinhos ou similares para ferir seu oponente." },
        "clava_porrete_bom": { nome: "Clava/Porrete (Bom)", tipo: "Equipamento", preco: 280, descricao: "Qualidade: Bom | Tipo: Uma Mão - Impacto | Modificador: 5. Uma arma de curto alcance caracterizada por uma de suas extremidades ser mais volumosa e geralmente imbuída com espinhos ou similares para ferir seu oponente." },
        "clava_porrete_excelente": { nome: "Clava/Porrete (Excelente)", tipo: "Equipamento", preco: 370, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Impacto | Modificador: 6. Uma arma de curto alcance caracterizada por uma de suas extremidades ser mais volumosa e geralmente imbuída com espinhos ou similares para ferir seu oponente." },

        "escudo_ruim": { nome: "Escudo (Ruim)", tipo: "Equipamento", preco: 60, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Impacto | Modificador: DFís:2. Uma placa de madeira ou metal feita para ampliar a defesa de quem a utiliza, o escudo fornece bônus em defesa." },
        "escudo_comum": { nome: "Escudo (Comum)", tipo: "Equipamento", preco: 150, descricao: "Qualidade: Comum | Tipo: Uma Mão - Impacto | Modificador: DFís:3. Uma placa de madeira ou metal feita para ampliar a defesa de quem a utiliza, o escudo fornece bônus em defesa." },
        "escudo_bom": { nome: "Escudo (Bom)", tipo: "Equipamento", preco: 240, descricao: "Qualidade: Bom | Tipo: Uma Mão - Impacto | Modificador: DFís:4. Uma placa de madeira ou metal feita para ampliar a defesa de quem a utiliza, o escudo fornece bônus em defesa." },
        "escudo_excelente": { nome: "Escudo (Excelente)", tipo: "Equipamento", preco: 330, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Impacto | Modificador: DFís:5. Uma placa de madeira ou metal feita para ampliar a defesa de quem a utiliza, o escudo fornece bônus em defesa." },

        "escudo_do_conjurador_ruim": { nome: "Escudo do Conjurador (Ruim)", tipo: "Equipamento", preco: 60, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Impacto | Modificador: DMag:2. Um escudo imbuído com magia feita para ampliar a defesa mágica de quem a utiliza, fornece bônus em defesa mágica." },
        "escudo_do_conjurador_comum": { nome: "Escudo do Conjurador (Comum)", tipo: "Equipamento", preco: 150, descricao: "Qualidade: Comum | Tipo: Uma Mão - Impacto | Modificador: DMag:3. Um escudo imbuído com magia feita para ampliar a defesa mágica de quem a utiliza, fornece bônus em defesa mágica." },
        "escudo_do_conjurador_bom": { nome: "Escudo do Conjurador (Bom)", tipo: "Equipamento", preco: 240, descricao: "Qualidade: Bom | Tipo: Uma Mão - Impacto | Modificador: DMag:4. Um escudo imbuído com magia feita para ampliar a defesa mágica de quem a utiliza, fornece bônus em defesa mágica." },
        "escudo_do_conjurador_excelente": { nome: "Escudo do Conjurador (Excelente)", tipo: "Equipamento", preco: 330, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Impacto | Modificador: DMag:5. Um escudo imbuído com magia feita para ampliar a defesa mágica de quem a utiliza, fornece bônus em defesa mágica." },

        "espada_ruim": { nome: "Espada (Ruim)", tipo: "Equipamento", preco: 90, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Cortante | Modificador: 2. A mais clássica arma utilizada em cenários de fantasia, a espada se caracteriza por uma lâmina média e sua empunhadura, sendo uma arma equilibrada entre agilidade e força." },
        "espada_comum": { nome: "Espada (Comum)", tipo: "Equipamento", preco: 180, descricao: "Qualidade: Comum | Tipo: Uma Mão - Cortante | Modificador: 3. A mais clássica arma utilizada em cenários de fantasia, a espada se caracteriza por uma lâmina média e sua empunhadura, sendo uma arma equilibrada entre agilidade e força." },
        "espada_bom": { nome: "Espada (Bom)", tipo: "Equipamento", preco: 270, descricao: "Qualidade: Bom | Tipo: Uma Mão - Cortante | Modificador: 4. A mais clássica arma utilizada em cenários de fantasia, a espada se caracteriza por uma lâmina média e sua empunhadura, sendo uma arma equilibrada entre agilidade e força." },
        "espada_excelente": { nome: "Espada (Excelente)", tipo: "Equipamento", preco: 360, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Cortante | Modificador: 5. A mais clássica arma utilizada em cenários de fantasia, a espada se caracteriza por uma lâmina média e sua empunhadura, sendo uma arma equilibrada entre agilidade e força." },

        "grimorio_ruim": { nome: "Grimório (Ruim)", tipo: "Equipamento", preco: 90, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Impacto | Modificador: 3. Geralmente utilizado por magos e estudiosos, o grimório é um condutor mágico que ajuda seu utilizador a decorar e canalizar seus feitiços." },
        "grimorio_comum": { nome: "Grimório (Comum)", tipo: "Equipamento", preco: 180, descricao: "Qualidade: Comum | Tipo: Uma Mão - Impacto | Modificador: 4. Geralmente utilizado por magos e estudiosos, o grimório é um condutor mágico que ajuda seu utilizador a decorar e canalizar seus feitiços." },
        "grimorio_bom": { nome: "Grimório (Bom)", tipo: "Equipamento", preco: 270, descricao: "Qualidade: Bom | Tipo: Uma Mão - Impacto | Modificador: 5. Geralmente utilizado por magos e estudiosos, o grimório é um condutor mágico que ajuda seu utilizador a decorar e canalizar seus feitiços." },
        "grimorio_excelente": { nome: "Grimório (Excelente)", tipo: "Equipamento", preco: 360, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Impacto | Modificador: 6. Geralmente utilizado por magos e estudiosos, o grimório é um condutor mágico que ajuda seu utilizador a decorar e canalizar seus feitiços." },

        "machadinha_ruim": { nome: "Machadinha (Ruim)", tipo: "Equipamento", preco: 90, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Cortante | Modificador: 2. Pequenas ferramentas caracterizadas por uma empunhadura em madeira com uma cunha cortante em uma de suas pontas, o qual também pode ser aremessado." },
        "machadinha_comum": { nome: "Machadinha (Comum)", tipo: "Equipamento", preco: 180, descricao: "Qualidade: Comum | Tipo: Uma Mão - Cortante | Modificador: 3. Pequenas ferramentas caracterizadas por uma empunhadura em madeira com uma cunha cortante em uma de suas pontas, o qual também pode ser aremessado." },
        "machadinha_bom": { nome: "Machadinha (Bom)", tipo: "Equipamento", preco: 270, descricao: "Qualidade: Bom | Tipo: Uma Mão - Cortante | Modificador: 4. Pequenas ferramentas caracterizadas por uma empunhadura em madeira com uma cunha cortante em uma de suas pontas, o qual também pode ser aremessado." },
        "machadinha_excelente": { nome: "Machadinha (Excelente)", tipo: "Equipamento", preco: 360, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Cortante | Modificador: 5. Pequenas ferramentas caracterizadas por uma empunhadura em madeira com uma cunha cortante em uma de suas pontas, o qual também pode ser aremessado." },

        "mangual_ruim": { nome: "Mangual (Ruim)", tipo: "Equipamento", preco: 100, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Impacto | Modificador: 3. O mangual se caracteriza por uma empunhadura interligada a uma corrente com um objeto cortante em sua extremidade." },
        "mangual_comum": { nome: "Mangual (Comum)", tipo: "Equipamento", preco: 190, descricao: "Qualidade: Comum | Tipo: Uma Mão - Impacto | Modificador: 4. O mangual se caracteriza por uma empunhadura interligada a uma corrente com um objeto cortante em sua extremidade." },
        "mangual_bom": { nome: "Mangual (Bom)", tipo: "Equipamento", preco: 280, descricao: "Qualidade: Bom | Tipo: Uma Mão - Impacto | Modificador: 5. O mangual se caracteriza por uma empunhadura interligada a uma corrente com um objeto cortante em sua extremidade." },
        "mangual_excelente": { nome: "Mangual (Excelente)", tipo: "Equipamento", preco: 370, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Impacto | Modificador: 6. O mangual se caracteriza por uma empunhadura interligada a uma corrente com um objeto cortante em sua extremidade." },

        "martelo_leve_ruim": { nome: "Martelo Leve (Ruim)", tipo: "Equipamento", preco: 80, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Impacto | Modificador: 3. Usada em sua maioria das vezes como uma ferramenta para golpear objetos e não como uma arma, o martelo é uma arma de impacto que consiste de um cabo ao qual se fixa a uma cabeça que pode ser de metal, aço, madeira, etc." },
        "martelo_leve_comum": { nome: "Martelo Leve (Comum)", tipo: "Equipamento", preco: 170, descricao: "Qualidade: Comum | Tipo: Uma Mão - Impacto | Modificador: 4. Usada em sua maioria das vezes como uma ferramenta para golpear objetos e não como uma arma, o martelo é uma arma de impacto que consiste de um cabo ao qual se fixa a uma cabeça que pode ser de metal, aço, madeira, etc." },
        "martelo_leve_bom": { nome: "Martelo Leve (Bom)", tipo: "Equipamento", preco: 260, descricao: "Qualidade: Bom | Tipo: Uma Mão - Impacto | Modificador: 5. Usada em sua maioria das vezes como uma ferramenta para golpear objetos e não como uma arma, o martelo é uma arma de impacto que consiste de um cabo ao qual se fixa a uma cabeça que pode ser de metal, aço, madeira, etc." },
        "martelo_leve_excelente": { nome: "Martelo Leve (Excelente)", tipo: "Equipamento", preco: 350, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Impacto | Modificador: 6. Usada em sua maioria das vezes como uma ferramenta para golpear objetos e não como uma arma, o martelo é uma arma de impacto que consiste de um cabo ao qual se fixa a uma cabeça que pode ser de metal, aço, madeira, etc." },

        "varinha_ruim": { nome: "Varinha (Ruim)", tipo: "Equipamento", preco: 80, descricao: "Qualidade: Ruim | Tipo: Uma mão | Modificador: 2. Um condutor mágico que é constituído de um pequeno objeto do tamanho de um galho feito a partir de uma madeira junto a outros materiais mágicos." },
        "varinha_comum": { nome: "Varinha (Comum)", tipo: "Equipamento", preco: 170, descricao: "Qualidade: Comum | Tipo: Uma mão | Modificador: 3. Um condutor mágico que é constituído de um pequeno objeto do tamanho de um galho feito a partir de uma madeira junto a outros materiais mágicos." },
        "varinha_bom": { nome: "Varinha (Bom)", tipo: "Equipamento", preco: 260, descricao: "Qualidade: Bom | Tipo: Uma mão | Modificador: 4. Um condutor mágico que é constituído de um pequeno objeto do tamanho de um galho feito a partir de uma madeira junto a outros materiais mágicos." },
        "varinha_excelente": { nome: "Varinha (Excelente)", tipo: "Equipamento", preco: 350, descricao: "Qualidade: Excelente | Tipo: Uma mão | Modificador: 5. Um condutor mágico que é constituído de um pequeno objeto do tamanho de um galho feito a partir de uma madeira junto a outros materiais mágicos." },

        "luvas_soqueira_ruim": { nome: "Luvas/Soqueira (Ruim)", tipo: "Equipamento", preco: 70, descricao: "Qualidade: Ruim | Tipo: Duas Mãos - Impacto | Modificador: 1. Um conjunto de luvas ou suporte para as mãos com quatro orifícios para se encaixar aos dedos como anéis, ela permite causar danos e ferimentos mais graves à vítima atingida por um soco." },
        "luvas_soqueira_comum": { nome: "Luvas/Soqueira (Comum)", tipo: "Equipamento", preco: 160, descricao: "Qualidade: Comum | Tipo: Duas Mãos - Impacto | Modificador: 2. Um conjunto de luvas ou suporte para as mãos com quatro orifícios para se encaixar aos dedos como anéis, ela permite causar danos e ferimentos mais graves à vítima atingida por um soco." },
        "luvas_soqueira_bom": { nome: "Luvas/Soqueira (Bom)", tipo: "Equipamento", preco: 250, descricao: "Qualidade: Bom | Tipo: Duas Mãos - Impacto | Modificador: 3. Um conjunto de luvas ou suporte para as mãos com quatro orifícios para se encaixar aos dedos como anéis, ela permite causar danos e ferimentos mais graves à vítima atingida por um soco." },
        "luvas_soqueira_excelente": { nome: "Luvas/Soqueira (Excelente)", tipo: "Equipamento", preco: 340, descricao: "Qualidade: Excelente | Tipo: Duas Mãos - Impacto | Modificador: 4. Um conjunto de luvas ou suporte para as mãos com quatro orifícios para se encaixar aos dedos como anéis, ela permite causar danos e ferimentos mais graves à vítima atingida por um soco." },

        "arco_besta_ruim": { nome: "Arco/Besta (Ruim)", tipo: "Equipamento", preco: 130, descricao: "Qualidade: Ruim | Tipo: Duas Mãos - Perfurante | Modificador: 5. Tradicionais armas de longo alcance que utilizando de um suporte de madeira e uma corda firme aremessa projéteis (geralmente flechas) em seus adversários." },
        "arco_besta_comum": { nome: "Arco/Besta (Comum)", tipo: "Equipamento", preco: 220, descricao: "Qualidade: Comum | Tipo: Duas Mãos - Perfurante | Modificador: 6. Tradicionais armas de longo alcance que utilizando de um suporte de madeira e uma corda firme aremessa projéteis (geralmente flechas) em seus adversários." },
        "arco_besta_bom": { nome: "Arco/Besta (Bom)", tipo: "Equipamento", preco: 310, descricao: "Qualidade: Bom | Tipo: Duas Mãos - Perfurante | Modificador: 7. Tradicionais armas de longo alcance que utilizando de um suporte de madeira e uma corda firme aremessa projéteis (geralmente flechas) em seus adversários." },
        "arco_besta_excelente": { nome: "Arco/Besta (Excelente)", tipo: "Equipamento", preco: 400, descricao: "Qualidade: Excelente | Tipo: Duas Mãos - Perfurante | Modificador: 8. Tradicionais armas de longo alcance que utilizando de um suporte de madeira e uma corda firme aremessa projéteis (geralmente flechas) em seus adversários." },

        "arma_de_fogo_ruim": { nome: "Arma de Fogo (Ruim)", tipo: "Equipamento", preco: 200, descricao: "Qualidade: Ruim | Tipo: Duas Mãos - Perfurante | Modificador: 7. Uma arma de fogo de cano longo ou precisão que utiliza pólvora para disparar projéteis em alta velocidade." },
        "arma_de_fogo_comum": { nome: "Arma de Fogo (Comum)", tipo: "Equipamento", preco: 290, descricao: "Qualidade: Comum | Tipo: Duas Mãos - Perfurante | Modificador: 8. Uma arma de fogo de cano longo ou precisão que utiliza pólvora para disparar projéteis em alta velocidade." },
        "arma_de_fogo_bom": { nome: "Arma de Fogo (Bom)", tipo: "Equipamento", preco: 380, descricao: "Qualidade: Bom | Tipo: Duas Mãos - Perfurante | Modificador: 9. Uma arma de fogo de cano longo ou precisão que utiliza pólvora para disparar projéteis em alta velocidade." },
        "arma_de_fogo_excelente": { nome: "Arma de Fogo (Excelente)", tipo: "Equipamento", preco: 470, descricao: "Qualidade: Excelente | Tipo: Duas Mãos - Perfurante | Modificador: 10. Uma arma de fogo de cano longo ou precisão que utiliza pólvora para disparar projéteis em alta velocidade." },

        "chicote_ruim": { nome: "Chicote (Ruim)", tipo: "Equipamento", preco: 110, descricao: "Qualidade: Ruim | Tipo: Uma Mão - Impacto | Modificador: 3. Uma arma versátil feita com cordas ou correntes capaz de ferir seus inimigos ao brandi-la rapidamente." },
        "chicote_comum": { nome: "Chicote (Comum)", tipo: "Equipamento", preco: 200, descricao: "Qualidade: Comum | Tipo: Uma Mão - Impacto | Modificador: 4. Uma arma versátil feita com cordas ou correntes capaz de ferir seus inimigos ao brandi-la rapidamente." },
        "chicote_bom": { nome: "Chicote (Bom)", tipo: "Equipamento", preco: 290, descricao: "Qualidade: Bom | Tipo: Uma Mão - Impacto | Modificador: 5. Uma arma versátil feita com cordas ou correntes capaz de ferir seus inimigos ao brandi-la rapidamente." },
        "chicote_excelente": { nome: "Chicote (Excelente)", tipo: "Equipamento", preco: 380, descricao: "Qualidade: Excelente | Tipo: Uma Mão - Impacto | Modificador: 6. Uma arma versátil feita com cordas ou correntes capaz de ferir seus inimigos ao brandi-la rapidamente." },

        "bastao_ruim": { nome: "Bastão (Ruim)", tipo: "Equipamento", preco: 100, descricao: "Qualidade: Ruim | Tipo: Duas Mãos - Impacto | Modificador: 2. Uma arma feita normalmente com uma vara de madeira, ferro ou similares, muito utilizada por monges." },
        "bastao_comum": { nome: "Bastão (Comum)", tipo: "Equipamento", preco: 190, descricao: "Qualidade: Comum | Tipo: Duas Mãos - Impacto | Modificador: 3. Uma arma feita normalmente com uma vara de madeira, ferro ou similares, muito utilizada por monges." },
        "bastao_bom": { nome: "Bastão (Bom)", tipo: "Equipamento", preco: 280, descricao: "Qualidade: Bom | Tipo: Duas Mãos - Impacto | Modificador: 4. Uma arma feita normalmente com uma vara de madeira, ferro ou similares, muito utilizada por monges." },
        "bastao_excelente": { nome: "Bastão (Excelente)", tipo: "Equipamento", preco: 370, descricao: "Qualidade: Excelente | Tipo: Duas Mãos - Impacto | Modificador: 5. Uma arma feita normalmente com uma vara de madeira, ferro ou similares, muito utilizada por monges." },

        "bumerangue_shuriken_ruim": { nome: "Bumerangue/Shuriken (Ruim)", tipo: "Equipamento", preco: 160, descricao: "Qualidade: Ruim | Tipo: Duas Mãos - Cortante | Modificador: 4. Armas incomuns, geralmente utilizadas por ladinos ou ninjas, é caracterizada por ser um objeto de arremesso (cortante ou não) que retorna para seu utilizador após acertar um ou mais alvos." },
        "bumerangue_shuriken_comum": { nome: "Bumerangue/Shuriken (Comum)", tipo: "Equipamento", preco: 250, descricao: "Qualidade: Comum | Tipo: Duas Mãos - Cortante | Modificador: 5. Armas incomuns, geralmente utilizadas por ladinos ou ninjas, é caracterizada por ser um objeto de arremesso (cortante ou não) que retorna para seu utilizador após acertar um ou mais alvos." },
        "bumerangue_shuriken_bom": { nome: "Bumerangue/Shuriken (Bom)", tipo: "Equipamento", preco: 340, descricao: "Qualidade: Bom | Tipo: Duas Mãos - Cortante | Modificador: 6. Armas incomuns, geralmente utilizadas por ladinos ou ninjas, é caracterizada por ser um objeto de arremesso (cortante ou não) que retorna para seu utilizador após acertar um ou mais alvos." },
        "bumerangue_shuriken_excelente": { nome: "Bumerangue/Shuriken (Excelente)", tipo: "Equipamento", preco: 430, descricao: "Qualidade: Excelente | Tipo: Duas Mãos - Cortante | Modificador: 7. Armas incomuns, geralmente utilizadas por ladinos ou ninjas, é caracterizada por ser um objeto de arremesso (cortante ou não) que retorna para seu utilizador após acertar um ou mais alvos." },

        "cajado_ruim": { nome: "Cajado (Ruim)", tipo: "Equipamento", preco: 140, descricao: "Qualidade: Ruim | Tipo: Duas Mãos - Impacto | Modificador: 5. Geralmente feitos a partir de galhos de árvores mágicas, é um condutor mágico constituído por um cabo com ornamentos ou runas em sua ponta." },
        "cajado_comum": { nome: "Cajado (Comum)", tipo: "Equipamento", preco: 230, descricao: "Qualidade: Comum | Tipo: Duas Mãos - Impacto | Modificador: 6. Geralmente feitos a partir de galhos de árvores mágicas, é um condutor mágico constituído por um cabo com ornamentos ou runas em sua ponta." },
        "cajado_bom": { nome: "Cajado (Bom)", tipo: "Equipamento", preco: 320, descricao: "Qualidade: Bom | Tipo: Duas Mãos - Impacto | Modificador: 7. Geralmente feitos a partir de galhos de árvores mágicas, é um condutor mágico constituído por um cabo com ornamentos ou runas em sua ponta." },
        "cajado_excelente": { nome: "Cajado (Excelente)", tipo: "Equipamento", preco: 410, descricao: "Qualidade: Excelente | Tipo: Duas Mãos - Impacto | Modificador: 8. Geralmente feitos a partir de galhos de árvores mágicas, é um condutor mágico constituído por um cabo com ornamentos ou runas em sua ponta." },

        "espada_longa_ruim": { nome: "Espada longa (Ruim)", tipo: "Equipamento", preco: 150, descricao: "Qualidade: Ruim | Tipo: Duas Mãos - Cortante | Modificador: 5. Com maior alcance e letalidade que as espadas comuns, esta arma é pesada e deve ser utilizada com as duas mãos para um maior efeito e precisão." },
        "espada_longa_comum": { nome: "Espada longa (Comum)", tipo: "Equipamento", preco: 240, descricao: "Qualidade: Comum | Tipo: Duas Mãos - Cortante | Modificador: 6. Com maior alcance e letalidade que as espadas comuns, esta arma é pesada e deve ser utilizada com as duas mãos para um maior efeito e precisão." },
        "espada_longa_bom": { nome: "Espada longa (Bom)", tipo: "Equipamento", preco: 330, descricao: "Qualidade: Bom | Tipo: Duas Mãos - Cortante | Modificador: 7. Com maior alcance e letalidade que as espadas comuns, esta arma é pesada e deve ser utilizada com as duas mãos para um maior efeito e precisão." },
        "espada_longa_excelente": { nome: "Espada longa (Excelente)", tipo: "Equipamento", preco: 420, descricao: "Qualidade: Excelente | Tipo: Duas Mãos - Cortante | Modificador: 8. Com maior alcance e letalidade que as espadas comuns, esta arma é pesada e deve ser utilizada com as duas mãos para um maior efeito e precisão." },

        "lanca_ruim": { nome: "Lança (Ruim)", tipo: "Equipamento", preco: 150, descricao: "Qualidade: Ruim | Tipo: Duas Mãos - Perfurante | Modificador: 4. Uma arma de haste longas e pesadas, capazes de ferir inimigos á médio alcance." },
        "lanca_comum": { nome: "Lança (Comum)", tipo: "Equipamento", preco: 240, descricao: "Qualidade: Comum | Tipo: Duas Mãos - Perfurante | Modificador: 5. Uma arma de haste longas e pesadas, capazes de ferir inimigos á médio alcance." },
        "lanca_bom": { nome: "Lança (Bom)", tipo: "Equipamento", preco: 330, descricao: "Qualidade: Bom | Tipo: Duas Mãos - Perfurante | Modificador: 6. Uma arma de haste longas e pesadas, capazes de ferir inimigos á médio alcance." },
        "lanca_excelente": { nome: "Lança (Excelente)", tipo: "Equipamento", preco: 420, descricao: "Qualidade: Excelente | Tipo: Duas Mãos - Perfurante | Modificador: 7. Uma arma de haste longas e pesadas, capazes de ferir inimigos á médio alcance." },

        "machado_de_guerra_ruim": { nome: "Machado de guerra (Ruim)", tipo: "Equipamento", preco: 170, descricao: "Qualidade: Ruim | Tipo: Duas Mãos - Cortante | Modificador: 6. Também conhecido como machado pesado são armas de duas mãos caracterizadas por uma empunhadura em madeira com uma cunha cortante em uma de suas pontas." },
        "machado_de_guerra_comum": { nome: "Machado de guerra (Comum)", tipo: "Equipamento", preco: 260, descricao: "Qualidade: Comum | Tipo: Duas Mãos - Cortante | Modificador: 7. Também conhecido como machado pesado são armas de duas mãos caracterizadas por uma empunhadura em madeira com uma cunha cortante em uma de suas pontas." },
        "machado_de_guerra_bom": { nome: "Machado de guerra (Bom)", tipo: "Equipamento", preco: 350, descricao: "Qualidade: Bom | Tipo: Duas Mãos - Cortante | Modificador: 8. Também conhecido como machado pesado são armas de duas mãos caracterizadas por uma empunhadura em madeira com uma cunha cortante em uma de suas pontas." },
        "machado_de_guerra_excelente": { nome: "Machado de guerra (Excelente)", tipo: "Equipamento", preco: 440, descricao: "Qualidade: Excelente | Tipo: Duas Mãos - Cortante | Modificador: 9. Também conhecido como machado pesado são armas de duas mãos caracterizadas por uma empunhadura em madeira com uma cunha cortante em uma de suas pontas." },

        "martelo_pesado_ruim": { nome: "Martelo Pesado (Ruim)", tipo: "Equipamento", preco: 160, descricao: "Qualidade: Ruim | Tipo: Duas Mãos - Impacto | Modificador: 5. Usada em sua maioria das vezes como uma ferramenta para golpear objetos e não como uma arma, o martelo é uma arma de impacto que consiste de um cabo ao qual se fixa a uma cabeça que pode ser de metal, aço, madeira, etc." },
        "martelo_pesado_comum": { nome: "Martelo Pesado (Comum)", tipo: "Equipamento", preco: 250, descricao: "Qualidade: Comum | Tipo: Duas Mãos - Impacto | Modificador: 6. Usada em sua maioria das vezes como uma ferramenta para golpear objetos e não como uma arma, o martelo é uma arma de impacto que consiste de um cabo ao qual se fixa a uma cabeça que pode ser de metal, aço, madeira, etc." },
        "martelo_pesado_bom": { nome: "Martelo Pesado (Bom)", tipo: "Equipamento", preco: 340, descricao: "Qualidade: Bom | Tipo: Duas Mãos - Impacto | Modificador: 7. Usada em sua maioria das vezes como uma ferramenta para golpear objetos e não como uma arma, o martelo é uma arma de impacto que consiste de um cabo ao qual se fixa a uma cabeça que pode ser de metal, aço, madeira, etc." },
        "martelo_pesado_excelente": { nome: "Martelo Pesado (Excelente)", tipo: "Equipamento", preco: 430, descricao: "Qualidade: Excelente | Tipo: Duas Mãos - Impacto | Modificador: 8. Usada em sua maioria das vezes como uma ferramenta para golpear objetos e não como uma arma, o martelo é uma arma de impacto que consiste de um cabo ao qual se fixa a uma cabeça que pode ser de metal, aço, madeira, etc." },

        "zarabatana_ruim": { nome: "Zarabatana (Ruim)", tipo: "Equipamento", preco: 90, descricao: "Qualidade: Ruim | Tipo: Duas Mãos - Perfurante | Modificador: 1. Uma arma silenciosa e letal utilizada por povos antigos, se caracteriza por um tubo oco pelo qual são soprados pequenos dardos ou projéteis." },
        "zarabatana_comum": { nome: "Zarabatana (Comum)", tipo: "Equipamento", preco: 180, descricao: "Qualidade: Comum | Tipo: Duas Mãos - Perfurante | Modificador: 2. Uma arma silenciosa e letal utilizada por povos antigos, se caracteriza por um tubo oco pelo qual são soprados pequenos dardos ou projéteis." },
        "zarabatana_bom": { nome: "Zarabatana (Bom)", tipo: "Equipamento", preco: 270, descricao: "Qualidade: Bom | Tipo: Duas Mãos - Perfurante | Modificador: 3. Uma arma silenciosa e letal utilizada por povos antigos, se caracteriza por um tubo oco pelo qual são soprados pequenos dardos ou projéteis." },
        "zarabatana_excelente": { nome: "Zarabatana (Excelente)", tipo: "Equipamento", preco: 360, descricao: "Qualidade: Excelente | Tipo: Duas Mãos - Perfurante | Modificador: 4. Uma arma silenciosa e letal utilizada por povos antigos, se caracteriza por um tubo oco pelo qual são soprados pequenos dardos ou projéteis." },

        "foice_ruim": { nome: "Foice (Ruim)", tipo: "Equipamento", preco: 150, descricao: "Qualidade: Ruim | Tipo: Duas Mãos | Modificador: 4. Uma arma de haste caracterizada por uma lâmina longa e curvada fixada perpendicularmente na ponta de um cabo de madeira ou metal" },
        "foice_comum": { nome: "Foice (Comum)", tipo: "Equipamento", preco: 240, descricao: "Qualidade: Comum | Tipo: Duas Mãos | Modificador: 5. Uma arma de haste caracterizada por uma lâmina longa e curvada fixada perpendicularmente na ponta de um cabo de madeira ou metal" },
        "foice_bom": { nome: "Foice (Bom)", tipo: "Equipamento", preco: 330, descricao: "Qualidade: Bom | Tipo: Duas Mãos | Modificador: 6. Uma arma de haste caracterizada por uma lâmina longa e curvada fixada perpendicularmente na ponta de um cabo de madeira ou metal" },
        "foice_excelente": { nome: "Foice (Excelente)", tipo: "Equipamento", preco: 420, descricao: "Qualidade: Excelente | Tipo: Duas Mãos | Modificador: 7. Uma arma de haste caracterizada por uma lâmina longa e curvada fixada perpendicularmente na ponta de um cabo de madeira ou metal" },

        /* EQUIPAMENTOS: ARMADURAS */
        "armadura_leve_ruim": { nome: "Armadura Leve (Ruim)", tipo: "Equipamento", preco: 90, descricao: "Qualidade: Ruim | Modificador: DFís: 2, DMag: 2. Um colete reforçado feito de couro e outros materiais leves para aprimorar a defesa de seu utilizador." },
        "armadura_leve_comum": { nome: "Armadura Leve (Comum)", tipo: "Equipamento", preco: 180, descricao: "Qualidade: Comum | Modificador: DFís: 3, DMág: 3. Um colete reforçado feito de couro e outros materiais leves para aprimorar a defesa de seu utilizador." },
        "armadura_leve_bom": { nome: "Armadura Leve (Bom)", tipo: "Equipamento", preco: 270, descricao: "Qualidade: Bom | Modificador: DFís: 4, DMág: 4. Um colete reforçado feito de couro e outros materiais leves para aprimorar a defesa de seu utilizador." },
        "armadura_leve_excelente": { nome: "Armadura Leve (Excelente)", tipo: "Equipamento", preco: 360, descricao: "Qualidade: Excelente | Modificador: DFís: 5, DMág: 5. Um colete reforçado feito de couro e outros materiais leves para aprimorar a defesa de seu utilizador." },

        "armadura_media_ruim": { nome: "Armadura Média (Ruim)", tipo: "Equipamento", preco: 450, descricao: "Qualidade: Ruim | Modificador: DFís:6, DMág:3. Uma armadura que consiste em uma peça metálica ajustada ao peito, usada com couro flexível, esta armadura oferece boa proteção aos órgãos vitais do usuário, sem o deixar relativamente impedido." },
        "armadura_media_comum": { nome: "Armadura Média (Comum)", tipo: "Equipamento", preco: 540, descricao: "Qualidade: Comum | Modificador: DFís:7, DMág:4. Uma armadura que consiste em uma peça metálica ajustada ao peito, usada com couro flexível, esta armadura oferece boa proteção aos órgãos vitais do usuário, sem o deixar relativamente impedido." },
        "armadura_media_bom": { nome: "Armadura Média (Bom)", tipo: "Equipamento", preco: 630, descricao: "Qualidade: Bom | Modificador: DFís:8, DMág:5. Uma armadura que consiste em uma peça metálica ajustada ao peito, usada com couro flexível, esta armadura oferece boa proteção aos órgãos vitais do usuário, sem o deixar relativamente impedido." },
        "armadura_media_excelente": { nome: "Armadura Média (Excelente)", tipo: "Equipamento", preco: 720, descricao: "Qualidade: Excelente | Modificador: DFís:9, DMág:6. Uma armadura que consiste em uma peça metálica ajustada ao peito, usada com couro flexível, esta armadura oferece boa proteção aos órgãos vitais do usuário, sem o deixar relativamente impedido." },

        "manto_magico_ruim": { nome: "Manto Mágico (Ruim)", tipo: "Equipamento", preco: 450, descricao: "Qualidade: Ruim | Modificador: DFís:3, DMág:6. Um manto simples aprimorado com magia, aumenta a Defesa Mágica de seu utilizador." },
        "manto_magico_comum": { nome: "Manto Mágico (Comum)", tipo: "Equipamento", preco: 540, descricao: "Qualidade: Comum | Modificador: DFís:4, DMág:7. Um manto simples aprimorado com magia, aumenta a Defesa Mágica de seu utilizador." },
        "manto_magico_bom": { nome: "Manto Mágico (Bom)", tipo: "Equipamento", preco: 630, descricao: "Qualidade: Bom | Modificador: DFís:5, DMág:8. Um manto simples aprimorado com magia, aumenta a Defesa Mágica de seu utilizador." },
        "manto_magico_excelente": { nome: "Manto Mágico (Excelente)", tipo: "Equipamento", preco: 720, descricao: "Qualidade: Excelente | Modificador: DFís:6, DMág:9. Um manto simples aprimorado com magia, aumenta a Defesa Mágica de seu utilizador." },

        "armadura_pesada_ruim": { nome: "Armadura Pesada (Ruim)", tipo: "Equipamento", preco: 810, descricao: "Qualidade: Ruim | Requisitos: Físico >= 4 | Modificador: DFís:10, DMág: 6. Um conjunto de armadura feito de placas para uma defesa completa de seu utilizador, embora mais resistente que as demais armaduras este equipamento compromete a mobilidade de seu utilizador, causando desvantagem em testes de Furtividade e Atletismo permanentemente." },
        "armadura_pesada_comum": { nome: "Armadura Pesada (Comum)", tipo: "Equipamento", preco: 900, descricao: "Qualidade: Comum | Requisitos: Físico >= 4 | Modificador: DFís:11, DMág: 7. Um conjunto de armadura feito de placas para uma defesa completa de seu utilizador, embora mais resistente que as demais armaduras este equipamento compromete a mobilidade de seu utilizador, causando desvantagem em testes de Furtividade e Atletismo permanentemente." },
        "armadura_pesada_bom": { nome: "Armadura Pesada (Bom)", tipo: "Equipamento", preco: 990, descricao: "Qualidade: Bom | Requisitos: Físico >= 4 | Modificador: DFís:12, DMág: 8. Um conjunto de armadura feito de placas para uma defesa completa de seu utilizador, embora mais resistente que as demais armaduras este equipamento compromete a mobilidade de seu utilizador, causando desvantagem em testes de Furtividade e Atletismo permanentemente." },
        "armadura_pesada_excelente": { nome: "Armadura Pesada (Excelente)", tipo: "Equipamento", preco: 1080, descricao: "Qualidade: Excelente | Requisitos: Físico >= 4 | Modificador: DFís:13, DMág: 9. Um conjunto de armadura feito de placas para uma defesa completa de seu utilizador, embora mais resistente que as demais armaduras este equipamento compromete a mobilidade de seu utilizador, causando desvantagem em testes de Furtividade e Atletismo permanentemente." },

        "veste_arcana_ruim": { nome: "Veste Arcana (Ruim)", tipo: "Equipamento", preco: 810, descricao: "Qualidade: Ruim | Requisitos: Mental >= 4 | Modificador: DFís:6, DMág:10. Uma capa robusta e reforçada, aprimorada com magia para fortalecer altamente a defesa mágica do seu utilizador, porém devido ao seu peso aumentado e estética chamativa, o personagem que o equipa tem desvantagem em testes de Furtividade e Atletismo." },
        "veste_arcana_comum": { nome: "Veste Arcana (Comum)", tipo: "Equipamento", preco: 900, descricao: "Qualidade: Comum | Requisitos: Mental >= 4 | Modificador: DFís:7, DMág:11. Uma capa robusta e reforçada, aprimorada com magia para fortalecer altamente a defesa mágica do seu utilizador, porém devido ao seu peso aumentado e estética chamativa, o personagem que o equipa tem desvantagem em testes de Furtividade e Atletismo." },
        "veste_arcana_bom": { nome: "Veste Arcana (Bom)", tipo: "Equipamento", preco: 990, descricao: "Qualidade: Bom | Requisitos: Mental >= 4 | Modificador: DFís:8, DMág:12. Uma capa robusta e reforçada, aprimorada com magia para fortalecer altamente a defesa mágica do seu utilizador, porém devido ao seu peso aumentado e estética chamativa, o personagem que o equipa tem desvantagem em testes de Furtividade e Atletismo." },
        "veste_arcana_excelente": { nome: "Veste Arcana (Excelente)", tipo: "Equipamento", preco: 1080, descricao: "Qualidade: Excelente | Requisitos: Mental >= 4 | Modificador: DFís:9, DMág:13. Uma capa robusta e reforçada, aprimorada com magia para fortalecer altamente a defesa mágica do seu utilizador, porém devido ao seu peso aumentado e estética chamativa, o personagem que o equipa tem desvantagem em testes de Furtividade e Atletismo." },

        /* EQUIPAMENTOS: ACESSÓRIOS */
        "acessorio_ruim": { nome: "Acessório (Ruim)", tipo: "Equipamento", preco: 150, descricao: "Qualidade: Ruim | Modificador: 1. Um acessório qualquer podendo ser uma pulseira, anel, colar ou afins, fornece bônus em testes específicos (ao ser comprado o jogador escolhe o teste, em caso de drop deve rolar 1d10 para sortear);" },
        "acessorio_comum": { nome: "Acessório (Comum)", tipo: "Equipamento", preco: 240, descricao: "Qualidade: Comum | Modificador: 2. Um acessório qualquer podendo ser uma pulseira, anel, colar ou afins, fornece bônus em testes específicos (ao ser comprado o jogador escolhe o teste, em caso de drop deve rolar 1d10 para sortear);" },
        "acessorio_bom": { nome: "Acessório (Bom)", tipo: "Equipamento", preco: 330, descricao: "Qualidade: Bom | Modificador: 3. Um acessório qualquer podendo ser uma pulseira, anel, colar ou afins, fornece bônus em testes específicos (ao ser comprado o jogador escolhe o teste, em caso de drop deve rolar 1d10 para sortear);" },
        "acessorio_excelente": { nome: "Acessório (Excelente)", tipo: "Equipamento", preco: 420, descricao: "Qualidade: Excelente | Modificador: 4. Um acessório qualquer podendo ser uma pulseira, anel, colar ou afins, fornece bônus em testes específicos (ao ser comprado o jogador escolhe o teste, em caso de drop deve rolar 1d10 para sortear);" }
    }
};