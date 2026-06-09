const fs = require('fs');
const path = 'src/components/WindowLatticeProjects.astro';
let content = fs.readFileSync(path, 'utf8');

// 1. Inject HTML
const htmlAnchor = '  </section>';
const htmlToInject = `  </section>

  <!-- 纵深时空穿越 (Z-Axis Tunnel) 场景 -->
  <div class="z-tunnel-scene">
    <div class="z-tunnel-camera js-z-camera">
      <div class="z-item js-z-item"><div class="z-num">I</div><h2 class="z-title">幻梦</h2><div class="z-sub">ILLUSION</div></div>
      <div class="z-item js-z-item"><div class="z-num">II</div><h2 class="z-title">游园</h2><div class="z-sub">GARDEN</div></div>
      <div class="z-item js-z-item"><div class="z-num">III</div><h2 class="z-title">镜花</h2><div class="z-sub">MIRROR</div></div>
      <div class="z-item js-z-item"><div class="z-num">IV</div><h2 class="z-title">水月</h2><div class="z-sub">WATER</div></div>
      <div class="z-item js-z-item"><div class="z-num">V</div><h2 class="z-title">浮生</h2><div class="z-sub">LIFE</div></div>
    </div>
  </div>`;
content = content.replace(htmlAnchor, htmlToInject);

// 2. Inject CSS
const cssAnchor = '</style>';
const cssToInject = `
  /* Z-Axis Tunnel Cascade Styles */
  .z-tunnel-scene {
    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
    pointer-events: none; z-index: 10;
    perspective: 800px;
    display: flex; justify-content: center; align-items: center;
    overflow: hidden;
  }
  .z-tunnel-camera {
    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
    transform-style: preserve-3d;
    will-change: transform, opacity;
    opacity: 0; 
  }
  .z-item {
    position: absolute; top: 50%; left: 50%;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    color: #FDF5E6; 
    font-family: 'Bebas Neue', sans-serif;
    text-align: center;
    white-space: nowrap;
    text-shadow: 0 0 20px rgba(210,180,140,0.8), 0 0 60px rgba(210,180,140,0.5);
  }
  .z-num { font-size: 2.5rem; letter-spacing: 0.2em; opacity: 0.8; margin-bottom: 0.5rem; }
  .z-title { font-size: 7rem; letter-spacing: 0.2em; font-weight: bold; margin: 0; font-family: "Noto Serif SC", "Songti SC", serif; }
  .z-sub { font-size: 2rem; letter-spacing: 0.4em; opacity: 0.8; margin-top: 1rem; }
</style>`;
content = content.replace(cssAnchor, cssToInject);

// 3. Inject JS GSAP animation
const jsAnchorStart = `    // 取消了摇摄动画，将`;
const jsAnchorEnd = `    // 阶段 3：视窗无尽缩放，跌入壁画宇宙，完美对接到 IMAX 曲面背景，将曲面画卷作为静谧、大气的环境背景固定展示`;

const jsRegex = /    \/\/ 取消了摇摄动画，将[\s\S]*?\/\/ 阶段 3：视窗无尽缩放，跌入壁画宇宙，完美对接到 IMAX 曲面背景，将曲面画卷作为静谧、大气的环境背景固定展示/;

const jsToInject = `    // 纵深时空穿越 (Z-Axis Tunnel) 飞船推进效果
    const zCamera = document.querySelector('.js-z-camera');
    const zItems = document.querySelectorAll('.js-z-item');
    
    // 初始化 5 个文字极深的 Z 轴位置，并加上随机的 X/Y 偏移
    zItems.forEach((item, index) => {
      // 深度逐渐加深: -2000, -4500, -7000, -9500, -12000
      const depthZ = -2000 - (index * 2500); 
      // X 轴偏移（左右交错，避免前后遮挡）
      const offsetX = (index % 2 === 0 ? 1 : -1) * (10 + Math.random() * 15); // vw
      // Y 轴偏移
      const offsetY = (Math.random() - 0.5) * 30; // vh
      
      gsap.set(item, {
        xPercent: -50,
        yPercent: -50,
        x: offsetX + "vw",
        y: offsetY + "vh",
        z: depthZ
      });
    });

    // 随着门打开，隧道淡入显示
    tl.to(zCamera, { opacity: 1, duration: 0.5 }, "unlock+=0.5");
    
    // 开飞船！相机（或者说整个隧道层）沿 Z 轴极速推进
    // 越过最后面的项目（需要推进至少 12000px，我们推 13000px 保证全部飞过镜头）
    tl.to(zCamera, {
      z: 13000,
      ease: "power1.inOut", 
      duration: 5
    }, "unlock+=0.5");`;

content = content.replace(jsRegex, jsToInject);

fs.writeFileSync(path, content, 'utf8');
console.log('Z-Tunnel injected successfully.');
