const byId=id=>document.getElementById(id);
const count=byId('k'),radius=byId('r');
const total=points.reduce((a,p)=>a+p[2],0);
function draw(){
 const k=count.value,r=radius.value,sites=runs[k+'-'+r];
 byId('kv').textContent=k+'곳';byId('rv').textContent=r+' m';
 const covered=new Set(sites.flatMap(s=>s.ids));
 let parts=sites.map(s=>{
  const [x,y]=points[s.p];
  return '<circle cx="'+(x*4)+'" cy="'+(y*4)+'" r="'+(r*4)+'" fill="#079f79" fill-opacity=".11" stroke="#00614f" stroke-width="2.6" stroke-dasharray="8 6"/>';
 });
 points.forEach(([x,y,n,t],i)=>{
  parts.push('<circle cx="'+x*4+'" cy="'+y*4+'" r="'+(6+n*.95)+'" stroke-width="2.5" '+(covered.has(i)?'fill="#edac26" stroke="#764808"':'fill="white" stroke="#445653"')+'><title>'+['포장지','캔','담배꽁초'][t]+' '+n+'개</title></circle>');
 });
 sites.forEach((s,i)=>{
  const [x,y]=points[s.p];
  parts.push('<g transform="translate('+x*4+' '+y*4+')"><path d="M0 1L-18 -18V-48H18V-18Z" stroke="white" stroke-width="3" fill="#00614f"/><text y="-21" font-family="sans-serif" font-size="26" font-weight="bold" fill="white" text-anchor="middle">'+(i+1)+'</text></g>');
 });
 byId('layers').innerHTML=parts.join('');
 const n=sites.reduce((a,s)=>a+s.n,0);
 byId('result').innerHTML='<b>'+sites.length+'곳 추천 · '+Math.round(100*n/total)+'% 포함</b><p>쓰레기 '+total+'개 중 '+n+'개가 반경 안에 있습니다.</p>'+sites.map((s,i)=>'<div><strong>'+(i+1)+'</strong>'+s.types.join(' · ')+'<span class="muted"> ('+s.n+'개)</span></div>').join('');
}
count.oninput=radius.oninput=draw;draw();
