// LOCKDOWN 07 战斗与渲染验证（第四版：四个武器/近距离/寻路全覆盖）
(function () {
  const log = [];
  const P = LD.player, W = LD.world;
  window.__errs.length = 0;

  function shootOnce() {
    LD.state.reloadT = 0;
    LD.state.fireCd = 0;
    LD.fire();
    LD.updatePlayer(1 / 60);
  }

  LD.startGame();
  W.enemies.length = 0; W.toSpawn.length = 0;
  P.x = 12.5; P.y = 16.5; P.dir = -Math.PI / 2;

  LD.spawnEnemy('grunt', 12.5, 14.5);
  LD.spawnEnemy('grunt', 12.0, 13.2);
  LD.spawnEnemy('shooter', 12.5, 12.0);
  log.push('生成 ' + W.enemies.length + ' 只');

  const g1 = W.enemies[0];
  LD.aimAt(g1);
  const hp0 = g1.hp;
  LD.WEAPONS[0].mag = 12;
  shootOnce();
  log.push('手枪1发: ' + hp0.toFixed(0) + ' -> ' + g1.hp.toFixed(0));

  let n = 0;
  while (!g1.dead && n++ < 20) { LD.WEAPONS[0].mag = 12; shootOnce(); }
  log.push('手枪击杀: dead=' + g1.dead + ' kills=' + W.kills);

  const g2 = W.enemies[1];
  LD.aimAt(g2);
  LD.player.weapon = 1;
  const h2 = g2.hp;
  LD.WEAPONS[1].mag = 6;
  LD.state.reloadT = 0; LD.state.fireCd = 0;
  LD.fire();
  for (let i = 0; i < 3; i++) LD.updatePlayer(1 / 60);
  log.push('霰弹枪1发: ' + h2.toFixed(0) + ' -> ' + g2.hp.toFixed(0));

  LD.player.weapon = 2;
  const g3 = W.enemies[2];
  LD.aimAt(g3);
  const h3 = g3.hp;
  for (let i = 0; i < 3; i++) {
    LD.WEAPONS[2].mag = 30; LD.state.reloadT = 0; LD.state.fireCd = 0;
    LD.aimAt(g3); LD.fire();
    LD.updatePlayer(1 / 60);
  }
  log.push('冲锋枪3发: ' + h3.toFixed(0) + ' -> ' + g3.hp.toFixed(0));

  // AI 寻路 + 贴脸攻击
  W.enemies.length = 0;
  LD.player.weapon = 0;
  P.x = 12.5; P.y = 16.5; P.hp = 100;
  LD.spawnEnemy('grunt', 5.5, 5.5);
  const e = W.enemies[0];
  const d0 = Math.hypot(e.x - P.x, e.y - P.y);
  let t = 0;
  while (t < 1200 && Math.hypot(e.x - P.x, e.y - P.y) > 0.9) { LD.updateWorld(1 / 60); t++; }
  log.push('AI 追到贴脸: ' + d0.toFixed(1) + ' -> ' + Math.hypot(e.x - P.x, e.y - P.y).toFixed(2) + ' 用时 ' + (t / 60).toFixed(1) + 's');

  const hpA = P.hp;
  for (let i = 0; i < 180; i++) LD.updateWorld(1 / 60);
  log.push('近战伤害: ' + hpA.toFixed(0) + ' -> ' + P.hp.toFixed(0));

  // 远程怪射击
  W.enemies.length = 0; W.projs.length = 0;
  LD.spawnEnemy('shooter', 12.5, 12.0);
  for (let i = 0; i < 240; i++) LD.updateWorld(1 / 60);
  log.push('远程怪: 子弹数=' + W.projs.length + ' 玩家血=' + P.hp.toFixed(0));

  // 波次推进
  W.enemies.length = 0; W.toSpawn.length = 0;
  const w0 = W.wave;
  for (let i = 0; i < 600; i++) { LD.updatePlayer(1 / 60); LD.updateWorld(1 / 60); }
  log.push('波次: ' + w0 + ' -> ' + W.wave + ' 场上敌人=' + W.enemies.length + ' 待刷=' + W.toSpawn.length);

  log.push('errs=' + JSON.stringify(window.__errs));
  window.__fps = log;
})();
