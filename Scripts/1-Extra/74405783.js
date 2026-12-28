const searchCondition = "TYPES == spellcaster && (LVL == 4 || LVL == 8) && (ATK == DEF)";

"commands":[
    {
        "conditions":{
            "control_self":"$searchCondition",
            "zone_list":[0,2]
        },
        "trigger_list":[8,108,10,11,12,13,14],
        "msg":"Resolve $name's effect upon being Synchro Summoned?",
        "options":[
            "label=Add 1 Level 4 or 8 Spellcaster monster whose ATK equals its own DEF from your Deck or GY to your hand¬search(0,255,[0,2],\"$searchCondition\")"
        ]
    }
]
