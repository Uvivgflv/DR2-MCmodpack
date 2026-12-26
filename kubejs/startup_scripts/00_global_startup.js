//priority 0
//#region Registries&Materials
global.DRP_DROP_ITEMS = [
    {name: 'test_drop_item', tag: 'drp:debug_drop', classify: 'dev', min: 1, max: 5, lvlmin: 1, lvlmax: 15},
    {name: 'shaterred_fabric', tag: 'drp:drops/common/skeletons', classify: 'common', min: 1, max: 3, lvlmin: 5, lvlmax: 9},
    {name: 'undead_bone', tag: 'drp:drops/common/skeletons', classify: 'common', min: 1, max: 2, lvlmin: 5, lvlmax: 9},
    {name: 'undead_bonemeal', tag: 'drp:drops/common/skeletons', classify: 'common', min: 1, max: 2, lvlmin: 5, lvlmax: 9},
    {name: 'creeper_leather', tag: 'drp:drops/rare/creeper', classify: 'rare', min: 1, max: 3, lvlmin: 5, lvlmax: 9}
];

global.DRP_MATERIAL_ITEMS = [
    {name: 'glass_mix', tag: 'forge:dusts/glass_mix'},
    {name: 'strudy_fabric', tag: 'drp:insulator'},
    {name: 'blue_twilight_crystal_shard', tag: 'drp:twilight_crystal'},
    {name: 'white_twilight_crystal_shard', tag: 'drp:twilight_crystal'},
    {name: 'red_twilight_crystal_shard', tag: 'drp:twilight_crystal'}
];

global.DRP_BLOCKS = [
    {name: 'unfired_cocke_bricks', tag: 'multiblock', classify: 'early'},
    {name: 'test_block', tag: 'test_tag', classify: 'late'}
];

global.DRP_DECOR_BLOCKS = [
    {name: 'blue_twilight_crystal_block', tag: 'decorative', classify: 'decompose'},
    {name: 'white_twilight_crystal_block', tag: 'decorative', classify: 'decompose'},
    {name: 'red_twilight_crystal_block', tag: 'decorative', classify: 'decompose'},
    {name: 'metal_scrap', tag: 'decorative', classify: 'decompose'},
    {name: 'rust_depthrock', tag: 'decorative', classify: 'decompose'}
];

global.DRP_HEAT_PROVIDE_BLOCKS = [
    {name: 'hot_thick_oil', tag: 'heat_provider', classify: 'decompose', stepDamage: 2}
];
//#endregion

//#region OreRemove
global.ORE_LIST_REMOVE = [
    'undergarden:depthrock_regalium_ore',
    'undergarden:shiverstone_regalium_ore',
    'dungeons_and_combat:titanium_ore',
    'dungeons_and_combat:silver_ore',
    'create:zinc_ore',
    'malum:soulstone_ore',
    'malum:deepslate_quartz_ore',
    'malum:cthonic_gold_ore'
];
//#endregion