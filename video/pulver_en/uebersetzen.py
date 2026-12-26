def ed(f,rs):
    s=open(f).read()
    for a,b in rs:
        assert a in s,(f,a); s=s.replace(a,b)
    open(f,'w').write(s)
ed('szenen.js',[("schild('SCHWEINEFUTTER'","schild('PIG FOOD'"),("{ s: 100, y: 360 }","{ s: 165, y: 360 }"),("'MUH!'","'MOO!'"),("schild('KÄSE'","schild('CHEESE'"),("'RIESIG!'","'GIANT!'"),("schild('LAB', t - Wt(30) + .05, { s: 250","schild('RENNET', t - Wt(30) + .05, { s: 190"),("'WIE PUDDING'","'LIKE PUDDING'"),("'ZACK!'","'CHOP!'"),("'GELB?!'","'YELLOW?!'"),("{ s: 180, y: 370 }","{ s: 155, y: 370 }"),("'MOLKE'","'WHEY'"),("'KÄSE!'","'CHEESE!'"),("['NEIN', 'DANKE!']","['NO', 'THANKS!']"),("'PLATSCH!'","'SPLASH!'"),("'EIWEIẞ!', t - Wt(79) + .08, { s: 180","'PROTEIN!', t - Wt(79) + .08, { s: 165"),("'WASSER'","'WATER'"),("'WINZIG'","'TINY'"),("'PASST!'","'FITS!'"),("'ZU GROẞ!'","'TOO BIG!'"),("'EIWEIẞ-SUPPE'","'PROTEIN SOUP'"),("'STOPP!'","'STOP!'"),("'FEST!'","'SOLID!'"),("'NEBEL'","'MIST'"),("'PULVER!'","'POWDER!'"),("'100+ LITER'","'100+ LITERS'"),("s: 146, y: 300","s: 132, y: 300"),("'AB DAMIT!'","'IN IT GOES!'"),("'FERTIG!'","'DONE!'"),("'TEURER!'","'PRICIER!'"),("['LEER?!']","['EMPTY?!']"),("['UNSER', 'ESSEN!']","['OUR', 'FOOD!']"),("Wt(","Zt(")])
ed('bau.py',[("fillText('PULVER'","fillText('POWDER'"),("fillText('SCHOKO'","fillText('CHOCOLATE'"),("txt('KÄSEREI', '#fff6e0', '#1c1533', .66)","txt('CHEESE DAIRY', '#fff6e0', '#1c1533', .5)"),("txt('SPRÜHTURM', '#ffd23f', '#1c1533', .5)","txt('SPRAY TOWER', '#ffd23f', '#1c1533', .42)"),("'KAKAO'","'COCOA'"),("'VANILLE'","'VANILLA'"),("'SÜẞSTOFF'","'SWEETENER'")])
ed('bauMain.py',[("open('main.js','w')","kopf=kopf.replace(\"const Wt = i =>\",\"const ZT = await (await fetch('zeit.json')).json(), Zt = i => ZT[i][1]; const Wt = i =>\").replace(\"const KL = i => WO[i]\",\"const KL = i => ZT[i]\"); assert 'const KL = i => ZT' in kopf and 'const ZT' in kopf\nopen('main.js','w')")])
ed('bauSfx.py',[("s=s.replace(\"DUR = 77.2","s=s.replace(\"WJ = json.load(open('woerter.json'))\",\"WJ = json.load(open('zeit.json'))\").replace(\"DUR = 77.2")])
ed('woerter.py',[("language='de'","language='en'")])
ed('zeiten.py',[("woerter.json","zeit.json")])
for f in ('st.sh','sheet.sh'): ed(f,[("/home/user/stickman-kritiker-fur-serien-und-filme/video/pulver","/home/user/stickman-kritiker-fur-serien-und-filme/video/pulver_en")])
