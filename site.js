const worlds = {
  farm: { title: '小小农场', character: '🥬', action: '浇水', effect: '💧' },
  balloon: { title: '气球派对', character: '🎈', action: '打气', effect: '✦' },
  sky: { title: '闪耀星空', character: '⭐', action: '擦亮', effect: '✧' },
};
const scene = document.querySelector('#scene');
const plots = [...scene.querySelectorAll('.plot')];
const switches = [...document.querySelectorAll('.scene-controls button')];

function showWorld(key) {
  const world = worlds[key];
  scene.dataset.world = key;
  document.querySelector('#scene-title').textContent = world.title;
  for (const button of switches) button.setAttribute('aria-pressed', String(button.dataset.world === key));
  for (const plot of plots) {
    plot.querySelector('.sprite').textContent = world.character;
    plot.setAttribute('aria-label', plot.querySelector('.tag').textContent + ' 分，' + world.action + '加 1 分');
  }
}

for (const button of switches) button.addEventListener('click', () => showWorld(button.dataset.world));
for (const plot of plots) {
  plot.addEventListener('click', () => {
    const score = Number(plot.dataset.points) + 1;
    plot.dataset.points = score;
    plot.querySelector('b').textContent = score;
    const world = worlds[scene.dataset.world];
    const effect = document.createElement('span');
    effect.className = 'gain';
    effect.setAttribute('aria-hidden', 'true');
    effect.textContent = world.effect + ' +1';
    plot.querySelector('.gain')?.remove();
    plot.append(effect);
    setTimeout(() => effect.remove(), 900);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      plot.querySelector('.sprite').animate([{transform:'scale(1)'},{transform:'scale(1.25) translateY(-6px)'},{transform:'scale(1)'}], {duration:430});
    }
    showWorld(scene.dataset.world);
    document.querySelector('#preview-status').textContent = world.action + '成功，' + plot.querySelector('.tag').textContent + ' 分';
  });
}
showWorld('farm');
