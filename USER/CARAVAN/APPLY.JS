var a=D+'LAZY_DAYZ-TIRED.WAV',b=2436;
var c=cfgGet(),e=c[7],f=0,g=0,i=0,j=0,k=0,l=0,m=0,n=0,o=0,p=0;
function q(){h.clear();tx('RE-ADJUSTING VOLUME'+'...'.substr(0,k+1),200,150,16,2,0);fl();k=(k+1)%3;}
function r(v){if(p)return;p=1;if(m)clearTimeout(m);m=0;try{f&&f.close();}catch(w){}try{g&&g.close();}catch(x){}f=g=0;if(o){try{E.setFlags({unsyncFiles:n});}catch(y){}}if(v){c[8]=e;cfgSet(c);}i=j=0;ld('GAME.JS');}
function s(){const v=getTime(),w=Math.min(l+16,812);let x;m=0;if(p)return;q();try{while(l<w){g.seek(94+l*1024);if(g.write(i.substr(l*3,3))!==3)throw'write';l++;}if(l<812){x=100-(getTime()-v)*1e3;m=setTimeout(s,x<1?1:x);return;}g.seek(94+3*1024);if(g.write(j)!==1024)throw'onset';r(1);}catch(y){r(0);}}
try{f=E.openFile(D+'CARAVAN_VOLUME.BIN','r');f.seek(e*b);i=f.read(b);f.seek(b*16+e*1024);j=f.read(1024);f.close();f=0;if(!i||i.length!==b||!j||j.length!==1024)throw'short';g=E.openFile(a,'r+');if(!g)throw'open';try{n=E.getFlags().unsyncFiles?1:0;E.setFlags({unsyncFiles:1});o=1;}catch(t){}m=setTimeout(s,1);}catch(u){m=setTimeout(function(){r(0);},1);}
({k:function(){},rm:function(){p=1;if(m)clearTimeout(m);m=0;try{f&&f.close();}catch(v){}try{g&&g.close();}catch(w){}}});