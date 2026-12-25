//priority 100
const ItemModificationEvents = (event) => {
    const BurnItems = [
        {item_: 'gtceu:bithum_coal_gem', time: 1600}
    ];

    BurnItems.forEach(element =>{
        event.modify(element, item =>{
            item.burnTime = time;
            console.log(`DRP DEBUG: ${item}, ${time}`);
        });
    });
};

const ItemModEvent = (event) => {
    event.modify('gtceu:bithum_coal_gem', item =>{
        item.burnTime = 1600;
    })
};