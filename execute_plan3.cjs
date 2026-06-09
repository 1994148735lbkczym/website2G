const fs = require('fs');
const path = 'src/components/WindowLatticeProjects.astro';
let content = fs.readFileSync(path, 'utf8');

// 1. Inject HTML
const htmlAnchor = '  </section>';
const htmlToInject = `  </section>

  <!-- 3D 发光漂浮文字层 -->
  <div class="floating-text-scene js-floating-scene">
    <div class="f-item js-f-item"><div class="f-num">I</div><h2 class="f-title">幻梦</h2><div class="f-sub">ILLUSION</div></div>
    <div class="f-item js-f-item"><div class="f-num">II</div><h2 class="f-title">游园</h2><div class="f-sub">GARDEN</div></div>
    <div class="f-item js-f-item"><div class="f-num">III</div><h2 class="f-title">镜花</h2><div class="f-sub">MIRROR</div></div>
    <div class="f-item js-f-item"><div class="f-num">IV</div><h2 class="f-title">水月</h2><div class="f-sub">WATER</div></div>
    <div class="f-item js-f-item"><div class="f-num">V</div><h2 class="f-title">浮生</h2><div class="f-sub">LIFE</div></div>
  </div>`;
content = content.replace(htmlAnchor, htmlToInject);

// 2. Inject CSS
const cssAnchor = '</style>';
const cssToInject = `
  /* Minimalist Floating Glowing Text Styles */
  .floating-text-scene {
    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
    pointer-events: none; z-index: 10;
    perspective: 1000px;
    transform-style: preserve-3d;
    display: flex; justify-content: center; align-items: center;
  }
  .f-item {
    position: absolute;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    color: #FDF5E6; 
    font-family: 'Bebas Neue', sans-serif;
    text-align: center;
    will-change: transform, opacity;
    opacity: 0; 
    text-shadow: 0 0 20px rgba(210,180,140,0.8), 0 0 40px rgba(210,180,140,0.5); 
  }
  .f-num {
    font-size: 2rem; letter-spacing: 0.2em; opacity: 0.8; margin-bottom: 0.5rem;
  }
  .f-title {
    font-size: 6rem; letter-spacing: 0.2em; font-weight: bold; margin: 0;
    font-family: "Noto Serif SC", "Songti SC", serif;
  }
  .f-sub {
    font-size: 1.5rem; letter-spacing: 0.4em; opacity: 0.8; margin-top: 1rem;
  }
</style>`;
content = content.replace(cssAnchor, cssToInject);


// 3. Inject JS GSAP animation
const jsAnchorStart = `    // 取消了摇摄动画，将`;
const jsAnchorEnd = `    // 阶段 3：视窗无尽缩放，跌入壁画宇宙，完美对接到 IMAX 曲面背景，将曲面画卷作为静谧、大气的环境背景固定展示`;

const jsRegex = /    \/\/ 取消了摇摄动画，将[\s\S]*?\/\/ 阶段 3：视窗无尽缩放，跌入壁画宇宙，完美对接到 IMAX 曲面背景，将曲面画卷作为静谧、大气的环境背景固定展示/;

const jsToInject = `    // 发光漂浮文字飞越效果
    const floatingItems = document.querySelectorAll('.js-f-item');
    
    // 初始化散布位置
    floatingItems.forEach((item, index) => {
      // 随机散布偏移量
      const offsetX = (Math.random() - 0.5) * 40; // vw
      const offsetY = (Math.random() - 0.5) * 40; // vh
      
      // 设置初始的极深位置
      gsap.set(item, { x: offsetX + "vw", y: offsetY + "vh", z: -1500, scale: 0.5 });
      
      // 计算每个元素的出场时间，错开
      const startTime = 1 + index * 1.5; 
      
      // 1. 从深渊浮现，变亮变大
      tl.to(item, {
        z: 200,          // 向前拉近到眼前
        scale: 1.2,
        opacity: 1,
        duration: 2.5,
        ease: "power2.out"
      }, \`unlock+=\${startTime}\`);
      
      // 2. 擦肩而过，隐入黑暗
      tl.to(item, {
        z: 600,          // 越过摄像机
        opacity: 0,
        scale: 1.8,
        duration: 1.5,
        ease: "power2.in"
      }, \`unlock+=\${startTime + 2.0}\`);
    });`;

content = content.replace(jsRegex, jsToInject);

fs.writeFileSync(path, content, 'utf8');
console.log('Floating Text injected successfully.');
