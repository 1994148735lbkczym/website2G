const fs = require('fs');
const path = 'src/components/WindowLatticeProjects.astro';
let content = fs.readFileSync(path, 'utf8');

// 1. Remove ALL carousel HTML
content = content.replace(/[\s]*<!-- 3D 轮播卡片层 -->[\s\S]*?<\/div>[\s]*/g, '\n');
content = content.replace(/[\s]*<!-- 3D 轮播画轴层.*?-->[\s\S]*?<\/div>[\s]*/g, '\n');

// 2. Insert ONE carousel HTML in the correct location (OUTSIDE ice-crack-wrapper)
const htmlAnchor = '  </section>';
const newHTML = `
  </section>

  <!-- 3D 轮播画轴层 (位于冰门外，不受冰门放大 35 倍的影响) -->
  <div class="s__scene js-carousel-scene">
    <div class="s__work js-work"><img src="/scroll.png" class="scroll-bg" /></div>
    <div class="s__work js-work"><img src="/scroll.png" class="scroll-bg" /></div>
    <div class="s__work js-work"><img src="/scroll.png" class="scroll-bg" /></div>
    <div class="s__work js-work"><img src="/scroll.png" class="scroll-bg" /></div>
    <div class="s__work js-work"><img src="/scroll.png" class="scroll-bg" /></div>
  </div>`;
content = content.replace(htmlAnchor, newHTML);

// 3. Remove ALL carousel CSS
// First, regex for old s__scene with .scroll-text
content = content.replace(/[\s]*\.s__scene {[\s\S]*?}\s*\.s__work {[\s\S]*?}\s*\.scroll-text {[\s\S]*?}/g, '');
// Second, regex for new s__scene with .scroll-bg
content = content.replace(/[\s]*\/\* AW-2025 Parallax Scroll Carousel Styles \*\/[\s\S]*?\.scroll-bg {[\s\S]*?}/g, '');
// Just in case any are left floating around
content = content.replace(/[\s]*\.s__scene {[\s\S]*?}/g, '');
content = content.replace(/[\s]*\.s__work {[\s\S]*?}/g, '');
content = content.replace(/[\s]*\.scroll-text {[\s\S]*?}/g, '');
content = content.replace(/[\s]*\.scroll-bg {[\s\S]*?}/g, '');

// 4. Insert ONE carousel CSS
const cssAnchor = '</style>';
const newCSS = `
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
content = content.replace(cssAnchor, newCSS);

fs.writeFileSync(path, content, 'utf8');
console.log('Fixed scale bug successfully.');
