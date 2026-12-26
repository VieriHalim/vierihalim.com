const zoom=$('.zoom'), docBox=$('.document');
function zoomLabel(){
  const large=docBox.classList.contains('large');
  const label=words(large?'labels.fit':'labels.zoom');
  zoom.setAttribute('aria-label',label);
  zoom.setAttribute('aria-pressed',String(large));
  $('.zoom-text span').textContent=label;
}
function changeZoom(e) {
  const image=$('img',zoom);
  const bounds=image.getBoundingClientRect();
  const pointer=e.target===image && e.detail>0;
  const x=pointer?(e.clientX-bounds.left)/bounds.width:.5;
  const y=pointer?(e.clientY-bounds.top)/bounds.height:.5;
  if(docBox.classList.toggle('large')){
    docBox.scrollLeft=x*image.clientWidth-docBox.clientWidth/2;
    docBox.scrollTop=y*image.clientHeight-docBox.clientHeight/2;
  }
  zoomLabel();
}
zoom.addEventListener('click',changeZoom);
$('.zoom-text').addEventListener('click',changeZoom);
addEventListener('keydown',e=>{if(e.key==='Escape'&&docBox.classList.contains('large')) changeZoom(e);});
document.addEventListener('translated',zoomLabel);
bindPreferences();
