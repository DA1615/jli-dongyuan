window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
// ===== library =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
(function () {

  window.__ROOM_BUILDERS.library = function (g, api, ctx) {
    const W = ctx.w, D = ctx.d, H = ctx.h;
    const wood = '#8b6848', woodDark = '#5d4532', woodLight = '#c5a57c';
    const green = '#476b5b', brass = '#b89a58', cream = '#f3ead5';
    const bookColors = ['#7d4943', '#526b78', '#697c58', '#a07b50', '#80647a', '#4d5d54', '#b09a79'];

    // 北墙文化背景与发光馆名
    api.box(g, 0, 2.45, -D / 2 + 0.06, 10.8, 4.1, 0.1, '#d9ceb8');
    api.box(g, 0, 4.48, -D / 2 + 0.12, 10.9, 0.12, 0.12, woodDark);
    api.box(g, 0, 0.43, -D / 2 + 0.12, 10.9, 0.1, 0.12, woodDark);
    api.box(g, 0, 3.82, -D / 2 + 0.14, 4.9, 0.86, 0.08, '#304f45');
    api.label(g, '知行阁', 0, 3.83, -D / 2 + 0.2, 3.8, 0.68, '#fff1c9', '', 0);
    api.label(g, '大学图书馆 · 借阅大厅', 0, 3.28, -D / 2 + 0.19, 4.4, 0.3, woodDark, '', 0);

    // 借阅服务总台
    api.box(g, 0, 0.48, -D / 2 + 1.1, 7.8, 0.96, 0.95, wood);
    api.box(g, 0, 0.5, -D / 2 + 0.61, 7.3, 0.72, 0.04, woodLight);
    for (let x = -3.2; x <= 3.2; x += 1.6) {
      api.box(g, x, 0.5, -D / 2 + 0.58, 0.08, 0.72, 0.05, woodDark);
    }
    api.box(g, 0, 0.99, -D / 2 + 1.1, 8.05, 0.07, 1.12, woodDark);
    api.solid(-4.05, -D / 2 + 0.5, 4.05, -D / 2 + 1.7);

    // 总台电脑、还书设备与资料
    for (const x of [-2.5, 0, 2.5]) {
      api.box(g, x, 1.06, -D / 2 + 1.1, 0.42, 0.04, 0.28, '#393d3c');
      api.box(g, x, 1.25, -D / 2 + 1.18, 0.48, 0.34, 0.04, '#303b3e');
      api.box(g, x, 1.25, -D / 2 + 1.15, 0.4, 0.27, 0.01, '#9bb6b3');
      api.box(g, x + 0.42, 1.07, -D / 2 + 0.88, 0.3, 0.08, 0.22, '#e7e1d2');
    }
    api.label(g, '借还书服务台', -2.55, 0.55, -D / 2 + 0.55, 1.7, 0.3, cream, woodDark, 0);
    api.label(g, '志存高远  责任为先', 3.3, 2.35, -D / 2 + 0.2, 4.1, 0.42, green, '', 0);

    // 墙面装饰方格与校风文字
    for (const x of [-4.35, 4.35]) {
      api.box(g, x, 2.2, -D / 2 + 0.13, 1.15, 2.25, 0.05, '#eee6d5');
      api.box(g, x, 2.2, -D / 2 + 0.17, 0.92, 2.0, 0.03, green);
    }
    api.label(g, '严谨', -4.35, 2.2, -D / 2 + 0.21, 0.7, 0.8, cream, '', 0);
    api.label(g, '求实', 4.35, 2.2, -D / 2 + 0.21, 0.7, 0.8, cream, '', 0);

    // 双面书架：侧板、顶底、隔板与多排书脊
    function shelfUnit(x, z, index) {
      const w = 1.05, d = 2.75, h = 2.12, base = 0.08;
      api.box(g, x, 0.04, z, w + 0.08, 0.08, d + 0.08, woodDark);
      for (const dx of [-w / 2, w / 2]) api.box(g, x + dx, h / 2 + base, z, 0.055, h, d, woodDark);
      api.box(g, x, h + base, z, w + 0.12, 0.07, d + 0.08, woodDark);
      api.box(g, x, h / 2 + base, z, 0.025, h - 0.08, d, '#765b42');
      const levels = [0.12, 0.5, 0.88, 1.26, 1.64];
      levels.forEach((ly, li) => {
        api.box(g, x, ly, z, w, 0.035, d, wood);
        for (let side = -1; side <= 1; side += 2) {
          let bz = z - d / 2 + 0.12;
          let bi = 0;
          while (bz < z + d / 2 - 0.16) {
            const bw = 0.055 + ((bi * 7 + li * 3 + index) % 4) * 0.012;
            const bh = 0.25 + ((bi * 5 + li + index) % 5) * 0.018;
            if ((bi + li * 3 + index) % 11 !== 0) {
              api.box(g, x + side * 0.24, ly + 0.02 + bh / 2, bz, 0.43, bh, bw,
                bookColors[(bi + li * 2 + index + (side > 0 ? 3 : 0)) % bookColors.length]);
            }
            bz += bw + 0.012;
            bi++;
          }
        }
      });
      api.solid(x - w / 2 - 0.05, z - d / 2 - 0.05, x + w / 2 + 0.05, z + d / 2 + 0.05);
    }

    [-6.4, 6.4].forEach((x, sideIndex) => {
      [-2.1, 1.05, 4.2].forEach((z, i) => shelfUnit(x, z, i + sideIndex * 4));
    });

    // 中部靠后四张阅览桌、台灯与椅子
    function readingTable(x, z, flip) {
      const topY = 0.76;
      api.box(g, x, topY - 0.03, z, 2.25, 0.06, 1.05, woodLight);
      api.box(g, x, 0.69, z, 2.05, 0.1, 0.88, wood);
      for (const dx of [-1.0, 1.0]) for (const dz of [-0.42, 0.42]) {
        api.box(g, x + dx, 0.35, z + dz, 0.065, 0.7, 0.065, woodDark);
      }
      for (const dz of [-0.34, 0.34]) {
        const lx = x + dz;
        api.cyl(g, lx, 0.8, z, 0.11, 0.13, 0.035, brass, { seg: 12 });
        api.cyl(g, lx, 1.04, z, 0.018, 0.018, 0.45, brass, { seg: 8 });
        api.cyl(g, lx, 1.29, z, 0.14, 0.23, 0.18, '#496c5c', {
          seg: 16, emissive: '#ffe6a8', emissiveIntensity: 0.38
        });
      }
      for (const side of [-1, 1]) {
        const cz = z + side * 0.82;
        api.box(g, x, 0.45, cz, 0.48, 0.05, 0.46, green);
        api.box(g, x, 0.74, cz + side * 0.2, 0.48, 0.53, 0.05, green);
        for (const dx of [-0.2, 0.2]) for (const dz of [-0.19, 0.19]) {
          api.box(g, x + dx, 0.22, cz + dz, 0.04, 0.44, 0.04, woodDark);
        }
      }
      // 桌面翻开的书
      api.box(g, x - 0.65, 0.79, z + 0.12, 0.34, 0.035, 0.25, '#eee8da', { ry: 0.15 });
      api.solid(x - 1.16, z - 1.1, x + 1.16, z + 1.1);
    }

    [-2.25, 2.25].forEach(x => {
      [-4.75, -2.55].forEach(z => readingTable(x, z, 1));
    });

    // 东西墙高窗造型
    for (const side of [-1, 1]) {
      const x = side * (W / 2 - 0.055);
      for (const z of [-5.3, -1.2, 2.9]) {
        api.box(g, x, 3.55, z, 0.08, 1.7, 2.55, '#ede6d7');
        api.box(g, x - side * 0.025, 3.55, z, 0.035, 1.48, 2.32, '#bfd5d6');
        for (const dz of [-1.16, 0, 1.16]) api.box(g, x - side * 0.05, 3.55, z + dz, 0.05, 1.52, 0.055, '#f5f0e6');
        for (const yy of [2.84, 3.55, 4.26]) api.box(g, x - side * 0.05, yy, z, 0.05, 0.055, 2.4, '#f5f0e6');
        api.box(g, x - side * 0.08, 2.68, z, 0.2, 0.08, 2.7, '#d8ccb7');
      }
      const ry = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      api.label(g, '志存高远  责任为先', side * (W / 2 - 0.13), 1.92, -1.2, 4.8, 0.45, green, '#eee6d5', ry);
    }

    api.light(0, H - 0.7, -4.5, '#fff2d5', 10, 14);
    api.light(-5, H - 0.8, 1, '#fff5df', 8, 13);
    api.light(5, H - 0.8, 1, '#fff5df', 8, 13);
    api.light(0, 3.6, -D / 2 + 1.4, '#ffe5b0', 6, 9);
  };

})();


// ===== class =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
(function () {

  window.__ROOM_BUILDERS.class = function (g, api, ctx) {
    const W = ctx.w, D = ctx.d, H = ctx.h;
    const wallZ = -D / 2 + 0.08;

    // 讲台地台
    api.box(g, 0, 0.07, -D / 2 + 1.45, 7.2, 0.14, 2.3, '#b9a98f');
    api.solid(-3.6, -D / 2 + 0.2, 3.6, -D / 2 + 2.6);

    // 墨绿黑板、木框与粉笔槽
    api.box(g, 0, 2.05, wallZ, 6.9, 1.85, 0.08, '#284f43');
    api.box(g, 0, 3.0, wallZ + 0.03, 7.1, 0.08, 0.12, '#8b6846');
    api.box(g, 0, 1.1, wallZ + 0.03, 7.1, 0.08, 0.12, '#8b6846');
    api.box(g, -3.51, 2.05, wallZ + 0.03, 0.08, 1.85, 0.12, '#8b6846');
    api.box(g, 3.51, 2.05, wallZ + 0.03, 0.08, 1.85, 0.12, '#8b6846');
    api.box(g, 0, 1.04, wallZ + 0.11, 6.8, 0.04, 0.22, '#c5b89f');
    for (let i = 0; i < 5; i++) {
      api.cyl(g, -2.4 + i * 1.2, 1.09, wallZ + 0.15, 0.012, 0.012, 0.1, i % 2 ? '#e8d29a' : '#eeeeea', { rz: Math.PI / 2, seg: 8 });
    }
    api.label(g, '高等数学  ·  材料力学', 0, 2.48, wallZ + 0.06, 4.8, 0.42, '#f2f0df', '');
    api.label(g, '好好学习  ·  天天向上', 0, 3.32, wallZ + 0.07, 3.5, 0.3, '#8d3832', '#f2ead8');

    // 讲台桌与多媒体讲台柜
    api.box(g, 0, 0.84, -D / 2 + 1.55, 2.25, 0.1, 0.85, '#9b744e');
    api.box(g, -0.92, 0.49, -D / 2 + 1.55, 0.1, 0.7, 0.72, '#805e3f');
    api.box(g, 0.92, 0.49, -D / 2 + 1.55, 0.1, 0.7, 0.72, '#805e3f');
    api.box(g, 0, 0.49, -D / 2 + 1.86, 1.8, 0.7, 0.06, '#9b744e');
    api.box(g, -2.25, 0.68, -D / 2 + 1.35, 1.05, 1.12, 0.72, '#9b968b');
    api.box(g, -2.25, 1.25, -D / 2 + 1.35, 1.12, 0.08, 0.78, '#d1cbbd', { rx: -0.12 });
    api.box(g, -2.25, 0.72, -D / 2 + 1.73, 0.78, 0.65, 0.025, '#77736b');
    api.box(g, -2.25, 1.44, -D / 2 + 1.3, 0.42, 0.3, 0.04, '#292d30', { rx: -0.25 });
    api.box(g, -2.25, 1.29, -D / 2 + 1.35, 0.14, 0.04, 0.16, '#44484b');
    api.label(g, '多媒体讲台', -2.25, 0.73, -D / 2 + 1.75, 0.65, 0.18, '#eee9dc', '#55534e');

    // 投影幕布与吊架投影仪
    api.box(g, 3.7, 2.47, wallZ + 0.09, 0.07, 2.3, 0.07, '#777b7d');
    api.box(g, 2.9, 3.12, -D / 2 + 1.2, 2.25, 1.35, 0.04, '#f4f2ea');
    api.box(g, 2.9, 3.82, -D / 2 + 1.2, 2.4, 0.09, 0.11, '#d5d3cc');
    api.box(g, 2.9, 2.43, -D / 2 + 1.2, 2.35, 0.06, 0.08, '#bdbab2');
    api.box(g, 0, H - 0.75, -D / 2 + 2.7, 0.06, 1.15, 0.06, '#777b7d');
    api.box(g, 0, H - 1.34, -D / 2 + 2.7, 0.62, 0.22, 0.45, '#e6e4dc');
    api.cyl(g, 0.24, H - 1.34, -D / 2 + 2.46, 0.07, 0.07, 0.04, '#34383b', { rx: Math.PI / 2 });

    // 课桌椅阵列，中央纵向走道
    const cols = [-3.55, -2.15, 2.15, 3.55];
    const rows = [-2.75, -0.85, 1.05, 2.95];
    const bookColors = ['#8b4f43', '#4f6f78', '#77845a', '#a38657'];
    rows.forEach((z, r) => {
      cols.forEach((x, c) => {
        api.box(g, x, 0.725, z, 1.2, 0.05, 0.6, '#b89163');
        api.box(g, x, 0.65, z + 0.27, 1.08, 0.09, 0.04, '#876a4b');
        for (const sx of [-0.51, 0.51]) {
          for (const sz of [-0.23, 0.23]) {
            api.box(g, x + sx, 0.35, z + sz, 0.045, 0.7, 0.045, '#4d5355');
          }
        }
        // 座椅在桌后
        const cz = z + 0.56;
        api.box(g, x, 0.45, cz, 0.5, 0.05, 0.46, '#6e7d7c');
        api.box(g, x, 0.73, cz + 0.21, 0.5, 0.5, 0.05, '#6e7d7c');
        for (const sx of [-0.21, 0.21]) {
          for (const sz of [-0.18, 0.18]) {
            api.box(g, x + sx, 0.22, cz + sz, 0.035, 0.44, 0.035, '#454b4d');
          }
        }
        // 桌面书本和笔
        api.box(g, x - 0.22, 0.772, z - 0.03, 0.32, 0.045, 0.23, bookColors[(r + c) % 4], { ry: (c % 2 - 0.5) * 0.12 });
        if ((r + c) % 2 === 0) {
          api.box(g, x + 0.2, 0.765, z - 0.05, 0.28, 0.03, 0.21, '#eee8d8');
          api.cyl(g, x + 0.3, 0.785, z + 0.1, 0.008, 0.008, 0.17, '#375b78', { rz: Math.PI / 2, seg: 8 });
        }
        api.solid(x - 0.62, z - 0.32, x + 0.62, cz + 0.28);
      });
    });

    // 侧墙窗框造型
    for (const side of [-1, 1]) {
      const wx = side * (W / 2 - 0.08);
      for (const z of [-2.7, 0.35, 3.4]) {
        api.box(g, wx, 2.15, z, 0.08, 1.55, 2.05, '#d6e4e5');
        api.box(g, wx, 2.94, z, 0.12, 0.08, 2.2, '#f1eee6');
        api.box(g, wx, 1.36, z, 0.12, 0.08, 2.2, '#f1eee6');
        for (const dz of [-1.06, 0, 1.06]) api.box(g, wx, 2.15, z + dz, 0.12, 1.6, 0.07, '#f1eee6');
        api.box(g, side * (W / 2 - 0.16), 1.31, z, 0.24, 0.06, 2.25, '#c8bca8');
      }
    }

    // 后墙文化报与光荣榜，避开门口通道
    for (const x of [-4.15, 4.15]) {
      api.box(g, x, 2.05, D / 2 - 0.09, 2.65, 1.55, 0.07, '#8c6d4d');
      api.box(g, x, 2.05, D / 2 - 0.14, 2.48, 1.38, 0.04, x < 0 ? '#e7dcc5' : '#dce5dc');
    }
    api.label(g, '班级文化墙 · 志存高远 责任为先', -4.15, 2.38, D / 2 - 0.17, 2.2, 0.32, '#8d3832', '', Math.PI);
    api.label(g, '学风建设  严谨求实  勤学笃行', -4.15, 1.82, D / 2 - 0.17, 2.1, 0.25, '#555f58', '', Math.PI);
    api.label(g, '光荣榜 · 优秀学子风采', 4.15, 2.38, D / 2 - 0.17, 2.1, 0.3, '#8d3832', '', Math.PI);
    for (let i = 0; i < 3; i++) {
      api.box(g, 3.45 + i * 0.7, 1.78, D / 2 - 0.17, 0.48, 0.58, 0.02, '#f3eee3');
      api.box(g, 3.45 + i * 0.7, 1.89, D / 2 - 0.185, 0.24, 0.24, 0.015, '#879a9d');
    }
    // 侧墙小幅励志标语
    api.label(g, '博学  审问  慎思  明辨  笃行', -W / 2 + 0.15, 3.33, 0.35, 3.5, 0.28, '#7d3530', '#f0eadb', Math.PI / 2);

    api.light(-2.8, H - 0.55, -2.4, '#fff3dc', 7, 12);
    api.light(2.8, H - 0.55, -2.4, '#fff3dc', 7, 12);
    api.light(-2.8, H - 0.55, 2.5, '#fff3dc', 6, 11);
    api.light(2.8, H - 0.55, 2.5, '#fff3dc', 6, 11);
  };
})();


