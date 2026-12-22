import re,base64,io
from PIL import Image
im=Image.open("hero.jpg"); im.thumbnail((1500,2000)); b=io.BytesIO(); im.save(b,"JPEG",quality=80,optimize=True)
data=base64.b64encode(b.getvalue()).decode()
im2=Image.open('hero2.jpg'); im2.thumbnail((1500,2300)); b2=io.BytesIO(); im2.save(b2,'JPEG',quality=78,optimize=True); data2=base64.b64encode(b2.getvalue()).decode()
names=["index","services","pricing","reviews","service-areas","quote"]
src={n:open(n+".html").read() for n in names}
s=src["index"]
FAV="data:image/png;base64,"+base64.b64encode(open("favicon-32.png","rb").read()).decode()
head=s[:s.find("</head>")].replace('<link rel="stylesheet" href="styles.css">','').replace('href="favicon.ico" sizes="any"','href="'+FAV+'"').replace('href="favicon-32.png"','href="'+FAV+'"')
hdr=s[s.find("<header"):s.find("</header>")+9].replace(' aria-current=page','')
ftr=s[s.find("<footer"):s.find("<script")]
def main_of(t): return t[t.find("</header>")+9:t.find("<footer")]
pg="|".join(n for n in names if n!="index")
def fix(t):
    t=t.replace('src="hero.jpg"','data-hero').replace('src="hero2.jpg"','data-hero2')
    t=t.replace('href="index.html"','href="#index"')
    t=re.sub(r'href="(%s)\.html#(\w+)"'%pg,lambda m:f'href="#{m[1]}/{m[2]}"',t)
    t=re.sub(r'href="(%s)\.html"'%pg,lambda m:f'href="#{m[1]}"',t)
    t=re.sub(r'<a ([^>]*?)href="#([\w-]+)(?:/\w+)?"([^>]*)>(.*?)</a>',lambda m:f'<label for="r-{m[2]}" class="lk"><a {m[1]}{m[3]} data-go="{m[2]}" tabindex="0" role="link">{m[4]}</a></label>',t,flags=re.S)
    return t
hdr=fix(hdr).replace('<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>','<label class="menu" for="mcb" role="button" tabindex="0"><span class="mo">Menu</span><span class="mc">Close</span></label>')
ftr=fix(ftr)
pages="".join(f'<div class="page" data-page="{n}">{fix(main_of(src[n]))}</div>' for n in names)
css=open("styles.css").read()+"""
.rad{position:absolute;opacity:0;pointer-events:none;width:0;height:0}
label.lk{display:contents}
a[data-go]{cursor:pointer}
.menu .mc{display:none}
#mcb:checked~header .menu .mo{display:none}#mcb:checked~header .menu .mc{display:inline}
@media(max-width:960px){#mcb:checked~header .nav{display:flex}}
.page{display:none}
"""+"".join(f"#r-{n}:checked~.page[data-page={n}]{{display:block}}#r-{n}:checked~header #nav a[data-go={n}]{{box-shadow:inset 0 -2px 0 var(--tile)}}\n" for n in names)
js=open("main.js").read().replace("if(m)m.addEventListener('click',function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'});","")
router="""
var HERO="data:image/jpeg;base64,%s";
document.querySelectorAll('[data-hero]').forEach(function(i){i.src=HERO});
var HERO2="data:image/jpeg;base64,%s";document.querySelectorAll('[data-hero2]').forEach(function(i){i.src=HERO2});
var mcb=document.getElementById('mcb');
document.querySelectorAll('input[name=pg]').forEach(function(r){r.addEventListener('change',function(){mcb.checked=false;window.scrollTo(0,0);try{document.documentElement.scrollTop=0;document.body.scrollTop=0}catch(e){}})});
document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.closest){var l=e.target.closest('label.lk,label.menu');if(l){e.preventDefault();l.click()}var a=e.target.closest('a[data-go]');if(a){e.preventDefault();a.click()}}});
var h=(location.hash||'').replace(/^#(pg-)?/,'').split('/')[0],r=h&&document.getElementById('r-'+h);if(r)r.checked=true;
"""%(data,data2)
radios="".join(f'<input type="radio" name="pg" id="r-{n}" class="rad"{" checked" if n=="index" else ""}>' for n in names)+'<input type="checkbox" id="mcb" class="rad">'
open("PoolTime concept.html","w").write(head+"<style>"+css+"</style></head><body>"+radios+hdr+pages+ftr+"<script>"+js+router+"</script></body></html>")
