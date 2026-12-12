// 战斗画面截图场景：三种敌人 + 枪口火光 + 拾取物
(function () {
  const P = LD.player, W = LD.world;
  LD.startGame();
  W.enemies.length = 0; W.toSpawn.length = 0; W.projs.length = 0; W.feed.length = 0;
  P.x = 10.0; P.y = 17.5; P.dir = -Math.PI / 2; P.pitch = 0;
  W.wave = 4; W.score = 2860; W.kills = 23;
  LD.spawnEnemy('grunt', 9.6, 14.2);
  LD.spawnEnemy('shooter', 11.8, 12.6);
  LD.spawnEnemy('tank', 9.4, 11.0);
  LD.spawnEnemy('grunt', 10.6, 10.0);
  W.enemies[3].dead = true; W.enemies[3].deathT = 1.5;
  W.pickups.push({ x: 12.0, y: 15.4, type: 'health', bob: 0, life: 20 });
  W.pickups.push({ x: 8.6, y: 13.6, type: 'ammo', bob: 1, life: 20 });
  W.projs.push({ x: 11.0, y: 13.0, vx: 0, vy: 0, dmg: 10, life: 3, r: 0.16 });
  P.weapon = 1; P.hp = 74; P.recoil = 0.9;
  for (let i = 0; i < 4; i++) { LD.updatePlayer(1 / 60); LD.updateWorld(1 / 60); }
  W.feed.unshift({ text: '击杀 感染者  +100', t: 3 });
  W.feed.unshift({ text: '第 4 波 来袭', t: 2.4 });
  // 锁住枪口火光，让截图能拍到
  window.__flashTimer = setInterval(function () {
    LD.state.muzzle = 1;
    LD.player.recoil = 0.9;
  }, 16);
})();
