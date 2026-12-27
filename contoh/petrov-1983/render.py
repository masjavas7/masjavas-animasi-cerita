#!/usr/bin/env python3
# Deterministic seed 19830926. Canvas 540x960, draw(t) pure function of t.
import math, os, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SEED=19830926
W,H=540,960
FB="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def font(s): return ImageFont.truetype(FB,s)
def lerp(a,b,k): return tuple(int(a[i]+(b[i]-a[i])*k) for i in range(3))
def ease(k): return k*k*(3-2*k)
def grad(img,top,bottom):
    d=ImageDraw.Draw(img)
    for y in range(H): d.line([(0,y),(W,y)],fill=lerp(top,bottom,y/H))
def txt(d,xy,s,size,fill=(255,255,255),anchor="mm",stroke=5):
    d.text(xy,s,font=font(size),fill=fill,anchor=anchor,stroke_width=stroke,stroke_fill=(10,8,14))
def particles(d,t,n=40,seed=SEED,color=(255,220,160)):
    r=random.Random(seed)
    for i in range(n):
        x=(r.random()*W + t*(8+r.random()*22))%W
        y=(r.random()*H - t*(12+r.random()*30))%H
        rad=1.5+r.random()*3.2; a=90+int(80*math.sin(t*2+i))
        d.ellipse([x-rad,y-rad,x+rad,y+rad],fill=color+(max(30,a),))
def monitors(d,t,ox=0,red=True):
    for i in range(3):
        x=18+i*172+ox; y=150+((i%2)*26)
        d.rounded_rectangle([x,y,x+150,y+104],14,fill=(12,26,38),outline=(70,190,220),width=3)
        for j in range(4):
            yy=y+18+j*20; ln=40+((i*37+j*53+int(t*30))%70)
            d.line([(x+14,yy),(x+14+ln,yy)],fill=(255,70,60) if red and j==0 else (80,220,190),width=5)
        d.ellipse([x+118,y+12,x+136,y+30],fill=(255,60,50) if (t*2+i)%1<0.6 else (120,30,30))
def character(img,cx,cy,scale,t,expr="shock",tilt=0):
    # cy = head center; scale ~ head radius
    bob=math.sin(t*2.2)*4; cy+=bob; squash=1+math.sin(t*2.2)*0.015
    d=ImageDraw.Draw(img,'RGBA'); r=scale
    # body uniform
    d.rounded_rectangle([cx-r*1.55,cy+r*0.95,cx+r*1.55,cy+r*3.4],r*0.55,fill=(38,64,54),outline=(14,22,20),width=5)
    d.polygon([(cx-r*0.55,cy+r*1.0),(cx+r*0.55,cy+r*1.0),(cx,cy+r*1.85)],fill=(238,232,214))
    d.rectangle([cx-9,cy+r*1.25,cx+9,cy+r*2.5],fill=(150,32,38))
    for sx in (-1,1):
        d.rounded_rectangle([cx+sx*r*1.5-(r*0.42 if sx>0 else 0),cy+r*1.02,cx+sx*r*1.5+(0 if sx>0 else r*0.42),cy+r*1.34],8,fill=(212,164,52),outline=(90,64,18),width=3)
        d.ellipse([cx+sx*r*0.82-11,cy+r*2.15-11,cx+sx*r*0.82+11,cy+r*2.15+11],fill=(212,164,52))
    # neck + head (tilt via offset)
    hx=cx+tilt; hy=cy
    d.rectangle([hx-r*0.28,hy+r*0.72,hx+r*0.28,hy+r*1.15],fill=(226,168,128))
    d.ellipse([hx-r,hy-r*squash,hx+r,hy+r*squash],fill=(244,190,150),outline=(70,42,30),width=5)
    d.ellipse([hx-r*0.72,hy-r*0.78,hx+r*0.45,hy+r*0.15],fill=(252,210,172))  # highlight
    # hair cap
    d.pieslice([hx-r*1.02,hy-r*1.12,hx+r*1.02,hy+r*0.55],180,360,fill=(74,58,48))
    d.rectangle([hx-r*1.02,hy-r*0.42,hx-r*0.78,hy+r*0.25],fill=(74,58,48))
    d.rectangle([hx+r*0.78,hy-r*0.42,hx+r*1.02,hy+r*0.25],fill=(74,58,48))
    # ears, nose, cheeks
    for sx in (-1,1):
        d.ellipse([hx+sx*r-16,hy-6,hx+sx*r+16,hy+34],fill=(238,176,136),outline=(70,42,30),width=3)
        d.ellipse([hx+sx*r*0.58-20,hy+r*0.34-13,hx+sx*r*0.58+20,hy+r*0.34+13],fill=(240,150,130,110))
    d.line([(hx,hy+r*0.05),(hx-7,hy+r*0.34),(hx+8,hy+r*0.38)],fill=(170,105,75),width=5)
    blink=(t%3.1)<0.12
    for sx in (-1,1):
        ex=hx+sx*r*0.38; ey=hy-r*0.02
        if blink: d.line([(ex-17,ey),(ex+17,ey)],fill=(35,25,22),width=6)
        else:
            er=21 if expr=="shock" else 16
            d.ellipse([ex-er,ey-er,ex+er,ey+er],fill=(255,255,255),outline=(35,25,22),width=4)
            px=ex+(6 if expr=="think" else 0); py=ey+(-5 if expr=="shock" else 3)
            d.ellipse([px-8,py-8,px+8,py+8],fill=(28,22,30))
            d.ellipse([px-3,py-6,px+3,py],fill=(255,255,255))
        # brows
        by=ey-r*0.34+( -8 if expr=="shock" else 4)
        slope=(-10 if expr in("shock","think") else 6)*sx
        d.line([(ex-22,by+slope),(ex+22,by-slope)],fill=(60,42,34),width=8)
    # mouth
    my=hy+r*0.62
    if expr=="shock": d.ellipse([hx-17,my-13,hx+17,my+20],fill=(110,38,42),outline=(70,30,30),width=4)
    elif expr=="think": d.line([(hx-24,my+6),(hx+20,my-4)],fill=(120,55,48),width=7)
    elif expr=="relief": d.arc([hx-34,my-24,hx+34,my+22],15,165,fill=(120,55,48),width=7)
    else: d.line([(hx-22,my),(hx+22,my)],fill=(120,55,48),width=7)
    return d
