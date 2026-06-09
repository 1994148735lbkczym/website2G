const fs = require('fs');
const path = 'src/components/WindowLatticeProjects.astro';
let content = fs.readFileSync(path, 'utf8');

// 1. Inject HTML
const htmlAnchor = '    <!-- 透明的重力粒子画布 -->';
const htmlToInject = `
    <!-- 3D 轮播画轴层 (位于冰门后方，等待跌入深渊后浮现) -->
    <div class="s__scene js-carousel-scene">
      <div class="s__work js-work"><img src="/scroll.png" class="scroll-bg" /></div>
      <div class="s__work js-work"><img src="/scroll.png" class="scroll-bg" /></div>
      <div class="s__work js-work"><img src="/scroll.png" class="scroll-bg" /></div>
      <div class="s__work js-work"><img src="/scroll.png" class="scroll-bg" /></div>
      <div class="s__work js-work"><img src="/scroll.png" class="scroll-bg" /></div>
    </div>
    
    <!-- 透明的重力粒子画布 -->`;
content = content.replace(htmlAnchor, htmlToInject);

// 2. Inject CSS
const cssAnchor = '</style>';
const cssToInject = `
  /* AW-2025 Parallax Scroll Carousel Styles */
  .s__scene {
    position: absolute; top: 0; left: 0; z-index: 10; width: 100%; height: 100%;
    perspective: 40rem; pointer-events: none;
    transform-style: preserve-3d;
  }
  .s__work {
    position: absolute; top: 50%; left: 50%; z-index: 2;
    width: 250px; height: 500px; 
    display: flex; align-items: center; justify-content: center;
    pointer-events: auto;
    
    transform: rotateY(calc(var(--progress) * -20deg)) 
               translate3d(calc(var(--progress) * (50vw + 100%) - 50%), calc(var(--y) * 50% - 50%), calc(var(--progress) * var(--progress) * -5rem)) 
               scale(var(--size));
    will-change: transform;
    opacity: 0; /* Hidden initially */
    filter: drop-shadow(0 20px 30px rgba(0,0,0,0.8));
  }
  .scroll-bg {
    width: 100%; height: 100%; object-fit: fill;
  }
</style>`;
content = content.replace(cssAnchor, cssToInject);

// 3. Inject JS
const jsAnchorStart = `    // 取消了摇摄动画，将`;
const jsAnchorEnd = `    // 阶段 3：视窗无尽缩放，跌入壁画宇宙，完美对接到 IMAX 曲面背景，将曲面画卷作为静谧、大气的环境背景固定展示`;

// We will replace everything from jsAnchorStart to jsAnchorEnd (inclusive)
const jsRegex = /    \/\/ 取消了摇摄动画，将[\s\S]*?\/\/ 阶段 3：视窗无尽缩放，跌入壁画宇宙，完美对接到 IMAX 曲面背景，将曲面画卷作为静谧、大气的环境背景固定展示/;

const jsToInject = `    // AW-2025 画轴飞出效果：在坠入深渊时依次浮现并滑过
    const works = document.querySelectorAll('.js-work');
    works.forEach((work, i) => {
      work.style.setProperty('--size', String(0.8 + Math.random() * 0.4));
      work.style.setProperty('--y', String((0.3 + Math.random() * 0.5) * (i % 2 ? -1 : 1)));
    });

    // 随着门打开，画轴层开始可以接收事件，并淡入显示
    tl.to('.js-carousel-scene', { pointerEvents: "auto", duration: 0.1 }, "unlock+=0.5");
    tl.to(works, { opacity: 1, duration: 1 }, "unlock+=0.5");

    // 抛物线滚动视差计算
    tl.fromTo(works, 
      { '--progress': 1 }, 
      { '--progress': -1, ease: 'power1.inOut', stagger: 0.3, duration: 4 }, 
      "unlock+=0.5"
    );`;

content = content.replace(jsRegex, jsToInject);

fs.writeFileSync(path, content, 'utf8');
console.log('Injected successfully');