// ===== canteen =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
(function () {

  window.__ROOM_BUILDERS.canteen = function (g, api, ctx) {
    const W = ctx.w, D = ctx.d, H = ctx.h;
    const wallZ = -D / 2;
    const steel = '#a8b0b4', darkSteel = '#626c72', cream = '#f3efe4';
    const wood = '#b98b5e', woodDark = '#8b633f', chair = '#a9573f';
    const green = '#6f8c78', red = '#9c4f43';

    // 打餐区背景墙、地柜与连续不锈钢台面
    api.box(g, 0, 1.65, wallZ + 0.08, 15.8, 2.7, 0.12, '#dce3df');
    api.box(g, 0, 0.46, wallZ + 0.53, 15.5, 0.92, 0.9, '#c7cece');
    api.box(g, 0, 0.94, wallZ + 0.53, 15.7, 0.07, 0.98, steel);
    api.box(g, 0, 2.88, wallZ + 0.5, 15.8, 0.16, 0.85, red);
    api.label(g, '思源阁 · 学生第一食堂', 0, 2.89, wallZ + 0.94, 5.8, 0.42, '#fff6df', '#8f463d', 0);

    const menus = ['小炒鱼套餐 12元', '赣南烫皮 8元', '番茄炒蛋饭 10元', '瓦罐汤 6元', '自选两荤一素 12元'];
    const foods = ['#b9633c', '#d6b464', '#d97c52', '#8b6d42', '#799252'];
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 3.0;
      // 窗口竖框、上方灯箱与玻璃隔断
      api.box(g, x - 1.38, 1.91, wallZ + 0.98, 0.06, 1.8, 0.06, darkSteel);
      api.box(g, x + 1.38, 1.91, wallZ + 0.98, 0.06, 1.8, 0.06, darkSteel);
      api.box(g, x, 2.68, wallZ + 0.96, 2.78, 0.06, 0.08, darkSteel);
      api.box(g, x, 1.88, wallZ + 0.96, 2.7, 1.5, 0.025, '#cfe3e2', { opacity: 0.25 });
      api.label(g, menus[i], x, 2.48, wallZ + 1.03, 2.55, 0.38, '#7b3328', '#fff0c8', 0);

      // 保温菜盆、菜色块与打餐勺
      for (let j = 0; j < 3; j++) {
        const px = x - 0.78 + j * 0.78;
        api.box(g, px, 1.005, wallZ + 0.55, 0.66, 0.11, 0.5, darkSteel);
        api.box(g, px, 1.07, wallZ + 0.55, 0.56, 0.06, 0.4, foods[(i + j) % foods.length]);
        api.cyl(g, px + 0.19, 1.15, wallZ + 0.43, 0.025, 0.025, 0.25, steel, { rx: 0.7 });
      }
      // 窗口下柜门拉手
      for (let j = -1; j <= 1; j += 2) {
        api.box(g, x + j * 0.58, 0.55, wallZ + 0.99, 0.24, 0.025, 0.025, darkSteel);
      }
    }
    api.solid(-7.9, wallZ, 7.9, wallZ + 1.2);

    // 餐桌椅：桌面、四腿、四把带靠背椅子
    function tableSet(x, z) {
      api.box(g, x, 0.735, z, 1.35, 0.06, 0.9, cream);
      api.box(g, x, 0.69, z, 1.39, 0.03, 0.94, steel);
      for (const sx of [-0.57, 0.57]) {
        for (const sz of [-0.34, 0.34]) {
          api.cyl(g, x + sx, 0.35, z + sz, 0.025, 0.025, 0.69, darkSteel);
        }
      }
      // 桌面筷筒与纸巾盒
      api.cyl(g, x, 0.83, z, 0.065, 0.06, 0.13, green);
      api.box(g, x + 0.25, 0.81, z, 0.22, 0.11, 0.12, '#ffffff');

      const chairs = [
        [x, z - 0.72, 0], [x, z + 0.72, Math.PI],
        [x - 0.98, z, Math.PI / 2], [x + 0.98, z, -Math.PI / 2]
      ];
      for (const [cx, cz, ry] of chairs) {
        // 椅子在局部构造后通过各部件旋转坐标实现朝向
        const c = Math.cos(ry), s = Math.sin(ry);
        const part = (lx, ly, lz, w, h, d, color) => {
          api.box(g, cx + lx * c + lz * s, ly, cz - lx * s + lz * c, w, h, d, color, { ry });
        };
        part(0, 0.43, 0, 0.42, 0.055, 0.42, chair);
        part(0, 0.7, -0.19, 0.42, 0.46, 0.045, chair);
        for (const lx of [-0.17, 0.17]) {
          for (const lz of [-0.17, 0.17]) part(lx, 0.21, lz, 0.03, 0.42, 0.03, darkSteel);
        }
      }
      api.solid(x - 1.2, z - 0.96, x + 1.2, z + 0.96);
    }

    const rows = [-1.9, 0.65, 3.2];
    for (let r = 0; r < rows.length; r++) {
      for (const x of [-6.4, -2.2, 2.2, 6.4]) {
        if (r === 2 && Math.abs(x) < 3) continue;
        tableSet(x, rows[r]);
      }
    }

    // 西侧饮料柜与取餐具柜
    const sideX = -W / 2 + 0.58;
    api.box(g, sideX, 1.1, -1.2, 0.86, 2.2, 2.5, '#e8ecea');
    api.box(g, sideX + 0.43, 1.22, -1.2, 0.035, 1.75, 2.25, '#b9d5dc', { opacity: 0.35 });
    for (let k = 0; k < 4; k++) {
      api.box(g, sideX + 0.35, 0.55 + k * 0.42, -1.2, 0.05, 0.035, 2.2, steel);
      for (let j = 0; j < 6; j++) {
        api.cyl(g, sideX + 0.32, 0.68 + k * 0.42, -2.1 + j * 0.36, 0.055, 0.055, 0.2, ['#b65d49', '#d2a64f', '#6c967b'][j % 3]);
      }
    }
    api.label(g, '饮品自取', sideX + 0.48, 2.35, -1.2, 1.5, 0.32, '#ffffff', '#6f8c78', Math.PI / 2);
    api.solid(-W / 2, -2.5, sideX + 0.5, 0.1);

    api.box(g, sideX, 0.46, 1.65, 0.85, 0.92, 1.5, steel);
    for (let k = 0; k < 7; k++) {
      api.box(g, sideX + 0.05, 0.95 + k * 0.022, 1.35, 0.55, 0.018, 0.42, '#f4f1e9');
    }
    for (let k = 0; k < 5; k++) {
      api.cyl(g, sideX, 1.06, 1.95 + (k % 2) * 0.18 - 0.09, 0.035, 0.035, 0.2, '#e7e0ce');
    }

    // 东侧餐盘回收台：回收柜、分类窗口与残食桶
    const rx = W / 2 - 0.7, rz = 0.4;
    api.box(g, rx, 0.55, rz, 1.0, 1.1, 3.5, '#b8c2c4');
    api.box(g, rx, 1.12, rz, 1.12, 0.06, 3.62, steel);
    api.box(g, rx - 0.51, 1.52, rz, 0.08, 0.75, 3.45, darkSteel);
    for (let i = -1; i <= 1; i++) {
      api.box(g, rx - 0.56, 1.5, rz + i * 1.05, 0.03, 0.38, 0.82, '#4d585d');
    }
    api.label(g, '餐盘回收 · 分类投放', rx - 0.62, 2.15, rz, 2.7, 0.38, '#ffffff', '#6f8c78', -Math.PI / 2);
    for (let i = -1; i <= 1; i += 2) {
      api.cyl(g, rx - 0.1, 0.42, rz + i * 2.25, 0.27, 0.24, 0.84, i < 0 ? green : '#78898f');
      api.cyl(g, rx - 0.1, 0.86, rz + i * 2.25, 0.29, 0.29, 0.06, darkSteel);
    }
    api.solid(rx - 0.65, rz - 2.65, W / 2, rz + 2.65);

    // 标语与文明提示
    api.label(g, '谁知盘中餐  粒粒皆辛苦', -4.8, 3.45, wallZ + 0.12, 5.4, 0.45, '#8d4338', '#f5efe3', 0);
    api.label(g, '文明用餐  节约粮食', 5.6, 3.45, wallZ + 0.12, 4.4, 0.45, '#557462', '#f5efe3', 0);
    api.label(g, '校训：志存高远  责任为先', W / 2 - 0.1, 2.9, -3.6, 4.6, 0.42, '#8b4338', '#f7f1e5', -Math.PI / 2);

    api.light(-4, H - 0.6, -1, '#fff3dc', 7, 13);
    api.light(4, H - 0.6, 1, '#fff3dc', 7, 13);
    api.light(0, H - 0.8, -4.5, '#ffe6be', 6, 10);
  };

})();


// ===== dorm =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
(function () {

  window.__ROOM_BUILDERS.dorm = function (g, api, ctx) {
    const W = ctx.w, D = ctx.d, H = ctx.h;
    const palettes = [
      { sheet: '#dce8e6', quilt: '#7fa9a4', pillow: '#f5f2e9' },
      { sheet: '#e5e7f0', quilt: '#8c9bb8', pillow: '#f7f3ea' },
      { sheet: '#f0e8df', quilt: '#c39b8c', pillow: '#faf6ed' }
    ];
    let code = 0;
    const name = ctx.name || '宿舍';
    for (let i = 0; i < name.length; i++) code = (code + name.charCodeAt(i)) % 97;
    const pal = palettes[code % palettes.length];
    const wood = '#b68b60', darkWood = '#785a3f', metal = '#6c7378';
    const cream = '#eeeae1', wallBlue = '#d9e5e8';

    // 宿舍床位，床头床尾沿南北向，两组分别靠左右墙
    const bedZ = [-2.45, 0.15];
    for (const side of [-1, 1]) {
      for (const bz of bedZ) {
        const bx = side * 4.85;
        const innerX = side * 4.25;
        // 四柱床架
        for (const sx of [-0.48, 0.48]) {
          for (const sz of [-0.96, 0.96]) {
            api.box(g, bx + sx, 1.12, bz + sz, 0.065, 2.24, 0.065, metal);
          }
        }
        // 上床床板、护栏与床品
        api.box(g, bx, 1.78, bz, 1.02, 0.08, 2.0, darkWood);
        api.box(g, bx, 1.91, bz, 0.96, 0.18, 1.94, pal.sheet);
        api.box(g, bx, 2.025, bz + 0.2, 0.94, 0.07, 1.35, pal.quilt);
        api.box(g, bx, 2.05, bz - 0.68, 0.72, 0.12, 0.36, pal.pillow, { rx: 0.08 });
        api.box(g, innerX, 1.98, bz, 0.045, 0.34, 1.95, metal);
        for (const rz of [-0.8, -0.25, 0.3, 0.8]) {
          api.box(g, innerX, 1.96, bz + rz, 0.04, 0.3, 0.04, metal);
        }
        // 靠通道侧床梯
        for (const sz of [-0.18, 0.18]) {
          api.box(g, innerX + side * 0.05, 0.93, bz + 0.75 + sz, 0.045, 1.8, 0.045, metal);
        }
        for (let r = 0; r < 6; r++) {
          api.box(g, innerX + side * 0.05, 0.24 + r * 0.27, bz + 0.75, 0.055, 0.035, 0.36, metal);
        }
        // 下铺书桌、四腿与桌面挡板
        api.box(g, bx, 0.745, bz, 0.82, 0.05, 1.72, wood);
        for (const sx of [-0.35, 0.35]) {
          for (const sz of [-0.77, 0.77]) {
            api.box(g, bx + sx, 0.36, bz + sz, 0.05, 0.72, 0.05, darkWood);
          }
        }
        api.box(g, bx - side * 0.36, 0.55, bz, 0.04, 0.32, 1.62, wood);
        // 床上方书架格与书本
        api.box(g, bx + side * 0.18, 1.28, bz, 0.42, 0.035, 1.66, wood);
        api.box(g, bx + side * 0.18, 1.02, bz, 0.42, 0.035, 1.66, wood);
        api.box(g, bx + side * 0.18, 1.155, bz - 0.82, 0.42, 0.29, 0.035, wood);
        api.box(g, bx + side * 0.18, 1.155, bz + 0.82, 0.42, 0.29, 0.035, wood);
        const bookColors = ['#a97562', '#6f8c86', '#d0b477', '#7c87a4', '#b49b82'];
        for (let k = 0; k < 10; k++) {
          const bh = 0.16 + (k % 3) * 0.025;
          api.box(g, bx + side * 0.15, 1.295 + bh / 2, bz - 0.68 + k * 0.14, 0.25, bh, 0.09, bookColors[k % bookColors.length]);
        }
        // 键盘、鼠标、笔记本与台灯
        api.box(g, bx - side * 0.12, 0.782, bz - 0.12, 0.24, 0.025, 0.48, '#4c5358');
        api.box(g, bx - side * 0.18, 0.787, bz + 0.28, 0.08, 0.035, 0.12, '#e7e5de');
        api.box(g, bx, 0.784, bz + 0.57, 0.3, 0.025, 0.38, '#a6b5bd');
        api.cyl(g, bx - side * 0.1, 0.795, bz - 0.68, 0.09, 0.1, 0.04, metal, { seg: 16 });
        api.box(g, bx - side * 0.1, 1.04, bz - 0.68, 0.025, 0.46, 0.025, metal);
        api.cyl(g, bx - side * 0.13, 1.28, bz - 0.68, 0.06, 0.14, 0.16, '#efe3c2', { seg: 16, emissive: '#ffe2a4', emissiveIntensity: 0.45 });
        // 椅子，面向墙侧书桌
        const cx = bx - side * 0.72;
        api.box(g, cx, 0.45, bz, 0.46, 0.055, 0.48, '#718d91');
        api.box(g, cx - side * 0.22, 0.7, bz, 0.05, 0.48, 0.46, '#718d91');
        for (const sx of [-0.18, 0.18]) for (const sz of [-0.19, 0.19]) {
          api.box(g, cx + sx, 0.215, bz + sz, 0.035, 0.43, 0.035, metal);
        }
        api.solid(bx - 0.65, bz - 1.05, bx + 0.65, bz + 1.05);
      }
    }

    // 北墙四格衣柜，分设在西侧，给假阳台窗留位
    const wardrobeZ = -D / 2 + 0.36;
    const wx0 = -4.85, ww = 0.98;
    api.box(g, wx0 + ww * 2, 1.05, wardrobeZ - 0.28, ww * 4 + 0.08, 2.1, 0.04, darkWood);
    for (let i = 0; i < 4; i++) {
      const x = wx0 + ww * (i + 0.5);
      api.box(g, x, 1.05, wardrobeZ, ww - 0.02, 2.08, 0.62, '#c9b393');
      api.box(g, x + (i % 2 ? -0.33 : 0.33), 1.08, wardrobeZ + 0.325, 0.025, 0.25, 0.025, '#555b5e');
      api.box(g, x, 1.12, wardrobeZ + 0.318, 0.012, 1.95, 0.012, '#a99477');
    }
    api.box(g, wx0 + ww * 2, 2.12, wardrobeZ, ww * 4 + 0.08, 0.06, 0.66, darkWood);
    api.solid(wx0 - 0.05, -D / 2, wx0 + ww * 4 + 0.05, wardrobeZ + 0.4);

    // 假阳台推拉门：窗框、玻璃、阳台栏板及窗帘
    const bx = 2.55, bz = -D / 2 + 0.055;
    api.box(g, bx, 1.28, bz, 3.35, 2.3, 0.06, wallBlue);
    api.box(g, bx, 1.32, bz + 0.035, 3.02, 2.08, 0.03, '#9fc4cf', { opacity: 0.78 });
    for (const x of [bx - 1.6, bx, bx + 1.6]) api.box(g, x, 1.32, bz + 0.065, 0.075, 2.16, 0.06, '#f2f0e8');
    for (const y of [0.25, 2.38]) api.box(g, bx, y, bz + 0.065, 3.28, 0.075, 0.07, '#f2f0e8');
    api.box(g, bx, 0.83, bz + 0.11, 3.0, 0.05, 0.04, '#687a80');
    for (let x = bx - 1.4; x <= bx + 1.4; x += 0.35) api.box(g, x, 0.55, bz + 0.11, 0.025, 0.55, 0.025, '#687a80');
    api.box(g, bx - 1.78, 1.28, bz + 0.11, 0.36, 2.35, 0.12, '#b7c7b4');
    api.box(g, bx + 1.78, 1.28, bz + 0.11, 0.36, 2.35, 0.12, '#b7c7b4');
    api.cyl(g, bx, 2.5, bz + 0.13, 0.025, 0.025, 3.95, metal, { rz: Math.PI / 2 });

    // 饮水机与热水壶小角，位于北墙靠右
    const dx = 5.0, dz = -D / 2 + 0.38;
    api.box(g, dx, 0.52, dz, 0.48, 1.04, 0.46, '#eceee9');
    api.box(g, dx, 0.76, dz + 0.235, 0.34, 0.25, 0.02, '#667b83');
    api.cyl(g, dx, 1.24, dz, 0.16, 0.16, 0.42, '#b8dce5', { seg: 20, opacity: 0.82 });
    api.cyl(g, dx, 1.47, dz, 0.1, 0.13, 0.06, '#d7edf1', { seg: 16 });
    api.box(g, dx - 0.55, 0.43, dz, 0.45, 0.86, 0.45, wood);
    api.cyl(g, dx - 0.55, 0.96, dz, 0.12, 0.15, 0.2, '#d9d8cf', { seg: 16 });
    api.box(g, dx - 0.55, 1.08, dz, 0.2, 0.03, 0.2, '#656b6e');
    api.solid(4.1, -D / 2, W / 2, -D / 2 + 0.7);

    // 中央地毯、茶几与绿植点缀，保持门口禁放区完全通畅
    api.box(g, 0, 0.012, -1.15, 2.5, 0.024, 2.6, '#d9d2c3');
    api.cyl(g, -1.65, 0.25, -3.95, 0.2, 0.15, 0.5, '#b57b5c', { seg: 16 });
    api.ball(g, -1.65, 0.73, -3.95, 0.38, '#6f9570', { sy: 1.15 });

    api.label(g, '文明寝室 · 温馨之家', 0, 2.72, -D / 2 + 0.12, 3.0, 0.42, '#5d5042', '#f2eee5', 0);
    api.label(g, '志存高远  责任为先', 0, H - 0.42, -D / 2 + 0.12, 3.4, 0.34, '#f5f0e6', '#6e8c88', 0);

    api.light(-3.5, H - 0.55, -1.1, '#fff1d6', 7, 11);
    api.light(3.5, H - 0.55, -1.1, '#fff1d6', 7, 11);
    api.light(0, H - 0.7, 2.3, '#f4f7ff', 5, 10);
  };
})();


