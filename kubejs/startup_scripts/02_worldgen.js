//priority 30
const WorldgenOreEvent = (event) => {
    event.removeOres((props) => {
    props.worldgenLayer = 'underground_decoration';
    props.blocks = global.ORE_LIST_REMOVE;})
};