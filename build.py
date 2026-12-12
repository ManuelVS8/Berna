#!/usr/bin/env python3
"""Genera index.html (clientes) y admin.html (peluquero) a partir de src/app.html."""
import pathlib
R=pathlib.Path(__file__).parent
src=(R/'src/app.html').read_text()
OG='''<meta property="og:type" content="website">
<meta property="og:title" content="Berna Díaz Peluquería">
<meta property="og:description" content="Reserva tu cita en segundos.">
<meta property="og:image" content="https://manuelvs8.github.io/Berna/img/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
'''
def head(man,touch,title,icon,t,og=''):
    return f'''<link rel="manifest" href="{man}">
<link rel="apple-touch-icon" href="img/{touch}">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="{title}">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
{og}<link rel="icon" href="img/{icon}">
<title>{t}</title>
<meta name="build" content="__B__">'''
V={'index.html':dict(HEAD=head('manifest.json','apple-touch-icon.png','Berna','icon-192.png','Berna Díaz Peluquería',OG),SPLASH='Reserva tu cita',APP='',MODE='client'),
   'admin.html':dict(HEAD=head('manifest-admin.json','admin-apple-touch-icon.png','Panel Berna','admin-192.png','Berna Díaz · Panel'),SPLASH='Panel del peluquero',APP="window.APP_NAME='admin';",MODE='admin')}
import re
DEMO_FB=(R/'src/demo-fb.js').read_text()
OGD=OG.replace('Reserva tu cita en segundos.','Prueba la app con datos de ejemplo.').replace('Berna Díaz Peluquería"','Berna Díaz Peluquería · Demo"')
V['demo.html']=dict(HEAD=head('','apple-touch-icon.png','Berna demo','icon-192.png','Berna Díaz · Demo',OGD).replace('<link rel="manifest" href="">\n',''),SPLASH='Demo · cliente',APP='window.DEMO=true;',MODE='client',DEMO=True)
V['demo-admin.html']=dict(HEAD=head('','admin-apple-touch-icon.png','Berna demo','admin-192.png','Berna Díaz · Demo panel').replace('<link rel="manifest" href="">\n',''),SPLASH='Demo · peluquero',APP="window.APP_NAME='admin';window.DEMO=true;",MODE='admin',DEMO=True)
BAR='''<div id="demobar"><b>DEMO</b><a href="demo.html" class="%s">Cliente</a><a href="demo-admin.html" class="%s">Peluquero</a><button onclick="demoReset()" aria-label="Reiniciar demo">↺</button></div>
<style>#demobar{position:fixed;top:0;left:0;right:0;z-index:90;height:36px;display:flex;align-items:center;justify-content:center;gap:6px;background:#c8202f;color:#fff;font:600 13px Inter,system-ui,sans-serif}#demobar b{letter-spacing:.1em;margin-right:6px}#demobar a{color:#fff;text-decoration:none;padding:4px 12px;border-radius:20px;background:rgba(255,255,255,.15)}#demobar a.on{background:#fff;color:#c8202f}#demobar button{border:0;background:none;color:#fff;font-size:18px;padding:0 8px;cursor:pointer}body{padding-top:36px}body::before{display:none}.top{top:36px}.login{min-height:calc(100vh - 36px)}@media(min-width:900px){.nav{top:36px}}</style>
'''
for f,v in V.items():
    s=src.replace('<!--HEAD-->',v['HEAD']).replace('<!--SPLASHSUB-->',v['SPLASH']).replace('/*APPNAME*/',v['APP']).replace('/*MODE*/',v['MODE'])
    if v.get('DEMO'):
        s=re.sub(r'<script type="module">[\s\S]*?</script>','<script>'+DEMO_FB.replace('\\','\\\\')+'</script>',s,count=1)
        s=s.replace('<div id="splash">',BAR%(('on','') if v['MODE']=='client' else ('','on'))+'<div id="splash">',1)
    import hashlib
    s=s.replace('__B__',hashlib.sha1(s.encode()).hexdigest()[:10])
    (R/f).write_text(s)
print('ok')
