// v3 场景摆拍：拉近敌人，检查模型与光照
(function () {
  const L = window.LD;
  L.startGame();
  // 清掉自然刷的
  for (let i = L.enemies.length - 1; i >= 0; i--) { L.enemyRoot && L.enemyRoot.remove(L.enemies[i].mesh); }
  L.enemies.length = 0;
  L.world.toSpawn.length = 0;

  const P = L.player;
  P.pos.set(0, 1.72, 6.5);
  P.yaw = Math.PI;      // 朝 +z
  P.pitch = -0.05;

  L.spawnEnemy('grunt', new THREE.Vector3(-2.2, 0, 11.0));
  L.spawnEnemy('drone', new THREE.Vector3(2.6, 2.6, 12.5));
  L.spawnEnemy('heavy', new THREE.Vector3(-0.4, 0, 15.5));
  L.spawnEnemy('grunt', new THREE.Vector3(3.4, 0, 9.0));

  L.world.wave = 4; L.world.score = 2860; L.world.kills = 23;
  L.world.feed.unshift({ text: '击杀 感染者  +100', kill: true, t: 3 });
  L.world.feed.unshift({ text: '第 4 波 来袭', kill: false, t: 2.5 });
  L.player.hp = 74;
  L.state.muzzleT = 1;

  for (let i = 0; i < 6; i++) { L.updatePlayer(1 / 60); L.updateEnemies(1 / 60); }
  window.__v3 = { enemies: L.enemies.length, cam: L.camera.position.toArray().map(function (v) { return +v.toFixed(2); }) };
})();
