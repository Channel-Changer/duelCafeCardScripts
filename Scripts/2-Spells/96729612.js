const searchCondition = "IS_MONSTER && TYPES == ritual && LVL <= 7";

"commands":[
    {
        "conditions":{
            "control_self":"$searchCondition",
            "zone":0
        },
        "trigger_range":[20,24],
        "options":[
            "label":"Add 1 Level 7 or lower Ritual Monster from your Deck to your han({{count(2,\"ATTR == spell && FRAME == %ritual%\")} < 1 ? d : d, then you can add 1 Ritual Spell from your GY to your hand}",
            "script":{
                debug;
                search(0,255,[0],"$searchCondition");
                then;
                break_if("{count(2,\"ATTR == spell && FRAME == %ritual%\")} < 1");
                search(2,255,[2],"ATTR == spell && FRAME == %ritual%");
            }
        ]
    }
]
