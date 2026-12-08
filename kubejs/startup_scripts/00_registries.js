//priority 10
const MaterialIconSetsRegistriesEvent = (event) => {
    event.create('solidfuel')
        .parent('dull');
};


const OreBlockRegistriesEvent = (event) => {
    /**
     * event.create('blockium', 'ore') // 
        .stateSupplier(() => Block.getBlock('my_mod:blockium').defaultBlockState()) // 
        .baseModelLocation('my_mod:block/blockium') // 
        .unificationEnabled(true)
        .materialIconType(GTMaterialIconType.ore)
        .generationCondition(ItemGenerationCondition.hasOreProperty)
     */
    event.create('depthrock', 'ore')
        .stateSupplier(() => Block.getBlock('undergarden:depthrock').defaultBlockState())
        .baseModelLocation('undergarden:block/depthrock')
        .unificationEnabled(true)
        .materialIconType(GTMaterialIconType.ore)
        .generationCondition(ItemGenerationCondition.hasOreProperty)
};

const OreLayersRegistriesEvent = (event) => {
    event.create("twilight")
        .targets("#minecraft:stone_ore_replaceables") 
        .dimensions("twilightforest:twilight_forest"); 

    event.create("overworld")
        .targets("#minecraft:stone_ore_replaceables", '#minecraft:deepslate_ore_replaceables')
        .dimensions("minecraft:overworld");

    event.create("alpha")
        .targets('minecraft:stone', "#minecraft:stone_ore_replaceables")
        .dimensions('alpha_below:alpha_world')

    event.create("undergarden")
        .targets('undergarden:depthrock')
        .dimensions('undergarden:undergarden')
    
};

const AlphaBelowMaterialRegistriesEvent = (event) => {
    event.create('undefiniym')
        .ingot().ore()
        .components('emerald', '3x aluminium')
        .color(0x7a00cc).secondaryColor(0x1f0033)
        .iconSet(GTMaterialIconSet.SHINY)
        .flags(
            GTMaterialFlags.GENERATE_PLATE,
            GTMaterialFlags.GENERATE_ROD,
            GTMaterialFlags.GENERATE_BOLT_SCREW
        );

    event.create('nulliphite')
        .gem().ore()
        .components('2x redstone', 'iron', '4x oxygen')
        .color(0x0040ff).secondaryColor(0xb3c6ff)
        .iconSet(GTMaterialIconSet.GEM_VERTICAL)
        .flags(
            GTMaterialFlags.GENERATE_PLATE,
            GTMaterialFlags.GENERATE_ROD
        );

    event.create('memoryoxyde')
        .ingot().ore()
        .components('iron', '6x oxygen')
        .color(0xffffcc).secondaryColor(0xcccc00)
        .iconSet(GTMaterialIconSet.DULL)
        .flags(
            GTMaterialFlags.GENERATE_PLATE,
            GTMaterialFlags.GENERATE_ROD,
            GTMaterialFlags.GENERATE_BOLT_SCREW
        );
};

//const TWMaterialRegistriesEvent = (event) => {};

const OWMaterialRegistruesEvent = (event) => {
    event.create('bithum_coal') //posiply set 16000 burn ticks 
        .gem().ore()
        .components('coal')
        .color(0x2b2924).secondaryColor(0x171615)
        .iconSet(GTMaterialIconSet.DULL)
        .flags(
            GTMaterialFlags.FLAMMABLE,
            GTMaterialFlags.DISABLE_MATERIAL_RECIPES
        );
};

const UGMaterialRegisteriesEvent = (event) => {
    event.create('cloggrum')
        .ingot().ore()
        .components('4x iron', ' ammonia')
        .color(0xaf8737).secondaryColor(0x4d3300)
        .iconSet(GTMaterialIconSet.DULL)
        .flags(
            GTMaterialFlags.DISABLE_DECOMPOSITION,
            GTMaterialFlags.GENERATE_PLATE,
            GTMaterialFlags.GENERATE_BOLT_SCREW,
            GTMaterialFlags.GENERATE_DENSE
        );
    
    event.create('froststeel')
        .ingot().ore()
        .components('iron', '2x coal')
        .color(0x57dbdb).secondaryColor(0x338080)
        .iconSet(GTMaterialIconSet.DULL)
        .flags(
            GTMaterialFlags.DISABLE_DECOMPOSITION,
            GTMaterialFlags.GENERATE_PLATE,
            GTMaterialFlags.GENERATE_BOLT_SCREW,
            GTMaterialFlags.GENERATE_DENSE
        );
    
    event.create('utherium')
        .gem().ore()
        .components('aluminium', 'oxygen', '4x sulfur')
        .color(0xb30000).secondaryColor(0x330000)
        .iconSet(GTMaterialIconSet.GEM_VERTICAL)
        .flags(
            GTMaterialFlags.DISABLE_DECOMPOSITION,
            GTMaterialFlags.GENERATE_DENSE
        );

    event.create('regalium')
        .gem().ore()
        .components('aluminium', '2x titanium', '4x oxygen')
        .color(0xffff00).secondaryColor(0x808000)
        .iconSet(GTMaterialIconSet.GEM_VERTICAL)
        .flags(
            GTMaterialFlags.DISABLE_DECOMPOSITION,
            GTMaterialFlags.GENERATE_DENSE
        );

    
};