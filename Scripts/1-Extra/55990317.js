const archetype = "Runick";
const searchCondition = "NAME == %$archetype% && FRAME == %field%";

"commands":[
    {
        "conditions":{
            "control_self":"$searchCondition",
            "zone":0
        },
        "trigger_list":[8,108,10,11,12,13,14],
        "msg":"Resolve $name's on-summon effect?",
        "options":[
            "label=Discard 1 card; add 1 \"Runick\" Field Spell from your Deck to your hand¬is_cost¬discard(1)¬is_eff¬search(0,255,[0],\"$searchCondition\")"
        ]
    }
]
