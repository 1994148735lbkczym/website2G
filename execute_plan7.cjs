const fs = require('fs');
const path = 'src/components/WindowLatticeProjects.astro';
let content = fs.readFileSync(path, 'utf8');

// 1. Inject HTML loop for 25 decorative ribbons
const htmlRegex = /      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">V<\/div><h2 class="s-title">浮生<\/h2><div class="s-sub">LIFE<\/div><\/div>/;
const htmlReplacement = `      <div class="silk-ribbon js-silk-ribbon"><div class="s-num">V</div><h2 class="s-title">浮生</h2><div class="s-sub">LIFE</div></div>
      
      <!-- 25 条氛围丝绸 -->
      {Array.from({ length: 25 }).map(() => (
        <div class="silk-ribbon decorative js-silk-ribbon"></div>
      ))}`;
content = content.replace(htmlRegex, htmlReplacement);

// 2. Add CSS for decorative ribbons
const cssAnchor = '</style>';
const cssToInject = `
  .silk-ribbon.decorative {
    backdrop-filter: blur(2px);
    box-shadow: 0 0 20px rgba(210,180,140,0.1);
  }
</style>`;
content = content.replace(cssAnchor, cssToInject);

// 3. Replace GSAP Logic
const jsRegex = /    \/\/ === 丝绸飞舞与中央悬浮动画 ===[\s\S]*?delay: 3 \/\/ 等汇聚到中间后再开始浮动\s*}\);\s*}\);/;
const jsReplacement = `    // === 画卷深处的丝绸旋涡动画 ===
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

      // 旋涡的最终目标参数
      let radius, angle;
      if (!isDecorative) {
        // 主丝绸：固定在半径 350 的核心阅读圈
        radius = 350;
        angle = (i * 360) / 5;
      } else {
        // 氛围丝绸：散布在半径 200 到 650 的不同圈层，角度随机
        radius = 200 + Math.random() * 450;
        angle = Math.random() * 360;
      }
      
      // 动画开始时间延迟到 unlock+=2.5，此时门已经几乎完全飞跃屏幕，才开始出场！
      tl.to(ribbon, {
        x: 0, 
        y: (!isDecorative) ? 0 : (Math.random() - 0.5) * 300, // 氛围丝绸有错落的高度差
        rotationZ: 0, 
        transform: \`rotateY(\${angle}deg) translateZ(\${radius}px)\`,
        opacity: isDecorative ? 0.1 + Math.random() * 0.4 : 1, 
        duration: 2.5 + Math.random(), // 汇聚时间略有差异，更有风暴感
        ease: "power2.out"
      }, "unlock+=2.5");
      
      // 每条丝绸的独立呼吸浮动
      gsap.to(ribbon, {
        y: "+=30",
        duration: 1.5 + Math.random() * 2, 
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: 5.5 + Math.random() // 等汇聚到中间后再开始浮动
      });
    });
    
    // 开启交互
    tl.set('.js-silk-scene', { pointerEvents: "auto" }, "unlock+=5");

    // 整个风暴旋涡缓缓自转
    tl.to(silkRing, {
      rotationY: -360,
      ease: "none",
      duration: 5 
    }, "unlock+=5");`;

content = content.replace(jsRegex, jsReplacement);

fs.writeFileSync(path, content, 'utf8');
console.log('Vortex of Silks injected successfully.');
