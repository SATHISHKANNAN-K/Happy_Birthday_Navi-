
// <style>
//   * { box-sizing: border-box; margin: 0; padding: 0; }
//   #app {
//     min-height: 620px;
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     justify-content: center;
//     padding: 2rem 1rem;
//     position: relative;
//     overflow: hidden;
//   }
//   #bg-gradient {
//     position: absolute; inset: 0;
//     background: linear-gradient(135deg, #f8c8e8 0%, #c8d8f8 50%, #d8c8f8 100%);
//     z-index: 0;
//     border-radius: 12px;
//   }
//   #content {
//     position: relative; z-index: 1;
//     display: flex; flex-direction: column; align-items: center; gap: 1.2rem;
//     width: 100%;
//   }
//   h1 { font-size: 22px; font-weight: 500; color: #7c4a8a; text-align: center; text-shadow: 0 1px 2px rgba(255,255,255,0.6); }
//   #stage-wrap {
//     position: relative;
//     width: 520px;
//     height: 320px;
//     display: flex;
//     align-items: flex-end;
//     justify-content: center;
//   }
//   #b1 { position:absolute; width:55px; height:65px; background:#7cc8e8; top:10px; left:15px; border-radius:50% 50% 50% 50%/60% 60% 40% 40%; opacity:0.75; }
//   #b2 { position:absolute; width:48px; height:58px; background:#f8a8c8; top:5px; left:60px; border-radius:50% 50% 50% 50%/60% 60% 40% 40%; opacity:0.75; }
//   #b3 { position:absolute; width:44px; height:52px; background:#c8a8f8; top:18px; right:15px; border-radius:50% 50% 50% 50%/60% 60% 40% 40%; opacity:0.75; }
//   .balloon::after { content:''; position:absolute; bottom:-16px; left:50%; width:1px; height:16px; background:#aaa; transform:translateX(-50%); }
//   #whole-cake { transition: opacity 0.25s; }
//   #cut-cake { display: none; }
//   #slice-wrap {
//     position: absolute;
//     right: 20px;
//     bottom: 10px;
//     display: none;
//     opacity: 0;
//     transform: translateX(40px);
//     transition: opacity 0.5s ease, transform 0.5s ease;
//   }
//   #slice-wrap.visible { opacity: 1; transform: translateX(0); }
//   #confetti-layer { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 2; }
//   .confetti-piece {
//     position: absolute; width: 8px; height: 8px; border-radius: 2px;
//     animation: fall linear forwards;
//   }
//   @keyframes fall {
//     0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
//     100% { transform: translateY(350px) rotate(720deg); opacity: 0; }
//   }
//   #message { font-size: 19px; font-weight: 500; color: #7c4a8a; text-align: center; min-height: 26px; text-shadow: 0 1px 3px rgba(255,255,255,0.7); opacity: 0; transition: opacity 0.4s; }
//   #message.visible { opacity: 1; }
//   #cut-btn {
//     background: #b44fa0; color: white; border: none; border-radius: 50px;
//     padding: 13px 38px; font-size: 17px; font-weight: 500; cursor: pointer;
//     box-shadow: 0 4px 15px rgba(180,79,160,0.4);
//     transition: transform 0.15s, box-shadow 0.15s, background 0.2s;
//   }
//   #cut-btn:hover { background: #9a3d8a; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(180,79,160,0.5); }
//   #cut-btn:active { transform: scale(0.97); }
//   #cut-btn:disabled { background: #ccc; cursor: default; box-shadow: none; transform: none; }
//   #reset-btn {
//     background: transparent; border: 1.5px solid #b44fa0; color: #b44fa0;
//     border-radius: 50px; padding: 9px 26px; font-size: 14px; cursor: pointer;
//     transition: all 0.2s; display: none;
//   }
//   #reset-btn:hover { background: rgba(180,79,160,0.08); }
//   #slice-label { text-align: center; font-size: 12px; color: #9a5aaa; margin-top: 4px; font-weight: 500; }
// </style>

// <div id="app">
//   <div id="bg-gradient"></div>
//   <div id="content">
//     <h1>Happy Birthday! 🎉</h1>
//     <div id="stage-wrap">
//       <div class="balloon" id="b1"></div>
//       <div class="balloon" id="b2"></div>
//       <div class="balloon" id="b3"></div>
//       <div id="confetti-layer"></div>

