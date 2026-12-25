//priority 999
GTCEuStartupEvents.materialModification((event) => {
  GTToolsCreation(event);
});

GTCEuStartupEvents.registry('gtceu:material', event => {
  OWMaterialRegistruesEvent(event);
  AlphaBelowMaterialRegistriesEvent(event);
  //TWMaterialRegistriesEvent(event); //!replace malum materials to GTMaterials
  UGMaterialRegisteriesEvent(event);
  DRPFluidMaterialRegistriesEvent(event);
});

GTCEuStartupEvents.registry('gtceu:world_gen_layer', event => {
  OreLayersRegistriesEvent(event);
});

GTCEuStartupEvents.registry('gtceu:tag_prefix', event => {
  OreBlockRegistriesEvent(event);
});

StartupEvents.registry('item', (event) => {
  if(!DRPItemRegistries){
    console.error('DRP DEBUG ERROR UNDEFINED FUNCTION IN ITEM REGISTER');
  } 
  DRPItemRegistries(event);
  
});

StartupEvents.registry('block', (event) => {
  if(!DRPBlockRegistries){
    console.error('DRP DEBUG ERROR UNDEFINED FUNCTION IN BLOCK REGISTER')
  }
  DRPBlockRegistries(event);
});

ItemEvents.modification((event) =>{
  //ItemModificationEvents(event);
  ItemModEvent(event); 

  console.log('DRP DEBUG: ITEM MODIFICATION LOADED!');
});

BlockEvents.modification((event) => {

})

GTCEuStartupEvents.registry('gtceu:material_icon_set', (event) => {
  MaterialIconSetsRegistriesEvent(event);
});

GTCEuStartupEvents.registry('gtceu:machine', (event) => {
  GTCEUMultiblockMachinesRegistry(event);
});

WorldgenEvents.remove((event) => {
  WorldgenOreEvent(event);
})


