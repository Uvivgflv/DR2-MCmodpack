//priority 1

const DRPBlockRegistries = (event) => {
    const MaterialBlocks = [
        'unfired_cocke_bricks'
    ]
    global.DRP_BLOCKS.forEach((block, index) => {
        const {name, tag, classify} = block;
        if(!name || !tag || !classify) {
            console.error('DRP REGISTER invalid block at '+ index);
            return;
        }
        event.create(name)
            .tag(`drp:block/${tag}`)
            .tag(`drp:block_special/${classify}`)
    });

    global.DRP_DECOR_BLOCKS.forEach((block, index) => {
        const {name, tag, classify} = block;
        if(!name || !tag || !classify) {
            console.error('DRP REGISTER invalid block at '+ index);
            return;
        }
        event.create(name)
            .tag(`drp:block/${tag}`)
            .tag(`drp:block_special/${classify}`);
    });

    global.DRP_HEAT_PROVIDE_BLOCKS.forEach(block => { //блоки изменяющие блокстейт мранца и наносящие урон огнем
        const builder = event.create(block.name)
            .tag(`darkerdepths:${block.tag}`)
            .tag('darkerdepths:high_heat')
            .tag(`drp:block_special/${block.classify}`)
        if (block.stepDamage) {
            builder.steppedOn(ctx =>{
                if(ctx.level.isClientSide()) return;
                if(ctx.entity.isLiving()) {
                    ctx.entity.attack(ctx.entity.damageSources().onFire(), block.stepDamage);
                }
            });
        }
    });
};

const DRPItemRegistries = (event) => {
    global.DRP_DROP_ITEMS.forEach(drop => {
        event.create(drop.name)
            .translationKey(`item.kubejs.${drop.name}`)
            .tag(drop.tag)
            .tag(`drp:classify/${drop.classify}`);
    });

    global.DRP_MATERIAL_ITEMS.forEach((item, index) => {
        const {name, tag} = item;
        if(!name || !tag){
            console.error('DRP REGISTER invalid item material at '+ index);
            return;
        }
        event.create(name)
            .translationKey(`item.kubejs.${name}`)
            .tag(tag);
    });

    const MaterialItems = ['flint_shard', 'mana_root', 'warped_root'];
    MaterialItems.forEach(item => {
        event.create(item).translationKey(`item.kubejs.${item}`);
    });
};

// const DRPItemRegistries = (event) => {
//     //mob drop //!rewrite to [{name:name, tag:tag_pref, classify:undead, min:1, max:3}]
//     // const DropItems_ = [
//     //     {name: 'test_drop_item', tag: 'drp:debug_drop', classify: 'dev_'}, //debug item disabled by default
//     //     {name: 'shatered_fabric', tag: 'drp:drops/skeletons', classify: 'common_'}
//     // ]

//     const DropItems = [
//         'test_drop_item',
//         'shatered_fabric',
//         'undead_bone',
//         'undead_bonemeal', //material but droped from entity
//         'creeper_leather'
//     ]
    
//     DropItems.forEach(item => {
//         const trKey = `item.kubejs.${item}`;
//         event.create(item).translationKey(trKey).tag('drp:droped_from_mobs_all');
//     });

//     const MaterialItems = [
//         'glass_mix',
//         'flint_shard',
//         'mana_root',
//         'warped_root'
//     ]

//     MaterialItems.forEach(item => {
//         const trKey = `item.kubejs.${item}`;
//         event.create(item).translationKey(trKey);
//     });

// };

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