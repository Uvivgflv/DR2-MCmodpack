//priority 100
const AllOreVeinsEvent = (event) => {
    event.removeAll();
};

const GTOreVeinsOverworldRegistriesEvent = (event) => {
   event.add("drp:ow_chalcopyrite_copper", (vein) => {

    vein.weight(40);
    vein.clusterSize(24);
    vein.density(0.9);
    vein.discardChanceOnAirExposure(0.0);
    //vein.biomes('#dark_realms2:copper_spawn_biome')
    //vein.biomes(['minecraft:savanna', 'biomesoplenty:scrubland'])

    vein.layer("overworld");

    //vein.heightRangeUniform(45, 100); 
    vein.heightRangeTriangle(20, 80);

    vein.veinedVeinGenerator(generator => generator
    .oreBlock(GTMaterials.Chalcopyrite, 4)
    .rareBlock(GTMaterials.Pyrite, 1)
    .rareBlockChance(0.25)
    .veininessThreshold(0.1)
    .maxRichnessThreshold(0.3)
    .minRichness(0.3)
    .maxRichness(0.5)
    .edgeRoundoffBegin(10)
    .maxEdgeRoundoff(0.2)
    //.minYLevel(30)
    //.maxYLevel(80)
  )

    // vein.layeredVeinGenerator((generator) =>
    //   generator.buildLayerPattern((pattern) =>
    //     pattern
    //       .layer((l) => l.weight(3).mat(GTMaterials.Copper).size(2, 4))
    //       .layer((l) => l.weight(2).mat(GTMaterials.Chalcopyrite).size(1, 1)),
    //   ),
    // );
  });

  event.add("drp:ow_pure_copper", (vein) => {

    vein.weight(32);
    vein.clusterSize(16);
    vein.density(0.5);
    vein.discardChanceOnAirExposure(0.0);

    vein.layer("overworld");

    vein.heightRangeTriangle(50, 120);

    vein.layeredVeinGenerator((generator) => {
      generator.buildLayerPattern((pattern) => 
        pattern
          .layer((l) => l.weight(5).mat(GTMaterials.Copper).size(2, 5)))
    })
  });

  event.add("drp:ow_high_coal", (vein) => {

    vein.weight(42);
    vein.clusterSize(24);
    vein.density(0.6);
    vein.discardChanceOnAirExposure(0.0);

    vein.layer("overworld");

    vein.heightRangeUniform(80, 200);

    vein.layeredVeinGenerator((generator) => {
      generator.buildLayerPattern((pattern) => 
        pattern
          .layer((l) => l.weight(5).mat(GTMaterials.Coal).size(2, 5))
          .layer((l) => l.weight(3).mat(GTMaterials.Coal).size(1, 2)))
    });
  });

  event.add("drp:ow_deep_coal", (vein) => {

    vein.weight(32);
    vein.clusterSize(32);
    vein.density(0.6);
    vein.discardChanceOnAirExposure(0.0);

    vein.layer("overworld");

    vein.heightRangeUniform(12, 65);

    vein.veinedVeinGenerator(generator => generator
    .oreBlock(GTMaterials.Coal, 4)
    .rareBlock(GTMaterials.Graphite, 1)
    .rareBlockChance(0.15)
    .veininessThreshold(0.1)
    .maxRichnessThreshold(0.3)
    .minRichness(0.3)
    .maxRichness(0.5)
    .edgeRoundoffBegin(10)
    .maxEdgeRoundoff(0.2));
  });

  event.add("drp:ow_diamond_vein", (v) => {
    v.weight(32);
    v.clusterSize(40);
    v.density(0.9);
    v.discardChanceOnAirExposure(0.0);

    v.layer("overworld");

    //v.heightRangeUniform(-30, -55);

    v.dikeVeinGenerator(generator => generator
    .withBlock(GTMaterials.Coal, 3, -45, -30)
    .withBlock(GTMaterials.Diamond, 1, -55, -45)
    .minYLevel(-55)
    .maxYLevel(-30)
    )
  });

  event.add("drp:ow_limonite_goethite_vein", (vein) => {

    vein.weight(32);
    vein.clusterSize(12);
    vein.density(0.9);
    vein.discardChanceOnAirExposure(0.0);

    vein.layer("overworld");

    vein.heightRangeTriangle(12, 64);

    vein.layeredVeinGenerator((generator) => {
      generator.buildLayerPattern((pattern) => 
        pattern
          .layer((l) => l.weight(5).mat(GTMaterials.Limonite).size(2, 5))
          .layer((l) => l.weight(3).mat(GTMaterials.Goethite).size(1, 2))
          .layer((l) => l.weight(1).mat(GTMaterials.Mica).size(2, 2)))
    });
  });

  event.add("drp:ow_deep_cassetirite", (vein) => {

    vein.weight(32);
    vein.clusterSize(32);
    vein.density(0.9);
    vein.discardChanceOnAirExposure(1.0);

    vein.layer("overworld");

    vein.heightRangeUniform(12, 65);

    vein.veinedVeinGenerator(generator => generator
    .oreBlock(GTMaterials.Cassiterite, 4)
    .rareBlock(GTMaterials.Stibnite, 1)
    .rareBlockChance(0.15)
    .veininessThreshold(0.1)
    .maxRichnessThreshold(0.3)
    .minRichness(0.3)
    .maxRichness(0.5)
    .edgeRoundoffBegin(10)
    .maxEdgeRoundoff(0.2));
  })
  /**
   * cassetirite sand spawn in deserts on surface in sand
   * 
   */
    //coal (high deep diamond) [x]

    //copper, chalcopyrite [x] [x]

    //tin, casseterite, casseterite sand []

    //iron, magnetite, hematite [] [] [x]

    //diamonds []

    //gold (maybe will deprecated from this world) []
};
//alpha oregen done far for v2.2
const GTOreVeinsAlphaRegistriesEvent = (event) => {
  //world from -64 to 255, surface on 50 to 80

  event.add("drp:alpha_coal_vein", (v) => {
    v.weight(32);
    v.clusterSize(40);
    v.density(0.6);
    v.discardChanceOnAirExposure(0.0);

    v.layer("alpha");

    v.heightRangeTriangle(30, 90); //high chance between 30 and 90 (60)

    v.layeredVeinGenerator((g) => {
      g.buildLayerPattern((p) =>
        p
          .layer((l) => l.weight(3).mat(GTMaterials.Coal).size(3, 5))
          .layer((l) => l.weight(2).mat(GTMaterials.Coal).size(2, 3)))
    })
  });

  event.add("drp:alpha_nulliphite_vein", (v) => {
    v.weight(10);
    v.clusterSize(12);
    v.density(0.6);
    v.discardChanceOnAirExposure(0.0);

    v.layer("alpha");

    v.heightRangeTriangle(0, -24); 

    v.layeredVeinGenerator((g) => {
      g.buildLayerPattern((p) =>
        p
          .layer((l) => l.weight(3).mat(GTMaterials.get("nulliphite")).size(3, 5))
          .layer((l) => l.weight(2).mat(GTMaterials.Amethyst).size(2, 3)))
    })
  });

  event.add("drp:alpha_undefiniym_vein", (v) => {
    v.weight(10);
    v.clusterSize(12);
    v.density(0.6);
    v.discardChanceOnAirExposure(0.0);

    v.layer("alpha");

    v.heightRangeUniform(-20, -40); 

    v.layeredVeinGenerator((g) => {
      g.buildLayerPattern((p) =>
        p
          .layer((l) => l.weight(3).mat(GTMaterials.get("undefiniym")).size(3, 5))
          .layer((l) => l.weight(2).mat(GTMaterials.Magnetite).size(2, 3))
          .layer((l) => l.weight(1).mat(GTMaterials.Emerald).size(2, 2)))
    })
  });

  event.add("drp:alpha_memoryoxyde_vein", (v) => {
    v.weight(16);
    v.clusterSize(24);
    v.density(0.7);
    v.discardChanceOnAirExposure(0.0);

    v.layer("alpha");

    v.heightRangeUniform(-30, -60); 

    v.layeredVeinGenerator((g) => {
      g.buildLayerPattern((p) =>
        p
          .layer((l) => l.weight(3).mat(GTMaterials.get("memoryoxyde")).size(3, 5))
          .layer((l) => l.weight(2).mat(GTMaterials.Saltpeter).size(2, 3))
          .layer((l) => l.weight(1).mat(GTMaterials.TricalciumPhosphate).size(2, 2)))
    })
  });

  event.add("drp:alpha_gold_vein", (v) => {
    v.weight(32);
    v.clusterSize(18);
    v.density(0.5);
    v.discardChanceOnAirExposure(0.0);

    v.layer("alpha");

    v.heightRangeTriangle(40, 10); //high chance between 30 and 90 (60)

    v.layeredVeinGenerator((g) => {
      g.buildLayerPattern((p) =>
        p
          .layer((l) => l.weight(3).mat(GTMaterials.Magnetite).size(3, 5))
          .layer((l) => l.weight(2).mat(GTMaterials.Gold).size(2, 3)))
    })
  });

  event.add("drp:alpha_sulfur_vein", (v) => {
    v.weight(50);
    v.clusterSize(32);
    v.density(1.0);
    v.discardChanceOnAirExposure(0.0);

    v.layer("alpha");

    //v.heightRangeTriangle(30, -30);

    v.veinedVeinGenerator((generator) => generator
    .oreBlock(GTMaterials.Sulfur, 4) 
    .rareBlock(GTMaterials.Sphalerite, 1) 
    .rareBlockChance(0.25)
    .veininessThreshold(0.1)
    .maxRichnessThreshold(0.3)
    .minRichness(0.3)
    .maxRichness(0.5)
    .edgeRoundoffBegin(10) 
    .maxEdgeRoundoff(0.2) 
    .minYLevel(-30)
    .maxYLevel(0)
    );
  });

  event.add("drp:alpha_diamond_vein", (v) => {
    v.weight(32);
    v.clusterSize(25);
    v.density(0.8);
    v.discardChanceOnAirExposure(0.0);

    v.layer("alpha");

    //v.heightRangeUniform(-30, -55);

    v.dikeVeinGenerator(generator => generator
    .withBlock(GTMaterials.Coal, 3, -45, -30)
    .withBlock(GTMaterials.Diamond, 1, -55, -45)
    .minYLevel(-55)
    .maxYLevel(-30)
    )
  });

  //zinc 
    //coal [x]

    //null (материал для Create продвинутой механики и склада) [x]

    //undefinium (материал для добычи обсидиана) [x]

    //memoryoxide (needs for open twilight portal и для улучшения снаряжения с бафами защиты от магии (Tconstruct modifyers)) [x]

    //gold [x]

    //zinc [x]
};