//       <!-- Whole Cake -->
//       <svg id="whole-cake" width="280" height="300" viewBox="0 0 280 300" xmlns="http://www.w3.org/2000/svg">
//         <ellipse cx="140" cy="282" rx="120" ry="11" fill="#e0ddd8"/>
//         <ellipse cx="140" cy="278" rx="120" ry="11" fill="#f5f3ef"/>
//         <rect x="20" y="200" width="240" height="76" rx="6" fill="#7ecec4"/>
//         <ellipse cx="140" cy="200" rx="120" ry="11" fill="#94dad1"/>
//         <path d="M20 212 Q42 230 64 213 Q86 231 108 214 Q130 232 152 214 Q174 231 196 214 Q218 230 240 213 Q255 226 260 212 L260 200 Q220 208 180 200 Q140 208 100 200 Q60 208 20 200Z" fill="#e8a0c8"/>
//         <rect x="65" y="128" width="150" height="74" rx="6" fill="#7ecec4"/>
//         <ellipse cx="140" cy="128" rx="75" ry="9" fill="#94dad1"/>
//         <path d="M65 140 Q87 157 109 141 Q131 158 153 141 Q175 157 197 141 Q212 154 215 140 L215 128 Q190 136 165 128 Q140 136 115 128 Q90 136 65 128Z" fill="#e8a0c8"/>
//         <rect x="100" y="68" width="90" height="62" rx="6" fill="#7ecec4"/>
//         <ellipse cx="145" cy="68" rx="45" ry="7" fill="#94dad1"/>
//         <path d="M100 79 Q116 94 132 80 Q148 95 164 80 Q180 94 190 79 L190 68 Q168 75 145 68 Q122 75 100 68Z" fill="#e8a0c8"/>
//         <rect x="112" y="46" width="8" height="24" rx="3" fill="#f8d4e8"/>
//         <rect x="132" y="40" width="8" height="30" rx="3" fill="#a8d8f0"/>
//         <rect x="152" y="46" width="8" height="24" rx="3" fill="#f8c44a"/>
//         <rect x="168" y="43" width="8" height="27" rx="3" fill="#e8a0c8"/>
//         <ellipse cx="116" cy="44" rx="4" ry="6" fill="#ffcc44" opacity="0.95"/>
//         <ellipse cx="136" cy="38" rx="4" ry="6" fill="#ffcc44" opacity="0.95"/>
//         <ellipse cx="156" cy="44" rx="4" ry="6" fill="#ffcc44" opacity="0.95"/>
//         <ellipse cx="172" cy="41" rx="4" ry="6" fill="#ffcc44" opacity="0.95"/>
//         <line x1="145" y1="8" x2="145" y2="26" stroke="#f8c44a" stroke-width="2"/>
//         <line x1="134" y1="13" x2="156" y2="23" stroke="#f8c44a" stroke-width="2"/>
//         <line x1="156" y1="13" x2="134" y2="23" stroke="#f8c44a" stroke-width="2"/>
//         <circle cx="145" cy="18" r="3" fill="#ffdd88"/>
//       </svg>

//       <!-- Cut Cake -->
//       <svg id="cut-cake" width="280" height="300" viewBox="0 0 280 300" xmlns="http://www.w3.org/2000/svg">
//         <ellipse cx="140" cy="282" rx="120" ry="11" fill="#e0ddd8"/>
//         <ellipse cx="140" cy="278" rx="120" ry="11" fill="#f5f3ef"/>
//         <path d="M20 200 L20 276 Q100 284 210 276 L210 200 Q185 208 155 200 Q125 208 95 200 Q60 208 20 200Z" fill="#7ecec4"/>
//         <ellipse cx="115" cy="200" rx="95" ry="11" fill="#94dad1"/>
//         <rect x="210" y="200" width="4" height="76" fill="#4aada3"/>
//         <path d="M20 212 Q42 230 64 213 Q86 231 108 214 Q130 232 150 214 Q170 230 190 214 Q200 222 210 212" fill="none" stroke="#e8a0c8" stroke-width="11" stroke-linecap="round"/>
//         <path d="M65 128 L65 202 L185 202 L185 128 Q165 136 140 128 Q115 136 90 128 Q78 134 65 128Z" fill="#7ecec4"/>
//         <ellipse cx="125" cy="128" rx="60" ry="9" fill="#94dad1"/>
//         <rect x="185" y="128" width="4" height="74" fill="#4aada3"/>
//         <path d="M65 140 Q87 157 109 141 Q131 158 153 141 Q168 152 183 141" fill="none" stroke="#e8a0c8" stroke-width="9" stroke-linecap="round"/>
//         <rect x="100" y="68" width="90" height="62" rx="6" fill="#7ecec4"/>
//         <ellipse cx="145" cy="68" rx="45" ry="7" fill="#94dad1"/>
//         <path d="M100 79 Q116 94 132 80 Q148 95 164 80 Q180 94 190 79 L190 68 Q168 75 145 68 Q122 75 100 68Z" fill="#e8a0c8"/>
//         <rect x="112" y="46" width="8" height="24" rx="3" fill="#f8d4e8"/>
//         <rect x="132" y="40" width="8" height="30" rx="3" fill="#a8d8f0"/>
//         <rect x="152" y="46" width="8" height="24" rx="3" fill="#f8c44a"/>
//         <ellipse cx="116" cy="44" rx="4" ry="6" fill="#ffcc44" opacity="0.95"/>
//         <ellipse cx="136" cy="38" rx="4" ry="6" fill="#ffcc44" opacity="0.95"/>
//         <ellipse cx="156" cy="44" rx="4" ry="6" fill="#ffcc44" opacity="0.95"/>
//       </svg>

