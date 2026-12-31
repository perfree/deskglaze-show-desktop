const button = { icon: 'E7F4', act: 'toggle' };

desk.bar('desktop', button);
desk.dock.item('desktop', button);
desk.on('act', ({ act }) => {
  if (act === 'toggle') desk.open(':desktop');
});
