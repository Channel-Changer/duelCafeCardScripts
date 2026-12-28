const archetyep = "Fiendsmith";
const fusionCondition = "IS_MONSTER && TYPES == fusion && NAME == %$archetype%";

"commands":[
    {
        "trigger_range":[20,24],
        "options":[
            "label=Add 1 LIGHT Fiend monster from your Deck to your hand, then discard 1 card¬search(0,255,[0],\"IS_MONSTER && TYPES == fiend && ATTR == light\")¬then¬discard(1)"
        ]
    },
    {
        "conditions":{
            "AND":[
                {
                    "prev_zone":2
                },
                {
                    "control_self":"$fusionCondition",
                    "zone":1
                }
            ]
        },
        "trigger_range":[3],
        "options":[
            "label=Fusion Summon 1 \"Fiendsmith\" Fusion Monster from your Extra Deck¬search(1,255,[1],\"$fusionCondition\")"
        ]
    }
]
