var a=$a;
var b=a&&a.s||0,e=a&&a.e||0;
var f=['Play Caravan','Tutorial','Rules / Controls','Volume Adjustment','Fallout Color Modes','< Back'];
function g(){return funds<oppFunds?funds:oppFunds;}
function j(){return funds<10||oppFunds<10;}
function k(){hd('CARAVAN','FALLOUT: NEW VEGAS');tx('Opponent: '+opp,28,62,16,2,-1);rl(20,214,74,3);for(let x=0;x<6;x++)mr(f[x],94+x*30,x===e,40,214);card(29,226,92,0);card(14,266,116,0);card(1,306,140,0);tx(NW?'Color is off: '+NW.slice(0,26):'Colors: '+(NV?'New Vegas':'Fallout 3'),28,272,16,2,-1);}
function m(){hd('CARAVAN','BET');bx(16,54,384,130,3);tx(opp+' has',32,70,16,2,-1);tx(oppFunds+' caps',368,70,16,2,1);tx('You have',32,92,16,2,-1);tx(funds+' caps',368,92,16,2,1);tx('Your ante',32,114,16,2,-1);tx(ante+' caps',368,114,16,2,1);if(funds<10||oppFunds<10){fb(16,201,384,226,3);tx(funds<10?'Not enough bottle caps to play...CLICK HERE!':'Opponent has no bottle caps...CLICK HERE!',200,214,16,0,0,3);return;}mr('Auto-Match',154,e===0);mr('Raise',184,e===1);mr('Accept',214,e===2);mr('Exit',244,e===3);}
function o(){hd('CARAVAN','BUILD DECK');bx(16,54,384,130,3);tx('Cards in Deck: 54',32,74,16,2,-1);tx('Total Cards: 54',32,110,16,2,-1);tx('Caravan Deck',368,92,16,2,1);mr('Play Caravan',164,e===0);mr('< Back',200,e===1);}
function p(){const x=['BOTH WHEELS|Turn: scroll menus, cards and targets.','LEFT WHEEL PRESS|Press: open or confirm an action.','NORMAL PLAY|Scroll LEFT past card 1 for tracks.|Card: Play / Discard / Cancel.|Track: Disband Caravan / Cancel.|Face: choose board, then target.|21-26 wins lane; win 2 of 3.|Empty deck + hand = loss.'];let z=58;hd('CARAVAN','CONTROLS');for(let A=0;A<3;A++){const B=x[A].split('|');tx(B[0],28,z,16,2,-1);z+=17;for(let C=1;C<B.length;C++){tx(B[C],40,z,16,2,-1);z+=17;}z+=3;}mr('< Back',268,1);}
function q(){m();fb(40,66,360,196,0);bx(40,66,360,196,3);tx('RESET',200,86,23,2,0);rl(60,340,106,3);fb(70,130,330,166,3);tx('Reset Total Ante',200,148,16,0,0,3);}
function r(){if(b===0)k();else if(b===1)m();else if(b===2)o();else if(b===5)q();else p();fl();}
function s(){const x=cfgGet();return x[6]&&x[7]>0&&x[7]!==x[8];}
function u(x,z){h.clear();tx(z,200,150,16,2,0);fl();ld(x);}
function v(){u(s()?'APPLY.JS':'GAME.JS','LOADING GAME...');}
0;