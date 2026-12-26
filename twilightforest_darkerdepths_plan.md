# Twilight Forest + Darker Depths: расширение вниз

## Цель
Расширить измерение `twilightforest:twilight_forest` вниз до `min_y = -128` (высота 384) и заселить глубокий слой биомом `darkerdepths:glowshroom_forest`, заменив камень на `darkerdepths:darkslate`.

## Что изменено (датапак KubeJS)
Все файлы лежат в `kubejs/data/…` и грузятся через `GeneratedServerResourcePack`, поэтому переопределяют JSON из джарок модов.

| Файл | Изменение |
|------|-----------|
| `twilightforest/dimension_type/twilight_forest_type.json` | `min_y: -32 → -128`, `height: 288 → 384`, `logical_height: 288 → 384` |
| `twilightforest/worldgen/noise_settings/twilight_noise_gen.json` | `noise.min_y: -32 → -128`, `noise.height: 256 → 384` |
| `twilightforest/dimension/twilight_forest.json` | В каждый `biome_landscape[].biome_layers` добавлен ключ глубокого биома |
| `drp/worldgen/placed_feature/glowshroom_deep_darkslate.json` | Новая placed feature: `darkerdepths:darkslate_placement`, count 12, `above_bottom:0 .. absolute:-30` |
| `drp/forge/biome_modifier/add_glowshroom_deep_darkslate.json` | Навешивает фичу на `darkerdepths:glowshroom_forest`, step `underground_ores` |

## Как это работает: координаты в квартах
`biome_layers` в `twilight_forest.json` заданы **в квартах**, а не в блоках (`getNoiseBiome` получает `QuartPos` → `x >> 2`). Поэтому старые ключи `-1.0 / -3.0` соответствуют блокам `-4 / -12`, мировой порог `-32` = кварт `-8`.

`TerrainColumn.getBiome(quartY)` берёт **ближайший** float-ключ. Глубокий биом добавлен ключом `ddKey`, вычисленным как:

```
ddKey = -16 - U     (U = текущий ключ underground)
```

| Биомы | U | ddKey |
|-------|---|-------|
| clearing, dark_forest, dark_forest_center, dense_forest, dense_mushroom_forest, enchanted_forest, firefly_forest, forest, glacier, highlands, mushroom_forest, oak_savannah, snowy_forest, spooky_forest | -3.0 | **-13.0** |
| fire_swamp | -3.2 | -12.8 |
| lake | -4.9700003 | -11.03 |
| stream | -4.65 | -11.35 |
| swamp | -3.9 | -12.1 |
| final_plateau, thornlands | нет underground | -16.0 |

Плотность (`TFTerrainWarp`) привязана к мировому `y=0`, а `applySlide` — к `min_y`. Поэтому расширение вниз не сдвигает поверхность (она остаётся ~64–96), а новый слой получается сплошным камнем.

## Важно
- **Нужен новый мир.** Смена `min_y`/`height` несовместима с уже сгенерированными чанками.
- Датапак регистрируется при загрузке мира/сервера, обычного `/reload` недостаточно — нужен перезаход в мир.
- Конверсия камня в `darkslate` идёт 12 сферами (радиус 6–9) на чанк — при сильных лагах уменьшить `count`.
- Если по факту граница биома окажется около `y=-8`, а не `-32`, значит ключи трактуются как блоки — тогда формула меняется на `ddKey = -64 - U` (например, `-67.0`).

## Проверка в игре
1. Создать новый мир → зайти в Сумеречный лес.
2. `/execute in twilightforest:twilight_forest run tp @s 0 -100 0` — должен быть `glowshroom_forest`.
3. Там же `/locate biome darkerdepths:glowshroom_forest` или F3 — проверить биом.
4. Убедиться, что камень вокруг заменён на `darkerdepths:darkslate`, а поверхность (y ~64+) не изменилась.
5. Проверить генерацию в нескольких биомах (обычный лес, болото, озеро) — везде на глубине `glowshroom_forest`.

## После проверки
- Игра крашнулась после входа в измерение TF (`logs/2026-12-13-7.log.gz`).
- Первое подозрение (добавленные фичи TF: `add_mythical_flowers_to_twilightforest.json` и пр.) оказалось НЕВЕРНЫМ.
- **Реальная причина — мод Featurify** (его `minecraft:amethyst_geode` на `twilightforest:swamp`). Подробности и доказательства — в разделе «Диагностика» ниже (§4). Featurify удалён, краш ушёл.
- Модификаторы mythical_flowers/runewood возвращены и проверены симулятором (0 циклов).

---

# Диагностика: Feature order cycle (рабочие заметки)

> Раздел для сохранения контекста исследований. Дата: 14.12.2026. Экземпляр: `D:\prismLauncher\instances\drp\minecraft`.

## 1. Симптом
```
java.util.concurrent.CompletionException:
java.lang.IllegalStateException: Feature order cycle found, involved sources:
  [Reference{.../darkerdepths:glowshroom_forest}, Reference{.../twilightforest:swamp}]
  at FeatureSorter.m_220603_(FeatureSorter.java:100)
  at ChunkGenerator.m_223094_(ChunkGenerator.java:102)
```
- В `logs/latest.log` первое появление: строка (1-based) 15279; статус `minecraft:features`.
- Происходит на потоке `FastChunkGen worker` (`Chunk generation failed for [186, 1] at status minecraft:features`), сразу после перехода в `twilightforest:twilight_forest`.
- Краш только при НОВОМ мире / при генерации чанков TF; при отключении добавленных биом-модификаторов (кроме `add_glowshroom_deep_darkslate.json`) — остаётся.

## 2. Твёрдые факты (проверено)
### Теги биомов (скан всех джарок + kubejs + openloader + saves)
- `darkerdepths:glowshroom_forest`: `forge:is_cave`, `forge:is_cold/overworld`, `forge:is_underground`, `minecraft:has_structure/mineshaft`, `minecraft:has_structure/ruined_portal_standard`, `minecraft:is_overworld`, `minecraft:stronghold_biased_to`.
- `twilightforest:swamp`: `minecraft:has_closer_water_fog`, `twilightforest:in_twilight_forest`, `twilightforest:valid_labyrinth_biomes`.
- **Общих тегов НЕТ.** Значит тег-ориентированный модификатор не может добавить одну и ту же фичу обоим.

### Базовые `features` из JSON биомов
- glow (11 шагов): step3 `monster_room, monster_room_deep`; step6 стандартные руды MC; step10 `freeze_top_layer`.
- swamp (11 шагов): step6 `disk_*`, `twilightforest:legacy_*_ore`, `small_*`; step7 корни; step9 растительность TF; step10 `freeze_top_layer`.
- **Пересечение базовых массивов — только `minecraft:freeze_top_layer` (step 10).**

