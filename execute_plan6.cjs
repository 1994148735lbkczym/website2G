const fs = require('fs');
const path = 'src/components/WindowLatticeProjects.astro';
let content = fs.readFileSync(path, 'utf8');

// 1. Inject HTML
const htmlAnchor = '  </section>';
const htmlToInject = `  </section>

  <!-- 丝绸飘带层 -->
  <div class="silk-scene js-silk-scene">
    <div class="silk-ring js-silk-ring">
      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">I</div><h2 class="s-title">幻梦</h2><div class="s-sub">ILLUSION</div></div>
      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">II</div><h2 class="s-title">游园</h2><div class="s-sub">GARDEN</div></div>
      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">III</div><h2 class="s-title">镜花</h2><div class="s-sub">MIRROR</div></div>
      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">IV</div><h2 class="s-title">水月</h2><div class="s-sub">WATER</div></div>
      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">V</div><h2 class="s-title">浮生</h2><div class="s-sub">LIFE</div></div>
    </div>
  </div>`;
content = content.replace(htmlAnchor, htmlToInject);

// 2. Inject CSS
const cssAnchor = '</style>';
const cssToInject = `
  /* Silk Ribbons Styles */
  .silk-scene {
    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
    pointer-events: none; z-index: 15;
    perspective: 1200px;
    display: flex; justify-content: center; align-items: center;
    overflow: hidden;
  }
  .silk-ring {
    position: relative;
    width: 0; height: 0; 
    transform-style: preserve-3d;
    will-change: transform;
  }
  .silk-ribbon {
    position: absolute; 
    top: -300px; left: -80px; 
    width: 160px; height: 600px;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    background: linear-gradient(180deg, 
      rgba(210,180,140, 0) 0%, 
      rgba(210,180,140, 0.4) 20%, 
      rgba(210,180,140, 0.5) 50%, 
      rgba(210,180,140, 0.4) 80%, 
      rgba(210,180,140, 0) 100%
    );
    backdrop-filter: blur(8px);
    border-radius: 50% / 10%; 
    box-shadow: 0 0 40px rgba(210,180,140,0.3);
    color: #FDF5E6;
    text-align: center;
    opacity: 0; 
    will-change: transform, opacity;
  }
  .s-num { font-size: 1.5rem; letter-spacing: 0.2em; opacity: 0.6; margin-bottom: 2rem; font-family: 'Bebas Neue', sans-serif;}
  .s-title { 
    writing-mode: vertical-rl; text-orientation: upright;
    font-size: 3.5rem; letter-spacing: 0.3em; font-weight: bold; margin: 0; 
    font-family: "Noto Serif SC", "Songti SC", serif; text-shadow: 0 0 15px rgba(255,255,255,0.6);
  }
  .s-sub { 
    writing-mode: vertical-rl; text-orientation: mixed;
    font-size: 1.2rem; letter-spacing: 0.4em; opacity: 0.6; margin-top: 2rem; font-family: 'Bebas Neue', sans-serif;
  }
</style>`;
content = content.replace(cssAnchor, cssToInject);

// 3. Inject JS GSAP animation
const jsAnchorStart = `    // 取消了摇摄动画，将`;
const jsAnchorEnd = `    // 阶段 3：视窗无尽缩放，跌入壁画宇宙，完美对接到 IMAX 曲面背景，将曲面画卷作为静谧、大气的环境背景固定展示`;

const jsRegex = /    \/\/ 取消了摇摄动画，将[\s\S]*?\/\/ 阶段 3：视窗无尽缩放，跌入壁画宇宙，完美对接到 IMAX 曲面背景，将曲面画卷作为静谧、大气的环境背景固定展示/;

const jsToInject = `    // === 丝绸飞舞与中央悬浮动画 ===
    const silkRibbons = document.querySelectorAll('.js-silk-ribbon');
    const silkRing = document.querySelector('.js-silk-ring');
    
    // 初始化时，把5条丝绸放在屏幕外四周极远处
    const silkStarts = [
      { x: -100, y: -100, rot: -60 }, // 左上飞入
      { x: 100, y: -100, rot: 60 },   // 右上飞入
      { x: -100, y: 100, rot: 45 },   // 左下飞入
      { x: 100, y: 100, rot: -45 },   // 右下飞入
      { x: 0, y: 150, rot: 0 }        // 正下飞入
    ];

    silkRibbons.forEach((ribbon, i) => {
      // 散布到四周
      gsap.set(ribbon, {
        x: silkStarts[i].x + "vw",
        y: silkStarts[i].y + "vh",
        rotationZ: silkStarts[i].rot,
        opacity: 0
      });

      const radius = 350; // 丝绸圆环半径
      const angle = (i * 360) / 5; // 五等分
      
      // 伴随大门无尽放大（unlock），丝绸从四周向中心汇聚，并直接形成3D环
      tl.to(ribbon, {
        x: 0, 
        y: 0, 
        rotationZ: 0, // 竖立
        transform: \`rotateY(\${angle}deg) translateZ(\${radius}px)\`,
        opacity: 1,
        duration: 3, // 和大门放大的时间完美同步
        ease: "power2.out"
      }, "unlock");
    });
    
    // 汇聚完成后开启交互
    tl.set('.js-silk-scene', { pointerEvents: "auto" }, "unlock+=3");

    // 随后圆环在深渊中缓缓自转
    tl.to(silkRing, {
      rotationY: -360,
      ease: "none",
      duration: 4
    }, "unlock+=3");`;

content = content.replace(jsRegex, jsToInject);

fs.writeFileSync(path, content, 'utf8');
console.log('Silk Ribbons injected successfully.');