// ===== gym =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
(function () {

  window.__ROOM_BUILDERS.gym = function (g, api, ctx) {
    const W = ctx.w, D = ctx.d, H = ctx.h;
    const wood = '#cfa876', line = '#f7f2df', dark = '#324d5c';
    const red = '#b65245', blue = '#426b8a', seatGray = '#d6d4cc';

    // 浅色木地板与深色防滑场边
    api.box(g, 0, 0.008, 0, W - 0.4, 0.016, D - 0.4, wood);
    api.box(g, 0, 0.019, 0, 23.4, 0.008, 13.2, '#bc945f');

    // 球场边线、中线、禁区与罚球线
    const lineY = 0.027;
    api.box(g, 0, lineY, -6.5, 22, 0.008, 0.07, line);
    api.box(g, 0, lineY, 6.5, 22, 0.008, 0.07, line);
    api.box(g, -11, lineY, 0, 0.07, 0.008, 13, line);
    api.box(g, 11, lineY, 0, 0.07, 0.008, 13, line);
    api.box(g, 0, lineY, 0, 0.07, 0.008, 13, line);

    function circleLine(cx, cz, r, n, a0, a1) {
      for (let i = 0; i < n; i++) {
        const a = a0 + (a1 - a0) * (i + 0.5) / n;
        const da = (a1 - a0) / n;
        api.box(g, cx + Math.cos(a) * r, lineY, cz + Math.sin(a) * r,
          Math.max(0.12, r * da * 1.08), 0.009, 0.065, line, { ry: -a });
      }
    }
    circleLine(0, 0, 1.8, 32, 0, Math.PI * 2);

    for (const s of [-1, 1]) {
      const bx = s * 11;
      api.box(g, s * 8.2, lineY, 0, 5.6, 0.008, 0.07, line);
      api.box(g, s * 5.4, lineY, -2.45, 0.07, 0.008, 4.9, line);
      api.box(g, s * 5.4, lineY, 2.45, 0.07, 0.008, 4.9, line);
      api.box(g, s * 8.2, lineY, -2.45, 5.6, 0.008, 0.07, line);
      api.box(g, s * 8.2, lineY, 2.45, 5.6, 0.008, 0.07, line);
      circleLine(s * 5.4, 0, 1.8, 20, s > 0 ? Math.PI * 0.5 : -Math.PI * 0.5,
        s > 0 ? Math.PI * 1.5 : Math.PI * 0.5);

      // 三分线：直线段与弧线段
      api.box(g, s * 10.1, lineY, -5.8, 1.8, 0.008, 0.06, line);
      api.box(g, s * 10.1, lineY, 5.8, 1.8, 0.008, 0.06, line);
      circleLine(s * 9.7, 0, 6.75, 24, s > 0 ? Math.PI * 0.68 : -Math.PI * 0.32,
        s > 0 ? Math.PI * 1.32 : Math.PI * 0.32);
    }

    // 两端篮球架
    for (const s of [-1, 1]) {
      const baseX = s * 12.05;
      const boardX = s * 10.95;
      api.box(g, baseX, 0.16, 0, 1.25, 0.32, 1.65, dark);
      api.cyl(g, baseX, 1.85, 0, 0.15, 0.2, 3.4, dark, { seg: 16 });
      api.box(g, s * 11.5, 3.35, 0, 1.2, 0.16, 0.2, dark, { rz: -s * 0.28 });
      api.box(g, boardX, 3.35, 0, 0.09, 1.05, 1.8, '#dce9ec');
      // 篮板边框与橙色方框
      for (const z of [-0.9, 0.9]) api.box(g, boardX - s * 0.055, 3.35, z, 0.04, 1.12, 0.06, '#ffffff');
      for (const y of [2.82, 3.88]) api.box(g, boardX - s * 0.055, y, 0, 0.04, 0.06, 1.84, '#ffffff');
      const fx = boardX - s * 0.075;
      for (const z of [-0.3, 0.3]) api.box(g, fx, 3.2, z, 0.025, 0.45, 0.035, '#e36e2f');
      for (const y of [2.98, 3.42]) api.box(g, fx, y, 0, 0.025, 0.035, 0.63, '#e36e2f');

      // 篮筐圆环与篮网
      const rx = boardX - s * 0.33;
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2;
        api.box(g, rx + Math.cos(a) * 0.23, 3.05, Math.sin(a) * 0.23,
          0.14, 0.035, 0.035, '#e36e2f', { ry: -a - Math.PI / 2 });
        if (i % 2 === 0) {
          api.box(g, rx + Math.cos(a) * 0.19, 2.88, Math.sin(a) * 0.19,
            0.025, 0.34, 0.025, '#f4f1e8', { rz: Math.cos(a) * 0.2, rx: Math.sin(a) * 0.2 });
          api.box(g, rx + Math.cos(a) * 0.11, 2.72, Math.sin(a) * 0.11,
            0.13, 0.025, 0.025, '#f4f1e8', { ry: -a });
        }
      }
      api.solid(baseX - 0.8, -0.95, baseX + 0.8, 0.95);
    }

    // 北侧看台：四级台阶与彩色座椅
    const colors = [red, blue, seatGray, red];
    for (let tier = 0; tier < 4; tier++) {
      const z = -7.45 + tier * 0.52;
      const yTop = 0.28 + tier * 0.28;
      api.box(g, 0, yTop / 2, z, 20, yTop, 0.52, tier % 2 ? '#9d9586' : '#b4ac9d');
      for (let x = -9.5; x <= 9.5; x += 0.65) {
        const c = colors[(Math.floor((x + 10) / 3) + tier) % colors.length];
        api.box(g, x, yTop + 0.16, z + 0.04, 0.48, 0.09, 0.4, c);
        api.box(g, x, yTop + 0.36, z - 0.15, 0.48, 0.36, 0.07, c);
      }
    }
    api.solid(-10.1, -7.8, 10.1, -5.75);

    // 中圈校徽色块与场边休息椅
    api.cyl(g, 0, 0.026, 0, 1.25, 1.25, 0.012, '#9f4c40', { seg: 32 });
    api.label(g, '志存高远', 0, 0.04, 0.55, 1.5, 0.25, '#f5ead1', '', 0);
    for (const x of [-8.8, 8.8]) {
      api.box(g, x, 0.43, 7.15, 3.0, 0.08, 0.45, blue);
      api.box(g, x, 0.75, 7.34, 3.0, 0.58, 0.07, blue);
      for (const dx of [-1.3, 0, 1.3]) api.box(g, x + dx, 0.21, 7.15, 0.07, 0.42, 0.36, dark);
    }

    // 高处记分牌、计时器与横幅
    api.box(g, 0, H - 1.7, -D / 2 + 0.16, 5.6, 2.05, 0.18, '#26343d');
    api.label(g, '主队 88 : 76 客队', 0, H - 1.5, -D / 2 + 0.27, 4.9, 0.82, '#ffd27a', '', 0);
    api.label(g, '第 4 节   02:36', 0, H - 2.28, -D / 2 + 0.27, 3.6, 0.36, '#e8efe9', '', 0);

    api.box(g, -7.4, H - 1.65, -D / 2 + 0.14, 6.2, 1.05, 0.12, '#9e463c');
    api.label(g, '团结拼搏 · 强健体魄', -7.4, H - 1.65, -D / 2 + 0.22, 5.8, 0.64, '#fff0cf', '', 0);
    api.box(g, 7.4, H - 1.65, -D / 2 + 0.14, 6.2, 1.05, 0.12, '#3e647c');
    api.label(g, '友谊第一 · 比赛第二', 7.4, H - 1.65, -D / 2 + 0.22, 5.8, 0.64, '#eef5f2', '', 0);

    // 侧墙体育精神标语与装饰条
    api.label(g, '志存高远 责任为先', -W / 2 + 0.16, 5.7, 0, 5.6, 0.75, '#8e3f37', '', Math.PI / 2);
    api.label(g, '青春无悔 超越自我', W / 2 - 0.16, 5.7, 0, 5.6, 0.75, '#355b73', '', -Math.PI / 2);

    api.light(0, H - 0.8, 0, '#fff2d6', 10, 22);
    api.light(-8, H - 0.8, 0, '#fff2d6', 8, 16);
    api.light(8, H - 0.8, 0, '#fff2d6', 8, 16);
  };

})();


