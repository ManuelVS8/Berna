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
<title>{t}</title>'''
V={'index.html':dict(HEAD=head('manifest.json','apple-touch-icon.png','Berna','icon-192.png','Berna Díaz Peluquería',OG),SPLASH='Reserva tu cita',APP='',MODE='client'),
   'admin.html':dict(HEAD=head('manifest-admin.json','admin-apple-touch-icon.png','Panel Berna','admin-192.png','Berna Díaz · Panel'),SPLASH='Panel del peluquero',APP="window.APP_NAME='admin';",MODE='admin')}
for f,v in V.items():
    s=src.replace('<!--HEAD-->',v['HEAD']).replace('<!--SPLASHSUB-->',v['SPLASH']).replace('/*APPNAME*/',v['APP']).replace('/*MODE*/',v['MODE'])
    (R/f).write_text(s)
print('ok')
