//priority 999
GTCEuStartupEvents.materialModification((event) => {
  GTToolsCreation(event);
});

GTCEuStartupEvents.registry('gtceu:material', event => {
  OWMaterialRegistruesEvent(event);
  AlphaBelowMaterialRegistriesEvent(event);
});

GTCEuStartupEvents.registry('gtceu:world_gen_layer', event => {
  OreLayersRegistriesEvent(event);
});

// GTCEuStartupScriptsEvents.registry('gtceu:tag_prefix', event => {

// });

StartupEvents.registry('item', (event) => {
  DRPItemRegistries(event);
});

ItemEvents.modification((event) =>{
  //ItemModificationEvents(event);
});

BlockEvents.modification((event) => {

})

GTCEuStartupEvents.registry('gtceu:material_icon_sets', (event) => {
  MaterialIconSetsRegistriesEvent(event);
});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {
  GTCEUMultiblockMachinesRegistry(event);
});