// ===== lab =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
(function () {

  window.__ROOM_BUILDERS.lab = function (g, api, ctx) {
    const W = ctx.w || 15, D = ctx.d || 11, H = ctx.h || 3.8;
    const C = {
      steel: '#626b70', dark: '#343b40', top: '#4a5258', cabinet: '#8b969b',
      pale: '#c9d1d3', glass: '#bcdde2', wood: '#8a765d', blue: '#416b86',
      gray: '#737c82', red: '#b84c43', green: '#5d9b72', amber: '#d3a44f',
      white: '#e9eceb', trim: '#d7dcda'
    };
    const B = (x,y,z,w,h,d,c,o) => api.box(g,x,y,z,w,h,d,c,o);
    const Y = (x,y,z,rt,rb,h,c,o) => api.cyl(g,x,y,z,rt,rb,h,c,o);

    function apparatus(x, y, z, variant) {
      if (variant % 3 === 0) {
        Y(x, y + 0.09, z, 0.085, 0.085, 0.18, C.glass, { opacity: 0.65, seg: 12 });
        Y(x, y + 0.025, z, 0.075, 0.075, 0.035, C.blue, { seg: 12 });
        api.ball(g, x + 0.25, y + 0.08, z + 0.04, 0.09, C.glass, { sy: 1.15, opacity: 0.65 });
        Y(x + 0.25, y + 0.19, z + 0.04, 0.025, 0.045, 0.1, C.glass, { opacity: 0.65, seg: 10 });
      } else {
        api.ball(g, x, y + 0.105, z, 0.095, C.glass, { opacity: 0.65 });
        Y(x, y + 0.225, z, 0.027, 0.032, 0.13, C.glass, { opacity: 0.65, seg: 10 });
        B(x + 0.25, y + 0.07, z, 0.26, 0.14, 0.2, C.pale);
        B(x + 0.25, y + 0.145, z, 0.2, 0.012, 0.14, C.dark);
      }
    }

    function bench(x, z, i) {
      const w = 2.45, d = 1.05, h = 0.86;
      B(x, h - 0.035, z, w, 0.07, d, C.top);
      B(x, h - 0.075, z, w + 0.03, 0.025, d + 0.03, C.steel);
      for (const sx of [-0.78, 0.78]) {
        B(x + sx, 0.39, z, 0.78, 0.76, 0.88, C.cabinet);
        for (let k = 0; k < 3; k++) {
          const yy = 0.18 + k * 0.22;
          B(x + sx, yy, z + 0.445, 0.72, 0.19, 0.018, C.pale);
          B(x + sx, yy + 0.04, z + 0.463, 0.24, 0.025, 0.025, C.dark);
        }
      }
      B(x, 0.14, z, 0.76, 0.08, 0.75, C.dark);
      if (i % 2 === 1) {
        B(x - 0.62, h + 0.008, z - 0.12, 0.52, 0.016, 0.4, C.steel);
        B(x - 0.62, h + 0.018, z - 0.12, 0.42, 0.014, 0.3, C.dark);
        const pts = [[-0.85,-0.12],[-0.39,-0.12],[-0.85,0.06],[-0.39,0.06]];
        for (const p of pts) B(x + p[0], h + 0.045, z + p[1], 0.025, 0.06, 0.025, C.steel);
        B(x - 0.62, h + 0.075, z - 0.03, 0.46, 0.025, 0.025, C.steel);
        Y(x - 0.62, h + 0.17, z - 0.27, 0.025, 0.025, 0.25, C.steel, { seg: 8 });
        B(x - 0.55, h + 0.28, z - 0.27, 0.15, 0.035, 0.035, C.steel);
      }
      B(x + 0.68, h + 0.19, z - 0.22, 0.58, 0.38, 0.4, C.pale);
      B(x + 0.68, h + 0.22, z - 0.015, 0.42, 0.2, 0.015, C.dark);
      for (let k = 0; k < 3; k++) {
        B(x + 0.53 + k * 0.14, h + 0.1, z - 0.012, 0.045, 0.045, 0.018, k === 0 ? C.green : k === 1 ? C.amber : C.red, { emissive: k === 0 ? C.green : C.red, emissiveIntensity: 0.35 });
      }
      apparatus(x - 0.18, h, z + 0.12, i);
      apparatus(x - 0.5, h, z + 0.23, i + 1);
      B(x - 0.88, h + 0.11, z - 0.2, 0.36, 0.22, 0.3, C.wood);
      B(x - 0.88, h + 0.23, z - 0.2, 0.28, 0.025, 0.05, C.dark);
      api.solid(x - w/2, z - d/2, x + w/2, z + d/2);
    }

    let bi = 0;
    for (const z of [-1.2, 1.15]) {
      for (const x of [-4.05, 0, 4.05]) bench(x, z, bi++);
    }

    function stool(x, z) {
      Y(x, 0.46, z, 0.23, 0.23, 0.07, C.dark, { seg: 16 });
      Y(x, 0.24, z, 0.035, 0.035, 0.42, C.steel, { seg: 10 });
      Y(x, 0.08, z, 0.25, 0.2, 0.05, C.steel, { seg: 4 });
    }
    for (const z of [-0.38, 1.97]) {
      for (const x of [-4.65, -3.45, -0.6, 0.6, 3.45, 4.65]) stool(x, z);
    }

    function fumeHood(x) {
      const z = -D/2 + 0.62, w = 2.05;
      B(x, 0.43, z, w, 0.86, 0.95, C.cabinet);
      for (const sx of [-0.5, 0.5]) {
        B(x + sx, 0.45, z + 0.48, 0.92, 0.72, 0.025, C.pale);
        B(x + sx * 0.45, 0.48, z + 0.505, 0.12, 0.025, 0.025, C.dark);
      }
      B(x, 0.88, z, w + 0.08, 0.08, 1.03, C.top);
      B(x - w/2 + 0.06, 1.65, z, 0.12, 1.48, 1.0, C.pale);
      B(x + w/2 - 0.06, 1.65, z, 0.12, 1.48, 1.0, C.pale);
      B(x, 2.35, z, w, 0.12, 1.0, C.pale);
      B(x, 2.05, z - 0.46, w - 0.22, 0.48, 0.06, C.cabinet);
      B(x, 1.62, z + 0.505, w - 0.25, 0.9, 0.025, C.glass, { opacity: 0.38 });
      B(x, 1.17, z + 0.53, w - 0.24, 0.055, 0.05, C.steel);
      B(x, 2.72, z - 0.12, 0.62, 0.64, 0.62, C.cabinet);
      Y(x, 3.24, z - 0.12, 0.2, 0.2, 0.45, C.steel, { seg: 12 });
      B(x - 0.35, 1.25, z, 0.55, 0.62, 0.34, C.dark);
      for (let k = 0; k < 4; k++) Y(x - 0.52 + k * 0.12, 1.65, z, 0.025, 0.025, 0.22, C.glass, { seg: 8 });
      Y(x + 0.4, 1.07, z + 0.05, 0.17, 0.12, 0.3, C.glass, { opacity: 0.65, seg: 12 });
      Y(x + 0.4, 1.28, z + 0.05, 0.04, 0.07, 0.14, C.glass, { opacity: 0.65, seg: 10 });
      B(x, 2.23, z + 0.52, 0.7, 0.12, 0.025, C.dark);
      B(x - 0.25, 2.23, z + 0.54, 0.12, 0.05, 0.01, C.green, { emissive: C.green, emissiveIntensity: 0.5 });
      api.solid(x - w/2, z - 0.5, x + w/2, z + 0.52);
    }
    fumeHood(-4.8);
    fumeHood(-2.45);

    function storage(x, w) {
      const z = -D/2 + 0.43;
      B(x, 1.02, z, w, 2.04, 0.68, C.cabinet);
      B(x, 2.06, z, w + 0.03, 0.05, 0.7, C.pale);
      const n = Math.max(1, Math.round(w / 0.75));
      for (let k = 1; k < n; k++) B(x - w/2 + k*w/n, 1.05, z + 0.345, 0.025, 1.9, 0.02, C.dark);
      for (let k = 0; k < n; k++) B(x - w/2 + (k+0.5)*w/n, 1.05, z + 0.36, 0.035, 0.22, 0.025, C.dark);
      api.solid(x - w/2, z - 0.35, x + w/2, z + 0.36);
    }
    storage(0.2, 2.2);
    storage(2.75, 2.2);

    function gasCabinet(x) {
      const z = -D/2 + 0.48;
      B(x, 1.08, z, 1.25, 2.16, 0.85, C.dark);
      B(x, 1.12, z + 0.43, 1.08, 1.92, 0.025, C.cabinet);
      B(x, 1.15, z + 0.447, 0.84, 1.42, 0.012, C.glass, { opacity: 0.42 });
      for (let i = 0; i < 2; i++) {
        const xx = x - 0.27 + i * 0.54, col = i ? C.gray : C.blue;
        Y(xx, 0.78, z, 0.16, 0.16, 1.38, col, { seg: 16 });
        api.ball(g, xx, 1.47, z, 0.16, col, { sy: 0.7 });
        Y(xx, 1.61, z, 0.045, 0.045, 0.14, C.steel, { seg: 8 });
        B(xx, 1.68, z, 0.14, 0.035, 0.035, C.dark);
      }
      B(x, 2.2, z + 0.45, 0.48, 0.18, 0.025, C.amber);
      api.solid(x - 0.63, z - 0.43, x + 0.63, z + 0.45);
    }
    gasCabinet(5.05);
    gasCabinet(6.4);

    function rack(side, z) {
      const x = side * (W/2 - 0.45);
      B(x, 1.05, z, 0.68, 2.1, 2.35, C.steel);
      for (let s = 0; s < 4; s++) {
        const yy = 0.14 + s * 0.56;
        B(x - side * 0.03, yy, z, 0.73, 0.045, 2.4, C.pale);
        for (let k = 0; k < 3; k++) {
          const zz = z - 0.76 + k * 0.76;
          const hh = 0.28 + ((s + k) % 2) * 0.1;
          B(x - side * 0.05, yy + 0.025 + hh/2, zz, 0.54, hh, 0.58, (s+k)%3 === 0 ? C.dark : C.cabinet);
          for (let j = 0; j < 3; j++) {
            const col = (j+k+s)%3 === 0 ? C.green : (j+k+s)%3 === 1 ? C.amber : C.red;
            B(x - side * 0.33, yy + 0.13, zz - 0.16 + j*0.14, 0.02, 0.04, 0.045, col, { emissive: col, emissiveIntensity: 0.35 });
          }
        }
      }
      api.solid(x - 0.36, z - 1.2, x + 0.36, z + 1.2);
    }
    rack(-1, -2.75);
    rack(-1, 0.05);
    rack(1, -1.9);
    rack(1, 0.9);

    B(-W/2 + 0.045, 2.42, 2.95, 0.08, 1.25, 3.1, C.white);
    B(-W/2 + 0.07, 3.06, 2.95, 0.12, 0.06, 3.2, C.steel);
    B(-W/2 + 0.07, 1.78, 2.95, 0.14, 0.08, 3.2, C.steel);
    for (let k = 0; k < 6; k++) B(-W/2 + 0.09, 2.65 - (k%3)*0.22, 1.85 + k*0.42, 0.02, 0.035, 0.28, k%2 ? C.blue : C.steel);
    api.label(g, '实验数据记录 · 材料性能测试', -W/2 + 0.11, 3.34, 2.95, 2.8, 0.3, '#35434b', '', Math.PI/2);

    B(W/2 - 0.05, 2.45, 3.15, 0.09, 1.35, 2.8, C.dark);
    for (let k = 0; k < 5; k++) {
      B(W/2 - 0.105, 2.83 - k*0.18, 3.15, 0.02, 0.04, 2.2 - (k%2)*0.45, k === 0 ? C.amber : C.pale);
    }
    api.label(g, '实验数据看板', W/2 - 0.11, 3.28, 3.15, 2.25, 0.3, '#ffffff', '', -Math.PI/2);

    api.label(g, '安全第一 · 规范操作', 0, 3.25, -D/2 + 0.09, 3.6, 0.48, '#ffffff', '#3f626d', 0);
    api.label(g, '志存高远 责任为先 · 严谨求实', W/2 - 0.1, 3.15, -0.5, 3.4, 0.38, '#35434b', '', -Math.PI/2);
    api.label(g, '气瓶柜 · 规范固定', 5.72, 2.58, -D/2 + 0.94, 1.6, 0.25, '#5c3c16', '#e4c77f', 0);

    api.light(-3.5, H - 0.55, 0, '#f4f7ff', 7, 11);
    api.light(3.5, H - 0.55, 0, '#f4f7ff', 7, 11);
    api.light(0, H - 0.65, -3.8, '#e9f4ff', 5, 9);
  };
})();


// ===== gallery =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
(function () {

  window.__ROOM_BUILDERS.gallery = function (g, api, ctx) {
    const W = ctx.w, D = ctx.d, H = ctx.h;
    const white = '#f4f2ee', frame = '#eceae5', trackCol = '#3d3e40';
    const morandi = ['#a9b5b2', '#c59f91', '#8798a5', '#d1bfa5', '#8f887f', '#b6a8b8', '#6f837e'];

    function wallBox(orient, u, v, off, w, h, d, color) {
      const nOff = off;
      if (orient === 'n') api.box(g, u, v, -D / 2 + nOff, w, h, d, color);
      if (orient === 's') api.box(g, u, v, D / 2 - nOff, w, h, d, color);
      if (orient === 'w') api.box(g, -W / 2 + nOff, v, u, d, h, w, color);
      if (orient === 'e') api.box(g, W / 2 - nOff, v, u, d, h, w, color);
    }

    function painting(orient, u, seed) {
      const cy = 1.85, fw = 1.9, fh = 1.4;
      wallBox(orient, u, cy, 0.045, fw, fh, 0.07, white);
      wallBox(orient, u, cy, 0.083, fw - 0.16, fh - 0.16, 0.018, '#d8d5cf');
      const shapes = [
        [-0.40, 0.18, 0.68, 0.72, 0],
        [0.36, -0.18, 0.62, 0.78, 2],
        [0.05, 0.32, 0.86, 0.22, 3],
        [-0.28, -0.36, 0.34, 0.24, 5],
        [0.48, 0.34, 0.24, 0.25, 6]
      ];
      shapes.forEach((s, i) => {
        const x = u + s[0] * (seed % 2 ? 1 : -1);
        wallBox(orient, x, cy + s[1], 0.098 + i * 0.002, s[2], s[3], 0.012, morandi[(s[4] + seed) % morandi.length]);
      });
      if (orient === 'w' || orient === 'e') {
        const z = u + 0.2;
        api.ball(g, orient === 'w' ? -W / 2 + 0.11 : W / 2 - 0.11, cy + 0.05, z, 0.16, morandi[(seed + 3) % 7], { sz: 0.16, sy: 1 });
      }
    }

    [-5.4, -1.8, 1.8, 5.4].forEach((u, i) => painting('n', u, i));
    [-3.0, 0.2].forEach((u, i) => painting('w', u, i + 4));
    [-3.0, 0.2].forEach((u, i) => painting('e', u, i + 6));
    painting('s', -5.2, 8);
    painting('s', 5.2, 9);

    api.label(g, '江理艺术 · 风华正茂', 0, 3.88, -D / 2 + 0.11, 5.6, 0.62, '#4c5554', '#f4f2ee', 0);
    api.label(g, '校园艺术中心 · 青年作品展', -W / 2 + 0.11, 3.45, 0.2, 3.4, 0.38, '#555b5d', '', Math.PI / 2);

    function pedestal(x, z, type, accent) {
      const s = 0.78, h = 0.88, top = h;
      api.box(g, x, h / 2, z, s, h, s, white);
      api.box(g, x, 0.025, z, s + 0.06, 0.05, s + 0.06, '#dedbd4');
      api.box(g, x, h + 0.008, z, s + 0.03, 0.016, s + 0.03, '#faf9f6');
      api.box(g, x, 0.58, z + s / 2 + 0.006, 0.26, 0.11, 0.01, '#d4d0c8');
      if (type === 0) {
        api.box(g, x, top + 0.34, z, 0.28, 0.68, 0.28, accent, { ry: 0.35 });
        api.ball(g, x + 0.08, top + 0.82, z, 0.22, '#b8b1a7');
        api.cyl(g, x - 0.22, top + 0.25, z + 0.1, 0.1, 0.1, 0.5, '#788b89', { seg: 18 });
      } else if (type === 1) {
        api.cyl(g, x, top + 0.06, z, 0.3, 0.3, 0.12, '#777d7d', { seg: 24 });
        api.cyl(g, x, top + 0.48, z, 0.11, 0.15, 0.78, accent, { seg: 20 });
        api.ball(g, x, top + 0.98, z, 0.21, accent, { sy: 1.25 });
      } else if (type === 2) {
        api.box(g, x - 0.12, top + 0.28, z, 0.24, 0.56, 0.48, accent, { rz: 0.18 });
        api.box(g, x + 0.17, top + 0.55, z - 0.04, 0.2, 0.68, 0.25, '#6f7d82', { rz: -0.25 });
        api.ball(g, x + 0.2, top + 0.96, z - 0.04, 0.14, '#d0b6a0');
      } else if (type === 3) {
        api.cyl(g, x, top + 0.38, z, 0.08, 0.08, 0.76, '#697f7c', { seg: 16 });
        api.cyl(g, x, top + 0.76, z, 0.34, 0.12, 0.28, accent, { seg: 24 });
        api.ball(g, x, top + 1.0, z, 0.16, '#a89588');
      } else {
        api.box(g, x, top + 0.08, z, 0.56, 0.16, 0.56, '#6f7677');
        api.cyl(g, x - 0.15, top + 0.42, z, 0.13, 0.2, 0.52, accent, { seg: 20 });
        api.ball(g, x + 0.18, top + 0.34, z + 0.05, 0.22, '#b6a69b');
      }
      api.solid(x - s / 2 - 0.05, z - s / 2 - 0.05, x + s / 2 + 0.05, z + s / 2 + 0.05);
    }

    pedestal(-4.6, -2.6, 0, '#b59d8c');
    pedestal(-1.5, -3.2, 1, '#9baaa7');
    pedestal(2.2, -2.5, 2, '#b8a7b3');
    pedestal(-3.0, 1.0, 3, '#c2ab91');
    pedestal(0.7, 0.3, 4, '#96a6ad');
    pedestal(4.3, 1.4, 0, '#8c9d98');

    [-4.2, 0, 4.2].forEach(x => {
      api.box(g, x, H - 0.12, -0.8, 0.08, 0.08, 7.4, trackCol);
      [-3.6, -0.8, 2.0].forEach(z => {
        api.cyl(g, x, H - 0.28, z, 0.07, 0.07, 0.24, trackCol, { seg: 12 });
        api.cyl(g, x, H - 0.43, z, 0.11, 0.085, 0.16, trackCol, { seg: 16, emissive: '#ffe9bf', emissiveIntensity: 0.35 });
      });
    });
    api.light(-3.4, H - 0.75, -1.7, '#fff2dc', 10, 12);
    api.light(0.2, H - 0.75, -1.5, '#fff4e4', 10, 12);
    api.light(3.6, H - 0.75, 0.2, '#fff0d6', 10, 12);
  };

})();


