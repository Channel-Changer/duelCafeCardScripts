const archetype = "Tearlaments";
const searchCondition = "NAME == %$archetype%";
    
"commands":[
    {
        "trigger":2,
        "msg":"Resolve $name's GY effect?",
        "options":[
            "label=Send 5 cards from your Deck to the GY¬source=0¬dest=2¬rand=5"
        ]
    },
    {
        "conditions":{
            "control_self":"$searchCondition",
            "zone":0
        },
        "trigger_list":[8,108,10,11,12,13,14],
        "msg":"Resolve $name's on-summon effect?",
        "options":[
            "label=Add 1 \"$archetype\" card from your Deck to your hand¬search(0,255,[0],\"$searchCondition\")",
            "label=Send 1 \"$archetype\" card from your Deck to the GY¬search(0,2,[0],\"$searchCondition\")"
        ]
    }
]
