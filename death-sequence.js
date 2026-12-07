// Timing in seconds: the nine authored frames play at 8 fps before the fade.
export const deathTiming=Object.freeze({animation:1.25,fadeOut:.55,black:2,fadeIn:.65});
export function deathPhase(t){
  const {animation,fadeOut,black,fadeIn}=deathTiming;
  const toBlack=animation+fadeOut,respawn=toBlack+black,end=respawn+fadeIn;
  const opacity=t<animation?0:t<toBlack?(t-animation)/fadeOut:t<respawn?1:t<end?1-(t-respawn)/fadeIn:0;
  return {opacity:Math.max(0,Math.min(1,opacity)),respawn:t>=respawn,done:t>=end};
}
