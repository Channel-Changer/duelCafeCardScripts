"commands":[
    {
        "trigger":9,
        "options":[
            "label":"Reveal 1 \"Power Patron\" monster in your Extra Deck; banish (face-down) 1 card from your hand, then add to your hand or Special Summon, 1 monster from your Deck that mentions that revealed monster's name",
            "script":{
                search(1,4,[1],"IS_MONSTER && NAME == %Power Patron%");
                then;
                break_if("$num_searched != 1");
                $revealedName=$name_searched;
                $revealedDesc=$desc_searched;
                discard(1, [5], "true", "Banish (face-down) 1 card from your hand");
                then;
                break_if("{count(0, \"IS_MONSTER && $revealedDesc == %\\\"NAME\\\"%\")} < 1");
                search(0,255,[0],"IS_MONSTER && $revealedDesc == %\\\"NAME\\\"%\")} < 1");
            }
        ]
    }
]
