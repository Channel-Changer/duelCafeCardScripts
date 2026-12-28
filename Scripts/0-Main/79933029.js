const archetype = "Purrely";
const searchCondition = "NAME == %$archetype% && FRAME != %quick%";
const spellCondition = "IS_SPELL_OR_TRAP && NAME == %$archetype% && FRAME == %quick%";

"commands":[
    {
        "conditions":{
            "control_self":"$searchCondition",
            "zone":0
        },
        "trigger_range":[10,14],
        "msg":"Resolve $name's on-summon effect?",
        "options":[
            "label=Add 1 \"$archetype\" card from your Deck to your hand, except a Quick-Play Spell¬search(0,255,[0],\"$searchCondition\")"
        ]
    },
    {
        "conditions":{
            "AND":[
                {
                    "control_self":"$spellCondition",
                    "zone":2
                },
                {
                    "prev_range":[10,14]
                }
            ]
        },
        "msg":"Resolve $name's ignition effect?",
        "options":[
            "label=Target 1 \"$archetype\" Quick-Play Spell in your GY; Special Summon 1 Xyz Monster from your Extra Deck that mentions that card, using this card you control as material, then attach that Spell to it¬search(2,255,[2],\"$spellCondition\")¬then¬break_if(\"$numSearched != 1\")¬search(1,255,[1],\"DESC == %$name_searched%\")"
        ]
    }
]
