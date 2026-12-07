// Ground surfaces and upper ledges need different framing. A ledge should
// remain near the middle of the screen so the next landing stays visible.
export function classifySupport(p,platforms){
  if(!p.grounded)return null;
  let best=null,difference=Infinity;
  for(const rect of platforms){
    if(rect.gateId||rect.w<=0||rect.h<=0||p.x<rect.x-.18||p.x>rect.x+rect.w+.18)continue;
    const d=Math.abs(rect.y+rect.h-p.y);
    if(d<.18&&d<difference){difference=d;best=rect;}
  }
  return best?(!best.oneWay&&best.h>=2.3?'ground':'platform'):null;
}
export function followExploration(cx,cy,p,dt,viewWidth,levelWidth,viewHeight=10,support='ground',offset=.36){
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  // Follow immediately when the character starts walking, without a dead zone.
  const targetX=p.x;
  const targetY=p.y+viewHeight*offset;
  const outside=(delta,zone)=>Math.sign(delta)*Math.max(0,Math.abs(delta)-zone);
  const desiredX=clamp(targetX,viewWidth*.35,levelWidth-viewWidth*.36);
  const desiredY=p.grounded?targetY:cy+outside(targetY-cy,.85);
  const xEase=1-Math.exp(-Math.max(0,dt)*9);
  const safeDt=Math.max(0,Math.min(dt,.1));
  const nextOffset=offset+((support==='platform'?.04:.36)-offset)*(1-Math.exp(-safeDt*1.4));
  const yEase=1-Math.exp(-safeDt*2.0);
  const relative=(p.y-cy)/viewHeight;
  const urgent=relative<-.34||relative>.30;
  const maxYStep=(urgent?7:2.6)*safeDt;
  const yStep=clamp((desiredY-cy)*yEase,-maxYStep,maxYStep);
  return {x:cx+(desiredX-cx)*xEase,y:cy+yStep,offset:nextOffset};
}
