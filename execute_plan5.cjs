const fs = require('fs');
const path = 'src/components/WindowLatticeProjects.astro';
let content = fs.readFileSync(path, 'utf8');

// 1. Inject HTML
const htmlAnchor = '  </section>';
const htmlToInject = `  </section>

  <!-- 碎片重组 3D 祭坛层 (完全脱离门缩放) -->
  <div class="altar-scene js-altar-scene">
    <div class="altar-ring js-altar-ring">
      <div class="altar-shard js-altar-shard"><div class="a-num">I</div><h2 class="a-title">幻梦</h2><div class="a-sub">ILLUSION</div></div>
      <div class="altar-shard js-altar-shard"><div class="a-num">II</div><h2 class="a-title">游园</h2><div class="a-sub">GARDEN</div></div>
      <div class="altar-shard js-altar-shard"><div class="a-num">III</div><h2 class="a-title">镜花</h2><div class="a-sub">MIRROR</div></div>
      <div class="altar-shard js-altar-shard"><div class="a-num">IV</div><h2 class="a-title">水月</h2><div class="a-sub">WATER</div></div>
      <div class="altar-shard js-altar-shard"><div class="a-num">V</div><h2 class="a-title">浮生</h2><div class="a-sub">LIFE</div></div>
    </div>
  </div>`;
content = content.replace(htmlAnchor, htmlToInject);

// 2. Inject CSS
const cssAnchor = '</style>';
const cssToInject = `
  /* Altar Shatter & Rebuild Styles */
  .altar-scene {
    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
    pointer-events: none; z-index: 15;
    perspective: 1200px;
    display: flex; justify-content: center; align-items: center;
    overflow: hidden;
  }
  .altar-ring {
    position: relative;
    width: 0; height: 0; 
    transform-style: preserve-3d;
    will-change: transform;
  }
  .altar-shard {
    position: absolute; 
    top: -150px; left: -100px; 
    width: 200px; height: 300px;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 0 30px rgba(0,0,0,0.8), inset 0 0 20px rgba(255,255,255,0.05);
    border-radius: 8px;
    color: #FDF5E6;
    text-align: center;
    opacity: 0; 
    will-change: transform, opacity;
  }
  .a-num { font-size: 1.5rem; letter-spacing: 0.2em; opacity: 0.6; margin-bottom: 0.5rem; font-family: 'Bebas Neue', sans-serif;}
  .a-title { font-size: 4rem; letter-spacing: 0.2em; font-weight: bold; margin: 0; font-family: "Noto Serif SC", "Songti SC", serif; text-shadow: 0 0 15px rgba(255,255,255,0.5);}
  .a-sub { font-size: 1.2rem; letter-spacing: 0.4em; opacity: 0.6; margin-top: 1rem; font-family: 'Bebas Neue', sans-serif;}
</style>`;
content = content.replace(cssAnchor, cssToInject);

// 3. Inject JS GSAP animation
const jsAnchorStart = `    // 取消了摇摄动画，将`;
const jsAnchorEnd = `    // 阶段 3：视窗无尽缩放，跌入壁画宇宙，完美对接到 IMAX 曲面背景，将曲面画卷作为静谧、大气的环境背景固定展示`;

const jsRegex = /    \/\/ 取消了摇摄动画，将[\s\S]*?\/\/ 阶段 3：视窗无尽缩放，跌入壁画宇宙，完美对接到 IMAX 曲面背景，将曲面画卷作为静谧、大气的环境背景固定展示/;

const jsToInject = `    // === 祭坛重组动画 ===
    const altarShards = document.querySelectorAll('.js-altar-shard');
    const altarRing = document.querySelector('.js-altar-ring');
    
    // 初始化时隐形
    gsap.set(altarShards, { opacity: 0 });
    
    // 定义 5 块碎片的初始“散落”位置（大致对应 SVG 原图分布）
    const initialPositions = [
      { x: -30, y: 0, z: -200, rotZ: -10 },   // I: 左大块
      { x: 30, y: 0, z: -100, rotZ: 10 },     // II: 右大块
      { x: -10, y: 30, z: 100, rotZ: 5 },     // III: 左底块
      { x: -15, y: -30, z: 0, rotZ: -15 },    // IV: 左顶块
      { x: 15, y: -30, z: 50, rotZ: 15 }      // V: 右顶块
    ];

    // 门刚开始碎裂(unlock)的第一帧，金蝉脱壳！
    // 隐藏 SVG 原有的文字内容，让碎片“脱离”出来
    tl.set('.ice-content', { opacity: 0 }, "unlock");
    
    altarShards.forEach((shard, i) => {
      // 瞬间在散落位置显形
      tl.set(shard, { 
        x: initialPositions[i].x + "vw", 
        y: initialPositions[i].y + "vh", 
        z: initialPositions[i].z,
        rotationZ: initialPositions[i].rotZ,
        opacity: 0.8 // 冰晶质感
      }, "unlock");

      // 伴随大门无尽放大（放大持续3s），碎片被中心黑洞吸入，并拼合成 3D 环形法阵
      const radius = 350; // 祭坛半径
      const angle = (i * 360) / 5; // 五等分，72度
      
      tl.to(shard, {
        x: 0, // X回归中心
        y: 0, // Y回归中心
        z: 0, 
        rotationZ: 0, // 摆正
        // 关键：向中心汇聚时，直接变幻出 3D 环形的矩阵
        transform: \`rotateY(\${angle}deg) translateZ(\${radius}px)\`,
        opacity: 1,
        duration: 3, // 和大门放大的时间精准同步
        ease: "power3.inOut"
      }, "unlock");
    });
    
    // 重组完成后，祭坛层开启交互（可点可悬停）
    tl.set('.js-altar-scene', { pointerEvents: "auto" }, "unlock+=3");

    // 在接下来的深空漫游里，整个环形祭坛在深渊中心缓缓自转，展示每一个项目
    tl.to(altarRing, {
      rotationY: -360,
      ease: "none",
      duration: 4 // 余下的滚动行程全给祭坛旋转
    }, "unlock+=3");`;

content = content.replace(jsRegex, jsToInject);

fs.writeFileSync(path, content, 'utf8');
console.log('Shatter & Rebuild Altar injected successfully.');