### Что добавляют биом-модификаторы (JSON) на glow/swamp
- `repurposed_structures:additions_modifier` (`dungeons/deep.json`) → `repurposed_structures:dungeons/deep`, step `underground_structures` (step 3).
- `Darker Depths`: `grime_surface` (underground_decoration), `glimmering_vines`+`huge_glowshroom` (vegetal_decoration), спавны.
- KubeJS `add_glowshroom_deep_darkslate.json` → `drp:glowshroom_deep_darkslate`, step `underground_ores` (step 6).
- Прочие `create:*`, `gtceu:*`, `malum:*`, `botania:*`, `fungidelight:*`, `dungeonsdelight:*` и т.д. — из ширих тегов (`is_overworld`/`is_underground`/`is_cave`).
- **Ни один JSON-модификатор не резолвится одновременно в glow и swamp.** На swamp (из TF-тегов) навешивается мало/ничего общего с glow.

### Вывод из теории FeatureSorter
- Номер шага (Decoration) глобально одинаков для всех биомов, поэтому конфликт порядка возможен **только внутри одного шага**.
- Для цикла нужно **≥2 общие фичи в одном шаге у обоих биомов** (или цепочка из общих узлов, но все узлы цикла обязаны быть в glow∩swamp, т.к. в исключении перечислены только эти два биома).
- В симуляции glow∩swamp = только `freeze_top_layer` → **симуляция не видит хотя бы одну реальную общую (код-инжектируемую) фичу.**

## 3. Что уже исключено
- `zeta:biome_modifier` (`Zeta-1.0-31.jar`) — делегирует только в spawn-модификатор, фичи НЕ добавляет.
- `platform:biome_modifier_codec` (`Platform-forge-...jar`) — кодек, не фичи.
- KubeJS: нет `WorldgenEvents.add`/`addFeature`/`addBiomeModifier`/`addSpawn` для фич. Единственный `WorldgenEvents.remove` → `WorldgenOreEvent` (только удаление, цикл создать не может).
- GTCEu руды — НЕ фичи (noise-based через `OreVeinifierMixin`/`NoiseChunk`), в FeatureSorter не участвуют. В `data/gtceu/worldgen` фич жил нет.
- Дубли мира (`saves`) не содержат `datapacks`.
- Отключение «включателей» (`add_mythical_flowers_to_twilightforest.json` и пр.) НЕ помогало — краш сохранялся, т.к. причина была не в них (см. §4: Featurify).

## 4. ✅ ПОДТВЕРЖДЁННАЯ ПРИЧИНА: мод Featurify
- Мод **Featurify** (`config/featurify.json`, jar `mods/featurify-forge-2.0.6+mc1.20.1.jar.disabled` — ныне отключён/удалён) через свой конфиг добавлял **`minecraft:amethyst_geode`** в whitelisted-биомы TF, включая **`twilightforest:swamp`** (и forest, dark_forest, clearing, dense_forest, oak_savannah, snowy_forest, spooky_forest, dense_mushroom_forest, enchanted_forest, dark_forest_center, fire_swamp).
- При этом `darkerdepths:glowshroom_forest` **уже содержит `minecraft:amethyst_geode` в базовом JSON (step 2)** (и был в blacklist у Featurify, поэтому сам Featurify его не трогал).
- Итог: `amethyst_geode` становился ОБЩЕЙ фичей для glow+swamp, а `freeze_top_layer` (step 10) — вторая общая. Featurify вставляет фичу своим путём (через `PlacedFeatureBiomeModifier`/Mixin, не через `forge/biome_modifier` JSON), порядок/шаг расходился с базовым step 2 → **Feature order cycle**.
- Именно поэтому JSON-симуляция (`find_cycle3.ps1`) показывала `0 циклов` — она не видит инъекции Featurify.
- **Решение подтверждено пользователем:** отключить/удалить Featurify → краш уходит. Мод удалён.

## 5. Инструмент симуляции (JSON-only, Featurify НЕ видит)
- Скрипт: `C:\Users\Dimas\AppData\Local\Temp\opencode\find_cycle3.ps1` (213 строк).
- Вывод (актуальный): `C:\Users\Dimas\AppData\Local\Temp\opencode\find_cycle3_out2.txt`.
- Что делает: читает `data/*/worldgen/biome/*.json` из всех джарок + ручные `data/<ns>/worldgen/biome/*.json`; собирает `forge/biome_modifier/*.json` (ключ по полю `features|feature`, `kind=remove` если `type` содержит `remov`); рекурсивно раскрывает теги; применяет модификаторы к базовым массивам по шагам; строит граф узлов `step|feature` и ищет циклы DFS.
- Прогон ПОСЛЕ возврата flowers+runewood (Featurify удалён): `Biome JSONs: 279 rawMods: 717 resolvedMods: 717`, `TF-dim biomes: 22`, `glow final 52 / swamp final 48`, `Nodes: 157`, `Cycles found: 0`.
- Общие фичи glow↔swamp сейчас: `botania:mystical_flowers` (step 9), `botania:mystical_mushrooms` (step 9), `minecraft:freeze_top_layer` (step 10) — порядок согласован, цикла нет.
- Порядок шагов в скрипте (индекс = номер шага):
  `raw_generation, lakes, local_modifications, underground_structures, surface_structures, strongholds, underground_ores, underground_decoration, fluid_springs, vegetal_decoration, top_layer_modification`.
- ⚠️ Ограничение: симулятор НЕ учитывает фичи, добавляемые кодом/Mixin/конфигом (Featurify, Quark/Zeta `WorldGenHandler`). Если снова появится краш при `0 циклов` в симуляции — искать сторонний рантайм-инжектор фич.

## 6. Состояние biome_modifier (актуально)
`kubejs/data/drp/forge/biome_modifier/`:
- `add_glowshroom_deep_darkslate.json` — ВКЛ: `drp:glowshroom_deep_darkslate` → glowshroom_forest, step `underground_ores`.
- `add_mythical_flowers_to_twilightforest.json` — **ВКЛ (возвращён)**: `botania:mystical_flowers`+`mystical_mushrooms` → `#twilightforest:in_twilight_forest`, step `vegetal_decoration`, order 1.
- `add_runewood_to_twilightforest.json` — **ВКЛ (возвращён)**: `malum:azure_runewood_tree`/`runewood_tree`/`rare_*` → `#twilightforest:in_twilight_forest`, step `vegetal_decoration`, order 1.
- `remove_runewood_tree.json` — ВКЛ: убирает runewood из `#minecraft:is_overworld`.
- `remove_oil_sprouds.json` — ВКЛ (НЕ трогать): убирает `gtceu:raw_oil_sprout` из `#minecraft:is_overworld`.
- `remove_mythical_flowers.json.dis` — выкл: убирал botania-цветы из `#minecraft:is_overworld` (пока отключён).

