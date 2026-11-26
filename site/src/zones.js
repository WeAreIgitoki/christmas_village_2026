const ZONES = {
  entrance: {
    title: 'Entrance archway',
    text: 'Walk in under an arch of greenery and warm fairy lights. Just inside you will find a map of the village and a welcome backdrop for your arrival photo.',
  },
  hub: {
    title: 'Main hub',
    text: "The main stage, the parents' lounge with bean bags and a DJ, and the food stations, all under a clear-roof tent. The adult refreshment bar and the kids' snack counter are kept apart.",
  },
  arena: {
    title: "Kids' gaming arena",
    text: 'All eight games in one fenced tent with a single staffed check-in. Little ones and older kids play in separate groups.',
  },
  grotto: {
    title: "Santa's grotto and tattoo nook",
    text: 'Meet Santa for a photo, then pick a festive face painting or a temporary tattoo.',
  },
  market: {
    title: 'Sponsor showroom and gift market',
    text: 'Sponsor booths along the main walkway, and six to ten stalls of local makers: toys, clothing, jewellery, crafts, and yoghurt and ice cream.',
  },
};

export function setupZones() {
  const tabs = [...document.querySelectorAll('.zones__list [role="tab"]')];
  const panel = document.getElementById('zone-panel');
  const shapes = [...document.querySelectorAll('.pin[data-zone]')];
  if (!tabs.length) return;

  function select(id, focus = false) {
    tabs.forEach((t) => {
      const on = t.dataset.zone === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) {
        if (focus) t.focus();
        panel.setAttribute('aria-labelledby', t.id);
      }
    });
    shapes.forEach((s) => s.classList.toggle('is-active', s.dataset.zone === id));
    const z = ZONES[id];
    panel.innerHTML = `<h3>${z.title}</h3><p>${z.text}</p>`;
  }

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t.dataset.zone));
    t.addEventListener('keydown', (e) => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) {
        e.preventDefault();
        select(tabs[(i + d + tabs.length) % tabs.length].dataset.zone, true);
      }
    });
  });
  shapes.forEach((s) => s.addEventListener('click', () => select(s.dataset.zone)));
  select('entrance');
}