//       <!-- Slice (no candle) -->
//       <div id="slice-wrap">
//         <svg width="90" height="155" viewBox="0 0 90 155" xmlns="http://www.w3.org/2000/svg">
//           <!-- Mini plate -->
//           <ellipse cx="45" cy="148" rx="40" ry="6" fill="#e0ddd8"/>
//           <ellipse cx="45" cy="145" rx="40" ry="6" fill="#f5f3ef"/>
//           <!-- Bottom layer -->
//           <rect x="5" y="108" width="80" height="36" rx="4" fill="#7ecec4"/>
//           <rect x="5" y="108" width="4" height="36" fill="#4aada3"/>
//           <rect x="5" y="108" width="80" height="10" fill="#e8a0c8" opacity="0.85"/>
//           <rect x="5" y="128" width="80" height="8" fill="#e8a0c8" opacity="0.5"/>
//           <!-- Middle layer -->
//           <rect x="18" y="64" width="56" height="46" rx="4" fill="#7ecec4"/>
//           <rect x="18" y="64" width="4" height="46" fill="#4aada3"/>
//           <rect x="18" y="64" width="56" height="9" fill="#e8a0c8" opacity="0.85"/>
//           <rect x="18" y="96" width="56" height="8" fill="#e8a0c8" opacity="0.5"/>
//           <!-- Top layer -->
//           <rect x="28" y="26" width="38" height="40" rx="4" fill="#7ecec4"/>
//           <rect x="28" y="26" width="4" height="40" fill="#4aada3"/>
//           <rect x="28" y="26" width="38" height="8" fill="#e8a0c8" opacity="0.85"/>
//           <!-- Top surface (flat top, no candle) -->
//           <rect x="28" y="22" width="38" height="6" rx="2" fill="#94dad1"/>
//         </svg>
//         <div id="slice-label">Your slice!</div>
//       </div>
//     </div>

//     <div id="message"></div>
//     <button id="cut-btn">Cut the Cake</button>
//     <button id="reset-btn">Start Over</button>
//   </div>
// </div>

// <script>
// const cutBtn = document.getElementById('cut-btn');
// const resetBtn = document.getElementById('reset-btn');
// const wholeCake = document.getElementById('whole-cake');
// const cutCake = document.getElementById('cut-cake');
// const sliceWrap = document.getElementById('slice-wrap');
// const message = document.getElementById('message');
// const confettiLayer = document.getElementById('confetti-layer');
// const colors = ['#f8a8c8','#7ecec4','#f8d44a','#c8a8f8','#a8d8f0','#f8c44a','#e8a0c8','#94dad1'];

// function spawnConfetti() {
//   confettiLayer.innerHTML = '';
//   for (let i = 0; i < 45; i++) {
//     setTimeout(() => {
//       const c = document.createElement('div');
//       c.className = 'confetti-piece';
//       c.style.left = Math.random() * 100 + '%';
//       c.style.top = '-10px';
//       c.style.background = colors[Math.floor(Math.random() * colors.length)];
//       c.style.animationDuration = (1.3 + Math.random() * 1.5) + 's';
//       c.style.animationDelay = (Math.random() * 0.6) + 's';
//       c.style.width = (6 + Math.random() * 8) + 'px';
//       c.style.height = (6 + Math.random() * 8) + 'px';
//       confettiLayer.appendChild(c);
//       setTimeout(() => c.remove(), 3200);
//     }, i * 35);
//   }
// }

// cutBtn.addEventListener('click', () => {
//   cutBtn.disabled = true;
//   wholeCake.style.opacity = '0.5';
//   setTimeout(() => { wholeCake.style.opacity = '1'; }, 80);
//   setTimeout(() => { wholeCake.style.opacity = '0.4'; }, 160);
//   setTimeout(() => {
//     wholeCake.style.display = 'none';
//     cutCake.style.display = 'block';
//     sliceWrap.style.display = 'block';
//     setTimeout(() => sliceWrap.classList.add('visible'), 30);
//     spawnConfetti();
//     setTimeout(() => {
//       message.textContent = '🎂 Happy Birthday! Make a wish!';
//       message.classList.add('visible');
//       resetBtn.style.display = 'inline-block';
//     }, 700);
//   }, 240);
// });

// resetBtn.addEventListener('click', () => {
//   wholeCake.style.display = 'block';
//   wholeCake.style.opacity = '1';
//   cutCake.style.display = 'none';
//   sliceWrap.classList.remove('visible');
//   sliceWrap.style.display = 'none';
//   message.textContent = '';
//   message.classList.remove('visible');
//   confettiLayer.innerHTML = '';
//   cutBtn.disabled = false;
//   resetBtn.style.display = 'none';
// });
// </script>