## 7. Ключевые пути
- План: этот файл.
- Редактируемые модификаторы: `kubejs/data/drp/forge/biome_modifier/` (НЕ трогать `remove_oil_sprouds.json`; отключённые — `*.json.dis`).
- Deep placed feature: `kubejs/data/drp/worldgen/placed_feature/glowshroom_deep_darkslate.json`.
- Замер: `kubejs/data/twilightforest/{dimension_type,dimension,worldgen/noise_settings}` (mtime 13.12.2026 16:37; crash 14.12.2026 13:43 — данные на момент краша совпадают с текущими).
- Логи: `logs/latest.log` (краш ~15279), `logs/debug.log`, старый `logs/2026-12-13-7.log.gz`.
- JAR-улики (код-моды): `Quark-4.0-462.jar`, `Zeta-1.0-31.jar`, `Platform-forge-1.20.1-1.3.4.jar`, `repurposed_structures-7.1.24+1.20.1-forge.jar`, `Darker Depths-1.20.1-2.1.5.jar`, `twilightforest-1.20.1-4.3.2508-universal.jar`.
- javap: `C:\Program Files\Microsoft\jdk-17.0.15.6-hotspot\bin\javap.exe` (класс `FeatureSorter` в srg-джарке не найден по имени — маппинг только в рантайме).

---

# Итог и точка возобновления (14.12.2026)

## Статус
- ✅ Причина краша `Feature order cycle` найдена и устранена: **мод Featurify** (добавлял `minecraft:amethyst_geode` в TF-биомы, в т.ч. `twilightforest:swamp`, что конфликтовало с базовым `amethyst_geode` у `darkerdepths:glowshroom_forest`). Мод удалён.
- ✅ Модификаторы `add_mythical_flowers_to_twilightforest.json` и `add_runewood_to_twilightforest.json` возвращены в TF-измерение (были `.json.dis`).
- ✅ Симулятор `find_cycle3.ps1`: `Cycles found: 0` (общие фичи glow↔swamp: flowers+mushrooms step 9, freeze_top_layer step 10 — порядок согласован).
- ⏳ В игре НЕ перепроверено после удаления Featurify (нужен новый мир из-за смены `min_y`).
- 📝 14.12.2026: согласована **Фаза 2** — глубокие пещеры + GT-жидкость (см. §8). Решения: больше TF-туннелей, только глубина, DD-биом оставить, жидкость — GT-материал.

## Что дальше (продолжить отсюда)
1. Запустить **новый мир** (старые чанки несовместимы с `min_y=-128`) и проверить по чек-листу «Проверка в игре» выше.
2. Убедиться, что `glowshroom_forest` на глубине TF, `darkslate` вместо камня, поверхность не сдвинута.
3. Фаза 2: глубокие пещеры + GT-жидкость — план и решения в **§8**.
4. Дальше кастомизировать измерение (биомы/фичи/слои/placed features) — по запросу пользователя.

## Если краш вернётся
- Прогнать `find_cycle3.ps1`. Если `0 циклов`, а краш есть → причина в **рантайм-инжекторе фич** (Mixin/конфиг/код), которого симулятор не видит. Первым делом искать подобное Featurify (моды, добавляющие placed features по конфигу/коду).
- Помнить инвариант: цикл возможен только при **≥2 общих фичах в одном шаге** у двух биомов с обратным порядком; шаги (Decoration) глобальны.

## Ключевые изменённые файлы (на момент паузы)
- `kubejs/data/drp/forge/biome_modifier/add_mythical_flowers_to_twilightforest.json` (вкл)
- `kubejs/data/drp/forge/biome_modifier/add_runewood_to_twilightforest.json` (вкл)
- `kubejs/data/drp/forge/biome_modifier/add_glowshroom_deep_darkslate.json` (вкл)
- `kubejs/data/drp/forge/biome_modifier/remove_oil_sprouds.json` (вкл, не трогать)
- `kubejs/data/drp/forge/biome_modifier/remove_runewood_tree.json` (вкл)
- `kubejs/data/drp/forge/biome_modifier/remove_mythical_flowers.json.dis` (выкл)
- `config/featurify.json` + `mods/featurify-forge-2.0.6+mc1.20.1.jar.disabled` (мод отключён/удалён)
- `kubejs/data/twilightforest/{dimension_type,dimension,worldgen/noise_settings}` (min_y -128, height 384, deep-биом в biome_layers)
- `kubejs/data/drp/worldgen/placed_feature/glowshroom_deep_darkslate.json`

---

# §8. Фаза 2: глубокие пещеры + GT-жидкость (план, 14.12.2026)

## 8.1. Решения пользователя
- Стиль пещер: **больше TF-туннелей** (не открытые залы и не каньоны).
- Охват: **только глубокий слой** (`-123..-32`), поверхностный TF не трогаем.
- Биом: **оставляем `darkerdepths:glowshroom_forest`**, полностью кастомный биом сейчас не делаем (возможен позже).
- Жидкость: **GT-материал** (`gtceu:` fluid + block), не KubeJS-жидкость.
- Портирование в отдельный мод: всё, что можно, держать в `drp:`; GT-материал — по имени материала.

