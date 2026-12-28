const searchCondition = "IS_MONSTER && LVL == 1 && NAME == %Purrely%";

"commands":[
    {
        "conditions":{
            "AND":[
                {
                    "control_self":"$searchCondition",
                    "zone":0
                },
                {
                    "OR":[
                        {
                            "control_self":"IS_MONSTER",
                            "zone_range":[10,14]
                        },
                        {
                            "control_opp":"IS_MONSTER",
                            "zone_range":[10,14]
                        },
                        {
                            "control_self":"IS_MONSTER",
                            "zone_list":[8,108]
                        },
                        {
                            "control_opp":"IS_MONSTER",
                            "zone_list":[8,108]
                        }
                    ]
                }
            ]
        },
        "trigger_range":[20,24],
        "options":[
            {
                "label":"Discard 1 card, and if you do, Special Summon 1 Level 1 \"Purrely\" monster from your Deck",
                "script":{
                    discard(1);
                    then;
                    break_if("$num_discarded < 1");
                    search(0,255,[0],"$searchCondition");
                }
            }
        ]
    }
]
