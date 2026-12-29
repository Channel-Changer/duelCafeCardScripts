const searchCondition = "IS_MONSTER && TYPES == pendulum";

"commands":[
    {
        "conditions":{
            "AND":[
                {
                    "control_self":"$searchCondition",
                    "zone":0
                },
                {
                    "bool":"$lp_self >= 1200"
                }
            ]
        },
        "trigger_list":[8,108],
        "msg":"Resolve $name's on-summon effect?",
        "options":[
            "label=Pay 1200 LP; add 1 Pendulum Monster from your Deck to your hand¬is_cost¬add_exact_lp=-1200¬is_eff¬search(0,255,[0],\"$searchCondition\")"
        ]
    }
]
