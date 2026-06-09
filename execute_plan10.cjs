const fs = require('fs');
const path = 'src/components/WindowLatticeProjects.astro';
let content = fs.readFileSync(path, 'utf8');

// 1. Clean HTML: Remove decorative ribbons
const htmlRegex = /      <!-- 25 条氛围丝绸 -->[\s\S]*?\}\)}/;
content = content.replace(htmlRegex, '');

// 2. Clean CSS: Remove .decorative style
const cssRegex = /  \.silk-ribbon\.decorative \{[\s\S]*?\}/;
content = content.replace(cssRegex, '');

// 3. Update GSAP: Sequential stagger entry
// Find the GSAP block starting from `    // === 丝绸森林（竖状摆列）动画 ===` to the end of `initMechanism`
const jsRegex = /    \/\/ === 丝绸森林（竖状摆列）动画 ===[\s\S]*?\}\);/g;

// Fallback search string if previous names changed
let startIndex = content.indexOf(`    // === 丝绸森林（竖状摆列）动画 ===`);
if (startIndex === -1) startIndex = content.indexOf(`    // === 丝绸飞舞与中央悬浮动画 ===`);
if (startIndex === -1) startIndex = content.indexOf(`    // === 画卷深处的丝绸旋涡动画 ===`);

const endIndex = content.indexOf('  };', startIndex);

if (startIndex !== -1 && endIndex !== -1) {
  const newSilkGSAP = `    // === 极简画廊，丝绸依次进场动画 ===
    const silkRibbons = gsap.utils.toArray('.js-silk-ribbon');
    
    // 初始化：排好横向阵列，但深藏在屏幕底端
    silkRibbons.forEach((ribbon, i) => {
      gsap.set(ribbon, {
        x: (i - 2) * 16 + "vw", // 从左到右: -32vw, -16vw, 0, 16vw, 32vw
        y: "80vh",              // 藏在底端
        opacity: 0,
        rotationZ: 0
      });
    });

    // 核心：随滚轮滑动，一根接着一根升起 (Stagger)
    tl.to(silkRibbons, {
      y: 0, 
      opacity: 1, 
      stagger: 0.8,   // 滚轮滑动时间差，决定了一根一根出的效果
      duration: 2,    // 每根的独立升起时间
      ease: "power2.out"
    }, "unlock+=3");  // 确保进入壁画世界后再出场
    
    // 不受滚轮控制的无限呼吸浮动
    silkRibbons.forEach((ribbon, i) => {
      gsap.to(ribbon, {
        y: "+=20",
        duration: 1.5 + Math.random(), 
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: 5 + i * 0.2 // 确保升起完毕后再开始浮动
      });
    });
    
    // 开启交互
    tl.set('.js-silk-scene', { pointerEvents: "auto" }, "unlock+=5");
`;
  
  content = content.substring(0, startIndex) + newSilkGSAP + content.substring(endIndex);
  fs.writeFileSync(path, content, 'utf8');
  console.log('Sequential Clean Silks injected successfully.');
} else {
  console.log('Could not find injection points');
}
