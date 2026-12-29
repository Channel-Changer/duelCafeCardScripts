const searchCondition = "IS_SPELL_OR_TRAP && FRAME == %equip%";

"commands":[
    {
        "conditions":{
            "control_self":"$searchCondition",
            "zone":0
        },
        "trigger_range":[10,14],
        "msg":"Resolve $name's on-summon effect?",
        "options":[
            "label=Add 1 Equip Spell from your Deck to your hand¬search(0,255,[0],\"$searchCondition\")"
        ]
    },
    {
        "conditions":{
            "prev_range":[10,14]
        },
        "trigger":2,
        "msg":"Resolve $name's effect upon being destroyed by battle or card effect?",
        "options":[
            "label=Take 2000 damage¬add_lp=-2000"
        ]
    }
]