## 8.2. Ключевые ограничения (проверено по коду/JSON)
1. **Carver выбирается по биому в `Y=0`**, а не по биому на глубине (1.20.1 `ChunkGenerator.applyCarvers` → `getNoiseBiome(..., 0, ...)`). Поэтому `carvers` у `darkerdepths:glowshroom_forest` в TF **игнорируются**.
2. Глубину сейчас режет `twilightforest:tf_caves`, привязанный к поверхностным биомам TF: `y = above_bottom:5 .. absolute:-8`, `probability 0.1`, радиусы `1.0`, `yScale 0.6`. Т.е. **пещеры в глубине уже есть** — это обычные TF-туннели.
3. `TFCavesCarver extends WorldCarver<CaveCarverConfiguration>`; поля `horizontal_radius_multiplier`, `vertical_radius_multiplier`, `floor_level`, `probability`, `y`, `yScale` валидны.
4. У `lake`, `stream`, `final_plateau`, `thornlands` **вообще нет carver'ов**; у `highlands` — `twilightforest:highland_caves` (режет до `absolute:65`, включая глубину).
5. `darkslate_placement` идёт в step `underground_ores` (после carver'ов) и заменяет только камень, не воздух. Поэтому карверы режут камень, а даркслейт появляется потом. **Карверы не режут `darkerdepths:darkslate`** (его нет в `#minecraft:overworld_carver_replaceables`); не класть даркслейт surface rule'ом до carver'ов.
6. KubeJS `WorldgenEvents` умеет `addOre/addLake/addSpawn/addFeature`, но **не** `addBiome`/`addCarver`. Forge 1.20.1 не даёт biome modifier для carver'ов → добавлять carver к существующим биомам только переопределением JSON биома.
7. `GTRegistryInfo.MATERIAL` = `MaterialRegistryManager.getRegistry("gtceu")`; материал из `GTCEuStartupEvents.registry('gtceu:material')` регистрируется в **gtceu**-реестре → fluid/block будут `gtceu:<material>` (проверить в игре).
8. `GTFluidVeinEventJS`: `add(ResourceLocation, Consumer<BedrockFluidDefinition$Builder>)`, `modify(...)`, `remove(...)`. Builder: `fluid(Supplier<Fluid>)`, `dimensions(ResourceLocation...)`, `biomes(int weight, ResourceLocation...)`, `minimumYield/maximumYield/yield`, `weight`, `depletionAmount/depletionChance/depletedYield`, `register/build`.

## 8.3. Шаг 1 — новый глубокий карвер
**Файл:** `kubejs/data/drp/worldgen/configured_carver/deep_caves.json`

```json
{
  "type": "twilightforest:tf_caves",
  "config": {
    "floor_level": -0.7,
    "horizontal_radius_multiplier": 1.8,
    "lava_level": { "above_bottom": 0 },
    "probability": 0.12,
    "replaceable": "#minecraft:overworld_carver_replaceables",
    "vertical_radius_multiplier": 1.8,
    "y": {
      "type": "minecraft:uniform",
      "max_inclusive": { "absolute": -32 },
      "min_inclusive": { "above_bottom": 5 }
    },
    "yScale": 0.8
  }
}
```

- `min_inclusive above_bottom:5` = `-123` (не трогаем bedrock `-128..-124`), `max -32` — только глубокий слой.
- `tf_caves` не трогаем: он продолжит резать `-123..-8`, глубокий слой получит **дополнительные** крупные туннели.
- Если будет слишком густо: понизить `probability` (0.08–0.12) **или** обрезать `tf_caves` до `max_inclusive: {absolute: -33}` (тогда глубокий слой режет только `deep_caves`).

## 8.4. Шаг 2 — подключить карвер к поверхностным биомам TF
Добавить `"drp:deep_caves"` в `carvers.air` **всех 20** поверхностных биомов. Файлы брать **целиком** из TF-джара (`data/twilightforest/worldgen/biome/*.json`) и вставлять одну строку, иначе потеряются `features`/`spawners`.

Список 20 биомов:
`clearing, dark_forest, dark_forest_center, dense_forest, dense_mushroom_forest, enchanted_forest, final_plateau, fire_swamp, firefly_forest, forest, glacier, highlands, lake, mushroom_forest, oak_savannah, snowy_forest, spooky_forest, stream, swamp, thornlands`.

Правила:
- У 15 биомов уже есть `"carvers": {"air": ["twilightforest:tf_caves"]}` → дописать `"drp:deep_caves"` вторым элементом.
- `highlands`: `["twilightforest:highland_caves", "drp:deep_caves"]`.
- `final_plateau`, `lake`, `stream`, `thornlands`: поля `carvers` нет → добавить `"carvers": {"air": ["drp:deep_caves"]}`.
- Путь переопределения: `kubejs/data/twilightforest/worldgen/biome/<name>.json`.

## 8.5. Шаг 3 — GT-материал и жидкость
**Startup:** функция в `kubejs/startup_scripts/00_registries.js`, вызов из `kubejs/startup_scripts/99_mian.js` в `GTCEuStartupEvents.registry('gtceu:material', ...)`.

```js
const DRPFluidMaterialRegistriesEvent = (event) => {
  event.create('glowshroom_fluid')
    .liquid(new GTFluidBuilder()
      .color(0x66CCFF)
      .luminosity(10)
      .temperature(300)
      .viscosity(1000)
      .density(1.0)
      .block())
    .color(0x66CCFF)
    .iconSet(GTMaterialIconSet.DULL)
    .flags(GTMaterialFlags.DISABLE_MATERIAL_RECIPES);
};
```

- Ожидаемый fluid/block: `gtceu:glowshroom_fluid` (проверить `/kubejs dump_registry` или F3).
- `block()` создаёт `LiquidBlock` с тем же ID; без него не будет блока для озера.
- Имя/цвет/температура — **дефолт**, подтвердить у пользователя.
- Далее добавить в цепочки производства

## 8.6. Шаг 4 — жидкость в мире: озёра в пещерах
**Configured feature:** `kubejs/data/drp/worldgen/configured_feature/glowshroom_fluid_lake.json`

```json
{
  "type": "minecraft:lake",
  "config": {
    "barrier": {
      "type": "minecraft:simple_state_provider",
      "state": { "Name": "darkerdepths:darkslate", "Properties": { "axis": "y", "heat_level": "0" } }
    },
    "fluid": {
      "type": "minecraft:simple_state_provider",
      "state": { "Name": "gtceu:glowshroom_fluid" }
    }
  }
}
```

**Placed feature:** `kubejs/data/drp/worldgen/placed_feature/glowshroom_fluid_lake.json`

```json
{
  "feature": "drp:glowshroom_fluid_lake",
  "placement": [
    { "type": "minecraft:count", "count": 2 },
    { "type": "minecraft:in_square" },
    {
      "type": "minecraft:height_range",
      "height": {
        "type": "minecraft:uniform",
        "min_inclusive": { "above_bottom": 10 },
        "max_inclusive": { "absolute": -40 }
      }
    },
    { "type": "minecraft:biome" }
  ]
}
```

**Biome modifier:** `kubejs/data/drp/forge/biome_modifier/add_glowshroom_fluid_lake.json`

```json
{
  "type": "forge:add_features",
  "biomes": "darkerdepths:glowshroom_forest",
  "features": "drp:glowshroom_fluid_lake",
  "step": "lakes"
}
```

- `lakes` идёт до `underground_ores`, поэтому `darkslate_placement` потом не зальёт жидкость (в target нет fluid).
- Если озеро не спавнится (нет твёрдого пола) — уменьшить `count`, сузить `height_range` или заменить на `minecraft:spring`/`replace_list`.

## 8.7. Шаг 5 — GT-жила (опционально, по умолчанию делаем)
**Server:** функция в `kubejs/server_scripts/gtceu/00_worldgen.js`, вызов из `kubejs/server_scripts/999_main.js`.

```js
const DRPFluidVeinsEvent = (event) => {
  event.add('drp:glowshroom_fluid_vein', (vein) => {
    vein.fluid(() => GTMaterials.get('glowshroom_fluid').getFluid());
    vein.dimensions('twilightforest:twilight_forest');
    vein.biomes(1000, 'darkerdepths:glowshroom_forest');
    vein.minimumYield(100);
    vein.maximumYield(300);
    vein.weight(20);
    vein.depletionAmount(1);
    vein.depletionChance(100);
    vein.depletedYield(50);
  });
};
```

```js
GTCEuServerEvents.fluidVeins(event => { DRPFluidVeinsEvent(event); });
```

## 8.8. Шаг 6 — проверка
1. **Новый мир** (старые чанки несовместимы с `min_y=-128`).
2. `/tp` на `y≈-60` под `forest`, `highlands`, `lake` — сравнить пещеры до/после (должны стать крупнее/гуще).
3. Проверить, что `darkerdepths:glowshroom_forest` на глубине, `darkslate` на месте, поверхность не сдвинута.
4. `/kubejs dump_registry` / F3 — подтвердить `gtceu:glowshroom_fluid` и блок.
5. Лог: ошибки carver'а, missing texture жидкости, feature order cycle.
6. Если густота чрезмерная — крутить `probability`/радиусы или обрезать `tf_caves` (см. §8.3).

## 8.9. Портирование в отдельный мод (low priority)
- **Блоки/предметы:** регистрировать в `drp:` (`event.create('drp:…')`); KubeJS добавит `kubejs:` только если `:` нет.
- **Worldgen JSON:** `kubejs/data/drp/**` и `kubejs/data/twilightforest/worldgen/biome/**` копируются в `data/` мода 1:1.
- **Ассеты:** `kubejs/assets/drp/**` → `assets/` мода.
- **GT-материал:** имя `glowshroom_fluid` сохранить; при переносе в GT-аддон с `drp`-реестром fluid ID станет `drp:glowshroom_fluid` → поправить ссылки в JSON (один find/replace). Если оставить в `gtceu`-реестре — ID не меняется.
- **Зависимости:** `drp:deep_caves` использует `twilightforest:tf_caves`; без TF заменить на `minecraft:cave`. `darkerdepths:replace_list`/`correspondent_layer` — без DD заменить на vanilla/Java-фичи.
- **Скрипты:** переписать регистрацию в `DeferredRegister`/GT API; JSON и ID не трогать.

## 8.10. Открытые вопросы (подтвердить перед реализацией)
- Имя/цвет/температура жидкости: дефолт `glowshroom_fluid`, `0x66CCFF`, `300K` — ок? 'Ответ: да'
- Делать **и озёра, и GT-жилу**, или только одно? 'Ответ: оставить только жилу жидкости'
- Нужно ли дополнительно красить стены пещер в даркслейт (сейчас `darkslate_placement` — сферы 6–9, не сплошной слой)? 'Ответ: да'
- Оставить `tf_caves` как есть (глубина = обычные + новые туннели) или обрезать до `-33`, чтобы глубина была только из `deep_caves`? 'Ответ: да'

## 8.11. Чек-лист реализации
- [ ] `kubejs/data/drp/worldgen/configured_carver/deep_caves.json`
- [ ] 20 переопределений `kubejs/data/twilightforest/worldgen/biome/*.json` с `drp:deep_caves`
- [x] `DRPFluidMaterialRegistriesEvent` в `00_registries.js` + вызов в `99_mian.js`
- [x] ~~`glowshroom_fluid_lake`~~ — не делать (§8.10: только жила жидкости)
- [x] `DRPFluidVeinsEvent` в `gtceu/00_worldgen.js` + вызов в `999_main.js`
- [x] Новый мир и проверка по §8.8
- [ ] (позже) вынос в отдельный мод по §8.9

## 8.12. Биом `drp:crystal_depths` (16.12.2026)
- В `key_biomes` ровно 4 элемента (`Util.fixedSize(list, 4)`), поэтому биом размещён через глубинный слой выбранных surface-биомов в `kubejs/data/twilightforest/dimension/twilight_forest.json`: `dense_forest`, `fire_swamp`, `highlands`, `oak_savannah`, `snowy_forest`, `swamp` (ниже y≈-32 — `drp:crystal_depths`, у остальных — `darkerdepths:glowshroom_forest`).
- Каркас биома: `kubejs/data/drp/worldgen/biome/crystal_depths.json` (пустые features/spawners/carvers, эффекты от `glowshroom_forest`).
- Даркслейт: `kubejs/data/drp/forge/biome_modifier/add_crystal_depths_darkslate.json` (переиспользует placed feature `drp:glowshroom_deep_darkslate`).
- Пещеры увеличены ×2.5: оверрайды `kubejs/data/twilightforest/worldgen/configured_carver/tf_caves.json` и `highland_caves.json` (`horizontal_radius_multiplier`/`vertical_radius_multiplier` 2.5; остальные параметры без изменений). Применяется только к новому/пересозданному миру.

## 8.13. Кастомные фичи кристаллов в `drp:crystal_depths` — гайд (план, отложено, 16.12.2026)

### 8.13.1. Лучший способ: JSON + `minecraft:template` (VanillaBackport)

**Почему так:** `minecraft:template` — единственная готовая фича, которая ставит произвольные `.nbt`-шаблоны в мирогенерации без jigsaw-структур и модов. Она уже в модпаке: `mods\VanillaBackport-forge-1.20.1-1.1.7.10.jar` (`com.blackgear.vanillabackport.common.level.features.TemplateFeature`, регистрация через `CoreRegistry.create(Registries.FEATURE, "minecraft")`; требует `Platform-forge-1.20.1-1.3.4.jar`). Всё описывается датапак-JSON в `kubejs/data/` (KubeJS-скрипты не нужны — билдера для `minecraft:template` в KubeJS нет).

**Схема (3 уровня, всё в JSON):**
1. **Configured feature** на категорию (`floor`/`ceiling`/`large`): один `minecraft:template` со взвешенным списком шаблонов. Веса внутри `templates` уже выбираются самой фичей (`SimpleWeightedRandomList`), поэтому `weighted_random_selector`/`sequence` не нужны.
2. **Placed feature** на категорию: своя частота (`count`) и логика позиционирования (`in_square` → `height_range` → `environment_scan` → `random_offset` → `biome`).
3. **Biome modifier** один на все placed features: `forge:add_features` для `drp:crystal_depths`, шаг `underground_decoration` (после `underground_ores`, где ставится `darkslate`, — кристаллы уже увидят готовый рельеф).

**Раскладка файлов:**
- `kubejs/data/drp/structures/crystal_depths/<name>.nbt` — шаблоны (в 1.20.1 путь именно `structures`, мн. ч.); id в JSON: `drp:crystal_depths/<name>`.
- `kubejs/data/drp/worldgen/configured_feature/crystal_depths_crystals_floor.json`, `..._ceiling.json`, `..._large.json`.
- `kubejs/data/drp/worldgen/placed_feature/crystal_depths_crystals_floor.json`, `..._ceiling.json`, `..._large.json`.
- `kubejs/data/drp/forge/biome_modifier/add_crystal_depths_features.json` — отдельно от `add_crystal_depths_darkslate.json`.

**Пример configured (floor):**
```json
{
  "type": "minecraft:template",
  "config": {
    "templates": [
      { "data": { "id": "drp:crystal_depths/floor_1" }, "weight": 3 },
      { "data": { "id": "drp:crystal_depths/floor_2", "rotations": ["none", "clockwise_90"] }, "weight": 2 }
    ]
  }
}
```
Имена поворотов (проверено по `Rotation.CODEC` 1.20.1): `none`, `clockwise_90`, `180` (не `clockwise_180`), `counterclockwise_90`. `rotations` можно опустить — тогда все 4.

**Пример placed (floor):**
```json
{
  "feature": "drp:crystal_depths_crystals_floor",
  "placement": [
    { "type": "minecraft:count", "count": 12 },
    { "type": "minecraft:in_square" },
    { "type": "minecraft:height_range",
      "height": { "type": "minecraft:uniform",
        "min_inclusive": { "above_bottom": 0 },
        "max_inclusive": { "absolute": -30 } } },
    { "type": "minecraft:environment_scan",
      "direction_of_search": "down",
      "max_steps": 12,
      "allowed_search_condition": { "type": "minecraft:matching_blocks", "blocks": "minecraft:air" },
      "target_condition": { "type": "minecraft:solid" } },
    { "type": "minecraft:random_offset", "xz_spread": 0, "y_spread": 1 },
    { "type": "minecraft:biome" }
  ]
}
```
Для `ceiling`: `direction_of_search: "up"` и `y_spread: -H`, где `H` — высота шаблонов в блоках (см. нюанс №6).

**Пример biome modifier:**
```json
{
  "type": "forge:add_features",
  "biomes": ["drp:crystal_depths"],
  "features": [
    "drp:crystal_depths_crystals_floor",
    "drp:crystal_depths_crystals_ceiling",
    "drp:crystal_depths_crystals_large"
  ],
  "step": "underground_decoration"
}
```

**Проверка:** валидация JSON; в мире `/place feature drp:crystal_depths_crystals_floor` в глубокой пещере; затем новый мир/новые чанки (старые не обновятся).

### 8.13.2. Нюансы, с которыми придётся мириться

1. **Зависимость от VanillaBackport.** Тип `minecraft:template` зарегистрирован модом под ванильным namespace. Уберёшь/обновишь мод с несовместимым API — worldgen-datapack перестанет грузиться (unknown feature type). При обновлении VB перепроверить `TemplateFeature`.
2. **Якорь и центрирование.** Шаблон центрируется по X/Z (`offset = size/2` с целочисленным делением), низ шаблона (`y=0`) ставится на Y фичи. Для чётной ширины центр смещён на полблока/асимметричен → лучше нечётные размеры (5, 7, 9).
3. **Только повороты вокруг Y.** Зеркалирования нет, процессоров нет, наклонов нет. Поворачиваются и blockstate'ы (направленные блоки ок).
4. **Воздух затирает мир.** `StructurePlaceSettings` без игноров (в 1.20.1 `PlaceSettings` не фильтрует воздух), а `StructureBlockEntity` при сохранении **пропускает `structure_void`**, но сохраняет воздух. Итог: клетки с воздухом в боксе шаблона станут воздухом (вырежут породу), клетки, забитые `structure_void`, не попадут в шаблон и останутся нетронутыми. При постройке шаблона: всё лишнее в габаритном боксе — `structure_void`, бокс минимальный.
5. **Сущности и NBT.** В шаблоне сохраняются сущности (если включены при сохранении) — они будут спавниться при каждой генерации; выключай «Include entities». Block entities/loot-контейнеры ставятся с копированием NBT (loot seed рандомизируется) — лучше не использовать.
6. **Потолок: `y_spread = -H`.** `TemplateFeature` всегда ставит шаблон от `y` вверх (низ = Y фичи). `environment_scan` вверх возвращает Y потолочного блока `Yc`; чтобы шаблон высотой `H` висел вплотную (`Yc-H .. Yc-1`), нужен `y_spread = -H`. Следствие: все шаблоны внутри одного ceiling-configured должны быть одной высоты (добивать `structure_void` сверху) либо разбивать на отдельные configured/placed по высоте.
7. **`environment_scan` требует воздух в стартовой точке.** `allowed_search_condition` проверяется в исходной позиции; если random-Y попал в камень — попытка сразу отбрасывается. Реальный выход сильно меньше `count`; тонко настраивать `count`/`height_range`/`max_steps` (12 — окно в 12 блоков) эмпирически.
8. **Стены не поддерживаются.** `environment_scan` только вверх/вниз; горизонтального скана в vanilla placement modifiers нет. Вариант «кристаллы на стене» либо не делать, либо мириться с парящими/врезанными шаблонами, либо отдельный мод/кастомная фича.
9. **Шаблоны маленькие.** Не больше ~6–8 блоков радиуса (крупные ~10–12): выход за границы региона генерации/соседних чанков приводит к обрезанию/перезаписи соседними фичами. Фича ставит блоки с флагами 3 (`UPDATE_NEIGHBORS|UPDATE_CLIENTS`) → не использовать гравитационные блоки и жидкости (песок упадёт, вода потечёт).
10. **Опечатка в id = тишина.** `StructureTemplateManager.getOrCreate` на отсутствующий файл вернёт пустой шаблон: ошибок в логе не будет, просто ничего не поставится. Проверять точные имена.
11. **Границы Y и биом.** `height_range` держать в пределах глубокого слоя (`above_bottom:0` = `-128` .. `absolute:-30`), ниже `-128` шаблон обрежется. `minecraft:biome` в конце placement — как в примерах DD, для страховки на границах секций.
12. **Только новые чанки.** Генерация фич не перезапускается для существующих чанков; тестировать на новом мире/новых чанках. `/place feature` — для быстрой проверки на месте.
13. **Производительность.** Каждая попытка — несколько проверок блоков; большой `count` + много крупных шаблонов заметно бьют по генерации чанков. Начать с малого, смотреть время генерации.
14. **Воркфлоу сохранения шаблона.** Строишь в игре structure block'ом → Save → файл появляется в `saves/<мир>/generated/minecraft/structures/<name>.nbt` (если имя с namespace — в `generated/<ns>/structures/`) → копируешь в `kubejs/data/drp/structures/crystal_depths/<name>.nbt`. Надёжнее перезапускать мир/сервер после добавления/замены `.nbt` (кэш шаблонов) и JSON worldgen.

**Альтернативы (почему не они):** `midnight:template_tree` — только деревья; jigsaw-структуры как у Darker Depths (`structure`/`template_pool`/`structure_set`) — избыточно для россыпи кристаллов и требует стартовых пулов; `minecraft:weighted_random_selector`/`minecraft:sequence` из VanillaBackport — нужны только для сложных комбинаций нескольких фич, для вариаций достаточно весов в `templates`.

**Открытые вопросы (согласовать перед реализацией):**
- Какие `.nbt`: список имён/файлов и категории (пол / потолок / крупные); пользователь может положить их в `kubejs/data/drp/structures/crystal_depths/` или дать папку с файлами.
- Частота на чанк (стартовое предложение: floor ~12, ceiling ~8, large ~1–2; подбирать по факту) и ограничение по Y (глубокий слой ≈ `-128..-30`).
- Rotations: все 4 по умолчанию — ок?

**Реализовано (26.12.2026, 6 шаблонов из `scripts/local/strucrures/`):**
- `kubejs/data/drp/structures/crystal_depths/{blue,red,white}_{small,medium}_crystal.nbt` — скопированы 1:1.
  - В NBT только блоки кристаллов (`kubejs:*_twilight_crystal_block`), пустые клетки бокса отсутствуют в `blocks` → **не затираются** при установке.
  - Форма: `small` 3×3×3 (h=3), `medium` 5×5×5 (h=5), обе растут вверх от `y=0` (крепление к полу). Поэтому настроена **только категория floor**; потолок/крупные не делались (для потолка нужны перевёрнутые шаблоны).
- Configured: `drp:crystal_depths_crystals_small` (blue/red/white_small, weight 1) и `drp:crystal_depths_crystals_medium` (blue/red/white_medium, weight 1); `rotations` не заданы → все 4 по умолчанию.
- Placed: `count` = 12 (small) и 3 (medium); `in_square` → `height_range` `above_bottom:0 .. absolute:-30` → `environment_scan` down (12, allowed air, target solid) → `random_offset` y `+1` → `biome`.
- Biome modifier: `add_crystal_depths_features.json` — оба placed в `drp:crystal_depths`, step `underground_decoration`.
- Не подключено к `darkerdepths:glowshroom_forest` (при желании — добавить биом в `biomes`).
- Проверка: JSON валидны; в мире `/place feature drp:crystal_depths_crystals_small` (и `_medium`) в глубокой пещере, затем новые чанки.




# Замечания (low priority)
- Проверить biome tag на спавн структур и возможно удалить его для будущих кастомных структур
- Слой камня из DD не целиком заменяет обычный `minecraft:stone` уровнем ниже y:-32

# 9. Контекст сессии 16.12.2026 (для продолжения в новом чате)

## 9.1. Git / ветки

- Инстанс: `D:\prismLauncher\instances\drp\minecraft` (MC 1.20.1, Forge). Remote `origin` = `https://github.com/Uvivgflv/DR2-MCmodpack.git`.
- Договорённость: вся незаконченная работа по worldgen/crystal идёт в ветку `2.x_worldgen_feature` (создана от `dev_2.x` и запушена, tracking `origin/2.x_worldgen_feature`). После завершения настроек — мерж в `dev_2.x`.
- `dev_2.x` синхронизирована с `origin/dev_2.x` (оба на `25be764`); ранее `dev_2.x` следила за `origin/main` («ahead 56»).
- Коммиты (последние сверху):
  - `7d868f2` v2.0.4 crystal blocks and shards registration (`dev_2.x`-предки: `cfe6724`…):
    - `kubejs/startup_scripts/00_global_startup.js`: `DRP_MATERIAL_ITEMS` = `glass_mix` (`forge:dusts/glass_mix`), `strudy_fabric` (`drp:insulator`), `blue/white/red_twilight_crystal_shard` (`drp:twilight_crystal`); добавлен `global.DRP_DECOR_BLOCKS` = `blue/white/red_twilight_crystal_block` (`tag: decorative`, `classify: decompose`).
    - `kubejs/startup_scripts/drp/00_registrations.js`: цикл по `DRP_DECOR_BLOCKS` в `DRPBlockRegistries`; исправлен цикл по `DRP_MATERIAL_ITEMS` — было `event.create(item)` и `` `item.kubejs.${item}` `` (объект вместо строки → id `kubejs:[object Object]`), стало `event.create(name)` + `` `item.kubejs.${name}` ``; убран дубликат `glass_mix` из локального `MaterialItems` (KubeJS кидает `IllegalArgumentException: Duplicate key '<id>' in registry '<registry>'!`); добавлен `return` при невалидном декоративном блоке; опечатка тега `drp:bloock_special` → `drp:block_special`.
  - `cfe6724` v2.0.4 art: placeholder-текстуры `kubejs/assets/kubejs/textures/block/{blue,white,red}_twilight_crystal_block.png` (16×16 RGBA).
  - `25be764` chore: `.opencode/`, `opencode.json` в `.gitignore`.
  - `bb41764` docs: этот план.
  - `0ad458e` configs/mods: см. разделы §8.10/8.11 (моды, worldstripper, spawnbiomes, apotheosis, polycore/modernfix, lag reports).
  - `86f3cd4` worldgen scripts/materials: ore veins, `glowshroom_fluid`, ore block registrations, darkslate в overworld ore layer, drp-теги.
  - `60e052d` twilight forest deep layer: `crystal_depths`, darkslate-фичи, TF dimension/noise/carvers overrides, `remove_mythical_flowers.json.dis`, `add_mythical_flowers_to_twilightforest.json`, `add_runewood_to_twilightforest.json`.
- `scripts/` в `.gitignore` → `scripts/gen-block-texture.js` НЕ в git (спросить пользователя, нужен ли он в репо; если да — `git add -f` или исключение в `.gitignore`).
- Осторожно: в репо попадают рантайм-файлы `polycore-reports/`, `config/spark/activity.json`, `config/chunky/tasks/...` — они меняются при запуске игры; не коммитить `git add -A` без разбора.

## 9.2. Генератор текстур-заглушек (`scripts/gen-block-texture.js`)

- Чистый Node (без зависимостей, свой PNG-энкодер на zlib), детерминированный шум 16×16 RGBA, 16 фирменных цветов Minecraft (`black`, `dark_blue`, `dark_green`, `dark_aqua`, `dark_red`, `dark_purple`, `gold`, `gray`, `dark_gray`, `blue`, `green`, `aqua`, `red`, `light_purple`, `yellow`, `white`); цвет можно именем или номером 1–16.
- Запуск: `node scripts/gen-block-texture.js <name[|namespace:name] [color]>` либо интерактивно (очередь строк в stdin — работает через pipe). Пример: `node scripts/gen-block-texture.js red_twilight_crystal_block red`.
- Вывод: `kubejs/assets/<namespace>/textures/block/<name>.png` (по умолчанию namespace `kubejs`), перезаписывает существующий.
- У KubeJS-блока дефолтная текстура `kubejs:block/<path id>` и модель `minecraft:block/cube_all` (проверено в байткоде `BlockBuilder`), отдельные model/json не нужны.

## 9.3. Пещеры в deep-слое: механика и данные

- `kubejs/data/drp/worldgen/biome/crystal_depths.json`: `carvers = {"air": "twilightforest:tf_caves"}` (было `{}`); секции features/spawners пока пустые (см. §8.12/8.13).
- КЛЮЧЕВОЕ: ванильный `NoiseBasedChunkGenerator.applyCarvers` берёт `carverBiome` чанка по углу `(chunkMinX, y=0, chunkMinZ)` (кварт Y=0 = block y=0). `TFBiomeProvider`/`TerrainColumn` на y=0 отдают поверхностный биом → **карверы deep-биомов (`crystal_depths`, `darkerdepths:glowshroom_forest`) не используются вообще**; весь столбец режется карверами поверхностного биома под углом чанка.
- Карверы TF-биомов (поверхностных): почти все → `tf_caves`; `highlands` → `highland_caves`; `lake`, `stream`, `thornlands`, `final_plateau` → `{}`.
- `drp:crystal_depths` встречается в `biome_layers` биомов: `dense_forest`, `fire_swamp`, `highlands`, `oak_savannah`, `snowy_forest`, `swamp` — у всех поверхностных есть карверы → пещеры в кристальном слое генерируются.
- Скан сейва `saves\... (3)`, регион `dimensions\twilightforest\twilight_forest\region` (полные чанки с `drp:crystal_depths`, cave_air по колонке):
  - угол в `dense_forest`: 401 чанк, avg cave_air 1218.8 (151 чанк с нулём);
  - `highlands`: 165, avg 1037.1 (88 нулевых);
  - `oak_savannah`: 101, avg 1661.9 (20 нулевых);
  - угол `stream`/`thornlands`: 0 пещер.
  То есть «0 пещер» в отдельных кристальных чанках — норма (нулевые чанки и углы stream/thornlands).
- ОГРАНИЧЕНИЕ пользователя: у `thornlands` свои пещеры троллей — НЕ добавлять ему `tf_caves` (и вообще не трогать); `stream`/`lake`/`final_plateau` тоже `{}` оставляем.
- Оверрайды карверов уже лежат в `kubejs/data/twilightforest/worldgen/configured_carver/{tf_caves,highland_caves}.json` (радиусы ×2.5 — см. §8.12; перед тюнингом сверить значения в файлах). Поменять «какой биом даёт карверы в deep» без миксина/мода нельзя.
- Открытый вопрос: гарантировать ли более плотные пещеры (тюнить `tf_caves`/`highland_caves`) или оставить как есть. Не решено.

## 9.4. Что сделать дальше (next steps)

1. Запустить игру и проверить после `7d868f2`/`cfe6724`: в startup-логе KubeJS нет `Duplicate key`/`IllegalArgumentException`; блоки `kubejs:blue_twilight_crystal_block` (и white/red) с плейсхолдер-текстурами видны; предметы `kubejs:*_twilight_crystal_shard` зарегистрированы (иконок/моделей у них пока нет — заглушки не создавались).
2. Кристальные структуры по §8.13 — **реализовано 26.12.2026** (floor small/medium, шаблоны из `scripts/local/strucrures/`): `kubejs/data/drp/structures/crystal_depths/*.nbt`, `configured_feature/crystal_depths_crystals_{small,medium}.json`, `placed_feature/crystal_depths_crystals_{small,medium}.json`, `forge/biome_modifier/add_crystal_depths_features.json` (только `drp:crystal_depths`, step `underground_decoration`). Детали и defaults — в конце §8.13. Осталось: проверить в игре (`/place feature` + новые чанки), при желании — потолочные/крупные шаблоны, частоты, подключение к `glowshroom_forest`.
3. Пещеры: по ответу пользователя либо ничего, либо аккуратно тюнить только `tf_caves`/`highland_caves` (не `thornlands`).
4. Спросить про `scripts/gen-block-texture.js` в git.
5. По завершении — мерж `2.x_worldgen_feature` → `dev_2.x` и push.

## 9.5. Окружение / инструменты

- Python 3.14 + `nbtlib` (PIL/Pillow нет); Node в PATH; `javap`: `C:\Program Files\Microsoft\jdk-17.0.15.6-hotspot\bin\javap.exe`.
- MC-джарка: `C:\Users\Dimas\AppData\Roaming\PrismLauncher\libraries\net\minecraft\client\1.20.1-20230612.114412\client-1.20.1-20230612.114412-slim.jar`.
- KubeJS: `mods/kubejs-forge-2001.6.5-build.26.jar` (`RegistryEventJS.create(String[, String])`, `RegistryInfo` — дубликат id = `IllegalArgumentException("Duplicate key '%s' in registry '%s'!")`).
- TF: `mods/twilightforest-1.20.1-4.3.2508-universal.jar`; DD: `mods/Darker Depths-1.20.1-2.1.5.jar`; VanillaBackport: `mods/VanillaBackport-forge-1.20.1-1.1.7.10.jar` (+ `mods\Platform-forge-1.20.1-1.3.4.jar`).
- Временные скрипты/классы: `%TEMP%\opencode\` (`scan_tf*.py`, `cornercave.py`, `vcls\`, `kjsreg\`), сканы делались по последнему сейву (`saves\… (3)`).