// ===== hall =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
(function () {

  window.__ROOM_BUILDERS.hall = function (g, api, ctx) {
    const W = ctx.w || 20, D = ctx.d || 14, H = ctx.h || 5;
    const wood = '#765139', woodDark = '#4f3728', red = '#7d252b', redDark = '#581b20';
    const gold = '#c5a268', blue = '#263f5c', cream = '#e8dfc9', wallWood = '#8b6b50';
    const black = '#25272a';

    // 北墙主席台：抬高 0.3m 的木质台体、台阶与前沿收口
    const stageZ = -D / 2 + 1.75;
    api.box(g, 0, 0.15, stageZ, W - 2.0, 0.3, 3.1, wood);
    api.box(g, 0, 0.305, stageZ + 1.52, W - 2.0, 0.02, 0.08, gold);
    for (let i = 0; i < 3; i++) {
      const h = 0.1 * (i + 1);
      api.box(g, 0, h / 2, stageZ + 1.82 + (2 - i) * 0.28, 2.2, h, 0.28, woodDark);
    }
    api.solid(-W / 2 + 1, -D / 2, W / 2 - 1, stageZ + 2.3);

    // 背景幕布与会议主屏
    api.box(g, 0, 2.62, -D / 2 + 0.08, 13.6, 3.85, 0.12, '#5c2027');
    api.box(g, 0, 2.75, -D / 2 + 0.17, 9.6, 2.65, 0.1, '#1f2f43');
    api.box(g, 0, 4.11, -D / 2 + 0.22, 9.85, 0.07, 0.06, gold);
    api.box(g, 0, 1.39, -D / 2 + 0.22, 9.85, 0.07, 0.06, gold);
    api.label(g, '启航会议中心', 0, 3.15, -D / 2 + 0.25, 7.8, 0.72, '#f3dfb0', '', 0);
    api.label(g, '志存高远  责任为先', 0, 2.12, -D / 2 + 0.25, 6.2, 0.42, '#e5d4ac', '', 0);

    // 舞台上方横幅
    api.box(g, 0, 4.56, -D / 2 + 0.14, 12.6, 0.62, 0.1, redDark);
    api.label(g, '求真务实 · 学术交流 · 开放合作', 0, 4.56, -D / 2 + 0.21, 10.8, 0.42, '#f3e4c4', '', 0);

    // 两侧装饰柱与竖向吸音板
    for (const sx of [-1, 1]) {
      api.box(g, sx * 7.4, 2.45, -D / 2 + 0.16, 0.42, 4.5, 0.28, woodDark);
      api.box(g, sx * 7.4, 4.58, -D / 2 + 0.23, 0.62, 0.14, 0.34, gold);
      for (let j = 0; j < 5; j++) {
        api.box(g, sx * (9.55), 1.1 + j * 0.68, -D / 2 + 0.16, 0.72, 0.5, 0.12, j % 2 ? '#826650' : '#987a60');
      }
    }

    // 主席台长桌：台呢、木质裙板、桌面与桌签
    const tableZ = stageZ - 0.25;
    api.box(g, 0, 0.3 + 0.42, tableZ, 9.4, 0.84, 0.86, red);
    api.box(g, 0, 0.3 + 0.81, tableZ, 9.65, 0.07, 1.02, woodDark);
    api.box(g, 0, 0.3 + 0.74, tableZ + 0.45, 9.4, 0.06, 0.03, gold);
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 1.28;
      // 桌牌与话筒
      api.box(g, x, 1.22, tableZ + 0.27, 0.48, 0.2, 0.05, cream, { rx: -0.2 });
      api.cyl(g, x - 0.34, 1.17, tableZ + 0.05, 0.07, 0.09, 0.04, black, { seg: 12 });
      api.cyl(g, x - 0.34, 1.35, tableZ - 0.02, 0.012, 0.012, 0.34, black, { seg: 8, rx: 0.3 });
      api.ball(g, x - 0.34, 1.52, tableZ - 0.07, 0.035, black, { seg: 8 });
      // 水杯
      api.cyl(g, x + 0.35, 1.2, tableZ + 0.05, 0.045, 0.04, 0.17, '#cbd8dc', { seg: 12 });

      // 主席台座椅，面向观众
      const cz = tableZ - 0.78;
      api.box(g, x, 0.3 + 0.46, cz, 0.62, 0.1, 0.56, redDark);
      api.box(g, x, 0.3 + 0.92, cz - 0.25, 0.64, 0.84, 0.1, redDark, { rx: -0.06 });
      for (const lx of [-0.25, 0.25]) for (const lz of [-0.21, 0.21]) {
        api.box(g, x + lx, 0.3 + 0.22, cz + lz, 0.05, 0.44, 0.05, woodDark);
      }
      for (const ax of [-0.32, 0.32]) {
        api.box(g, x + ax, 0.3 + 0.64, cz, 0.06, 0.06, 0.5, wood);
      }
    }

    // 发言讲台（置于主席台右侧）
    api.box(g, 6.1, 0.3 + 0.58, stageZ + 0.15, 0.85, 1.16, 0.62, wood);
    api.box(g, 6.1, 1.5, stageZ + 0.15, 1.0, 0.09, 0.76, woodDark, { rx: 0.12 });
    api.box(g, 6.1, 0.94, stageZ + 0.47, 0.56, 0.45, 0.03, gold);

    // 墙面吸音板与壁灯
    for (const side of [-1, 1]) {
      for (let k = 0; k < 5; k++) {
        const z = -D / 2 + 4.4 + k * 1.85;
        api.box(g, side * (W / 2 - 0.09), 2.45, z, 0.12, 2.65, 1.32, wallWood);
        for (let s = -2; s <= 2; s++) {
          api.box(g, side * (W / 2 - 0.16), 2.45, z + s * 0.23, 0.06, 2.45, 0.055, '#5d493b');
        }
        api.box(g, side * (W / 2 - 0.24), 2.65, z + 0.92, 0.22, 0.5, 0.18, gold);
        api.box(g, side * (W / 2 - 0.36), 2.82, z + 0.92, 0.08, 0.22, 0.24, '#fff1cf', { emissive: '#ffd891', emissiveIntensity: 0.7 });
      }
    }

    // 观众席：5排×10座，中间与两侧留出宽敞过道
    const seatZ0 = -1.05, rowGap = 1.18;
    const xs = [];
    for (let i = 0; i < 5; i++) xs.push(-7.8 + i * 0.78);
    for (let i = 0; i < 5; i++) xs.push(4.68 + i * 0.78);
    for (let r = 0; r < 5; r++) {
      const z = seatZ0 + r * rowGap;
      for (const x of xs) {
        // 椅脚、坐垫、靠背、扶手
        api.box(g, x - 0.2, 0.2, z, 0.06, 0.4, 0.42, black);
        api.box(g, x + 0.2, 0.2, z, 0.06, 0.4, 0.42, black);
        api.box(g, x, 0.43, z, 0.62, 0.13, 0.56, red);
        api.box(g, x, 0.86, z + 0.25, 0.64, 0.76, 0.13, redDark, { rx: -0.06 });
        api.box(g, x, 1.23, z + 0.26, 0.48, 0.06, 0.14, wood);
        for (const ax of [-0.34, 0.34]) {
          api.box(g, x + ax, 0.61, z + 0.02, 0.055, 0.35, 0.055, black);
          api.box(g, x + ax, 0.78, z, 0.075, 0.065, 0.5, woodDark);
        }
        api.solid(x - 0.36, z - 0.32, x + 0.36, z + 0.34);
      }
      // 排号标识与侧端收口
      api.label(g, String(r + 1) + '排', -8.42, 0.85, z + 0.32, 0.36, 0.22, cream, redDark, 0);
    }

    // 侧墙入口门套造型，强化报告厅识别
    for (const side of [-1, 1]) {
      api.box(g, side * (W / 2 - 0.09), 1.25, 2.9, 0.12, 2.5, 1.45, woodDark);
      api.box(g, side * (W / 2 - 0.17), 1.22, 2.9, 0.08, 2.32, 1.2, '#6b3c35');
      api.box(g, side * (W / 2 - 0.23), 1.2, 2.9, 0.04, 0.06, 1.0, gold);
    }

    api.label(g, '会议室使用守则：安静有序  请勿饮食', 0, 0.0, 0, 0.01, 0.01, '', '', 0);

    api.light(-5, H - 0.7, -3.8, '#ffe4b5', 9, 14);
    api.light(5, H - 0.7, -3.8, '#ffe4b5', 9, 14);
    api.light(0, H - 0.7, 2.5, '#fff0d2', 8, 15);
    api.light(0, 3.6, -D / 2 + 2.0, '#ffd9a0', 6, 10);
  };

})();


// ===== clinic =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
(function () {

  window.__ROOM_BUILDERS.clinic = function (g, api, ctx) {
    const W = ctx.w, D = ctx.d, H = ctx.h;
    const white = '#f2f4f3', mint = '#d7e8e2', teal = '#3e7d78', steel = '#8f9da3';
    const blue = '#7898ad', dark = '#344b58', wood = '#b59b7d';

    // 药房区：左侧高药架、柜台和挂号收费窗口
    for (let s = 0; s < 3; s++) {
      const z = -3.7 + s * 2.05;
      api.box(g, -W / 2 + 0.34, 1.25, z, 0.55, 2.4, 1.8, white);
      api.box(g, -W / 2 + 0.63, 1.25, z, 0.04, 2.25, 1.7, '#dfe8e4');
      for (let r = 0; r < 5; r++) {
        const y = 0.35 + r * 0.43;
        api.box(g, -W / 2 + 0.67, y, z, 0.58, 0.035, 1.74, wood);
        for (let c = 0; c < 7; c++) {
          const colors = ['#f6f4eb', '#a8cbbd', '#e4c7b8', '#b9ced9', '#efe1b5'];
          api.box(g, -W / 2 + 0.71, y + 0.12, z - 0.68 + c * 0.225, 0.27, 0.19, 0.16, colors[(r + c + s) % colors.length]);
          api.box(g, -W / 2 + 0.855, y + 0.12, z - 0.68 + c * 0.225, 0.012, 0.035, 0.1, teal);
        }
      }
    }
    api.box(g, -4.15, 0.48, -0.65, 0.85, 0.96, 6.4, mint);
    api.box(g, -4.13, 0.99, -0.65, 1.02, 0.07, 6.55, white);
    api.box(g, -3.6, 1.62, -1.5, 0.12, 1.2, 2.7, '#c8e4e8', { opacity: 0.32 });
    api.box(g, -3.6, 2.24, -1.5, 0.2, 0.09, 2.85, teal);
    api.box(g, -3.57, 1.52, -1.5, 0.25, 0.06, 0.85, white);
    api.label(g, '挂号收费', -3.47, 2.53, -1.5, 1.8, 0.38, '#ffffff', teal, Math.PI / 2);
    api.label(g, '药 房', -4.66, 2.72, 1.25, 1.55, 0.42, '#ffffff', teal, Math.PI / 2);
    api.box(g, -3.78, 1.11, -0.3, 0.36, 0.2, 0.42, dark);
    api.box(g, -3.79, 1.28, -0.3, 0.32, 0.2, 0.035, '#b7d8dc', { rx: -0.25 });
    api.box(g, -3.85, 1.06, 1.25, 0.3, 0.08, 0.45, steel);

    // 后墙左侧取药窗与宣传栏
    api.box(g, -2.7, 1.65, -D / 2 + 0.06, 2.5, 1.25, 0.08, '#b9d9dc');
    api.box(g, -2.7, 1.65, -D / 2 + 0.11, 2.15, 0.95, 0.05, '#e8f3f2');
    api.box(g, -2.7, 1.03, -D / 2 + 0.25, 2.75, 0.09, 0.45, wood);
    api.label(g, '校风严谨  服务暖心', -2.7, 2.72, -D / 2 + 0.1, 2.8, 0.38, teal, '#edf5f2', 0);

    // 红十字与救死扶伤标语
    api.box(g, 1.05, 2.35, -D / 2 + 0.09, 0.28, 0.92, 0.06, '#c94b48');
    api.box(g, 1.05, 2.35, -D / 2 + 0.1, 0.92, 0.28, 0.06, '#c94b48');
    api.label(g, '救死扶伤  博爱奉献', 2.85, 2.35, -D / 2 + 0.1, 2.65, 0.48, '#ffffff', teal, 0);

    // 两张病床及半透明隔帘
    function bed(cx, cz) {
      api.box(g, cx, 0.43, cz, 1.15, 0.12, 2.05, steel);
      for (const dx of [-0.49, 0.49]) for (const dz of [-0.88, 0.88]) {
        api.cyl(g, cx + dx, 0.22, cz + dz, 0.035, 0.035, 0.44, steel, { seg: 10 });
        api.ball(g, cx + dx, 0.06, cz + dz, 0.065, dark, { sy: 0.7 });
      }
      api.box(g, cx, 0.59, cz, 1.1, 0.22, 1.98, white);
      api.box(g, cx, 0.715, cz + 0.22, 1.12, 0.05, 1.45, '#ffffff');
      api.box(g, cx, 0.75, cz - 0.68, 0.72, 0.12, 0.38, '#f7f8f7');
      api.box(g, cx, 0.88, cz - 1.01, 1.15, 0.62, 0.06, mint);
      api.box(g, cx, 0.65, cz + 1.01, 1.15, 0.4, 0.06, white);
      // 床头监护仪支架与屏幕
      api.box(g, cx + 0.78, 0.7, cz - 0.78, 0.05, 1.4, 0.05, steel);
      api.box(g, cx + 0.78, 1.38, cz - 0.78, 0.5, 0.38, 0.24, white);
      api.box(g, cx + 0.78, 1.39, cz - 0.652, 0.39, 0.25, 0.015, dark);
      api.box(g, cx + 0.78, 1.4, cz - 0.64, 0.27, 0.025, 0.012, '#69c7aa');
      api.cyl(g, cx + 0.78, 0.05, cz - 0.78, 0.26, 0.26, 0.06, steel, { seg: 12 });
      api.solid(cx - 0.65, cz - 1.1, cx + 0.65, cz + 1.1);
    }
    bed(2.25, -2.85);
    bed(4.65, -2.85);
    // 隔帘轨道、帘布与立柱
    api.box(g, 3.45, H - 0.2, -2.85, 0.05, 0.05, 2.85, steel);
    api.box(g, 3.45, 1.28, -2.85, 0.035, 2.05, 2.65, '#a9d3e5', { opacity: 0.42 });
    for (const z of [-4.15, -1.55]) {
      api.cyl(g, 3.45, 1.55, z, 0.025, 0.025, 3.1, steel, { seg: 8 });
      api.cyl(g, 3.45, 0.03, z, 0.2, 0.2, 0.05, steel, { seg: 10 });
    }
    // 两张床之间仪器推车
    api.box(g, 3.45, 0.8, -3.75, 0.65, 0.06, 0.45, white);
    for (const dx of [-0.27, 0.27]) for (const dz of [-0.17, 0.17])
      api.cyl(g, 3.45 + dx, 0.4, -3.75 + dz, 0.02, 0.02, 0.8, steel, { seg: 8 });
    api.box(g, 3.45, 0.99, -3.75, 0.43, 0.32, 0.3, mint);

    // 右侧候诊区：两排六位连排座椅
    function row(cx, cz, ry) {
      const local = new THREE.Group();
      // 为避免直接操作 group，仅使用同变换公式逐个布置
      void local; void ry;
      const n = 6, seatW = 0.53, span = (n - 1) * 0.61;
      for (let i = 0; i < n; i++) {
        const x = cx - span / 2 + i * 0.61;
        api.box(g, x, 0.45, cz, 0.5, 0.09, 0.49, blue);
        api.box(g, x, 0.78, cz - 0.23, 0.5, 0.57, 0.08, blue, { rx: -0.12 });
        api.box(g, x - 0.28, 0.64, cz, 0.035, 0.035, 0.46, steel);
      }
      for (const dx of [-1.35, 1.35]) {
        api.cyl(g, cx + dx, 0.23, cz - 0.08, 0.03, 0.03, 0.46, steel, { seg: 10 });
        api.box(g, cx + dx, 0.03, cz, 0.08, 0.05, 0.52, steel);
      }
      api.box(g, cx, 0.24, cz - 0.15, span + 0.4, 0.05, 0.05, steel);
      api.solid(cx - span / 2 - 0.35, cz - 0.38, cx + span / 2 + 0.35, cz + 0.35);
    }
    row(1.25, 0.25, 0);
    row(1.25, -1.05, 0);
    api.label(g, '候诊区  请保持安静', 1.25, 1.85, -0.02 - D / 2, 2.7, 0.36, teal, '', 0);

    // 绿植、医疗导视与垃圾桶
    api.cyl(g, 5.35, 0.24, 1.0, 0.25, 0.2, 0.48, '#d7c7b1', { seg: 14 });
    api.ball(g, 5.35, 0.72, 1.0, 0.36, '#6f9c78', { sy: 1.25 });
    api.ball(g, 5.15, 0.65, 1.05, 0.25, '#82ad86');
    api.cyl(g, -3.62, 0.3, 2.75, 0.2, 0.18, 0.6, '#9bb8b3', { seg: 14 });
    api.label(g, '校医院门诊  志存高远 责任为先', 0.2, 3.02, -D / 2 + 0.1, 4.2, 0.3, '#ffffff', '#5b8d87', 0);

    api.light(-2.8, H - 0.6, -1, '#fff5df', 7, 11);
    api.light(2.6, H - 0.6, -1.5, '#eef8ff', 8, 12);
  };
})();


