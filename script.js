async function loadNews(targetId){
  try{
    const res = await fetch('/content/news.json');
    if(!res.ok) throw new Error('No news file');
    const data = await res.json();
    const container = document.getElementById(targetId);
    if(!container) return;
    container.innerHTML = '';
    const posts = (data.posts || []).sort((a,b)=> new Date(b.date) - new Date(a.date));
    if(posts.length===0){ container.innerHTML = '<p>لا توجد أخبار بعد.</p>'; return; }
    posts.forEach(p=>{
      const el = document.createElement('article');
      el.className = 'news-item card';
      el.innerHTML = `<h4>${escapeHtml(p.title)}</h4><p class="muted">${new Date(p.date).toLocaleString()}</p><div>${'<p>'+escapeHtml(p.body)+'</p>'}</div>`;
      container.appendChild(el);
    });
  }catch(e){
    const container = document.getElementById(targetId);
    if(container) container.innerHTML = '<p>تعذر تحميل الأخبار.</p>';
    console.error(e);
  }
}
function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
document.addEventListener('DOMContentLoaded', ()=>{ loadNews('news-list'); loadNews('news-list-page'); });
