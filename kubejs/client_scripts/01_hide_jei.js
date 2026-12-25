JEIEvents.hideItems(event => {
  event.hide('ae2:facade');
  // function tagHide(event) {
  //   Ingredient.of('#drp:hide_items').stacks.forEach(element => {
  //     event.hide(element);
  //   });
  // };
  // tagHide(event);
  (event => {
    Ingredient.of('#drp:hide_items').stacks.forEach(element => {
      event.hide(element);
    });
  })(event);
});