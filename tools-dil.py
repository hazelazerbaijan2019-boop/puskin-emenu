"""dil yoxlaması. flock /tmp/emenyu-browser.lock pw-python tools-dil.py <qovluq: site|_v5-dil> <dil|en|ru|az|axtar> <şəkil qovluğu> [port, ~/puskin-i göstərən server]"""
import sys,urllib.parse
from playwright.sync_api import sync_playwright
D,m,O=sys.argv[1:4];U=f'http://localhost:{sys.argv[4] if len(sys.argv)>4 else 5958}/{D}/';V6=D=='site'
OV='''()=>{const o=[],R=e=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect()},vis=e=>{const r=e.getBoundingClientRect();return r.width&&r.height},hit=(a,b)=>a.left<b.right-2&&b.left<a.right-2&&a.top<b.bottom-3&&b.top<a.bottom-3;
const d=document.querySelector('dialog[open]')||document;
d.querySelectorAll('.n,.d,.pr,h1,h2,h3,p,.btn,button,dd,dt,small,legend').forEach(e=>{if(!vis(e)||e.closest('.vh,.tabs,#bF')||e.matches('.vh'))return;const r=R(e),b=e.getBoundingClientRect();if(!e.matches('.t')&&(r.right>innerWidth+1||r.left<-1||(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!='inline')))o.push('daşır '+e.className+' '+e.textContent.slice(0,40));if(e.matches('button,.btn')&&(b.width<43||b.height<43))o.push('kiçik '+e.textContent+Math.round(b.width)+'x'+Math.round(b.height))});
d.querySelectorAll('.ti,.row,.pl,.band,.s-f,.li,.res .t,.cart,.g-h,.b-tag,.opt button').forEach(c=>{const k=[...c.querySelectorAll('.n,.d,.pr,.add,.btn,.qt,small,span:not(:has(*)),b,em')].filter(e=>vis(e)&&!e.closest('.vh'));for(let i=0;i<k.length;i++)for(let j=i+1;j<k.length;j++)if(!k[i].contains(k[j])&&!k[j].contains(k[i])&&hit(k[i].matches('.add')?k[i].getBoundingClientRect():R(k[i]),k[j].matches('.add')?k[j].getBoundingClientRect():R(k[j])))o.push(k[i].textContent.slice(0,25)+' × '+k[j].className+k[j].textContent.slice(0,20))});
if(d===document){const h=[...document.querySelectorAll('.hero .logo,.hero .dil,.hero h1,.hero-t p')];for(let i=0;i<h.length;i++)for(let j=i+1;j<h.length;j++)if(hit(h[i].getBoundingClientRect(),h[j].getBoundingClientRect()))o.push('giriş '+h[i].className+' × '+h[j].className+h[j].tagName);
document.querySelectorAll('.open').forEach(c=>{const b=c.getBoundingClientRect(),h=c.querySelector('h2').getBoundingClientRect(),p=c.querySelector('p').getBoundingClientRect();if(h.top<b.top||p.bottom>b.bottom+2)o.push('bölmə başı '+c.innerText.slice(0,30))});
const t=document.querySelector('#tabs'),q=document.querySelector('#dQ').getBoundingClientRect();if(innerWidth>=900&&(t.lastElementChild.getBoundingClientRect().right>innerWidth||q.left<0))o.push('zolaq daşır')}
if(document.documentElement.scrollWidth>innerWidth)o.push('yana daşma');return [...new Set(o)]}'''
with sync_playwright() as p:
    b=p.chromium.launch();er=[]
    def yeni(w,h,l,**k):
        g=b.new_page(viewport={'width':w,'height':h},is_mobile=w<900,has_touch=w<900,**k);g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda c:c.type=='error' and er.append(c.text));g.on('response',lambda r:r.status>399 and er.append(r.url));g.goto(U+'?lang='+l);g.wait_for_timeout(900);return g
    if m in('az','en','ru'):
        for w,h in((360,640),(390,844),(412,780),(900,700),(1440,900)):
            g=yeni(w,h,m,reduced_motion='reduce');g.evaluate('document.fonts.ready');print(m,w,g.evaluate(OV)[:12])
            if w in(360,1440):
                k=0;ps=['.hero','#g-doner','#g-isti','#g-firin','#elaqe dl']+(['.lay:nth-child(3)'] if V6 else['#qur'])
                for s in ps:
                    g.evaluate("s=>scrollTo({top:document.querySelector(s).getBoundingClientRect().top+scrollY-(s=='#elaqe dl'?380:s=='.hero'?0:50),behavior:'instant'})",s);g.wait_for_timeout(500);g.screenshot(path=f'{O}/{D}-{m}-{w}-{k}.png');k+=1
            g.close()
    elif m=='dil': # hər pəncərə və hər məhsul açılır; DIL.miss-də yalnız brend adları qala bilər
        for l in('en','ru'):
            g=yeni(360,640,l,reduced_motion='reduce');n=g.evaluate('__P.ALL.length');bad=set()
            g.evaluate("document.querySelector('#dQ').click()");g.wait_for_timeout(300);g.screenshot(path=f'{O}/{D}-{l}-nav.png');bad|=set(g.evaluate(OV));g.fill('#q','zzz');g.fill('#q','doner');g.wait_for_timeout(200);bad|=set(g.evaluate(OV));g.screenshot(path=f'{O}/{D}-{l}-res.png')
            g.go_back();g.wait_for_timeout(200)
            i=g.evaluate("__P.ALL.findIndex(e=>e.it.q)")
            # hər bölmənin məhsulları kliklə açılır
            r=g.evaluate("""async(OV)=>{const f=eval(OV),o=new Set(),w=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<__P.ALL.length;i++){document.querySelector('#menu [data-i="'+i+'"]').click();await w(12);f().forEach(x=>o.add(x+' @'+__P.ALL[i].it.n));history.back();await w(12)}return [...o]}""",OV);bad|=set(r)
            g.evaluate("i=>document.querySelector('#menu [data-i=\"'+i+'\"]').click()",i);g.wait_for_timeout(200);g.evaluate("document.querySelectorAll('#sheet [data-g]')[0].click()");g.wait_for_timeout(100);g.screenshot(path=f'{O}/{D}-{l}-sheet.png');g.evaluate("document.querySelector('#sheet [data-put]').click()");g.wait_for_timeout(100);print('toast',g.inner_text('#toast'));g.wait_for_timeout(300)
            if V6:g.evaluate("document.querySelector('.hero .btn').click()");g.wait_for_timeout(200)
            nf=g.locator('#bF button').count()
            for k in range(nf):
                g.evaluate("k=>document.querySelectorAll('#bF button')[k].click()",k)
                for s in range(3):g.evaluate("s=>{document.querySelectorAll('#bM button')[s].click();document.querySelectorAll('#bS button')[s].click()}",s);g.wait_for_timeout(15);bad|=set(g.evaluate(OV))
            g.evaluate("document.querySelectorAll('#bF button')[1].click()");g.wait_for_timeout(500);g.evaluate(f"document.querySelector('{'#qurD' if V6 else '#qur'}').scrollIntoView()");g.screenshot(path=f'{O}/{D}-{l}-qur.png');g.evaluate("document.querySelector('#bA').click()");g.wait_for_timeout(500)
            g.evaluate("document.querySelector('#dList').click()");g.wait_for_timeout(300);bad|=set(g.evaluate(OV));g.screenshot(path=f'{O}/{D}-{l}-list.png');print(l,'məhsul',n,'WhatsApp:',urllib.parse.unquote(g.get_attribute('#list a.btn','href').split('text=')[1]));g.evaluate("document.querySelector('[data-clr]').click()");g.wait_for_timeout(100)
            print(l,'problem',sorted(bad)[:15],len(bad),'\n  çatmayan',g.evaluate('Object.keys(DIL.miss)'));g.close()
    else: # axtarış və hərəkətli rejimdə keçid
        g=yeni(390,844,'az');OLD=b.new_page();OLD.goto(U.replace(D+'/','_az/' if V6 else '_v5-canli/'));OLD.wait_for_timeout(500)
        J="q=>__P.hits(q).map(o=>o.f!=null?'d'+o.f+o.m:o.i)";N=[*g.evaluate("__P.ALL.map(e=>e.it.n)"),'soup','salad','tea','coffee','chicken','kebab','cake','kofe','kola','sup','durum','şorba','ət','su','cay','toyuq']
        lost=[q for q in N if set(OLD.evaluate(J,q))-set(g.evaluate(J,q))];top=[q for q in N if OLD.evaluate(J,q)[:1]!=g.evaluate(J,q)[:1]];print('köhnə nəticə itib',lost,'\nbirinci nəticə dəyişib',top)
        z=g.evaluate("""()=>{const o=[];__P.ALL.forEach((e,i)=>['en','ru'].forEach(l=>{DIL.set(l);const n=DIL.tr(e.it.n),h=__P.hits(n);if(!h||!h.some(x=>x.i===i))o.push(l+' '+n)}));DIL.set('az');return o}""");print('öz adı ilə tapılmayan',z)
        print({q:g.evaluate("q=>__P.hits(q).slice(0,3).map(o=>o.n.slice(0,25))",q) for q in('борщ','пиво','Дёнер','кола','cheesecake','чай','баклажан','iced tea')})
        # az mətn köhnə ilə eynidir (dil düyməsi və rəy düyməsi çıxılıb), həmçinin ru-ya keçib qayıdandan sonra
        T="()=>{const c=document.body.cloneNode(true);c.querySelectorAll('.dil,script,[href*=writereview]').forEach(x=>x.remove());return c.textContent.replace(/\\s+/g,' ')+[...c.querySelectorAll('[aria-label],[alt]')].map(x=>x.getAttribute('aria-label')||x.alt).join('|')+[...c.querySelectorAll('.cut')].map(x=>x.dataset.t).join('|')}"
        for q in(g,OLD):q.evaluate("document.querySelector('#dQ').click()");q.wait_for_timeout(200);q.go_back();q.wait_for_timeout(200)
        print('az mətn eyni',g.evaluate(T)==OLD.evaluate(T))
        g.evaluate("scrollTo(0,0)");g.wait_for_timeout(300);g.tap('.hero [data-dil=ru]');g.wait_for_timeout(1200);g.screenshot(path=f'{O}/{D}-mv-ru.png');print(g.title(),g.evaluate("[document.documentElement.lang,document.querySelector('.open h2').textContent,getComputedStyle(document.querySelector('.cut')||document.body,'::before').content]"))
        g.evaluate("document.querySelector('#tabs a[href=\"#g-firin\"]').click()");g.wait_for_timeout(2500);g.screenshot(path=f'{O}/{D}-mv-ru2.png');g.goto(U);g.wait_for_timeout(900);print('yadda qalır',g.evaluate('DIL.l'))
    print('xəta',er);b.close()
