const fs = require('fs');
const path = 'src/components/WindowLatticeProjects.astro';
let content = fs.readFileSync(path, 'utf8');

// I will just locate the whole `// === 丝绸森林（竖状摆列）动画 ===` block up to `tl.to(silkRing,` and replace it entirely to ensure no remnants of radius/angle.
// Actually, it's safer to use regex from `    // === 丝绸森林（竖状摆列）动画 ===` or `    // === 画卷深处的丝绸旋涡动画 ===` until the end of `initMechanism`.

const regex = /\/\/ === 丝绸森林（竖状摆列）动画 ===[\s\S]*?\}\);/g;

// Let's replace the whole GSAP for silks. I need to find the start of the silks block.
const searchStr1 = `    // === 丝绸森林（竖状摆列）动画 ===`;
const searchStr2 = `    // === 画卷深处的丝绸旋涡动画 ===`;

let startIndex = content.indexOf(searchStr1);
if (startIndex === -1) startIndex = content.indexOf(searchStr2);

const endIndex = content.indexOf('  };', startIndex); // End of initMechanism

if (startIndex !== -1 && endIndex !== -1) {
  const newSilkGSAP = `    // === 丝绸森林（竖状摆列）动画 ===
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
        // 氛围丝绸：散布在背景深处，形成“丝绸森林”
        targetX = (Math.random() - 0.5) * 80; // vw
        targetY = (Math.random() - 0.5) * 40; // vh
        targetZ = -200 - Math.random() * 600; // 错落有致的深度
      }
      
      // 动画开始时间延迟到 unlock+=2.5
      tl.to(ribbon, {
        x: targetX + "vw", 
        y: targetY + "vh", 
        z: targetZ,
        rotationZ: 0, 
        transform: "none", // 取消环形旋转的 transform
        opacity: isDecorative ? 0.1 + Math.random() * 0.4 : 1, 
        duration: 2.5 + Math.random(), 
        ease: "power2.out"
      }, "unlock+=2.5");
      
      // 每条丝绸的独立呼吸浮动
      gsap.to(ribbon, {
        y: "+=30",
        duration: 1.5 + Math.random() * 2, 
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: 5.5 + Math.random() // 等汇聚完成后再开始浮动
      });
    });
    
    // 开启交互
    tl.set('.js-silk-scene', { pointerEvents: "auto" }, "unlock+=5");

    // 整个丝绸森林伴随您向下滚动，缓缓向您拉近（产生视差）
    tl.to(silkRing, {
      z: 600, // 向前推进
      ease: "none",
      duration: 5 
    }, "unlock+=5");
`;
  
  content = content.substring(0, startIndex) + newSilkGSAP + content.substring(endIndex);
  fs.writeFileSync(path, content, 'utf8');
  console.log('Fixed GSAP logic for vertical layout');
} else {
  console.log('Could not find injection points');
}
