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