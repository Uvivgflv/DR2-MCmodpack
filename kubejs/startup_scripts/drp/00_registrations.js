//priority 0

const DRPBlockRegistries = (event) => {
    const MaterialBlocks = [
        'unfired_coke_bricks'
    ]
};

const DRPItemRegistries = (event) => {
    //mob drop
    const DropItems = [
        'test_drop_item'
    ]
    
    DropItems.forEach(item => {
        const trKey = `item.kubejs.${item}`;
        event.create(item).translationKey(trKey);
    });

    const MaterialItems = [
        'glass_mix',
        'flint_shard'
    ]

    MaterialItems.forEach(item => {
        const trKey = `item.kubejs.${item}`;
        event.create(item).translationKey(trKey);
    });

};

const DRPCuriosItemsRegistries = (event) => {
    /**
     * здесь тестовый предмет для регистрации в curiosAPI 
     * кастомные именные предметы для Gflv персонажей 
     * источником их получения будет наличие ника игрока 
     * 
     */
    event.create('test')
        .attachCuriosCapability(
            CuriosJSCapabilityBuilder.create()
                .curioTick((slotContext, stack) => { })
                .onEquip((slotContext, oldStack, newStack) => { })
                .onUnequip((slotContext, oldStack, newStack) => { })
                .canEquip((slotContext, stack) => true)
                .canUnequip((slotContext, stack) => true)
                .modifySlotsTooltip((tooltips, stack) => tooltips)
                .addAttribute(
                    "minecraft:generic.max_health",
                    UUID,
                    20,
                    'addition'
                )
                .modifyAttribute(attributeModificationContext => {
                    let { slotContext, UUID, stack, modifiers } = attributeModificationContext
                    attributeModificationContext.modify(
                        "minecraft:generic.armor",
                        "identifier",
                        20,
                        'addition'
                    )
                })
                .canDrop((slotContext, source, lootingLevel, recentlyHit, stack) => true)
                .modifyAttributesTooltip((tooltips, stack) => tooltips)
                .modifyFortuneLevel((slotContext, lootContext, stack) => 0)
                .modifyLootingLevel((slotContext, source, target, baseLooting, stack) => 0)
                .makesPiglinsNeutral((slotContext, stack) => false)
                .canWalkOnPowderedSnow((slotContext, stack) => false)
                .isEnderMask((slotContext, enderMan, stack) => false)
        )
        .maxStackSize(1)
        .tag("curios:head")
}