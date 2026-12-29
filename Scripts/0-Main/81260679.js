const archetype = "Mikanko";
const searchCondition = "NAME == %$archetype% && NAME != $name";
const equipCondition = "ATTR == spell && FRAME == %equip%";

"commands":[
    {
        "conditions":[
            {
                "control_self":"$searchCondition",
                "zone":0
            },
            {
                "control_self":"$equipCondition",
                "zone":2
            }
        ],
        "msg":"Resolve one of $name's effects?",
        "options":[
            "label=Add 1 \"$archetype\" card from your Deck to your hand, except \"$name\", then discard 1 card¬condition=0¬search(0,255,[0],\"$searchCondition\")¬then¬break_if(\"$num_searched < 1\")¬discard(1)",
            "label=Equip 1 Equip Spell from your GY to 1 monster on the field¬condition=1¬search(2,255,[2],\"$equipCondition\")"
        ]
    }
]
