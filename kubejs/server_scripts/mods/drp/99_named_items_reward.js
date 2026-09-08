//priority 1000
/**
 * тут описывается логика выдачи предмета в зависимости от ника
 * игрока в списке playerRewards, если ты хочешь играть с этими предметами 
 * измени нужное значение в этом списке для своего набора ников
 * 
 * на момент существования ДАННОГО КОММЕНТАРИЯ скрипт не проверен!
 */

const playerRewards = {
    "DoZetib": [
        {item: "kubejs:pure_luck_ring", count: 1},
        {item: "kubejs:magic_dmg_ring", count: 1}
    ],
    "UviV": [
        {item: "kubejs:creator_ring", count: 1},
        {item: "kubejs:block_reach_ring", count: 1}
    ],
    "GreatCoolCat": [
        {item: "kubejs:item_item", count: 1}
    ],
    "ho4upivo": [
        {item: "kubejs:item_item", count: 1}
    ],
    "default": [
        {item: "kubejs:default_reward", count: 1}
    ]
};

const rewardedPlayers = new Set();

PlayerEvents.loggedIn(event => {
    const {player, server} = event;
    const username = player.getUsername();

    if(rewardedPlayers.has(username)) {
        return;
    }

    let rewards = playerRewards[username];

    if (!rewards) {
        rewards = playerRewards["default"];
    }

    if(!rewards) {
        return;
    }

    rewards.forEach(reward => {
        const item = reward.item;
        const count = reward.count;

        const inventory = player.getInventory();
        const remaining = inventory.getFreeSlots();

        if (remaining === 0) {
            const itemStack = Item.of(item, count);
            player.getLevel().spawnItem(player.getBlockPos(), itemStack);
            player.tell(Component.of(`§cИнвентарь заполнен. Смотри под ноги`));
        } else {
            player.give(item, count);
        }
    });

    rewardedPlayers.add(username);

    player.tell(Component.of(`${username} выданна награда`));

    server.tell(`Player ${username} got reward for first login`)
});

ServerEvents.loaded(() => {
    rewardedPlayers.clear();
    console.log("Rewarded players list cleared");
});


/**
 * Альтернатива через престижен дата
 *

ServerEvents.playerLoggedIn(event => {
    const {player, server} = event;
    const username = player.getUsername();
    
    // Используем persistentData для хранения информации о награде
    const playerData = player.persistentData;
    
    // Проверяем, получал ли игрок награду
    if (playerData.getBoolean("hasReceivedFirstJoinReward")) {
        return;
    }
    
    // Получаем награду
    let rewards = playerRewards[username] || playerRewards["default"];
    
    if (!rewards) return;
    
    // Выдаем предметы
    rewards.forEach(reward => {
        const item = reward.item;
        const count = reward.count || 1;
        player.give(item, count);
    });
    
    // Отмечаем, что игрок получил награду
    playerData.putBoolean("hasReceivedFirstJoinReward", true);
    
    // Сообщаем игроку
    player.tell(Component.of(`§aВы получили награду за первый вход на сервер!`));
    server.tell(`§7Игрок ${username} получил награду за первый вход.`);
});
 */