//priority 100
const JEITagsEvent = (event) => {
    const HideItems = [
        'minecraft:tiped_arrow',
        'minecraft:enchanted_book',
        'apotheosis:gem',//спорно
        'reliquary:potion_essence',
        'reliquary:tipped_arrow',
        'reliquary:mob_charm_fragment',
        'reliquary:mob_charm',
        'ceramicbucket:ceramic_bucket'
    ];

    event.add('drp:hide_items', HideItems);
};