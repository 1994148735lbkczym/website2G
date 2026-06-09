const fs = require('fs');
const path = 'src/components/WindowLatticeProjects.astro';
let content = fs.readFileSync(path, 'utf8');

// 1. Update CSS
const cssRegexStart = `  .silk-ring {`;
const cssRegexEnd = `  @keyframes flowSilk {`;
const cssSearchRegex = /  \.silk-ring \{[\s\S]*?  @keyframes flowSilk \{/g;

const newCSS = `  .silk-ring {
    display: flex;
    width: 90vw; 
    max-width: 1400px;
    justify-content: space-evenly; 
    align-items: center;
    perspective: 1200px; 
  }
  .silk-ribbon {
    position: relative; 
    width: clamp(80px, 12vw, 150px); 
    height: 75vh; 
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    
    background: 
      linear-gradient(to right, 
        rgba(0,0,0,0.05) 0%, 
        rgba(255,255,255,0.3) 20%, 
        rgba(0,0,0,0.02) 40%, 
        rgba(255,255,255,0.4) 60%, 
        rgba(0,0,0,0.05) 80%,
        rgba(255,255,255,0.1) 100%
      ),
      linear-gradient(to bottom, 
        rgba(240, 230, 210, 0.4) 0%, 
        rgba(250, 240, 220, 0.6) 50%, 
        rgba(240, 230, 210, 0.4) 100%
      );
    background-size: 200% 100%, 100% 100%;
    animation: flowSilk 4s ease-in-out infinite alternate;
    
    backdrop-filter: blur(8px);
    
    border-radius: 0; 
    
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%);
    mask-image: linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%);
    
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
      
    color: #FDF5E6;
    text-align: center;
    opacity: 0; 
    will-change: transform, opacity, background-position;
  }
  
  @keyframes flowSilk {`;
content = content.replace(cssSearchRegex, newCSS);

// 2. Update GSAP JS
const jsRegex = /    \/\/ === 极简画廊，丝绸依次进场动画 ===[\s\S]*?\}\);/g;
let jsStartIndex = content.indexOf(`    // === 极简画廊，丝绸依次进场动画 ===`);
const jsEndIndex = content.indexOf('  };', jsStartIndex);

if (jsStartIndex !== -1 && jsEndIndex !== -1) {
  const newJS = `    // === 极简画廊，丝绸依次进场动画 ===
    const silkRibbons = gsap.utils.toArray('.js-silk-ribbon');
    
    // 初始化：因为使用了 Flexbox，X轴自动均匀排布，只需设置Y轴藏在底端
    silkRibbons.forEach((ribbon, i) => {
      gsap.set(ribbon, {
        y: "80vh",  // 藏在底端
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
        y: "+=15",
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
  content = content.substring(0, jsStartIndex) + newJS + content.substring(jsEndIndex);
  fs.writeFileSync(path, content, 'utf8');
  console.log('True Silk Banners injected successfully.');
} else {
  console.log('Could not find JS injection points');
}
