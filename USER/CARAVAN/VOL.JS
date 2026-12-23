var a=[0,2,4,9,6],b=[1,3,5,10,7],h=['PLAYING CARD SOUND','DISCARD SOUND','BOTTLE CAP','GAME OVER WIN','Lazy Day - Tired'],j=['Playing Card','Discard','Bottle Cap','Game Over Win','Lazy Day - Tired','< Back'],k=['BOTTLE_CAP_PREVIEW.WAV','GAME_OVER_WIN.WAV','LAZY_DAYS-TIRED_PREVIEW.WAV'],l=[2050,1650,7680],p=['Sound Effect|by Alex from Pixabay','Sound Effect|by Alex from Pixabay','Sound Distributed From|Wand Company PIP-BOY 3000','Sound Distributed From|Wand Company MK V (TV Series) PIP-BOY','Music|by Geoff Harvey from Pixabay'],q=cfgGet();
var u=0,v=0,w=0,z=0,A=0,B=0,C=0,F=-1;
function G(){return q[b[w]];}
function H(){return q[a[w]];}
function I(){hd('VOLUME ADJUSTMENT','');tx('SOUND EFFECTS - Will Be Applied In-Game',24,60,16,2,-1);rl(20,380,70,3);tx('BACKGROUND MUSIC - Will Be Applied In-Game',24,204,16,2,-1);rl(20,380,214,3);for(let V=0;V<6;V++){const W=V<4?90+V*28:V===4?236:266;mr(j[V],W,V===v);if(V<5)tx(q[a[V]]?'ON  '+q[b[V]]:'OFF',364,W,16,V===v?0:2,1,V===v?3:0);}fl();}
function J(){hd('VOLUME',h[w]);mr((w===4?'Music: ':'Sound: ')+(H()?'ON':'OFF'),76,v===0);mr(z?'Volume: < '+G()+' >':'Volume: '+G(),108,v===1);for(let W=0;W<15;W++){if(v===1)fb(200+W*10,W<G()?114-W:114,206+W*10,115,0);else fb(200+W*10,114-W,206+W*10,115,W<G()?3:1);}mr(A?'Preview: PLAYING':B?'Preview: WAIT':'Preview: PLAY',140,v===2);mr('< Back',172,v===3);const V=p[w].split('|');tx(V[0],200,214,16,2,0);tx(V[1],200,234,16,2,0);if(z)tx('Turn a wheel to adjust. Press to finish.',200,266,16,2,0);fl();}
function K(){if(u)J();else I();}
function L(){if(F<0)return;try{Pip.setVol(F);}catch(V){}F=-1;}
function M(){if(C)clearTimeout(C);C=0;if(A){try{Pip.audioStop();}catch(V){}}L();A=B=0;}
function N(V,W){return(V.charCodeAt(W)&255)+((V.charCodeAt(W+1)&255)<<8)+((V.charCodeAt(W+2)&255)<<16)+(V.charCodeAt(W+3)&255)*16777216;}
function O(){C=0;try{Pip.audioStop();}catch(V){}L();A=B=0;K();}
function P(){let V=0,W=0,X,Y,Z,_;try{V=E.openFile(D+'CARAVAN_SFX.IDX','r');V.seek((w*16+G())*8);X=V.read(8);V.close();V=0;Y=N(X,0);Z=N(X,4);if(Z<94)throw'empty';V=E.openFile(D+'CARAVAN_SFX.BIN','r');W=E.openFile(D+'CARAVAN_SFX_PLAY.WAV','w');V.seek(Y);for(X=Z;X>0;){_=V.read(X>1024?1024:X);if(!_||!_.length)throw'read';W.write(_);X-=_.length;}V.close();W.close();V=W=0;Pip.audioStart(D+'CARAVAN_SFX_PLAY.WAV');return Math.ceil(Math.floor((Z-94)/256)*31.5625)+120;}catch($){try{V&&V.close();}catch(aa){}try{W&&W.close();}catch(ab){}return 0;}}
function Q(){try{F=33;Pip.setVol(Math.round(F*G()/15));Pip.audioStart(D+k[w-2]);return l[w-2];}catch(V){L();return 0;}}
0;