// ===== store =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
(function () {

  window.__ROOM_BUILDERS.store = function (g, api, ctx) {
    const W = ctx.w, D = ctx.d, H = ctx.h;
    const wood = '#9b7a55', metal = '#65717a', dark = '#3f4a52';
    const card = ['#c49a6c', '#b88c5d', '#cfaa7b', '#c19668', '#d2b083'];
    const shelfX = -1.45, shelfW = 6.6, shelfD = 0.68, shelfH = 1.95;
    const zs = [-3.95, -2.4, -0.85, 0.7];

    function boxParcel(x, y, z, w, h, d, c) {
      api.box(g, x, y + h / 2, z, w, h, d, c);
      api.box(g, x, y + h + 0.004, z, Math.min(w * 0.24, 0.12), 0.008, d + 0.006, '#e3d5b6');
      if (w > 0.38) api.box(g, x + w * 0.2, y + h * 0.62, z + d / 2 + 0.004, w * 0.24, h * 0.25, 0.008, '#eee8dc');
    }

    zs.forEach(function (z, row) {
      const levels = [0.12, 0.53, 0.94, 1.35, 1.76];
      for (let s = -1; s <= 1; s += 2) {
        for (let e = -1; e <= 1; e += 2) {
          api.box(g, shelfX + s * (shelfW / 2 - 0.04), shelfH / 2, z + e * (shelfD / 2 - 0.035), 0.07, shelfH, 0.07, metal);
        }
      }
      levels.forEach(function (y, li) {
        api.box(g, shelfX, y, z, shelfW, 0.045, shelfD, wood);
        if (li < levels.length - 1) {
          let x = shelfX - shelfW / 2 + 0.12;
          let k = 0;
          while (x < shelfX + shelfW / 2 - 0.25) {
            const n = (row * 17 + li * 11 + k * 7) % 5;
            const w = 0.34 + (n % 3) * 0.09;
            const h = 0.24 + ((n + li) % 3) * 0.055;
            const d = 0.42 + (n % 2) * 0.12;
            if (x + w > shelfX + shelfW / 2 - 0.08) break;
            boxParcel(x + w / 2, y + 0.023, z + (k % 2 ? 0.03 : -0.025), w, Math.min(h, 0.34), d, card[(n + row + li) % card.length]);
            x += w + 0.055;
            k++;
          }
        }
      });
      api.box(g, shelfX, shelfH, z, shelfW + 0.04, 0.06, shelfD + 0.02, metal);
      api.label(g, String.fromCharCode(65 + row) + '1', shelfX + shelfW / 2 + 0.03, 1.68, z, 0.42, 0.25, '#ffffff', '#486b78', Math.PI / 2);
      api.label(g, String.fromCharCode(65 + row) + '2', shelfX, 1.96, z + shelfD / 2 + 0.02, 0.5, 0.24, '#ffffff', '#486b78', 0);
      api.solid(shelfX - shelfW / 2, z - shelfD / 2, shelfX + shelfW / 2, z + shelfD / 2);
    });

    // 入口右侧取件柜台
    const cx = 3.75, cz = 2.65, cw = 2.8, cd = 0.85;
    api.box(g, cx, 0.46, cz, cw, 0.92, cd, '#6f8584');
    api.box(g, cx, 0.965, cz, cw + 0.12, 0.09, cd + 0.12, '#d7d1c5');
    api.box(g, cx - 0.55, 1.22, cz - 0.08, 0.62, 0.4, 0.05, '#263238');
    api.box(g, cx - 0.55, 1.22, cz - 0.052, 0.54, 0.31, 0.01, '#6fa7b8', { emissive: '#6fa7b8', emissiveIntensity: 0.25 });
    api.box(g, cx - 0.55, 1.02, cz - 0.08, 0.1, 0.09, 0.1, dark);
    api.box(g, cx - 0.55, 1.018, cz + 0.2, 0.52, 0.025, 0.18, dark);
    api.box(g, cx + 0.48, 1.03, cz + 0.15, 0.1, 0.08, 0.24, '#2f363b', { rz: -0.25 });
    api.box(g, cx + 0.52, 1.03, cz + 0.02, 0.12, 0.11, 0.1, '#b64d43');
    api.label(g, '取件请出示身份码', cx, 1.42, cz + cd / 2 + 0.012, 2.1, 0.38, '#ffffff', '#3f6f72', 0);
    api.label(g, '取件流程：查码 → 找件 → 扫码出库', cx, 2.65, -D / 2 + 0.09, 4.4, 0.5, '#314f55', '#f2efe7', 0);
    api.solid(cx - cw / 2, cz - cd / 2, cx + cw / 2, cz + cd / 2);

    // 墙边大件包裹堆
    const big = [[-4.9, -4.35, 1.0, 0.55, 0.8], [-4.9, -4.35, 0.78, 0.48, 0.7], [-5.05, -3.2, 0.85, 0.65, 0.72], [5.0, -3.9, 0.95, 0.7, 0.75], [5.0, -3.9, 0.72, 0.48, 0.68]];
    big.forEach(function (b, i) {
      const y = i % 3 === 1 ? 0.55 : 0;
      boxParcel(b[0], y, b[1], b[2], b[3], b[4], card[(i + 2) % card.length]);
    });
    api.solid(-5.55, -4.8, -4.35, -2.75);
    api.solid(4.4, -4.35, 5.55, -3.4);

    // 两台地面分拣平板小车
    function cart(x, z) {
      api.box(g, x, 0.22, z, 1.15, 0.08, 0.68, '#51798a');
      [[-0.45, -0.25], [0.45, -0.25], [-0.45, 0.25], [0.45, 0.25]].forEach(function (p) {
        api.cyl(g, x + p[0], 0.1, z + p[1], 0.09, 0.09, 0.07, '#2c3033', { rx: Math.PI / 2 });
      });
      api.box(g, x - 0.53, 0.6, z, 0.04, 0.75, 0.04, metal);
      api.box(g, x - 0.53, 0.6, z - 0.27, 0.04, 0.75, 0.04, metal);
      api.box(g, x - 0.53, 0.6, z + 0.27, 0.04, 0.75, 0.04, metal);
      api.box(g, x - 0.53, 0.96, z, 0.05, 0.05, 0.62, metal);
      boxParcel(x + 0.05, 0.26, z, 0.62, 0.38, 0.5, card[1]);
      api.solid(x - 0.62, z - 0.38, x + 0.62, z + 0.38);
    }
    cart(3.85, -1.35);
    cart(3.95, -2.75);

    api.label(g, '菜鸟驿站 · 校园快递服务中心', -1.5, 2.8, -D / 2 + 0.09, 4.6, 0.48, '#8b4d2f', '#f4efe6', 0);
    api.light(0, H - 0.6, -1.5, '#fff1d6', 9, 14);
    api.light(3.6, H - 0.7, 2.0, '#fff4df', 7, 10);
    api.light(-2.5, H - 0.7, 1.8, '#fff4df', 7, 10);
  };

})();


// ===== enhance library =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
window.__ROOM_BUILDERS.library = function (g, api, ctx) {
  const W = ctx.w, D = ctx.d, H = ctx.h;
  const wood = '#8b6243', darkWood = '#65452f', stone = '#d8d0c3';
  const green = '#476b5c', cream = '#eee7d8', metal = '#3e4545';
  const bookColors = ['#7f4b43','#a66a4f','#b48a55','#5e7770','#536b83','#7b6b87','#9a8c73','#465e56','#b59a79','#8d6259'];
  const rng = (() => { let s = 731; return () => ((s = s * 16807 % 2147483647) / 2147483647); })();

  // 四组沿 z 方向排列的高书架，分列大厅左右两侧
  const shelfX = [-6.2, 6.2];
  const shelfZ = [-4.65, -1.25, 2.15, 5.55];
  const categories = ['文学区', '历史区', '科技区', '社科区'];
  shelfX.forEach((sx, side) => {
    shelfZ.forEach((sz, index) => {
      const depth = 0.62, length = 2.2, height = 2.1;
      api.box(g, sx, 0.04, sz, depth + 0.08, 0.08, length + 0.08, darkWood);
      api.box(g, sx - 0.25, height / 2, sz, 0.06, height, length, darkWood);
      api.box(g, sx + 0.25, height / 2, sz, 0.06, height, length, darkWood);
      for (let p = 0; p < 5; p++) {
        const yy = 0.12 + p * 0.4;
        api.box(g, sx, yy, sz, depth, 0.045, length, wood);
        [-1, 1].forEach(face => {
          const bx = sx + face * 0.19;
          let cursor = -length / 2 + 0.075;
          const count = 22 + Math.floor(rng() * 5);
          for (let j = 0; j < count; j++) {
            const bw = 0.032 + rng() * 0.018;
            const bh = 0.24 + rng() * 0.085;
            if (cursor + bw > length / 2 - 0.05) break;
            api.box(g, bx, yy + 0.0225 + bh / 2, sz + cursor + bw / 2,
              0.16, bh, bw * 0.94, bookColors[(j + p * 3 + index + side) % bookColors.length]);
            if (j % 3 === 0) api.box(g, bx + face * 0.081, yy + 0.14, sz + cursor + bw / 2, 0.004, 0.018, bw * 0.7, cream);
            cursor += bw + 0.003;
          }
        });
      }
      api.box(g, sx, 1.2, sz - length / 2, depth, 2.05, 0.05, wood);
      api.box(g, sx, 1.2, sz + length / 2, depth, 2.05, 0.05, wood);
      api.box(g, sx, height + 0.02, sz, depth + 0.08, 0.06, length + 0.08, wood);
      api.box(g, sx + (side === 0 ? 0.34 : -0.34), 2.28, sz, 0.05, 0.28, 0.95, green);
      api.label(g, categories[index], sx + (side === 0 ? 0.38 : -0.38), 2.28, sz,
        0.9, 0.25, '#f4eddd', '', side === 0 ? Math.PI / 2 : -Math.PI / 2);
      api.solid(sx - depth / 2, sz - length / 2, sx + depth / 2, sz + length / 2);
    });
  });

  // 北墙宣传主景与两侧装饰书架
  const northZ = -D / 2 + 0.08;
  api.box(g, 0, 3.55, northZ, 6.6, 1.45, 0.1, '#e7dfd0');
  api.box(g, 0, 3.55, northZ + 0.055, 6.25, 1.2, 0.04, '#f4efe5');
  api.label(g, '知行阁', 0, 3.82, northZ + 0.09, 4.2, 0.72, '#8c5b36', '', 0);
  api.label(g, '志存高远  责任为先', 0, 3.18, northZ + 0.1, 4.7, 0.36, green, '', 0);
  api.light(0, 4.25, -7.1, '#ffe2ad', 7, 10);
  [-5.1, 5.1].forEach(x => {
    api.box(g, x, 1.08, northZ + 0.25, 2.3, 2.16, 0.48, wood);
    api.box(g, x, 1.08, northZ + 0.5, 2.08, 2.0, 0.04, '#49372c');
    for (let row = 0; row < 5; row++) {
      const yy = 0.16 + row * 0.39;
      api.box(g, x, yy, northZ + 0.31, 2.2, 0.045, 0.52, darkWood);
      for (let j = 0; j < 25; j++) {
        const bh = 0.23 + rng() * 0.09;
        api.box(g, x - 1.0 + j * 0.083, yy + 0.023 + bh / 2, northZ + 0.46,
          0.07, bh, 0.25, bookColors[(j + row * 2) % bookColors.length]);
      }
    }
    api.solid(x - 1.15, -D / 2, x + 1.15, northZ + 0.55);
  });

  // 中央借阅服务总台
  const cz = -6.45;
  api.box(g, 0, 0.46, cz, 4.5, 0.92, 1.05, stone);
  api.box(g, 0, 0.47, cz + 0.53, 4.1, 0.64, 0.03, '#c4b8a7');
  for (let i = -3; i <= 3; i++) api.box(g, i * 0.58, 0.47, cz + 0.55, 0.025, 0.58, 0.02, '#a99d8d');
  api.box(g, 0, 0.965, cz, 4.68, 0.09, 1.2, wood);
  api.box(g, 0, 1.12, cz + 0.59, 1.4, 0.25, 0.04, green);
  api.label(g, '借阅服务', 0, 1.12, cz + 0.62, 1.32, 0.22, '#f5ecda', '', 0);
  [-1.35, 1.35].forEach((x, i) => {
    api.box(g, x, 1.04, cz - 0.05, 0.46, 0.04, 0.3, metal);
    api.box(g, x, 1.2, cz - 0.05, 0.06, 0.3, 0.06, metal);
    api.box(g, x, 1.39, cz - 0.05, 0.68, 0.43, 0.055, '#30383b');
    api.box(g, x, 1.39, cz - 0.02, 0.61, 0.36, 0.01, '#b9d2cf', { emissive: '#7ea9a5', emissiveIntensity: 0.2 });
  });
  [-0.7, 0.65].forEach((x, i) => {
    for (let k = 0; k < 4 + i; k++) api.box(g, x, 1.035 + k * 0.042, cz + 0.2, 0.38, 0.04, 0.27, bookColors[(k + i * 3) % bookColors.length], { ry: (k % 2) * 0.04 });
  });
  [-0.25, 2.0].forEach(x => {
    api.cyl(g, x, 1.035, cz + 0.18, 0.12, 0.14, 0.04, metal);
    api.cyl(g, x, 1.24, cz + 0.18, 0.018, 0.018, 0.38, metal);
    api.cyl(g, x, 1.45, cz + 0.18, 0.1, 0.2, 0.16, green);
  });
  api.solid(-2.34, cz - 0.6, 2.34, cz + 0.6);

  // 六张阅览桌，四椅、书堆与台灯
  const tableXs = [-2.55, 2.55], tableZs = [0.2, -2.25, -4.7];
  tableXs.forEach((tx, col) => tableZs.forEach((tz, row) => {
    api.box(g, tx, 0.72, tz, 1.9, 0.06, 1.05, wood);
    api.box(g, tx, 0.67, tz, 1.68, 0.06, 0.86, darkWood);
    [-0.82, 0.82].forEach(dx => [-0.4, 0.4].forEach(dz =>
      api.box(g, tx + dx, 0.34, tz + dz, 0.065, 0.68, 0.065, darkWood)));
    [-0.47, 0.47].forEach(side => [-0.48, 0.48].forEach(dx => {
      const cx = tx + dx, chairZ = tz + side * 0.94;
      api.box(g, cx, 0.43, chairZ, 0.45, 0.055, 0.44, wood);
      [-0.18, 0.18].forEach(lx => [-0.17, 0.17].forEach(lz =>
        api.box(g, cx + lx, 0.21, chairZ + lz, 0.04, 0.42, 0.04, darkWood)));
      const backZ = chairZ + side * 0.2;
      api.box(g, cx, 0.69, backZ, 0.45, 0.45, 0.045, wood);
      api.box(g, cx, 0.77, backZ - side * 0.025, 0.36, 0.16, 0.02, green);
    }));
    [-0.38, 0.38].forEach((lx, li) => {
      const lxPos = tx + lx;
      api.cyl(g, lxPos, 0.77, tz, 0.1, 0.12, 0.035, metal);
      api.cyl(g, lxPos, 0.97, tz, 0.015, 0.015, 0.4, metal);
      api.cyl(g, lxPos, 1.18, tz, 0.09, 0.18, 0.15, green);
      api.cyl(g, lxPos, 1.115, tz, 0.07, 0.13, 0.02, '#fff0c7', { emissive: '#ffd98e', emissiveIntensity: 1.1 });
    });
    for (let s = 0; s < 3; s++) {
      const bx = tx - 0.62 + s * 0.6, bz = tz + (s % 2 ? 0.18 : -0.2);
      for (let k = 0; k < 3 + ((s + row) % 2); k++)
        api.box(g, bx, 0.77 + k * 0.038, bz, 0.3, 0.035, 0.22, bookColors[(s * 3 + k + col) % bookColors.length], { ry: (k - 1) * 0.035 });
    }
    api.solid(tx - 0.98, tz - 1.2, tx + 0.98, tz + 1.2);
  }));

  // 两侧墙面高窗、窗框与窗台
  const windowZs = [-5.7, -2.8, 0.1, 3.0];
  [-1, 1].forEach(side => {
    const wx = side * (W / 2 - 0.075);
    windowZs.forEach(z => {
      api.box(g, wx, 3.75, z, 0.06, 1.45, 2.05, '#eef3ef', { opacity: 0.82 });
      api.box(g, wx - side * 0.03, 3.75, z - 1.05, 0.1, 1.62, 0.1, cream);
      api.box(g, wx - side * 0.03, 3.75, z + 1.05, 0.1, 1.62, 0.1, cream);
      api.box(g, wx - side * 0.03, 4.53, z, 0.1, 0.1, 2.2, cream);
      api.box(g, wx - side * 0.03, 2.98, z, 0.14, 0.1, 2.2, cream);
      api.box(g, wx - side * 0.035, 3.75, z, 0.08, 1.5, 0.05, cream);
      api.box(g, wx - side * 0.035, 3.75, z, 0.08, 0.05, 2.1, cream);
    });
    api.label(g, '静心阅读  书海求知', side * (W / 2 - 0.11), 2.42, -1.3, 3.3, 0.32,
      green, '#eee8dc', side === -1 ? Math.PI / 2 : -Math.PI / 2);
  });

  // 入口内侧地垫与导览立牌（避开门口禁放区）
  api.box(g, 0, 0.012, 3.45, 3.2, 0.02, 1.4, '#a99b82');
  api.box(g, -2.5, 0.5, 4.2, 0.56, 1.0, 0.42, darkWood);
  api.box(g, -2.5, 1.22, 4.2, 0.82, 0.5, 0.07, green);
  api.label(g, '阅览导览', -2.5, 1.24, 4.25, 0.74, 0.3, '#f5ecda', '', 0);

  api.light(-4, H - 0.6, -1.5, '#fff0d5', 9, 14);
  api.light(4, H - 0.6, -1.5, '#fff0d5', 9, 14);
  api.light(0, H - 0.6, 3.5, '#fff2dc', 8, 13);
};


