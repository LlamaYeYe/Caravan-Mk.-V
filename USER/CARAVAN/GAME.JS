var q=[44,160,276],u=D+'CARAVAN_SFX.BIN';
var z=[0,0],A=(Date.now()&2147483647^1511508451)>>>0,B=0,C=0,F=0,G=0,H=0,I=0,J=0,K=-1,L='',M=0,N=0,O=0,P=0,Q=0,R=0,S=0,T=0,U='',V=0,W=0,X=0,Y=0,Z=0,_=-1,$=0,aa=-1,ab=0,ac=0;
function ad(){if(!A)A=1831565813;A^=A<<13;A^=A>>>17;A^=A<<5;return A>>>0;}
function ae(a6){return(a6&15)<=10;}
function af(a6){for(let a7=a6.length-1;a7>=0;a7--)if(ae(a6[a7]))return a7;return-1;}
function ag(a6,a7){let a8=a7+1;while(a8<a6.length&&!ae(a6[a8]))a8++;return a8;}
function ah(a6,a7){const a8=ag(a6,a7),a9=a8-a7,ba=a6.length-a9;if(a9<=0)return;for(let bb=a8;bb<a6.length;bb++)a6[bb-a9]=a6[bb];while(a6.length>ba)a6.pop();}
function ai(a6,a7){if(a7<0||a7>=a6.length||!ae(a6[a7]))return 0;let a8=a6[a7]&15;for(let a9=a7+1;a9<a6.length&&!ae(a6[a9]);a9++)if((a6[a9]&15)===13)a8<<=1;return a8;}
function aj(a6){let a7=0;for(let a8=0;a8<a6.length;a8++)if(ae(a6[a8]))a7+=ai(a6,a8);return a7;}
function ak(a6){let a7=0;for(let a8=0;a8<a6.length;a8++)if(ae(a6[a8]))a7++;return a7;}
function al(a6,a7){for(let a8=0,a9=0;a8<a6.length;a8++)if(ae(a6[a8])&&a9++===a7)return a8;return-1;}
function am(a6){const a7=af(a6);if(a7<0)return 0;let a8=a6[a7]>>4&3;for(let a9=a7+1,ba=ag(a6,a7);a9<ba;a9++)if((a6[a9]&15)===12)a8=a6[a9]>>4&3;return a8;}
function an(a6){let a7=-1,a8=-1,a9=0;for(let ba=0;ba<a6.length;ba++)if(ae(a6[ba])){a7=a8;a8=ba;}if(a7>=0)a9=(a6[a8]&15)>(a6[a7]&15)?1:(a6[a8]&15)<(a6[a7]&15)?-1:0;if(a8>=0&&a9)for(let bb=a8+1,bc=ag(a6,a8);bb<bc;bb++)if((a6[bb]&15)===12)a9=-a9;return a9;}
function ao(){for(let a6=0;a6<2;a6++)for(let a7=0;a7<3;a7++)z[a6].d[a7]=an(z[a6].c[a7]);}
function ap(a6){const a7=a6.c;return!a6.o&&(!a7[0].length||!a7[1].length||!a7[2].length);}
function aq(a6,a7,a8){const a9=a6.c[a7],ba=a8&15;let bb,bc;if(ap(a6))return ba<=10&&!a9.length;if(ba>10)return 0;if(!a9.length)return 1;bb=a9[af(a9)]&15;if(ba===bb)return 0;if(ak(a9)===1)return 1;if((a8>>4&3)===am(a9))return 1;bc=a6.d[a7];return bc>0?ba>bb:bc<0?ba<bb:1;}
function ar(a6,a7,a8){const a9=a6.c;a9[a7].push(a8);a6.d[a7]=an(a9[a7]);if(!a6.o&&a9[0].length&&a9[1].length&&a9[2].length)a6.o=1;}
function au(a6,a7,a8){const a9=ag(a6,a7);a6.push(a8);for(let ba=a6.length-1;ba>a9;ba--)a6[ba]=a6[ba-1];a6[a9]=a8;}
0;