var a=$a;
var b=a.o,g=a.d,j=g<0?-g:g;
var k=0,l=0,p=10,q=893,r=0,s=0,u=-1,w=0,x=0;
function y(){if(u>=0){try{Pip.setVol(u);}catch(K){}u=-1;}}
function z(K,L){try{u=33;Pip.setVol(Math.round(u*L/15));Pip.audioStart(D+K);return 1;}catch(M){y();return 0;}}
function A(){let K=0,L=0;try{process.memory(true);K=E.openFile(D+'CARAVAN_RESULT_CAPS.BIN','r');K.seek(b==='PLAYER'?2140:b==='CPU'?4280:0);L=K.read(2140);K.close();if(L)h.drawImage(L,114,84);}catch(M){}L=0;}
function B(){fb(0,192,399,299,0);if(funds<10||oppFunds<10){fb(16,224,384,252,3);tx(funds<10?'Not enough bottle caps to play...EXIT GAME!':'Oops! You have won to much! GET OUT!',200,238,16,0,0,3);return;}const K=['Rematch','Challenge New Opponent','Back'];for(let L=0;L<3;L++)mr(K[L],208+L*28,L===k);}
function C(){const K=getTime()*1e3;let L=0,M;s=0;if(!r){r=K;l=1;const N=cfgGet();if(j&&N[4]&&N[5]>0)z(j>24?'BOTTLE_CAP_RESULT3.WAV':j>12?'BOTTLE_CAP_RESULT2.WAV':'BOTTLE_CAP_RESULT1.WAV',N[5]);}else{M=1+Math.floor((K-r)*(p-1)/q);l=M<=l?l+1:M;if(l>p)l=p;}if(j)L=Math.floor((j*l+(p>>1))/p);if(L>j)L=j;fb(214,102,302,138,0);tx(!L?'0':g<0?'-'+L:'+'+L,258,120,23,2,0);if(l>=p){w=1;B();fl();s=setTimeout(y,1600);return;}fl();M=Math.round(r+l*q/(p-1)-getTime()*1e3);s=setTimeout(C,M<1?1:M);}
function F(){s=0;x=1;if(j>24){p=30;q=2934;}else if(j>12){p=20;q=1913;}else{p=10;q=893;}hd('CARAVAN','RESULTS');if(b==='PLAYER')tx('YOU WIN',200,68,18,2,0);else if(b==='CPU'){tx(opp+' WINS',200,58,18,2,0);tx('YOU LOSE',200,78,18,2,0);}else tx('DRAW',200,68,18,2,0);A();tx('0',258,120,23,2,0);tx('CAPS',258,154,16,2,0);tx('You '+funds+'    '+opp+' '+oppFunds,200,180,16,2,0);fl();s=setTimeout(C,80);}
function G(){s=0;try{Pip.audioStop();}catch(K){}y();F();}
function H(K){if(K){opp=K;oppFunds=500;}const L=funds<oppFunds?funds:oppFunds;if(L<10)return;if(ante<10)ante=Math.min(50,L);else if(ante>L)ante=L;ld('GAME.JS');}
function I(K){if(!w)return;if(funds<10||oppFunds<10){if(!K){ps(1,1);ld('MENU.JS');}return;}if(K){k+=K>0?1:-1;if(k<0)k=2;if(k>2)k=0;ps(0,1);B();fl();return;}ps(1,1);if(k===2)ld('MENU.JS');else H(k===1?pick(opp):0);}
function J(){if(s)clearTimeout(s);s=0;try{Pip.audioStop();}catch(K){}y();}
(function(){const K=cfgGet();if(b!=='DRAW'&&K[9]&&K[10]>0&&z('GAME_OVER_WIN.WAV',K[10]))s=setTimeout(G,1600);else s=setTimeout(F,1);}());
({k:I,rm:J});