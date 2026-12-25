//priority 999

//#region Worldgen events
GTCEuServerEvents.oreVeins(event => {
    AllOreVeinsEvent(event);
    GTOreVeinsTwilightRegistriesEvent(event);
    GTOreVeinsOverworldRegistriesEvent(event);
    GTOreVeinsAlphaRegistriesEvent(event);   
})

GTCEuServerEvents.fluidVeins(event => {
    DRPFluidVeinsEvent(event);
})
//#endregion

//#region Tags events
ServerEvents.tags('item', event => {
    JEITagsEvent(event);
    DRPItemTagEvent(event);
    TConstructTagsEvent(event);
    FDelightTagEvent(event);
});

ServerEvents.tags('block', event => {

});
//#endregion

//#region Recipes events
ServerEvents.recipes(event => {
    RemoveRecipes(event);
    
    //MODS
    //MINECRAFT
    DRPWoodAndPlanksEvents(event)
    DRPRecipesEvent(event);
    TConstructSearedRecipesEvents(event);
    TConstructStationsRecipesEvent(event);
    GTCEuRecipesEvent(event);
    GTCEuMachineRecipesEvent(event);
    FDelightOriginRecipesEvent(event);
    //MinecraftRecipesEvent(event); //may be usless 'cause all in DRPRecipesEvent
    
});
//#endregion