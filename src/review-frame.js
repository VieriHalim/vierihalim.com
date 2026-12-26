/* Review-only viewport harness. The ordinary page is unaffected. */
function openReviewFrame() {
  const value=new URLSearchParams(location.search).get("review");
  if(!/^(320x640|360x800|390x844|430x932|768x1024|820x1180|1024x768|1122x780|1280x720|1366x768|1440x900|1920x1080)$/.test(value || ""))return false;
  const [width,height]=value.split("x").map(Number);
  const frame=document.createElement("iframe");
  frame.title=`Vieri Halim preview — ${width} × ${height}`;
  frame.src=location.pathname;
  frame.style.cssText=`display:block;border:0;width:${width}px;height:${height}px;transform-origin:top left;background:#0b0d0f;`;
  const holder=document.createElement("div");
  holder.style.cssText="margin:20px auto;box-shadow:0 12px 70px #0005;";
  document.body.replaceChildren(holder);holder.append(frame);
  document.documentElement.style.cssText="background:#303639;overflow:auto;";
  document.body.style.cssText="margin:0;background:transparent;overflow:auto;";
  const fit=()=>{const scale=Math.min(1,(innerWidth-40)/width);frame.style.transform=`scale(${scale})`;holder.style.width=`${width*scale}px`;holder.style.height=`${height*scale}px`;};
  addEventListener("resize",fit,{passive:true});fit();
  return true;
}
