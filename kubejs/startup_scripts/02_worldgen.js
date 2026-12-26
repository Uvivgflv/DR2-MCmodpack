//priority 30
const WorldgenOreEvent = (event) => {
    event.removeOres((props) => {
    props.worldgenLayer = 'underground_ores';
    props.blocks = global.ORE_LIST_REMOVE;})
};