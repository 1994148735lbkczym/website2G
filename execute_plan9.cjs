const fs = require('fs');
const path = 'src/components/WindowLatticeProjects.astro';
let content = fs.readFileSync(path, 'utf8');

// 1. Inject HTML
const htmlAnchor = '  </section>';
const htmlToInject = `  </section>

  <!-- 丝绸森林层 -->
  <div class="silk-scene js-silk-scene">
    <div class="silk-ring js-silk-ring">
      <!-- 5 条主丝绸 -->
      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">I</div><h2 class="s-title">幻梦</h2><div class="s-sub">ILLUSION</div></div>
      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">II</div><h2 class="s-title">游园</h2><div class="s-sub">GARDEN</div></div>
      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">III</div><h2 class="s-title">镜花</h2><div class="s-sub">MIRROR</div></div>
      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">IV</div><h2 class="s-title">水月</h2><div class="s-sub">WATER</div></div>
      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">V</div><h2 class="s-title">浮生</h2><div class="s-sub">LIFE</div></div>
      
      <!-- 25 条氛围丝绸 -->
      {Array.from({ length: 25 }).map(() => (
        <div class="silk-ribbon decorative js-silk-ribbon"></div>
      ))}
    </div>
  </div>`;
content = content.replace(htmlAnchor, htmlToInject);

// 2. Inject CSS
const cssAnchor = '</style>';
const cssToInject = `
  /* Silk Forest Styles */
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
    
    /* 高级丝绸材质：竖向光影交替 + 隐黑边缘 */
    background: 
      linear-gradient(to right, 
        rgba(0,0,0,0.1) 0%, 
        rgba(255,255,255,0.4) 20%, 
        rgba(0,0,0,0.05) 40%, 
        rgba(255,255,255,0.5) 60%, 
        rgba(0,0,0,0.1) 80%,
        rgba(255,255,255,0.2) 100%
      ),
      linear-gradient(to bottom, 
        rgba(255,255,255,0) 0%, 
        rgba(255,220,150,0.6) 15%, 
        rgba(210,180,140,0.85) 50%, 
        rgba(255,220,150,0.6) 85%, 
        rgba(255,255,255,0) 100%
      );
    background-size: 200% 100%, 100% 100%;
    animation: flowSilk 3s ease-in-out infinite alternate;
    
    backdrop-filter: blur(8px);
    
    /* 丝绸上下两端的自然内收弧度 */
    border-radius: 50% 50% 50% 50% / 15% 10% 15% 10%; 
    
    /* 立体厚度与褶皱阴影 */
    box-shadow: 
      -10px 0 20px rgba(0,0,0,0.2),
      10px 0 20px rgba(0,0,0,0.2),
      inset -5px 0 20px rgba(0,0,0,0.3),
      inset 5px 0 20px rgba(255,255,255,0.4);
      
    color: #FDF5E6;
    text-align: center;
    opacity: 0; 
    will-change: transform, opacity, background-position;
  }
  
  .silk-ribbon.decorative {
    backdrop-filter: blur(2px);
    box-shadow: 0 0 20px rgba(210,180,140,0.1);
  }
  
  @keyframes flowSilk {
    0% { background-position: 0% 0%, 0 0; }
    100% { background-position: 100% 0%, 0 0; }
  }
  
  .s-num { font-size: 1.5rem; letter-spacing: 0.2em; opacity: 0.8; margin-bottom: 2rem; font-family: 'Bebas Neue', sans-serif;}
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
const jsRegex = /    \/\/ 取消了摇摄动画，将[\s\S]*?\/\/ 阶段 3：视窗无尽缩放，跌入壁画宇宙，完美对接到 IMAX 曲面背景，将曲面画卷作为静谧、大气的环境背景固定展示/;

const jsToInject = `    // === 丝绸森林（竖状摆列）动画 ===
    const silkRibbons = document.querySelectorAll('.js-silk-ribbon');
    const silkRing = document.querySelector('.js-silk-ring');
    
    silkRibbons.forEach((ribbon, i) => {
      const isDecorative = ribbon.classList.contains('decorative');
      
      // 初始化：随机散落到屏幕极远处，确保全透明
      const startX = (Math.random() - 0.5) * 300; 
      const startY = (Math.random() - 0.5) * 300; 
      const startRot = (Math.random() - 0.5) * 180;
      
      gsap.set(ribbon, {
        x: startX + "vw",
        y: startY + "vh",
        rotationZ: startRot,
        opacity: 0,
        scale: isDecorative ? 0.4 + Math.random() * 0.8 : 1
      });

      // 竖状摆列的目标参数
      let targetX, targetY, targetZ;
      if (!isDecorative) {
        // 主丝绸：横向等距排列 (从左到右: -30vw, -15vw, 0, 15vw, 30vw)
        targetX = (i - 2) * 15; // vw 
        targetY = 0;
        targetZ = 0;
      } else {
        // 氛围丝绸：散布在背景深处，形成错落有致的“丝绸森林”
        targetX = (Math.random() - 0.5) * 80; // vw
        targetY = (Math.random() - 0.5) * 40; // vh
        targetZ = -200 - Math.random() * 600; // 推入深层背景
      }
      
      // 动画开始时间延迟到 unlock+=2.5，此时门已经几乎完全飞跃屏幕！
      tl.to(ribbon, {
        x: targetX + "vw", 
        y: targetY + "vh", 
        z: targetZ,
        rotationZ: 0, 
        opacity: isDecorative ? 0.1 + Math.random() * 0.4 : 1, 
        duration: 2.5 + Math.random(), 
        ease: "power2.out"
      }, "unlock+=2.5");
      
      // 每条丝绸独立呼吸浮动，如同微风拂过
      gsap.to(ribbon, {
        y: "+=30",
        duration: 1.5 + Math.random() * 2, 
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: 5.5 + Math.random() // 等汇聚完成后开始浮动
      });
    });
    
    // 开启交互
    tl.set('.js-silk-scene', { pointerEvents: "auto" }, "unlock+=5");

    // 整个丝绸森林伴随您向下滚动，缓缓向您拉近（产生极强烈的穿越视差感）
    tl.to(silkRing, {
      z: 600, // 向前推进
      ease: "none",
      duration: 5 
    }, "unlock+=5");`;

content = content.replace(jsRegex, jsToInject);

fs.writeFileSync(path, content, 'utf8');
console.log('Vertical Silk Forest injected successfully.');