def phone(d,x,y,s,t,glow=(255,210,80)):
    pulse=1+0.05*math.sin(t*6)
    d.ellipse([x-95*s*pulse,y-95*s*pulse,x+95*s*pulse,y+95*s*pulse],fill=glow+(55,))
    d.rounded_rectangle([x-72*s,y-28*s,x+72*s,y+42*s],18*s,fill=(24,24,34),outline=(210,220,235),width=max(3,int(5*s)))
    for i in range(3):
        bx=x-38*s+i*38*s; d.ellipse([bx-10*s,y-4*s,bx+10*s,y+16*s],fill=(255,90,70) if i==1 else (90,200,220))
    # handset arc
    d.arc([x-78*s,y-78*s,x+78*s,y+40*s],200,340,fill=(240,240,245),width=max(8,int(20*s)))
    for sx in (-1,1):
        d.rounded_rectangle([x+sx*72*s-17*s,y-52*s,x+sx*72*s+17*s,y-6*s],10*s,fill=(240,240,245),outline=(40,40,55),width=3)
def missile(d,x,y,s,ang=0.6):
    dx,dy=math.cos(ang),math.sin(ang)
    d.line([(x-dx*70*s,y-dy*70*s),(x,y)],fill=(255,170,70),width=max(3,int(7*s)))
    d.polygon([(x,y),(x-dx*44*s-dy*13*s,y-dy*44*s+dx*13*s),(x-dx*44*s+dy*13*s,y-dy*44*s-dx*13*s)],fill=(235,240,248),outline=(60,70,90))