// ===== enhance dorm =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
window.__ROOM_BUILDERS.dorm = function (g, api, ctx) {
  const W = ctx.w, D = ctx.d, H = ctx.h;
  const palettes = ['#9ec5c9', '#c9b3cf', '#e5b7a8', '#b8cfa9'];
  const sum = Array.from(ctx.name || '').reduce((a, c) => a + c.charCodeAt(0), 0);
  const wood = '#b58d67', metal = '#7f8992', cream = '#f1ece2', white = '#f4f1eb';

  [-1, 1].forEach(side => {
    [-2.35, 1.05].forEach((zc, bi) => {
      const x = side * (W / 2 - 0.66);
      const inner = -side;
      const quilt = palettes[(sum + bi + (side > 0 ? 2 : 0)) % 4];
      // 四根金属床柱与床架
      [-0.5, 0.5].forEach(dx => [-0.94, 0.94].forEach(dz => {
        api.cyl(g, x + dx, 0.88, zc + dz, 0.027, 0.027, 1.76, metal, { seg: 12 });
      }));
      api.box(g, x, 1.56, zc, 1.08, 0.08, 2.0, wood);
      api.box(g, x, 1.67, zc, 1.0, 0.15, 1.94, cream);
      api.box(g, x, 1.77, zc + 0.14, 1.01, 0.07, 1.5, quilt);
      api.box(g, x, 1.82, zc - 0.42, 0.65, 0.1, 0.28, quilt);
      [-0.25, 0.25].forEach(dx => api.box(g, x + dx, 1.79, zc - 0.76, 0.42, 0.1, 0.3, '#faf6ee'));
      // 护栏与梯子
      const gx = x + inner * 0.53;
      api.box(g, gx, 1.98, zc - 0.35, 0.035, 0.035, 1.12, metal);
      [-0.86, 0.18].forEach(dz => api.box(g, gx, 1.85, zc + dz, 0.03, 0.3, 0.03, metal));
      const lx = x + inner * 0.6, lz = zc + 0.56;
      [-0.2, 0.2].forEach(dz => api.box(g, lx, 0.8, lz + dz, 0.035, 1.6, 0.035, metal));
      for (let r = 0; r < 5; r++) api.box(g, lx, 0.3 + r * 0.3, lz, 0.05, 0.035, 0.42, metal);

      // 床下书桌、抽屉柜
      api.box(g, x, 0.725, zc, 0.94, 0.05, 1.78, wood);
      api.box(g, x + side * 0.39, 0.36, zc + 0.49, 0.16, 0.72, 0.55, '#d8c6ad');
      for (let d = 0; d < 3; d++) {
        api.box(g, x + inner * 0.45, 0.2 + d * 0.21, zc + 0.49, 0.025, 0.18, 0.49, '#eee5d8');
        api.box(g, x + inner * 0.47, 0.2 + d * 0.21, zc + 0.49, 0.025, 0.02, 0.12, metal);
      }
      // 桌上层书架
      api.box(g, x + side * 0.36, 1.03, zc, 0.18, 0.03, 1.7, wood);
      api.box(g, x + side * 0.44, 0.88, zc, 0.03, 0.28, 1.7, wood);
      [-0.82, 0.82].forEach(dz => api.box(g, x + side * 0.36, 0.88, zc + dz, 0.18, 0.28, 0.03, wood));
      const bookColors = ['#8ba5ad', '#c89786', '#a6b38d', '#b6a4bd', '#d1b982'];
      for (let b = 0; b < 7; b++) {
        api.box(g, x + side * 0.34, 0.91, zc - 0.62 + b * 0.09, 0.12, 0.22 + (b % 2) * 0.03, 0.065, bookColors[b % 5]);
      }

      // 笔记本电脑
      const dx = x + inner * 0.05, dz = zc - 0.15;
      api.box(g, dx, 0.762, dz, 0.36, 0.022, 0.27, '#4e555d', { ry: Math.PI / 2 });
      api.box(g, dx + inner * 0.13, 0.89, dz, 0.018, 0.26, 0.36, '#4e555d');
      api.box(g, dx + inner * 0.12, 0.89, dz, 0.01, 0.21, 0.3, '#9ec5ce', { emissive: '#6b8990', emissiveIntensity: 0.2 });
      api.box(g, dx, 0.776, dz, 0.22, 0.006, 0.25, '#30353a');
      // 台灯
      const tx = x + side * 0.18, tz = zc - 0.65;
      api.cyl(g, tx, 0.775, tz, 0.1, 0.11, 0.03, '#77858b');
      api.cyl(g, tx, 0.99, tz, 0.015, 0.015, 0.42, '#77858b');
      api.cyl(g, tx, 1.2, tz, 0.06, 0.14, 0.16, '#f3d89a', { emissive: '#ffd98a', emissiveIntensity: 0.8 });
      // 书、水杯、笔筒
      for (let b = 0; b < 3; b++) api.box(g, x - inner * 0.1, 0.77 + b * 0.035, zc + 0.5, 0.28 - b * 0.02, 0.032, 0.22, bookColors[(b + bi) % 5]);
      api.cyl(g, x + inner * 0.2, 0.81, zc + 0.24, 0.04, 0.04, 0.12, '#d9e4df');
      api.cyl(g, x + side * 0.12, 0.82, zc - 0.42, 0.045, 0.045, 0.14, '#b3c3c9');

      // 椅子与地毯
      const cx = x + inner * 0.86 + (bi ? 0.05 : -0.04);
      api.box(g, cx, 0.01, zc, 0.9, 0.01, 1.45, bi % 2 ? '#d9cbb8' : '#ccd7d2');
      api.box(g, cx, 0.45, zc, 0.43, 0.06, 0.43, '#d7c8b5');
      [-0.17, 0.17].forEach(dx2 => [-0.17, 0.17].forEach(dz2 => api.box(g, cx + dx2, 0.22, zc + dz2, 0.035, 0.44, 0.035, metal)));
      api.box(g, cx + inner * 0.2, 0.69, zc, 0.045, 0.42, 0.43, wood);
      api.solid(x - 0.58, zc - 1.02, x + 0.58, zc + 1.02);
    });
  });

  // 北墙四门衣柜
  const wz = -D / 2 + 0.31;
  api.box(g, 0, 1.05, wz, 3.6, 2.1, 0.56, '#c7ad8c');
  for (let i = 0; i < 4; i++) {
    const x = -1.35 + i * 0.9;
    api.box(g, x, 1.06, wz + 0.29, 0.86, 2.02, 0.025, i % 2 ? '#dfd2be' : '#e7dac7');
    api.box(g, x + (i % 2 ? -0.33 : 0.33), 1.08, wz + 0.32, 0.025, 0.24, 0.03, '#6f6a63');
  }
  api.solid(-1.8, wz - 0.3, 1.8, wz + 0.32);

  // 饮水机与绿植
  api.box(g, 2.45, 0.5, -D / 2 + 0.3, 0.4, 1.0, 0.4, '#e8ecec');
  api.cyl(g, 2.45, 1.22, -D / 2 + 0.3, 0.13, 0.15, 0.42, '#9dc8d5', { opacity: 0.75 });
  api.box(g, 2.45, 0.77, -D / 2 + 0.52, 0.28, 0.06, 0.08, '#778c95');
  api.cyl(g, 3.3, 0.22, -D / 2 + 0.34, 0.22, 0.17, 0.44, '#b9846d');
  api.ball(g, 3.3, 0.7, -D / 2 + 0.34, 0.35, '#70966d', { sy: 1.15 });
  api.ball(g, 3.12, 0.94, -D / 2 + 0.36, 0.25, '#85aa7d');
  api.ball(g, 3.47, 1.0, -D / 2 + 0.3, 0.27, '#628c65');

  // 北墙窗户与窗帘
  const wy = 2.66, wzz = -D / 2 + 0.06;
  api.box(g, 0, wy, wzz, 2.65, 0.72, 0.04, '#c5dce3', { emissive: '#dce9ec', emissiveIntensity: 0.25 });
  api.box(g, 0, wy + 0.37, wzz + 0.02, 2.8, 0.06, 0.09, white);
  api.box(g, 0, wy - 0.37, wzz + 0.04, 2.85, 0.07, 0.14, white);
  api.box(g, 0, wy, wzz + 0.03, 0.05, 0.74, 0.07, white);
  [-1.43, 1.43].forEach(x => api.box(g, x, 2.53, wzz + 0.09, 0.25, 1.24, 0.08, '#b8ced8'));

  api.label(g, '志存高远 责任为先', 0, 3.08, -D / 2 + 0.09, 2.5, 0.24, '#526c68', '#f4efe5', 0);
  api.label(g, '温馨寝室 · 共同成长', 0, 1.28, -D / 2 + 0.6, 1.8, 0.22, '#6d6256', '', 0);

  api.light(-2.5, H - 0.6, 0, '#fff4df', 7, 11);
  api.light(2.5, H - 0.6, 0, '#fff4df', 7, 11);
  api.light(0, 2.8, -3.4, '#eef6ff', 5, 8);
};


