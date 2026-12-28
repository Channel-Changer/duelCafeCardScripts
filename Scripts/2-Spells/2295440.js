const searchCondition = "IS_MONSTER && LVL == 1";

"commands":[
    {
        "conditions":{
            "control_self":"$searchCondition",
            "zone":0
        },
        "trigger_range":[20,24],
        "options":[
            {
                "label":"Send 1 monster from your hand to the GY; Special Summon 1 Level 1 monster from your hand or Deck",
                "script":{
                    is_cost;
                    discard(1,[2],"IS_MONSTER","Send 1 monster from your hand to the GY");
                    then;
                    break_if("$num_discarded < 1");
                    is_eff;
                    search(0,255,[0],"$searchCondition");
                }
            }
        ]
    }
]
