const searchCondition = "IS_MONSTER && LVL == 1 && NAME == %Purrely%";

"commands":[
    {
        "conditions":{
            "control_self":"$searchCondition",
            "zone":0
        },
        "trigger_range":[20,24],
        "options":[
            {
                "label":"Each player gains 1000 LP, then discard 1 card, and if you do, Special Summon 1 Level 1 \"Purrely\" monster from your Deck",
                "script":{
                    opp;
                    add_lp=1000;
                    self;
                    add_lp=1000;
                    discard(1);
                    then;
                    break_if("$num_discarded < 1");
                    search(0,255,[0],"$searchCondition");
                }
            }
        ]
    }
]