// ===== enhance gym =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
window.__ROOM_BUILDERS.gym = function (g, api, ctx) {
  const W = ctx.w || 26, D = ctx.d || 16, H = ctx.h || 9;

  // 球场划线
  const line = (x, z, w, d, c = '#f4f1e8') => api.box(g, x, 0.012, z, w, 0.02, d, c);
  const cw = 21, cd = 12;
  line(0, -cd / 2, cw, 0.08); line(0, cd / 2, cw, 0.08);
  line(-cw / 2, 0, 0.08, cd); line(cw / 2, 0, 0.08, cd);
  line(0, 0, 0.08, cd, '#9c3030');
  for (let i = 0; i < 24; i++) {
    const a = i * Math.PI * 2 / 24;
    api.box(g, Math.cos(a) * 1.8, 0.013, Math.sin(a) * 1.8, 0.48, 0.021, 0.07, '#f4f1e8', { ry: -a });
  }
  for (const s of [-1, 1]) {
    const bx = s * (cw / 2 - 1.2);
    line(bx - s * 1.2, -1.2, 2.4, 0.07);
    line(bx - s * 1.2, 1.2, 2.4, 0.07);
    line(bx - s * 2.4, 0, 0.07, 2.47);
    for (let i = 0; i < 14; i++) {
      const a = -Math.PI / 2 + (i + 0.5) * Math.PI / 14;
      const x = bx - s * 2.4 + Math.cos(a) * 1.8 * -s;
      const z = Math.sin(a) * 1.8;
      api.box(g, x, 0.013, z, 0.44, 0.021, 0.065, '#f4f1e8', { ry: -a * s });
    }
    for (let i = 0; i < 28; i++) {
      const a = -Math.PI * 0.43 + i * Math.PI * 0.86 / 28;
      const r = 6.1;
      const x = s * (cw / 2 - 1.2) + Math.cos(a) * r * s;
      const z = Math.sin(a) * r;
      if (Math.abs(z) < 5.8) api.box(g, x, 0.013, z, 0.73, 0.021, 0.065, '#9c3030', { ry: -a });
    }
  }

  // 篮球架，局部 +z 为篮筐朝向
  function hoop(x, z, ry) {
    const tr = (lx, lz) => [x + lx * Math.cos(ry) + lz * Math.sin(ry), z - lx * Math.sin(ry) + lz * Math.cos(ry)];
    const part = (fn, ...args) => {
      const [px, pz] = tr(arguments[0], arguments[1]);
      fn(...[px, arguments[1] === undefined ? 0 : arguments[2], pz, ...arguments.slice(3)]);
    };
    const boxL = (lx, y, lz, w, h, d, c, extra) => {
      const [px, pz] = tr(lx, lz);
      api.box(g, px, y, pz, w, h, d, c, Object.assign({ ry }, extra || {}));
    };
    boxL(0, 0.14, -1.45, 1.2, 0.28, 1.25, '#28313d');
    boxL(0, 0.32, -1.35, 0.7, 0.12, 0.65, '#d79a32');
    boxL(0, 2.1, -1.55, 0.34, 3.9, 0.34, '#33414f');
    boxL(0, 3.75, -0.78, 0.2, 0.2, 1.75, '#455362');
    boxL(0, 3.4, -0.55, 0.14, 0.72, 1.3, '#455362');
    // 篮板与边框
    boxL(0, 3.45, 0, 1.8, 1.05, 0.06, '#dcebf2');
    boxL(0, 3.96, 0.035, 1.84, 0.06, 0.04, '#ffffff');
    boxL(0, 2.94, 0.035, 1.84, 0.06, 0.04, '#ffffff');
    boxL(-0.89, 3.45, 0.035, 0.06, 1.06, 0.04, '#ffffff');
    boxL(0.89, 3.45, 0.035, 0.06, 1.06, 0.04, '#ffffff');
    boxL(0, 3.34, 0.04, 0.62, 0.05, 0.035, '#e87524');
    boxL(0, 2.79, 0.04, 0.62, 0.05, 0.035, '#e87524');
    boxL(-0.29, 3.065, 0.04, 0.05, 0.58, 0.035, '#e87524');
    boxL(0.29, 3.065, 0.04, 0.05, 0.58, 0.035, '#e87524');
    // 篮筐圆环
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI * 2 / 12, na = (i + 1) * Math.PI * 2 / 12;
      const lx = (Math.cos(a) + Math.cos(na)) * 0.1125;
      const lz = 0.32 + (Math.sin(a) + Math.sin(na)) * 0.1125;
      const [px, pz] = tr(lx, lz);
      api.cyl(g, px, 3.05, pz, 0.022, 0.022, 0.13, '#e87524', { rz: Math.PI / 2, ry: -a + Math.PI / 2 });
    }
    boxL(0, 3.05, 0.12, 0.08, 0.06, 0.25, '#e87524');
    // 篮网
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI * 2 / 10;
      const lx = Math.cos(a) * 0.18, lz = 0.32 + Math.sin(a) * 0.18;
      const tx = Math.cos(a) * 0.11, tz = 0.32 + Math.sin(a) * 0.11;
      const mx = (lx + tx) / 2, mz = (lz + tz) / 2;
      const [px, pz] = tr(mx, mz);
      const len = Math.hypot(lx - tx, 0.42, lz - tz);
      api.box(g, px, 2.84, pz, 0.018, len, 0.018, '#ffffff', { rx: 0.35 * Math.sin(a), rz: -0.35 * Math.cos(a), ry });
    }
    api.solid(x - 0.75, z - 2.2, x + 0.75, z - 0.5);
  }
  hoop(0, -3.5, 0);
  hoop(-8, -3.5, Math.PI / 2);

  // 两侧四级看台与座椅
  const seatCols = ['#a9413e', '#345d89'];
  for (const side of [-1, 1]) {
    for (let row = 0; row < 4; row++) {
      const x = side * (10.7 + row * 0.72);
      const top = 0.38 * (row + 1);
      api.box(g, x, top / 2, 0, 0.7, top, 13.6, '#77818c');
      for (let i = 0; i < 16; i++) {
        const z = -6.35 + i * (12.7 / 15);
        const c = seatCols[(i + row) % 2];
        api.box(g, x, top + 0.2, z, 0.46, 0.08, 0.48, c);
        api.box(g, x + side * 0.2, top + 0.45, z, 0.08, 0.5, 0.48, c);
        api.box(g, x - side * 0.12, top + 0.1, z, 0.06, 0.2, 0.4, '#353d47');
      }
    }
    api.solid(side > 0 ? 10.3 : -14, -7, side > 0 ? 14 : -10.3, 7);
  }

  // 北墙宣传与电子记分牌
  api.label(g, '主队  88 : 76  客队', 0, 7.35, -D / 2 + 0.1, 5.2, 1.05, '#ffe16a', '#183358', 0);
  api.label(g, '团结拼搏 · 强健体魄', -6.4, 6.45, -D / 2 + 0.1, 4.8, 0.65, '#fff2d0', '#9e3535', 0);
  api.label(g, '志存高远 责任为先', 6.4, 6.45, -D / 2 + 0.1, 4.8, 0.65, '#fff2d0', '#274f73', 0);
  api.label(g, '校园篮球联赛', 0, 5.95, -D / 2 + 0.11, 3.2, 0.48, '#f7e8c3', '#b04b36', 0);

  api.light(-6, H - 0.8, 0, '#fff4df', 8, 18);
  api.light(6, H - 0.8, 0, '#fff4df', 8, 18);
  api.light(0, H - 0.8, -3.5, '#fff8e8', 9, 16);
};


// ===== dorm v3 wrapped =====
window.__ROOM_BUILDERS = window.__ROOM_BUILDERS || {};
window.__ROOM_BUILDERS.dorm = function (g, api, ctx) {
  const W = ctx.w, D = ctx.d, H = ctx.h;
  const metal = '#59636e', wood = '#d9c3a3', woodDark = '#b89c78';
  const deskWood = '#e5d2b5', sheet = '#f5efe4', white = '#ffffff';
  const quiltColors = ['#e8909c', '#7ec8b8', '#7fb4e0', '#f0cf7a'];
  const bookColors = ['#668fb5', '#73ad9d', '#c97870', '#d2ad62', '#8d82ad'];
  let bi = 0;

  function shelfBook(x, y, z, h, c, alongZ) {
    if (alongZ) api.box(g, x, y, z, 0.18, h, 0.055, c);
    else api.box(g, x, y, z, 0.055, h, 0.18, c);
  }

  for (const bx of [-3.6, 3.6]) {
    const sx = bx < 0 ? -1 : 1;
    for (const bz of [-2.2, 2.2]) {
      const qc = quiltColors[bi++ % 4];
      // 四根立柱与床架
      for (const ox of [-0.495, 0.495]) {
        for (const oz of [-0.97, 0.97]) {
          api.box(g, bx + ox, 0.975, bz + oz, 0.06, 1.95, 0.06, metal);
        }
      }
      api.box(g, bx, 1.62, bz, 1.05, 0.06, 2.0, metal);
      api.box(g, bx, 1.66, bz, 1.0, 0.02, 1.95, woodDark);
      // 床垫、显眼被子、折叠被、枕头
      api.box(g, bx, 1.71, bz, 1.0, 0.12, 1.95, sheet);
      api.box(g, bx, 1.84, bz + 0.28, 0.95, 0.14, 1.15, qc);
      api.box(g, bx, 1.915, bz + 0.66, 0.78, 0.11, 0.38, qc);
      api.box(g, bx, 1.985, bz + 0.66, 0.74, 0.03, 0.35, '#fff4e8');
      api.box(g, bx, 1.845, bz - 0.68, 0.62, 0.15, 0.38, white);
      api.box(g, bx, 1.91, bz - 0.68, 0.5, 0.015, 0.3, qc);
      // 床外侧护栏和床尾横杆
      api.box(g, bx - sx * 0.52, 1.95, bz, 0.045, 0.045, 1.85, metal);
      for (const oz of [-0.85, 0, 0.85]) api.box(g, bx - sx * 0.52, 1.83, bz + oz, 0.04, 0.25, 0.04, metal);
      api.box(g, bx, 1.86, bz - 0.99, 1.0, 0.045, 0.045, metal);

      // 下铺书桌
      const dx = bx - sx * 0.04;
      api.box(g, dx, 0.725, bz, 0.95, 0.05, 1.8, deskWood);
      for (const ox of [-0.41, 0.41]) for (const oz of [-0.82, 0.82]) {
        api.box(g, dx + ox, 0.35, bz + oz, 0.055, 0.7, 0.055, woodDark);
      }
      api.box(g, dx + sx * 0.41, 0.4, bz, 0.05, 0.6, 1.62, wood);
      // 笔记本电脑
      const lx = dx - sx * 0.06, lz = bz + 0.05;
      api.box(g, lx, 0.76, lz, 0.36, 0.02, 0.25, '#bfc5cb');
      api.box(g, lx + sx * 0.11, 0.87, lz, 0.025, 0.24, 0.36, '#aeb6bf');
      api.box(g, lx + sx * 0.095, 0.87, lz, 0.008, 0.21, 0.33, '#1c2530', { emissive: '#29445e', emissiveIntensity: 0.45 });
      // 台灯
      const tx = dx + sx * 0.29, tz = bz - 0.62;
      api.cyl(g, tx, 0.765, tz, 0.09, 0.1, 0.03, '#d8d0c4', { seg: 16 });
      api.cyl(g, tx, 0.93, tz, 0.016, 0.016, 0.31, metal, { seg: 10 });
      api.cyl(g, tx, 1.1, tz, 0.08, 0.13, 0.14, '#ffe49c', { emissive: '#ffe49c', emissiveIntensity: 0.9, seg: 16 });
      // 书堆、水杯
      const bpx = dx - sx * 0.27, bpz = bz + 0.63;
      for (let i = 0; i < 5; i++) api.box(g, bpx + (i % 2) * 0.01, 0.77 + i * 0.04, bpz, 0.28, 0.04, 0.2, bookColors[i]);
      api.cyl(g, dx - sx * 0.3, 0.815, bz - 0.42, 0.045, 0.04, 0.13, '#76aebe', { seg: 14 });

      // 桌上两层书架格与书脊
      const shx = dx + sx * 0.34;
      for (const sy of [1.18, 1.52]) {
        api.box(g, shx, sy, bz, 0.25, 0.035, 1.72, wood);
        for (let j = 0; j < 12; j++) {
          const hh = 0.2 + (j % 3) * 0.025;
          api.box(g, shx - sx * 0.03, sy + 0.018 + hh / 2, bz - 0.72 + j * 0.125, 0.16, hh, 0.075, bookColors[(j + bi) % bookColors.length]);
        }
      }
      api.box(g, shx, 1.69, bz, 0.25, 0.035, 1.72, wood);
      for (const oz of [-0.84, 0.84]) api.box(g, shx, 1.2, bz + oz, 0.24, 1.0, 0.035, woodDark);

      // 椅子（朝桌子的方向）
      const cx = dx - sx * 0.76, cz = bz + 0.05;
      api.box(g, cx, 0.425, cz, 0.46, 0.05, 0.46, '#8aa6b2');
      api.box(g, cx - sx * 0.21, 0.675, cz, 0.05, 0.45, 0.46, '#8aa6b2');
      for (const ox of [-0.19, 0.19]) for (const oz of [-0.19, 0.19]) {
        api.box(g, cx + ox, 0.2, cz + oz, 0.04, 0.4, 0.04, metal);
      }
      // 内侧梯子：竖杆与四档
      const lx0 = bx - sx * 0.58;
      for (const oz of [-0.24, 0.24]) api.box(g, lx0, 0.82, bz + oz, 0.045, 1.58, 0.045, metal, { rz: sx * 0.12 });
      for (let k = 0; k < 4; k++) api.box(g, lx0 - sx * (k - 1.5) * 0.012, 0.28 + k * 0.37, bz, 0.055, 0.04, 0.52, metal);

      api.solid(bx - 0.55, bz - 1.0, bx + 0.55, bz + 1.0);
      api.solid(Math.min(cx, dx) - 0.5, bz - 0.9, Math.max(cx, dx) + 0.5, bz + 0.9);
    }
  }

  // 北墙四个衣柜
  const nz = -D / 2 + 0.29;
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 1.0;
    api.box(g, x, 0.975, nz, 0.9, 1.95, 0.55, wood);
    api.box(g, x, 0.99, nz + 0.278, 0.012, 1.88, 0.01, '#9d866c');
    api.box(g, x - 0.06, 1.05, nz + 0.292, 0.025, 0.22, 0.025, '#272727');
    api.box(g, x + 0.06, 1.05, nz + 0.292, 0.025, 0.22, 0.025, '#272727');
    api.box(g, x, 1.96, nz, 0.93, 0.035, 0.58, woodDark);
  }
  api.solid(-2.05, nz - 0.3, 2.05, nz + 0.32);

  // 饮水机与绿植
  const wx = -3.05;
  api.box(g, wx, 0.53, nz, 0.42, 1.06, 0.42, '#f4f5f6');
  api.box(g, wx, 0.78, nz + 0.216, 0.26, 0.25, 0.02, '#516d7d');
  api.cyl(g, wx - 0.06, 0.86, nz + 0.24, 0.018, 0.018, 0.04, '#b44d4d');
  api.cyl(g, wx + 0.06, 0.86, nz + 0.24, 0.018, 0.018, 0.04, '#4778b8');
  api.cyl(g, wx, 1.25, nz, 0.16, 0.16, 0.32, '#63a9d9', { opacity: 0.85, seg: 20 });
  api.ball(g, wx, 1.41, nz, 0.16, '#63a9d9', { sy: 0.45 });
  api.cyl(g, wx, 1.06, nz, 0.13, 0.13, 0.08, '#3e79a4');

  const px = 3.05;
  api.cyl(g, px, 0.23, nz, 0.23, 0.17, 0.46, '#8b5d3b', { seg: 18 });
  api.cyl(g, px, 0.47, nz, 0.24, 0.24, 0.04, '#73492e', { seg: 18 });
  api.ball(g, px, 0.88, nz, 0.38, '#568b57', { sy: 1.2 });
  api.ball(g, px - 0.2, 0.73, nz + 0.05, 0.24, '#6ba364');
  api.ball(g, px + 0.22, 0.78, nz - 0.04, 0.25, '#4d7f50');
  api.solid(px - 0.3, nz - 0.3, px + 0.3, nz + 0.3);

  // 北墙横幅
  api.label(g, '志存高远 责任为先', 0, 2.65, -D / 2 + 0.04, 3.2, 0.5, '#ffffff', '#3e729e', 0);
  api.label(g, '温馨四人寝 · 文明新风尚', 0, 2.25, -D / 2 + 0.035, 2.2, 0.24, '#51616e', '#f1e8d8', 0);

  // 左右墙窗户造型与窗帘
  for (const side of [-1, 1]) {
    const x = side * (W / 2 - 0.04);
    for (const wz of [-2.2, 2.2]) {
      api.box(g, x, 2.02, wz, 0.06, 1.38, 2.2, '#f7f7f3');
      api.box(g, x - side * 0.02, 2.02, wz, 0.04, 1.22, 2.02, '#b8dbea', { opacity: 0.88 });
      api.box(g, x - side * 0.045, 2.02, wz, 0.035, 1.25, 0.05, white);
      api.box(g, x - side * 0.045, 2.02, wz, 0.035, 0.05, 2.05, white);
      api.box(g, x - side * 0.07, 1.3, wz, 0.14, 0.08, 2.4, white);
      for (const cz of [wz - 1.27, wz + 1.27]) {
        api.box(g, x - side * 0.08, 2.02, cz, 0.12, 1.72, 0.3, '#e8dec9');
        api.box(g, x - side * 0.1, 1.55, cz, 0.13, 0.09, 0.32, '#c8b99d');
      }
    }
  }

  api.label(g, '上床下桌 · 整洁有序', -W / 2 + 0.07, 2.98, 0, 2.1, 0.24, '#4f6874', '#f4efe5', Math.PI / 2);
  api.label(g, '友爱互助 · 共同成长', W / 2 - 0.07, 2.98, 0, 2.1, 0.24, '#4f6874', '#f4efe5', -Math.PI / 2);

  api.light(-3.6, H - 0.55, 0, '#fff1d8', 7, 10);
  api.light(3.6, H - 0.55, 0, '#fff1d8', 7, 10);
  api.light(0, H - 0.5, -3.2, '#fff5e8', 6, 10);
};