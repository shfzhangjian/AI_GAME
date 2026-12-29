import{bus as c}from"../utils/eventBus.js";const u=[["load.","LOAD"],["entity.","LIFE"],["element.","LIFE"],["word.","LIFE"],["physics.","PHYS"],["fx.","FX"],["score.","SCORE"],["game.","GAME"],["powerup.","FX"],["audio.","AUD"],["input.","INPUT"],["debug.","DEBUG"]];function a(n){for(const[t,o]of u)if(n.startsWith(t))return o;return"DEBUG"}function g(n){try{const t=JSON.stringify(n);return t==="{}"?"":t.length>84?t.slice(0,84)+"…":t}catch{return""}}export function attachDebug(n){const t=document.createElement("div");t.id="dbg-panel",t.innerHTML=`
    <div class="dbg-head"><b>DEBUG</b><span>F2 开关 · 日志含历史</span></div>
    <div class="dbg-stats">…</div>
    <div class="dbg-log"></div>`,document.body.appendChild(t);const o=t.querySelector(".dbg-stats"),s=t.querySelector(".dbg-log"),d=performance.now();c.setRecorder((e,i)=>{const r=document.createElement("div");r.className=`row cat-${a(e)}`;const p=((performance.now()-d)/1e3).toFixed(2);for(r.textContent=`[${p}s] ${a(e)} ${e} ${g(i)}`,s.appendChild(r);s.children.length>250;)s.firstChild.remove();s.scrollTop=s.scrollHeight}),setInterval(()=>{const e=n.debugStats();o.textContent=`FPS ${e.fps} · ${e.state}
关卡 ${e.level} · 元素 ${e.elements}
球×${e.balls} ${e.ball}
粒子 ${e.particles} · 待爆 ${e.pending} · 弹 ${e.bullets} · 掉落 ${e.powerups}
火球 ${e.fire}s · 加长 ${e.wide}s · 缩短 ${e.narrow}s
连击 ×${e.combo} 倍率 ×${e.mult} · 分 ${e.score} · 命 ${e.lives}`},300);const l=e=>t.classList.toggle("open",e);l(n.debug),c.on("debug.toggle",({on:e})=>l(e))}
