export const B='#482E20', C='#F7F0E6';
export const line='rgba(72,46,32,0.16)', sub='rgba(0,0,0,0.66)', dis='rgba(0,0,0,0.42)';
export const LOGO='/_blob/a46b845538fd52c8cf61092189788410';
const c=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const r=(x,y,w,h,q)=>`M${x+q} ${y}h${w-2*q}a${q} ${q} 0 0 1 ${q} ${q}v${h-2*q}a${q} ${q} 0 0 1 ${-q} ${q}h${-(w-2*q)}a${q} ${q} 0 0 1 ${-q} ${-q}v${-(h-2*q)}a${q} ${q} 0 0 1 ${q} ${-q}z`;
export const I={
home:'M3 10.5L12 3l9 7.5M5 9v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M9.5 21v-7h5v7',
calCheck:r(3,4,18,18,2)+'M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4',
calDays:r(3,4,18,18,2)+'M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01',
msg:'M7.9 20A9 9 0 1 0 4 16.1L2 22z',
user:c(12,8,4)+'M4 21a8 8 0 0 1 16 0',
lock:r(4,11,16,10,2)+'M8 11V7a4 4 0 0 1 8 0v4',
eye:'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z'+c(12,12,3),
eyeOff:'M9.9 5.2A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17.600 17.600 0 0 1-2.800 3.700M6.600 6.600A17.200 17.200 0 0 0 2 12s3.600 7 10 7a9.700 9.700 0 0 0 5.400-1.600M9.900 9.900a3 3 0 0 0 4.200 4.200M2 2l20 20',
wifi:'M2 8.800a15 15 0 0 1 20 0M5 12.900a10 10 0 0 1 14 0M8.500 16.400a5 5 0 0 1 7 0M12 20h.01',
wifiOff:'M12 20h.01M8.500 16.400a5 5 0 0 1 7 0M5 12.900a10 10 0 0 1 5.200-2.700M19 12.900a10 10 0 0 0-2-1.500M2 8.800a15 15 0 0 1 4.200-2.600M22 8.800a15 15 0 0 0-11.300-3.700M2 2l20 20',
logIn:'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3',
logOut:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
clock:c(12,12,10)+'M12 6v6l4 2',
clockAlert:'M12 6v6l4 2M16 21.200a10 10 0 1 1 5.900-10.700M20 14v4M20 21.500h.01',
check:'M20 6L9 17l-5-5',
checkCircle:c(12,12,10)+'M8 12.500l2.700 2.700L16 9.500',
alert:'M10.300 3.900L1.800 18a2 2 0 0 0 1.700 3h17a2 2 0 0 0 1.700-3L13.700 3.900a2 2 0 0 0-3.400 0zM12 9v4M12 17h.01',
xCircle:c(12,12,10)+'M15 9l-6 6M9 9l6 6',
bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.300 21a2 2 0 0 0 3.400 0',
bellOff:'M8.700 3A6 6 0 0 1 18 8c0 2.400.3 4.200.9 5.600M17 17H3s3-2 3-9a6 6 0 0 1 .3-1.700M10.300 21a2 2 0 0 0 3.400 0M2 2l20 20',
right:'M9 18l6-6-6-6',left:'M15 18l-6-6 6-6',down:'M6 9l6 6 6-6',x:'M18 6L6 18M6 6l12 12',
search:c(11,11,7)+'M21 21l-4.300-4.300',
filter:'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h9M17 18h3'+c(15,6,2)+c(9,12,2)+c(15,18,2),
wallet:'M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v3M3 6v12a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-3M18 12a2 2 0 0 0 0 4h4v-4z',
coins:c(8,8,6)+'M18.100 10.400A6 6 0 1 1 10.300 18M7 6h1v4',
clip:'M21.400 11l-9.200 9.200a6 6 0 0 1-8.500-8.500l9.200-9.200a4 4 0 0 1 5.700 5.700l-9.200 9.200a2 2 0 0 1-2.800-2.800L15 6.300',
image:r(3,3,18,18,2)+c(9,9,2)+'M21 15l-3.100-3.100a2 2 0 0 0-2.800 0L6 21',
file:'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7zM14 2v5h6M16 13H8M16 17H8',
send:'M22 2L11 13M22 2l-7 20-4-9-9-4z',
volume:'M11 5L6 9H2v6h4l5 4zM15.500 8.500a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14',
vibrate:r(8,5,8,14,1.5)+'M2 8l2 2-2 2 2 2-2 2M22 8l-2 2 2 2-2 2 2 2',
speech:c(9,7,4)+'M2 21a7 7 0 0 1 14 0M17 5a4 4 0 0 1 0 5M20 2.500a8 8 0 0 1 0 10',
coffee:'M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 2v2M10 2v2M14 2v2',
sun:c(12,12,4)+'M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400',
sunset:'M12 10V3M8 6l4 4 4-4M4.900 11.900l1.400 1.400M2 19h2M20 19h2M17.700 13.300l1.400-1.400M22 22H2M16 19a4 4 0 0 0-8 0',
briefcase:r(2,7,20,14,2)+'M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20',
building:r(4,2,16,20,2)+'M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01',
pin:'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z'+c(12,10,3),
badge:r(3,4,18,16,2)+c(9,11,2.5)+'M5.500 17a3.600 3.600 0 0 1 7 0M15 9h3M15 13h3',
info:c(12,12,10)+'M12 16v-4M12 8h.01',
phone:r(6,2,12,20,2)+'M11 18h2',
refresh:'M21 12a9 9 0 0 1-15.500 6.300L3 16M3 12a9 9 0 0 1 15.500-6.300L21 8M21 3v5h-5M3 21v-5h5',
cloudOff:'M2 2l20 20M5.800 5.800A7 7 0 0 0 9 19h8.500a4.500 4.500 0 0 0 1.300-.2M21.500 16.500A4.500 4.500 0 0 0 17.500 10h-1.800A7 7 0 0 0 10 5.100',
inbox:'M22 12h-6l-2 3h-4l-2-3H2M5.500 5.100L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.500-6.900A2 2 0 0 0 16.800 4H7.200a2 2 0 0 0-1.700 1.100z',
door:'M3 21h18M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M14 12h.01',
note:'M4 4h16v11l-5 5H4zM15 20v-5h5M8 9h8M8 13h4',
hash:'M4 9h16M4 15h16M10 3L8 21M16 3l-2 18',
hourglass:'M5 22h14M5 2h14M17 22v-4.200a2 2 0 0 0-.6-1.400L12 12l-4.400 4.400a2 2 0 0 0-.6 1.400V22M7 2v4.200a2 2 0 0 0 .6 1.400L12 12l4.400-4.400a2 2 0 0 0 .6-1.400V2',
megaphone:'M3 11v3l14 4V6zM17 8a4 4 0 0 1 0 8M7 15.500V19a2 2 0 0 0 4 0v-2.300',
leaf:'M11 20A7 7 0 0 1 4 13C4 7 10 4 20 4c0 10-3 16-9 16zM4 21c1-5 4-8 9-10',
minus:'M5 12h14',
};
export const ic=(n,s=20,o='')=>{if(!I[n])throw new Error('icon '+n);return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${/stroke=/.test(o)?o.match(/stroke="([^"]+)"/)[1]:B}" stroke-width="${/sw=/.test(o)?o.match(/sw="([^"]+)"/)[1]:'1.75'}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0; display: block${/spin/.test(o)?'; animation: quay 1s linear infinite':''}"><path d="${I[n]}"></path></svg>`};
export const icd=(hole,s=20,stroke=B)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink: 0; display: block"><path d="{{ ${hole} }}"></path></svg>`;
export const W='stroke="#FFFFFF"';
export const font="font-family: 'Be Vietnam Pro', 'Segoe UI', system-ui, sans-serif";
export const FONT='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap">';
export const iff=(v,h,p=true)=>`<sc-if value="{{ ${v} }}" hint-placeholder-val="{{ ${p} }}">${h}</sc-if>`;
export const each=(l,as,h,n=3)=>`<sc-for list="{{ ${l} }}" as="${as}" hint-placeholder-count="${n}">${h}</sc-for>`;
const btn=`${font}; box-sizing: border-box; min-height: 48px; border-radius: 12px; font-size: 16px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 8px; padding: 0 16px; cursor: pointer; text-decoration: none; width: 100%`;
export const S={
 pri:`${btn}; background: ${B}; color: #FFFFFF; border: 1px solid ${B}`,
 sec:`${btn}; background: ${C}; color: #000000; border: 1px solid ${line}`,
 off:`${btn}; background: ${C}; color: ${dis}; border: 1px solid transparent; cursor: not-allowed`,
 card:`background: #FFFFFF; border: 1px solid ${line}; border-radius: 16px; box-shadow: 0 2px 10px rgba(72,46,32,0.05)`,
 icon:`${font}; width: 44px; height: 44px; border-radius: 12px; border: none; background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; flex-shrink: 0; position: relative; text-decoration: none`,
 text:`${font}; min-height: 44px; border: none; background: transparent; color: ${B}; font-size: 14px; font-weight: 600; cursor: pointer; padding: 0 8px; text-decoration: none; display: inline-flex; align-items: center; justify-content: center; gap: 6px`,
 input:`${font}; flex: 1; min-width: 0; height: 46px; border: none; outline: none; background: transparent; font-size: 16px; color: #000000; padding: 0`,
 bare:`${font}; border: none; background: transparent; padding: 0; margin: 0; text-align: left; color: #000000; cursor: pointer; width: 100%; text-decoration: none; box-sizing: border-box`,
};
export const scroll='flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none';
export const avatar=(s=44,t='MA',f=16,bg=C,fg=B)=>`<div aria-hidden="true" style="width: ${s}px; height: ${s}px; border-radius: 50%; background: ${bg}; color: ${fg}; border: 1px solid ${line}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; font-size: ${f}px; font-weight: 600; flex-shrink: 0">${t}</div>`;
export const nav=(a)=>`<div style="flex-shrink: 0; height: 80px"><dc-import name="BottomNav" active="${a}" hint-size="100%,80px"></dc-import></div>`;
// bottom sheet
export const sheet=(flag,inner,close='')=>iff(flag,`<div style="position: absolute; inset: 0; background: rgba(0,0,0,0.48); display: flex; flex-direction: column; justify-content: flex-end; z-index: 5">${close?`<button type="button" aria-label="Đóng" onClick="{{ ${close} }}" style="flex: 1; border: none; background: transparent; cursor: pointer"></button>`:''}<div role="dialog" aria-modal="true" style="background: #FFFFFF; border-radius: 16px 16px 0 0; padding: 12px 20px 32px; display: flex; flex-direction: column; gap: 16px"><div style="width: 40px; height: 4px; border-radius: 2px; background: ${line}; align-self: center"></div>${inner}</div></div>`,false);
export const row=(l,v,o='')=>`<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 12px 0; ${o||`border-bottom: 1px solid ${line}`}"><span style="font-size: 14px; color: ${sub}; flex-shrink: 0">${l}</span><span style="font-size: 15px; font-weight: 600; text-align: right">${v}</span></div>`;
export const lib=`const p2 = (n) => String(n).padStart(2, '0');
const hm = (m) => m == null ? '--:--' : p2(Math.floor(m / 60)) + ':' + p2(m % 60);
const pm = (s) => s ? Number(s.slice(0, 2)) * 60 + Number(s.slice(3)) : null;
const DAY = 86400000;
const D = (iso) => Date.parse(iso + 'T00:00:00Z');
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const dm = (t) => { const d = new Date(t); return p2(d.getUTCDate()) + '/' + p2(d.getUTCMonth() + 1); };
const dmy = (t) => dm(t) + '/' + new Date(t).getUTCFullYear();
const TH = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const dow = (t) => TH[new Date(t).getUTCDay()];
const dur = (m) => m == null ? '--' : m < 60 ? m + ' phút' : Math.floor(m / 60) + ' giờ' + (m % 60 ? ' ' + m % 60 + ' phút' : '');
const monday = (t) => t - ((new Date(t).getUTCDay() + 6) % 7) * DAY;
const calc = (i, o) => ({
  late: i == null ? null : Math.max(0, i - 480),
  early: o == null ? null : Math.max(0, 1050 - o),
  work: i == null || o == null ? null : o - i - Math.max(0, Math.min(o, 810) - Math.max(i, 720)),
});`;
export const page=({title,w=390,h=844,bg='#FFFFFF',body,js,init={},tab=false})=>`<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONT}
<style>
body{margin:0}
a{color:#482E20}a:hover{color:#000000}
input::placeholder{color:rgba(0,0,0,0.6);opacity:1}
button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid #482E20;outline-offset:2px}
@keyframes quay{to{transform:rotate(360deg)}}
@keyframes nhip{50%{opacity:.45}}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}
</style>
</helmet>
<div style="position: relative; width: ${w}px; height: ${h}px; box-sizing: border-box; overflow: hidden; background: ${bg}; color: #000000; ${font}; font-size: 14px; line-height: 1.45; display: flex; flex-direction: column">${body}</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>
${js?js.replace('/*INIT*/{}',JSON.stringify(init)):'class Component extends DCLogic {\nrenderVals() { return {}; }\n}'}
</script>
</body>
</html>
`;
