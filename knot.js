// Project a trefoil curve into screen space and paint ribbed discs back to front.
(()=>{
  const canvas = document.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const pause = document.getElementById("pause");
  let yaw = .24, pitch = -.38, drag, last = 0, frame;
  let playing = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const curve = Array.from({length:240},(_,i)=>{
    const t = i*Math.PI/120;
    return [Math.sin(t)+2*Math.sin(2*t), Math.cos(t)-2*Math.cos(2*t), -Math.sin(3*t)];
  });
  // Cache depth shading so every frame can reuse the same gradients.
  const discs = Array.from({length:61},(_,i)=>{
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 224;
      const brush = sprite.getContext("2d");
      const x=112, y=112, r=112, z=(i-30)/10;
      const g = brush.createRadialGradient(x-r*.36,y-r*.45,0,x,y,r);
      g.addColorStop(0,"#b3e7ff");
      g.addColorStop(.48,"#548bff");
      g.addColorStop(.85,"#2144e4");
      g.addColorStop(1,"#091655");
      brush.fillStyle=g;
      brush.beginPath();
      brush.arc(x,y,r,0,2*Math.PI);
      brush.fill();
      brush.fillStyle="rgba(5,13,67,"+Math.max(0,.18-z*.09)+")";
      brush.fill();
      return sprite;
  });
  function draw(){
    ctx.clearRect(0,0,960,960);
    const points = curve.map(([x,y,z])=>{
      const a = x*Math.cos(yaw)+z*Math.sin(yaw);
      const b = z*Math.cos(yaw)-x*Math.sin(yaw);
      const depth = y*Math.sin(pitch)+b*Math.cos(pitch);
      const scale = 1060/(10-depth);
      return {x:480+a*scale,y:480+(y*Math.cos(pitch)-b*Math.sin(pitch))*scale,z:depth,r:.78*scale};
    });
    points.sort((a,b)=>a.z-b.z);
    for(const {x,y,z,r} of points){
      const disc = discs[Math.max(0,Math.min(60,Math.round(30+10*z)))];
      ctx.drawImage(disc,x-r,y-r,r*2,r*2);
    }
  }
  function tick(now){
    if(!drag && now-last>32){
      yaw += Math.min(now-last,60)*.00019;
      last=now;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function update(){
    cancelAnimationFrame(frame);
    pause.textContent=playing?"Pause":"Play";
    if(playing) frame=requestAnimationFrame(tick);
    draw();
  }
  pause.onclick=()=>{playing=!playing; update()};
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    drag=e;
  };
  canvas.onlostpointercapture=()=>drag=null;
  canvas.onpointermove=e=>{
    if(!drag) return;
    yaw+=(e.clientX-drag.clientX)*.012;
    pitch+=(e.clientY-drag.clientY)*.012;
    drag=e;
    draw();
  };
  canvas.onkeydown=e=>{
    if(!e.key.startsWith("Arrow")) return;
    e.preventDefault();
    yaw+=.15*((e.key==="ArrowRight")-(e.key==="ArrowLeft"));
    pitch+=.15*((e.key==="ArrowDown")-(e.key==="ArrowUp"));
    draw();
  };
  update();
})();