def draw(t,dur):
    k=t/dur; img=Image.new('RGB',(W,H),(10,18,30))
    if k<0.20: # hook control room
        grad(img,(8,22,40),(52,14,24)); d=ImageDraw.Draw(img,'RGBA')
        monitors(d,t,ox=math.sin(t*0.7)*8)
        # giant red screen
        pulse=0.5+0.5*math.sin(t*7)
        d.rounded_rectangle([42,285,498,455],22,fill=(150+int(70*pulse),22,28),outline=(255,120,110),width=5)
        txt(d,(W/2,345),"ALARM NUKLIR",52); txt(d,(W/2,408),"NYATA ATAU PALSU?",34,(255,226,120))
        character(img,270,610,105,t,"shock",tilt=math.sin(t*9)*2)
        particles(d,t,26)
    elif k<0.40: # protocol phone + missiles
        grad(img,(10,28,48),(70,26,30)); d=ImageDraw.Draw(img,'RGBA')
        for i in range(5):
            mx=((i*127+t*95)%620)-40; my=120+i*52+math.sin(t*3+i)*8
            missile(d,mx,my,0.85)
        txt(d,(W/2,78),"5 RUDAL DILAPORKAN",36,(255,226,120))
        character(img,355,585,98,t,"shock")
        phone(d,128,690,1.0,t)
        particles(d,t,30)
    elif k<0.60: # doubt radar
        grad(img,(8,34,44),(20,60,58)); d=ImageDraw.Draw(img,'RGBA')
        # radar
        cx,cy=150,330
        for rr in (55,95,135): d.ellipse([cx-rr,cy-rr,cx+rr,cy+rr],outline=(80,230,190),width=3)
        a=t*1.8; d.line([(cx,cy),(cx+math.cos(a)*135,cy+math.sin(a)*135)],fill=(140,255,215),width=6)
        d.pieslice([cx-135,cy-135,cx+135,cy+135],math.degrees(a)-38,math.degrees(a),fill=(70,220,180,60))
        txt(d,(150,520),"RADAR: KOSONG",28,(170,255,225))
        pop=1+0.08*math.sin(min(1,(k-0.40)/0.03)*math.pi)
        txt(d,(385,215),"HANYA 5?",46,(255,226,120))
        character(img,360,610,112,t,"think",tilt=10)
        particles(d,t,30,color=(170,255,225))
    elif k<0.80: # false alarm report, clock
        grad(img,(16,36,52),(24,72,58)); d=ImageDraw.Draw(img,'RGBA')
        monitors(d,t,ox=math.sin(t*0.6)*6,red=False)
        d.rounded_rectangle([52,300,488,440],22,fill=(18,92,62),outline=(130,255,190),width=5)
        txt(d,(W/2,352),"ALARM PALSU",50); txt(d,(W/2,405),"DILAPORKAN PETROV",30,(210,255,225))
        # clock
        cx,cy=110,585; d.ellipse([cx-62,cy-62,cx+62,cy+62],fill=(245,242,230),outline=(30,40,50),width=6)
        a=-math.pi/2+t*1.4; d.line([(cx,cy),(cx+math.cos(a)*44,cy+math.sin(a)*44)],fill=(200,50,50),width=7)
        txt(d,(cx,cy+92),"23 MENIT",26,(255,255,255))
        character(img,350,625,100,t,"relief")
        particles(d,t,34,color=(190,255,215))
    else: # satellite sun clouds dawn
        grad(img,(24,42,86),(244,150,84)); d=ImageDraw.Draw(img,'RGBA')
        # sun glow
        for rr,al in [(190,45),(140,70),(95,110)]:
            d.ellipse([400-rr,210-rr,400+rr,210+rr],fill=(255,205,110,al))
        d.ellipse([352,162,448,258],fill=(255,226,150))
        # clouds parallax layers
        for layer,(yy,sp,col) in enumerate([(430,14,(255,214,190)),(520,26,(255,196,170)),(625,42,(250,180,155))]):
            for i in range(5):
                x=((i*180+t*sp+layer*60)%720)-90
                for dx,dy,rr in [(0,0,58),(52,10,44),(-52,12,42),(18,-22,40)]:
                    d.ellipse([x+dx-rr,yy+dy-rr*0.55,x+dx+rr,yy+dy+rr*0.55],fill=col)
        # satellite
        sx=120+math.sin(t*0.9)*22; sy=205+math.cos(t*1.3)*12
        d.rectangle([sx-34,sy-24,sx+34,sy+24],fill=(210,218,232),outline=(50,60,80),width=4)
        for sxn in (-1,1):
            d.rectangle([sx+sxn*40-(62 if sxn<0 else 0),sy-16,sx+sxn*40+(0 if sxn<0 else 62),sy+16],fill=(46,92,170),outline=(180,220,255),width=3)
        d.line([(sx,sy+24),(400,300)],fill=(255,240,170),width=4)
        txt(d,(W/2,92),"PANTULAN MATAHARI",38,(255,246,220))
        character(img,270,735,92,t,"relief")
        particles(d,t,44,color=(255,235,190))
    # foreground bokeh (parallax, blurred)
    fg=Image.new('RGBA',(W,H),(0,0,0,0)); fd=ImageDraw.Draw(fg)
    r=random.Random(SEED+7)
    for i in range(9):
        x=(r.random()*W+t*(18+i*4))%W; y=r.random()*H; rr=22+r.random()*46
        fd.ellipse([x-rr,y-rr,x+rr,y+rr],fill=(255,220,180,36))
    img=Image.alpha_composite(img.convert('RGBA'),fg.filter(ImageFilter.GaussianBlur(14))).convert('RGB')
    # vignette + subtitle zone gradient
    d=ImageDraw.Draw(img,'RGBA')
    for y in range(H-300,H):
        d.line([(0,y),(W,y)],fill=(0,0,0,int(120*(y-(H-300))/300)))
    return img

if __name__=="__main__":
    import sys
    dur=float(sys.argv[1]); fps=20; out=sys.argv[2]
    os.makedirs(out,exist_ok=True)
    n=int(dur*fps)
    for i in range(n):
        draw(i/fps,dur).save(f"{out}/f{i:04d}.jpg",quality=90)
    print("frames",n)
