// All apps on the index pages. To add one, add a line to the right group.
// icon: file name in /icons. color: card color on the kids page, glow color on the grown-ups page.
window.APPS = {
  kids: [
    { name: '溪溪和 Pika 的奇妙探险', en: 'Riley &amp; Pika’s Adventures', desc: '选一座小岛，听故事、找线索', url: 'https://machuiwen.github.io/riley-pika/', icon: 'riley-pika.svg', color: '#139aba' },
    { name: '你演我猜', en: 'Charades', desc: '看图演一演，大家来猜', url: 'https://machuiwen.github.io/charades/', icon: 'charades.svg', color: '#4fa8f0' },
    { name: '跳跳数数', en: 'Skip Count', desc: '2、4、6、8，跳着数', url: 'https://machuiwen.github.io/skip-count/', icon: 'skip-count.svg', color: '#3cc4a0' },
    { name: '三子棋', en: 'Three in a Row', desc: '三个连成一条线就赢', url: 'https://machuiwen.github.io/three-in-a-row/', icon: 'three-in-a-row.svg', color: '#ff7b6b' },
    { name: '彩虹牌', en: 'Rainbow Cards', desc: '同颜色、同数字，就能出牌', url: 'https://machuiwen.github.io/rainbow-cards/', icon: 'rainbow-cards.svg', color: '#f2a03d' },
    { name: '面试练习', en: 'BASIS Practice', desc: '每天玩 10 分钟，练习说英语', url: 'https://machuiwen.github.io/skip-count/basis-interview-practice.html', icon: 'basis.svg', color: '#8a6cf5' },
  ],
  grownups: [
    { name: '卡牌尖塔', en: 'Card Spire', desc: '卡牌构筑肉鸽，一层层往上爬。', url: 'https://machuiwen.github.io/card-spire/', icon: 'card-spire.svg', color: '#e8b04a' },
    { name: '霓虹赛车', en: 'Neon Racer', desc: '夕阳下的霓虹赛道，和三辆电脑车比赛。', url: 'https://machuiwen.github.io/neon-racer/', icon: 'neon-racer.svg', color: '#ff2ea6' },
    { name: '机器人大作战', en: 'Robo Strike', desc: '卡通第一人称射击，把一波波机器人打成零件。', url: 'https://machuiwen.github.io/robo-strike/', icon: 'robo-strike.svg', color: '#5ec8ff' },
    { name: '霓虹虫巢幸存者', en: 'Neon Hive Survivors', desc: '只管走位，武器自动开火。撑过 15 分钟，打败最终 Boss。', url: 'https://machuiwen.github.io/swarm-survivor/', icon: 'swarm-survivor.svg', color: '#38f6ff' },
  ],
};

window.renderApps = function (group, listId) {
  var list = document.getElementById(listId);
  window.APPS[group].forEach(function (app, i) {
    var a = document.createElement('a');
    a.className = 'card';
    a.href = app.url;
    a.style.setProperty('--c', app.color);
    a.style.setProperty('--i', i);
    a.innerHTML =
      '<img class="icon" src="/icons/' + app.icon + '" alt="" width="128" height="128">' +
      '<span class="text">' +
        '<span class="name">' + app.name + '</span>' +
        '<span class="en">' + app.en + '</span>' +
        '<span class="desc">' + app.desc + '</span>' +
      '</span>';
    list.appendChild(a);
  });
};
