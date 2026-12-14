(function(){
  var LANG=window.CERT_LANG||'ar', DATA=window.CERT_DATA||[], PAGE=48;
  var grid=document.getElementById('certGrid'), count=document.getElementById('certCount'),
      pager=document.getElementById('pager'), more=document.getElementById('loadMore'),
      search=document.getElementById('certSearch'), filters=document.getElementById('filters');
  if(!grid||!DATA.length) return;
  var cat='all', q='', shown=PAGE;
  function esc(s){return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function hay(c){return (c[2]+' '+c[3]+' '+c[4]).toLowerCase();}
  function filtered(){
    return DATA.filter(function(c){
      if(cat!=='all' && c[0]!==cat) return false;
      if(q && hay(c).indexOf(q)<0) return false;
      return true;
    });
  }
  function card(c){
    var att=c[8]?('<span class="c-att">'+(LANG==='ar'?'إثبات حضور':'Attendance proof')+'</span>'):'';
    var ver='';
    if(c[7]) ver='<a class="c-ver" href="'+esc(c[7])+'" rel="nofollow noopener" target="_blank">'+(LANG==='ar'?'تحقق ↗':'Verify ↗')+'</a>';
    else if(c[6]) ver='<span class="c-code">'+(LANG==='ar'?'كود ':'Code ')+esc(c[6])+'</span>';
    var t1=LANG==='ar'?c[2]:c[3], t2=LANG==='ar'?c[3]:c[2], sec=LANG==='ar'?c[1]:c[0];
    return '<article class="cert-card"><span class="c-sec">'+esc(sec)+att+'</span>'+
      '<h3>'+esc(t1)+'</h3><p class="c-en'+(LANG==='ar'?'':' c-ar')+'">'+esc(t2)+'</p>'+
      '<div class="c-meta"><span class="c-iss">'+esc(c[4])+'</span><span class="c-date">'+(esc(c[5])||'—')+'</span></div>'+
      (ver?'<div class="c-foot">'+ver+'</div>':'')+'</article>';
  }
  function render(){
    var list=filtered(), slice=list.slice(0,shown);
    grid.innerHTML=slice.map(card).join('');
    count.textContent=(LANG==='ar'
      ? list.length+' نتيجة'+(q?' لـ «'+q+'»':'')+(cat!=='all'?' في هذا المجال':'')+' — ظاهر '+slice.length
      : list.length+' results'+(q?' for "'+q+'"':'')+(cat!=='all'?' in this field':'')+' — showing '+slice.length);
    pager.style.display = list.length>shown?'':'none';
  }
  if(filters) filters.addEventListener('click',function(ev){
    var b=ev.target.closest('.filter'); if(!b) return;
    Array.prototype.forEach.call(filters.querySelectorAll('.filter'),function(x){x.classList.remove('active');});
    b.classList.add('active'); cat=b.getAttribute('data-cat'); shown=PAGE; render();
  });
  if(search){var t;search.addEventListener('input',function(){clearTimeout(t);t=setTimeout(function(){q=search.value.trim().toLowerCase();shown=PAGE;render();},140);});}
  if(more) more.addEventListener('click',function(){shown+=PAGE;render();});
  render();
})();