const GTOreVeinsTwilightRegistriesEvent = (event) => {
    event.add("drp:cthonic_vein", (vein) => {
    vein.weight(32);
    vein.clusterSize(20);
    vein.density(0.7);
    vein.discardChanceOnAirExposure(0.0);

    vein.layer("twilight");

    vein.heightRangeUniform(-32, -5);

    vein.layeredVeinGenerator((generator) =>
      generator.buildLayerPattern((pattern) =>
        pattern
          .layer((l) => l.weight(3).mat(GTMaterials.Silver).size(2, 4))
          .layer((l) => l.weight(2).mat(GTMaterials.Gold).size(1, 1))
          .layer((l) =>
            l
              .weight(1)
              .block(() => Block.getBlock("malum:cthonic_gold_ore"))
              .size(1, 1),
          ),
      ),
    );
  });

  event.add("drp:soul_vein", (vein) => {
    vein.weight(17);
    vein.clusterSize(18);
    vein.density(0.25);
    vein.discardChanceOnAirExposure(0.0);

    vein.layer("twilight");

    vein.heightRangeUniform(-32, 5);

    vein.layeredVeinGenerator((generator) =>
      generator.buildLayerPattern((pattern) =>
        pattern
          .layer((l) => l.weight(3).mat(GTMaterials.Cobalt).size(2, 4))
          .layer((l) => l.weight(2).mat(GTMaterials.Nickel).size(1, 1))
          .layer((l) =>
            l
              .weight(1)
              .block(() => Block.getBlock("malum:soulstone_ore"))
              .size(1, 1),
          ),
      ),
    );
  });

  event.add("drp:exp_vein", (vein) => {
    vein.weight(12);
    vein.clusterSize(18);
    vein.density(0.2);
    vein.discardChanceOnAirExposure(0);

    vein.layer("twilight");

    vein.heightRangeUniform(-12, 12);

    vein.layeredVeinGenerator((generator) =>
      generator.buildLayerPattern((pattern) =>
        pattern
          .layer((l) => l.weight(4).mat(GTMaterials.Emerald).size(2, 4))
          .layer((l) => l.weight(3).mat(GTMaterials.GreenSapphire).size(1, 1))
          .layer((l) =>
            l
              .weight(2)
              .block(() => Block.getBlock("malum:brilliant_stone"))
              .size(1, 1),
          ),
      ),
    );
  });

  event.add("drp:tw_lapis_vein", (vein) => {
    vein.weight(25);
    vein.clusterSize(23);
    vein.density(0.2);
    vein.discardChanceOnAirExposure(0);

    vein.layer("twilight");

    vein.heightRangeUniform(-32, 12);

    vein.layeredVeinGenerator((generator) =>
      generator.buildLayerPattern((pattern) =>
        pattern
          .layer((l) => l.weight(4).mat(GTMaterials.Sodalite).size(2, 4))
          .layer((l) => l.weight(3).mat(GTMaterials.Lazurite).size(1, 1))
          .layer((l) => l.weight(2).mat(GTMaterials.Lapis).size(1, 1))
          .layer((l) => l.weight(3).mat(GTMaterials.Calcite).size(2, 2)),
      ),
    );
  });

  event.add("drp:tw_saphire_vein", (vein) => {
    vein.weight(25);
    vein.clusterSize(23);
    vein.density(0.2);
    vein.discardChanceOnAirExposure(0);

    vein.layer("twilight");

    vein.heightRangeUniform(-32, 12);

    vein.layeredVeinGenerator((generator) =>
      generator.buildLayerPattern((pattern) =>
        pattern
          .layer((l) => l.weight(4).mat(GTMaterials.Sapphire).size(2, 4))
          .layer((l) => l.weight(3).mat(GTMaterials.Almandine).size(1, 1))
          .layer((l) => l.weight(2).mat(GTMaterials.Pyrope).size(1, 1))
          .layer((l) => l.weight(3).mat(GTMaterials.GreenSapphire).size(2, 2)),
      ),
    );
  });

  event.add("drp:tw_coal_vein", (vein) => {
    vein.weight(32);
    vein.clusterSize(20);
    vein.density(0.7);
    vein.discardChanceOnAirExposure(0);

    vein.layer("twilight");

    vein.heightRangeUniform(-10, 30);

    vein.layeredVeinGenerator((generator) =>
      generator.buildLayerPattern((pattern) =>
        pattern
          .layer((l) => l.weight(4).mat(GTMaterials.Coal).size(2, 4))
          .layer((l) => l.weight(3).mat(GTMaterials.Coal).size(1, 1))
      ),
    );
  });

    //coal [x] just a fuel

    //!cobalt [x] semi-tech and magic metal

    //!nickel [x] tech metal

    //soul shards [x] weapon material

    /**
     * quartz [] ?
     * new material infused quartz for recipes low lv circuits and smt esle
     * */

    /**
     * sapphire [x]
     * material for enchanting table replace diamonds and recipe type to 
     * malum ritual 
     * */

    //cthonic gold [x] common material for magic items 

    //exp [x]
};

const GTOreVeinsUndergardenRegistriesEvent = (event) => {
  // basic undergarden ores
  // lead
  // мышьяк
  // phosphor
  // salt
  // lithium
  // toxic
  // sulfutat (Fe4SO3)
  // copper sulfat (CuSO4)
  //nickel

};

const GTOreVeinsNetherRegistriesEvent = (event) => {
  //blazing amber (way better fuel 4xcocke_coal)
  //nether quartz
  //sertus quartz
  //quartzite
  //gildite (FeAu)
  //goldinit (Ag2Au)
  //sulfur 
  //solid dioxide (CO2 (when carried without thermal cloak inflict frosbite))
  //!cobalt
};

const GTOreVeinsMidnightRegistriesEvent = (event) => {
  //tenebrium
  //titanium
  
};