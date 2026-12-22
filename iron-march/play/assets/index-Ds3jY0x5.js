(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1/60,t=4.5,n=.6,r=[`militia`,`crossbow`,`longbow`,`shield`,`halberd`,`gonne`,`alchemist`,`storm`,`mender`,`sapper`],i=e=>({armor:0,speed:27,pen:0,pierce:0,splash:0,siege:1,every:1,range:17,reach:0,...e}),a={militia:i({name:`Levy`,plural:`Levies`,text:`Farmhands with slings. Many, brittle, and only ready for every second volley.`,strong:`Swarms`,weak:`Armor, any blast`,rank:2,hp:32,attack:`bolt`,dmg:1,every:2,speed:24}),crossbow:i({name:`Crossbow`,plural:`Crossbows`,text:`The spine of the company. One bolt in every volley, straight ahead.`,strong:`Anything unarmored`,weak:`Heavy plate`,rank:3,hp:60,attack:`bolt`,dmg:1,pen:.2}),longbow:i({name:`Longbow`,plural:`Longbows`,text:`Arcs over gates, shields and front ranks to strike whoever hides behind.`,strong:`Archers, chanters, doors`,weak:`Heavy plate`,rank:7,hp:44,attack:`arc`,dmg:1,range:28,reach:.4,speed:.034}),shield:i({name:`Shieldbearer`,plural:`Shieldbearers`,text:`Stands in front, soaks blows, and halves volleys falling behind them.`,strong:`Swarms, volleys`,weak:`Cannot reach far`,rank:0,front:!0,hp:190,armor:5,attack:`melee`,dmg:1,range:1.6,pen:.1}),halberd:i({name:`Halberdier`,plural:`Halberdiers`,text:`Plate and a long blade. Cuts down whatever reaches the line.`,strong:`Hounds, brutes, ironclads`,weak:`Anything out of reach`,rank:1,front:!0,hp:125,armor:3,attack:`melee`,dmg:4,every:2,range:2.5,pen:.6,splash:1.1}),gonne:i({name:`Handgonner`,plural:`Handgonners`,text:`A thunderous ball with every second volley. It goes through plate and the man behind it.`,strong:`Ironclads, brutes, lined-up ranks`,weak:`Swarms`,rank:5,hp:54,attack:`bolt`,dmg:4,every:2,speed:44,pen:1.4,pierce:2}),alchemist:i({name:`Alchemist`,plural:`Alchemists`,text:`Lobs flasks over gates and doors that burst and burn among tight ranks.`,strong:`Swarms, blocks, doors`,weak:`Plate, lone targets`,rank:6,hp:44,attack:`lob`,dmg:2,every:2,speed:.05,splash:1.3}),storm:i({name:`Stormcaller`,plural:`Stormcallers`,text:`Lightning with every second volley. It leaps from foe to foe and ignores armor.`,strong:`Ironclads, crowds`,weak:`Lone brutes`,rank:8,hp:44,attack:`chain`,dmg:2,every:2,reach:.3,pen:99,pierce:3}),mender:i({name:`Mender`,plural:`Menders`,text:`Keeps the wounded standing. Does not fight.`,strong:`Long battles`,weak:`Deals almost no damage`,rank:9,hp:48,attack:`heal`,dmg:18,every:2}),sapper:i({name:`Sapper`,plural:`Sappers`,text:`Breaks containers, doors and engines three times faster. Every three crew a ballista.`,strong:`Containers, doors, mortars`,weak:`Living targets`,rank:4,hp:64,armor:1,attack:`bolt`,dmg:1,pen:.1,siege:3})},o={crew:3,dmg:7,every:4,pen:2,pierce:4,range:30,speed:40,siege:2,radius:.3},s={r:2.3,foes:10,allies:34,back:9},c=[`rustling`,`hound`,`ironclad`,`door`,`quiller`,`keg`,`chanter`,`caller`,`mortar`,`herald`,`hulk`,`turncoat`,`gorr`,`cart`,`bulwark`,`mother`,`king`],l={rustling:{name:`Rustling`,plural:`Rustlings`,text:`What is left of a man when the Rust has eaten the rest.`,counter:`Anything that shoots. Numbers are its only trick.`,mind:`charge`,hp:3,armor:0,speed:2.9,r:.3,dmg:6,cd:1,threat:1},hound:{name:`Rusthound`,plural:`Rusthounds`,text:`Runs the verge at full tilt, past everybody’s aim, then cuts in at the front rank.`,counter:`Meet it at the road edge, or keep blades in the front rank.`,mind:`flank`,hp:4,armor:0,speed:5.8,r:.36,dmg:11,cd:.9,threat:2},ironclad:{name:`Ironclad`,plural:`Ironclads`,text:`Plate over plate. Light bolts skip off it.`,counter:`Handgonnes, storm, halberds or bodkin bolts.`,mind:`charge`,hp:9,armor:.8,speed:2.05,r:.38,dmg:17,cd:1.25,threat:4},door:{name:`Doorbearer`,plural:`Doorbearers`,text:`Carries a looted castle door. Everyone behind it is safe from straight shots.`,counter:`Arc over it, burn it, or break the door.`,mind:`charge`,hp:6,armor:.1,speed:2,r:.52,dmg:10,cd:1.2,door:18,threat:4},quiller:{name:`Quiller`,plural:`Quillers`,text:`Holds at range and drops volleys where you are standing.`,counter:`Leave the red circle. Longbows find them first.`,mind:`volley`,hp:4,armor:0,speed:2.3,r:.3,dmg:16,cd:3.8,hold:13.5,blast:1.05,threat:3},keg:{name:`Kegback`,plural:`Kegbacks`,text:`Runs at you with a lit powder keg. The blast does not take sides.`,counter:`Shoot it while it is still among its friends.`,mind:`bomb`,hp:5,armor:0,speed:3.7,r:.36,dmg:48,cd:0,blast:1.9,threat:4},chanter:{name:`Chanter`,plural:`Chanters`,text:`Its censer knits the Rustborn back together faster than you can tear.`,counter:`Kill it first, or put so much on one body that it cannot keep up.`,mind:`chant`,hp:8,armor:0,speed:2,r:.32,dmg:3,cd:1,hold:15,threat:5},caller:{name:`Gravecaller`,plural:`Gravecallers`,text:`Pulls fresh Rustlings out of the ground until it is stopped.`,counter:`Reach it early. Every call is four more.`,mind:`call`,hp:10,armor:0,speed:1.9,r:.34,dmg:4,cd:6.5,hold:20,threat:6},mortar:{name:`Slag Mortar`,plural:`Slag Mortars`,text:`Lobs molten slag from the far end of the road.`,counter:`Step off the mark. Longbows, sappers or a ballista to silence it.`,mind:`shell`,hp:26,armor:.3,speed:1.9,r:.8,dmg:26,cd:5.2,hold:23,blast:1.55,engine:!0,threat:7},herald:{name:`Rust Herald`,plural:`Rust Heralds`,text:`Under its banner the horde runs faster and hits harder.`,counter:`Cut the banner down and the wave goes slack.`,mind:`lead`,hp:27,armor:.3,speed:1.9,r:.42,dmg:26,cd:1.2,hold:7,threat:7},hulk:{name:`Scraphulk`,plural:`Scraphulks`,text:`A walking wreck. Its fists scatter the line.`,counter:`Focus it down on approach. Step out when it raises its arms.`,mind:`slam`,hp:90,armor:.2,speed:1.6,r:.85,dmg:44,cd:2.7,blast:1.75,threat:14},turncoat:{name:`Turncoat`,plural:`Turncoats`,text:`You know this one. You left him on the road.`,counter:`As soft as you are, and faster. Let nothing near you that you once fed.`,mind:`charge`,hp:7,armor:.1,speed:2.5,r:.31,dmg:10,cd:1,threat:2},gorr:{name:`Gorr the Tollkeeper`,plural:`Gorr`,text:`Took the bridge toll for thirty years. Now he takes the rest.`,counter:`Leave the lane he aims at. Punish him while the maul is stuck.`,mind:`boss`,hp:1100,armor:.3,speed:1.6,r:1.25,dmg:41,cd:2.4,hold:8.5,boss:!0,threat:40},cart:{name:`The Carrion Cart`,plural:`The Carrion Cart`,text:`A plated war wagon full of powder and bad ideas.`,counter:`Its powder racks open before each broadside. Shoot the racks.`,mind:`boss`,hp:1350,armor:.9,speed:2,r:1.6,dmg:35,cd:3,hold:15,engine:!0,boss:!0,threat:60},bulwark:{name:`Sister Bulwark`,plural:`Sister Bulwark`,text:`Swore to hold the pass against everyone. Kept the oath, lost the reason.`,counter:`Her shield covers one side. Strike from the other, then step away.`,mind:`boss`,hp:1900,armor:.4,speed:1.5,r:1.2,dmg:44,cd:3,hold:7.5,boss:!0,threat:70},mother:{name:`The Rustmother`,plural:`The Rustmother`,text:`Everything that crawls out of the Siege Lands crawled out of her.`,counter:`Burst her cocoons before they open. Each one hatched heals her.`,mind:`boss`,hp:2250,armor:.2,speed:1.4,r:1.5,dmg:32,cd:3,hold:15,boss:!0,threat:90},king:{name:`The Hollow King`,plural:`The Hollow King`,text:`There is no one in the armor. There has not been for years.`,counter:`Read the forge-marks on the road. He raises your dead: keep them few.`,mind:`boss`,hp:3900,armor:.4,speed:1.5,r:1.35,dmg:52,cd:3,hold:10,boss:!0,threat:150}},u=[`pierce`,`blast`,`fire`,`frost`,`chain`,`ricochet`,`edge`,`volley`,`haste`,`aegis`,`ward`,`heal`,`battery`],d={pierce:{name:`Bodkin Bolts`,text:`Shots punch through plate and into the next rank.`,kind:`ammo`},blast:{name:`Powder Tips`,text:`Shots burst among crowds. Useless on plate. Not safe near captives.`,kind:`ammo`},fire:{name:`Pitch`,text:`Shots set foes alight. Burning ignores armor.`,kind:`ammo`},frost:{name:`Rimefrost`,text:`Shots slow whatever they hit.`,kind:`ammo`},chain:{name:`Storm Tips`,text:`Shots arc to nearby foes, plate or not.`,kind:`ammo`},ricochet:{name:`Skipping Shot`,text:`Shots glance off to the side and fly on.`,kind:`ammo`},edge:{name:`Whetstone`,text:`Every shot hits for one more. Stacks three times. Gates only count shots.`,kind:`drill`},volley:{name:`Twin Strings`,text:`Everyone with a string looses one more. Stacks twice. Gates count every one.`,kind:`drill`},haste:{name:`War Drums`,text:`The whole company attacks almost twice as fast.`,kind:`timed`,secs:9},aegis:{name:`Saint’s Aegis`,text:`Nothing can hurt the company.`,kind:`timed`,secs:6},ward:{name:`Oak Ward`,text:`Absorbs the next blows meant for anyone in the company.`,kind:`instant`},heal:{name:`Hearth Wine`,text:`Closes every wound in the company.`,kind:`instant`},battery:{name:`Field Battery`,text:`Shells from the guns behind you, onto the thickest crowd.`,kind:`instant`}},f={pierce:{through:[1,2,3],pen:[.7,.9,1.2]},blast:{radius:[.95,1.15,1.35],share:[.6,.75,.9]},fire:{dps:[.8,1.2,1.8],secs:3},frost:{slow:[.4,.5,.6],secs:1.8},chain:{jumps:[1,2,3],share:.55},ricochet:{bounces:[1,2,3]}},p=1.8,m={shells:6,gap:.55,flight:1.1,r:2,dmg:10},h={rate:1,hp:1,speed:1,range:0,container:1,heal:1,regen:0,boon:1},g=[`stag`,`hammer`,`oak`,`lantern`,`heron`,`bell`,`wolf`],_={stag:{name:`The Stag`,text:`The company moves a quarter faster.`,medals:6,mods:{speed:1.25}},hammer:{name:`The Hammer`,text:`Containers and red gates start a fifth lower.`,medals:14,mods:{container:.8}},oak:{name:`The Oak`,text:`Every soldier carries a fifth more health.`,medals:24,mods:{hp:1.2}},heron:{name:`The Heron`,text:`Missiles reach four paces further.`,medals:36,mods:{range:4}},lantern:{name:`The Lantern`,text:`Wounds close on their own, slowly.`,medals:50,mods:{regen:1.4}},bell:{name:`The Bell`,text:`Armory boons last and hold half again as long.`,medals:66,mods:{boon:1.5}},wolf:{name:`The Wolf`,text:`The company attacks a fifth faster, with a tenth less health.`,medals:82,mods:{rate:1.2,hp:.9}}},v={fields:`muster`,forest:`ruins`,pass:`pass`,siege:`siege`,forge:`last`},y={militia:[`sling`,1],crossbow:[`bolt`,1],longbow:[`arrow`,1],shield:[`blade`,1.12],halberd:[`blade`,.84],gonne:[`gonne`,1],alchemist:[`flask`,1],storm:[`storm`,1],sapper:[`bolt`,.8],ballista:[`thunk`,1]},b={hound:[`yelp`,1],ironclad:[`collapse`,1.35],door:[`collapse`,1.15],mortar:[`collapse`,1],herald:[`collapse`,1.1],hulk:[`collapse`,.72],turncoat:[`fallen`,.86],caller:[`chant`,1.3],chanter:[`chant`,1.5]},x={slam:[[`slam`,1]],lane:[[`slam`,.9]],sweep:[[`slam`,1.15]],charge:[[`slam`,.8],[`crash`,.7]],forge:[[`slam`,.95],[`bang`,.8],[`sizzle`,1]],volley:[[`thud`,1.2]],slag:[[`bang`,.9],[`sizzle`,.9]],acid:[[`sizzle`,.8]],battery:[[`boom`,1]],pyre:[[`bang`,.85],[`sizzle`,.8]],raise:[[`crumble`,.7]]},S=[0,2,4,7,9,12,14,16,19,21,24],C=e=>2**(S[Math.max(0,Math.min(S.length-1,e))]/12),w=class{#e;#t;#n;#r=0;#i=0;#a=9;#o=0;#s=0;#c=0;#l=!1;#u=!1;constructor(e,t,n){this.#e=e,this.#n=t,this.#t=n,e.music(v[t],0)}hear(e,t){let n=0;for(let t=0;t<e.cueN;t++){let r=e.cues[t];r.k===`shot`&&n++,this.#p(e,r)}t>0&&(this.#r+=(n/t-this.#r)*Math.min(1,t*1.5)),this.#a+=t,this.#a>1.6&&(this.#i=0),this.#d(e),this.#f(e,t)}#d(e){let t=this.#e,n=e.strength,r=e.scrollV>.3&&!e.outcome?Math.min(1,e.scrollV/2):0;t.hum(this.#n,1),t.hum(`few`,r*Math.min(1,n/4)*(1-Math.min(.7,n/40))),t.hum(`many`,r*Math.min(1,Math.max(0,n-6)/34)),t.hum(`hail`,e.outcome?0:Math.min(1,Math.max(0,this.#r-14)/60));let i=0;for(let t of e.foes)t.asleep||(i+=Math.max(0,1-t.y/34)*t.def.threat);t.hum(`rumble`,e.outcome?0:Math.min(1,Math.sqrt(i/60)))}#f(e,t){if(e.outcome)return;let n=0;for(let t of e.foes)t.asleep||(n+=t.def.threat*Math.max(0,1.15-t.y/40));let r=Math.max(3,e.strength),i=n<2?0:n/r<.6?1:n/r<1.7?2:3;e.tally.peak>8&&e.strength<=4&&(i=3),this.#l&&(i=Math.max(2,i)),i>=this.#c?this.#s=0:this.#s+=t,(i>this.#c||this.#s>5)&&(this.#c=i>this.#c?i:this.#c-1,this.#s=0,this.#e.intensity=this.#c);let a=e.strength<=3&&e.tally.peak>=8;this.#o=a?this.#o-t:0,a&&this.#o<=0&&(this.#e.play(`heart`),this.#o=.95)}#p(e,t){let n=this.#e,r=t.x/6.5,i=Math.max(.25,1-Math.max(0,t.y)/46);switch(t.k){case`shot`:{let[e,i]=y[t.s]??[`sling`,1];n.play(e,{pan:r,rate:i,gain:1/Math.sqrt(1+this.#r/26)});break}case`hit`:t.s===`ground`?n.play(`thud`,{pan:r,gain:.35*i,rate:1.3}):n.play(`thud`,{pan:r,gain:.8*i});break;case`clink`:n.play(`clink`,{pan:r,gain:(t.s===`armor`?.8:1)*i,rate:t.s===`door`?.62:t.s===`shield`?.8:1});break;case`kill`:{let[e,a]=b[t.s]??[`crumble`,1];n.play(e,{pan:r,rate:a,gain:i});break}case`fall`:n.play(`fallen`,{pan:r});break;case`join`:this.#a=0;for(let e=0,i=Math.min(5,1+Math.floor(t.n/3));e<i;e++)n.play(`join`,{pan:r,rate:C(this.#i+e)*.75,after:e*.075});this.#i=Math.min(6,this.#i+1);break;case`boxhit`:n.play(`thock`,{pan:r,gain:i,rate:t.o?.look===`cage`?1.7:1});break;case`open`:t.s===`cocoon`||t.s===`hatch`?n.play(`glass`,{pan:r,rate:.6}):t.s!==`keg`&&n.play(`crash`,{pan:r,rate:t.o.look===`wagon`?.78:1});break;case`harm`:n.play(`fallen`,{pan:r,gain:.7,rate:1.2});break;case`gatehit`:n.play(`tick`,{pan:r,rate:t.n>0?C(Math.floor(t.n/3)%8):.6,gain:(t.n>0?.8:.5)*i});break;case`gateturn`:n.play(t.n>0?`gain`:`loss`,{pan:r,gain:.5});break;case`gate`:n.play(t.n>=0?`gain`:`loss`),t.n<0&&n.duck(.5,.5);break;case`boon`:n.play(`boon`);break;case`boom`:t.s===`tip`?n.play(`bang`,{pan:r,gain:.32,rate:1.7}):t.s===`flask`?n.play(`glass`,{pan:r}):n.play(`boom`,{pan:r,gain:i+.2});break;case`warn`:t.s===`battery`?n.play(`whistle`,{pan:r,rate:1/Math.max(.5,t.n),gain:.7}):t.s!==`raise`&&t.s!==`volley`&&t.s!==`slag`&&t.s!==`acid`&&n.play(`warn`,{pan:r});break;case`loose`:t.s===`volley`?n.play(`rain`,{pan:r,rate:1/Math.max(.6,t.n)}):(n.play(t.s===`acid`?`sizzle`:`bang`,{pan:r,gain:.6*i,rate:t.s===`acid`?1.3:.7}),n.play(`whistle`,{pan:r,rate:1/Math.max(.6,t.n)}));break;case`heal`:n.play(t.s===`chanter`?`chant`:`mend`,{pan:r,gain:i});break;case`raise`:t.s===`scream`?(n.play(`roar`,{pan:r,rate:1.45}),n.duck(.35,1.2)):n.play(t.s===`caller`?`chant`:`growl`,{pan:r,rate:t.s===`mother`?1.3:1});break;case`stand`:n.play(`halt`);break;case`march`:n.play(`halt`,{rate:1.18});break;case`horn`:n.play(`horde`),n.duck(.35,1.7);break;case`watch`:n.play(`toll`,{gain:.7,rate:1.25}),this.#l||n.music(v[this.#n],this.#c);break;case`laststand`:n.play(`rally`),n.duck(.4,1.4);break;case`boss`:this.#l=!0,n.play(`roar`,{rate:T[t.s]??1}),n.duck(.15,1.6),n.music(`boss`,2,.8);break;case`phase`:n.play(`roar`,{rate:(T[t.s]??1)*.92}),n.duck(.3,1.2);break;case`bossdown`:n.play(`boom`),n.play(`collapse`,{rate:.6,after:.15}),n.play(`toll`,{after:.5}),n.duck(.2,2.5),this.#l=!1;break;case`doorbreak`:n.play(`crack`,{pan:r});break;case`wake`:n.play(`growl`,{pan:r,gain:.8,rate:l[t.s].r>.6?.8:1.5});break;case`ambush`:n.play(`growl`,{pan:r,rate:1.3}),n.play(`warn`);break;case`fork`:n.play(`tick`,{rate:C(3)});break;case`wardbreak`:n.play(`shatter`);break;case`strike`:if(t.s===`melee`)n.play(t.o?.type===`hound`?`gnaw`:`clash`,{pan:r});else for(let[e,i]of x[t.s]??[])n.play(e,{pan:r,rate:i});break;case`end`:this.#m(e.outcome===`victory`)}}#m(e){if(!this.#u){if(this.#u=!0,this.#e.hush([this.#n]),this.#e.music(e?`victory`:`defeat`,0,.5),e)for(let e=0;e<3;e++)this.#e.play(`bang`,{pan:e*.5-.5,gain:.34,rate:1.3+e%2*.4,after:.5+e*.42});e&&this.#t?.boss&&this.#e.play(`toll`,{after:1.2,rate:1.5})}}},T={gorr:1,cart:.7,bulwark:1.35,mother:1.55,king:.82},E=class{s;constructor(e){this.s=e|0}next(){let e=this.s=this.s+0x6d2b79f5|0;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e){return Math.floor(this.next()*e)}sign(){return this.next()<.5?-1:1}},D=44100,O=Math.PI*2,k=e=>Math.max(1,Math.floor(e*D)),A=e=>new Float32Array(k(e)),j=class{#e;#t=0;#n=0;#r=0;#i=0;#a=0;#o=0;#s=0;#c=0;#l=0;constructor(e,t,n=.707){this.#e=e,this.tune(t,n)}tune(e,t=.707){let n=O*Math.min(e,D*.45)/D,r=Math.cos(n),i=Math.sin(n)/(2*t),a=1+i;if(this.#e===`band`)this.#t=i/a,this.#n=0,this.#r=-i/a;else{let e=this.#e===`low`?1-r:1+r;this.#t=e/2/a,this.#n=(this.#e===`low`?e:-e)/a,this.#r=e/2/a}this.#i=-2*r/a,this.#a=(1-i)/a}run(e){let t=this.#t*e+this.#n*this.#o+this.#r*this.#s-this.#i*this.#c-this.#a*this.#l;return this.#s=this.#o,this.#o=e,this.#l=this.#c,this.#c=t,t}};function ee(e,t,n){return e<0?0:e<t?e/t:Math.exp(-6.9*(e-t)/n)}function M(e,t,n=0,r=1){let i=Math.floor(n*D),a=Math.min(t.length,e.length-i);for(let n=0;n<a;n++)e[i+n]+=t[n]*r;return e}function N(e,t,n,r=1){let i=Math.floor(n*D);for(let n=0;n<t.length;n++)e[(i+n)%e.length]+=t[n]*r}function P(e,t){let n=t.a??.002,r=A(n+t.d),i=new j(t.kind,t.from,t.q),a=t.to??t.from;for(let o=0;o<r.length;o++)a!==t.from&&o%32==0&&i.tune(t.from*(a/t.from)**(o/r.length),t.q),r[o]=i.run(e.next()*2-1)*ee(o/D,n,t.d);return r}function F(e,t,n,r=.002,i=.25){let a=A(r+n),o=0;for(let s=0;s<a.length;s++){let c=s/D;o+=O*(t+(e-t)*Math.exp(-c/(n*i)))/D,a[s]=Math.sin(o)*ee(c,r,n)}return a}function I(e,t=8e-4){let n=A(Math.max(...e.map(e=>e[2]))+t);for(let[r,i,a]of e){let e=O*r/D;for(let r=0,o=Math.min(n.length,k(a+t));r<o;r++)n[r]+=Math.sin(e*r)*i*ee(r/D,t,a)}return n}function te(e,t,n,r=.5,i=n){let a=A(i),o=.5-r*.18,s=D/t-o,c=Math.ceil(s),l=c-s,u=new Float32Array(c),d=new j(`low`,900+r*7e3);for(let t=0;t<c;t++)u[t]=d.run(e.next()*2-1);let f=Math.exp(-6.9/(n*t)),p=0,m=0;for(let e=0;e<a.length;e++){let t=(m+1)%c,n=u[m]*(1-l)+u[t]*l;a[e]=n,u[m]=(n*(1-o)+p*o)*f,p=n,m=t}return a}function ne(e,t,n,r,i,a=.002,o=t){let s=A(n);for(let n=0;n<r;n++){let c=t*2**((r===1?0:(n/(r-1)-.5)*2*i)/1200),l=e.next(),u=4.4+e.next()*1.6,d=e.next()*O;for(let e=0;e<s.length;e++){let n=c*(o===t?1:(o/t)**(e/s.length))*(1+Math.sin(O*u*e/D+d)*a)/D;(l+=n)>=1&&--l;let i=2*l-1;if(l<n){let e=l/n;i-=e+e-e*e-1}else if(l>1-n){let e=(l-1)/n;i-=e*e+e+e+1}s[e]+=i/r}}return s}function re(e,t,n,r=.707,i=n){let a=new j(t,n,r);for(let t=0;t<e.length;t++)i!==n&&t%32==0&&a.tune(n*(i/n)**(t/e.length),r),e[t]=a.run(e[t]);return e}function ie(e,t){let n=new Float32Array(e.length);for(let[r,i,a]of t){let t=new j(`band`,r,a);for(let r=0;r<e.length;r++)n[r]+=t.run(e[r])*i}return n}function L(e,t,n){for(let r=0;r<e.length;r++)e[r]*=ee(r/D,t,n);return e}function R(e,t){for(let n=0;n<e.length;n++)e[n]=Math.tanh(e[n]*t);return e}function z(e,t=.9){re(e,`high`,28);let n=1e-6;for(let t of e)n=Math.max(n,Math.abs(t));let r=Math.min(e.length,k(.012));for(let i=0;i<e.length;i++)e[i]*=t/n*Math.min(1,(e.length-i)/r);return e}function ae(e,t){let n=k(t),r=e.slice(0,e.length-n);for(let t=0;t<n;t++){let i=t/n*(Math.PI/2);r[t]=e[t]*Math.sin(i)+e[r.length+t]*Math.cos(i)}return r}var oe=(e,t,n)=>Array.from({length:Math.floor((t-e)/n)+1},(t,r)=>e+r*n);function se(e,t,n){return M(ie(e,t),e,0,n)}var ce={roots:[60],a:0,r:.05},le={lute:{roots:oe(43,79,6),a:0,r:.16,gain:.5,make:(e,t)=>{let n=2.4*(196/t)**.4;return z(se(te(e,t,n,.55,Math.min(2,n)),[[205,.8,1.6],[410,.6,2],[980,.35,1.6]],.7))}},bass:{roots:oe(26,50,6),a:0,r:.12,gain:.72,make:(e,t)=>{let n=te(e,t,1.5,.4,1.4);return M(n,R(F(t*1.02,t,.6,.004),1.8),0,.4),z(se(n,[[150,.6,1.4],[420,.7,1.6]],.9))}},strings:{roots:oe(36,78,6),holds:!0,a:.16,r:.3,gain:.34,make:(e,t)=>z(ae(se(re(ne(e,t,2.9,6,10,.0022),`low`,Math.min(5200,700+t*4.6),.6),[[310,.4,1.4],[640,.35,1.6],[1500,.25,1.4]],.8),.6))},fiddle:{roots:oe(55,85,5),holds:!0,a:.05,r:.12,gain:.3,make:(e,t)=>{let n=ne(e,t,2.2,2,3,.0052);return M(n,P(e,{kind:`band`,from:3200,q:.8,a:.05,d:9}),0,.02),z(ae(re(se(n,[[290,.5,2.2],[530,.8,2.6],[1150,.9,2],[2800,.5,2.4]],.25),`low`,6200),.4))}},horn:{roots:oe(41,76,5),holds:!0,a:.055,r:.16,gain:.4,make:(e,t)=>z(ae(R(re(ne(e,t,2.2,3,6,.0018),`low`,420+t*3.1,.8),1.7),.4))},flute:{roots:oe(62,92,5),holds:!0,a:.06,r:.14,gain:.3,make:(e,t)=>{let n=A(2.2),r=new j(`band`,t*1.5,1.2),i=0;for(let a=0;a<n.length;a++){let o=a/D;i+=Math.PI*2*t*(1+.0042*Math.sin(Math.PI*2*5.1*o))/D,n[a]=Math.sin(i)+.24*Math.sin(i*2)+.09*Math.sin(i*3)+.03*Math.sin(i*4)+r.run(e.next()*2-1)*.35}return z(ae(n,.4))}},choir:{roots:oe(45,75,5),holds:!0,a:.28,r:.45,gain:.34,make:(e,t)=>z(ae(ie(ne(e,t,3.1,6,17,.006),[[660,1,5],[1090,.55,7],[2500,.28,9],[3300,.12,9]]),.7))},war:{...ce,gain:.9,make:e=>{let t=A(.9);return M(t,R(F(150,56,.6,.002,.1),1.9),0,1),M(t,P(e,{kind:`low`,from:1300,to:260,d:.16}),0,1),M(t,P(e,{kind:`band`,from:420,q:1.4,d:.25}),0,.7),z(t)}},frame:{...ce,gain:.5,make:e=>{let t=A(.4);return M(t,F(215,118,.26,.001,.12),0,1),M(t,P(e,{kind:`band`,from:1500,q:.8,d:.06}),0,.8),M(t,I([[331,.4,.16],[517,.25,.1]]),0,.7),z(t)}},snare:{...ce,gain:.34,make:e=>{let t=A(.32);return M(t,P(e,{kind:`high`,from:1500,d:.2}),0,.7),M(t,P(e,{kind:`band`,from:900,q:.8,d:.09}),0,1),M(t,F(260,186,.1),0,.8),z(re(t,`low`,7600))}},chain:{...ce,gain:.14,make:e=>z(P(e,{kind:`high`,from:5600,a:.004,d:.07}))},anvil:{...ce,gain:.3,make:e=>{let t=I([[1130,.9,.7],[1893,.7,.5],[3021,.5,.3],[4410,.3,.16],[560,.3,.3]]);return M(t,P(e,{kind:`high`,from:3e3,d:.015}),0,.6),z(t)}},swell:{...ce,gain:.26,make:e=>{let t=A(2.6),n=new j(`high`,2600);for(let r=0;r<t.length;r++){let i=r/D;t[r]=n.run(e.next()*2-1)*(i<1.6?(i/1.6)**2.4:ee(i-1.6,0,1))}return z(re(t,`low`,9e3))}},cymbal:{...ce,gain:.3,make:e=>{let t=P(e,{kind:`high`,from:2800,a:.001,d:1.9});return M(t,I([[2890,.3,.9],[4130,.3,.8],[5470,.2,.6]]),0,.2),z(L(re(t,`low`,9500),.001,2.2))}}};Object.keys(le);var ue=e=>le[e],de={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function fe(e){let t=/^([A-G])([b#]?)(\d)$/.exec(e);if(!t)throw Error(`not a note: ${e}`);return de[t[1]]+(t[2]===`#`?1:t[2]===`b`?-1:0)+(Number(t[3])+1)*12}function pe(e,t=0,n=1){let r=[],i=0;for(let a of e.split(/[\s|]+/).filter(Boolean)){let[e,o]=a.split(`*`),s=o===void 0?1:Number(o);e!==`-`&&r.push({at:i,midi:fe(e)+t,len:s,vel:n}),i+=s}return r}function me(e){return e.split(/[\s|]+/).filter(Boolean).map(e=>{let t=e.endsWith(`m`),n=fe(`${t?e.slice(0,-1):e}0`)%12;return{root:n,tones:[n,(n+(t?3:4))%12,(n+7)%12]}})}function he(e,t,n,r,i,a=1){let o=n.split(/\s+/);return e.flatMap((e,n)=>{let s=i+((e.root-i)%12+12)%12,c=[0,1,2,3,4,5,6].map(t=>s+(e.tones[t%3]-e.root+12)%12+Math.floor(t/3)*12);return o.flatMap((e,i)=>e===`.`?[]:[{at:n*t+i*r,midi:c[Number(e)],len:r*2.4,vel:a*(i===0?1:i%2?.72:.85)}])})}function ge(e,t,n,r=1){let i=[n,n+4,n+8],a=[];return e.forEach((e,o)=>{let s=[...e.tones];i=i.map(e=>{let t=e,r=99;for(let i of s){let a=((i-e)%12+12)%12,o=a>6?e+a-12:e+a,s=Math.abs(o-e)+Math.abs(o-n-4)*.12;s<r&&(r=s,t=o)}return s.splice(s.indexOf((t%12+12)%12),1),t});for(let e of i)a.push({at:o*t,midi:e,len:t*1.02,vel:r})}),a}function _e(e,t,n,r,i,a=1){let o=n.split(/\s+/);return e.flatMap((e,n)=>{let s=i+((e.root-i)%12+12)%12;return o.flatMap((e,i)=>e===`.`?[]:[{at:n*t+i*r,midi:s+(e===`5`?7:e===`8`?12:0),len:r*1.6,vel:a*(i===0?1:.82)}])})}function ve(e,t,...n){let r=[];for(let i=0;i<e;i++){let e=n[i%n.length].replaceAll(` `,``),a=t/e.length;for(let n=0;n<e.length;n++)e[n]!==`.`&&r.push({at:i*t+n*a,midi:60,len:1,vel:e[n]===`X`?1:.55})}return r}var B=(e,t)=>e.map(e=>({...e,at:e.at+t})),V=(e,t,n,r,...i)=>({layer:e,by:t,gain:n,pan:r,notes:i.flat().sort((e,t)=>e.at-t.at)}),ye=`D4*1.5 E4*.5 F4 A4 | G4*1.5 F4*.5 E4 C4 | D4*1.5 E4*.5 F4 A4 | D5*2 C5 A4`,be=`B4*1.5 A4*.5 G4 B4 | A4*1.5 G4*.5 F4 D4 | E4*1.5 F4*.5 G4 F4*.5 E4*.5 | D4*3 -`,H=`Dm C Dm Dm | G Dm C Dm`,xe={road:function(){let e=me(`${H} F C Dm Am | Dm Dm C Dm`);return{bpm:76,gain:1.25,length:64,parts:[V(0,`lute`,.75,-.25,he(e,4,`0 2 3 4 3 2 1 2`,.5,50)),V(0,`strings`,.42,.2,ge(e,4,53)),V(0,`flute`,.6,.15,B(pe(`${ye} | ${be}`,12),0)),V(0,`fiddle`,.34,-.1,B(pe(`A4*2 C5 F4 | G4*2 E4 G4 | F4*1.5 E4*.5 D4 F4 | E4*3 C4 | D4*1.5 E4*.5 F4 G4 | A4*2 F4 D4 | E4*1.5 D4*.5 C4 E4 | D4*4`),32)),V(1,`frame`,.55,.1,ve(16,4,`X..x..x.`,`X..x.xx.`)),V(1,`bass`,.6,0,_e(e,4,`r . . 5 r . 5 .`,.5,36)),V(1,`horn`,.34,-.3,B(pe(`F3*4 | E3*4 | D3*4 | E3*2 G3*2 | F3*4 | A3*4 | G3*4 | D3*4`),32))]}},muster:function(){let e=me(`D G C G | D G C D | G D C G | D Am C D`);return{bpm:112,gain:1.1,length:64,parts:[V(0,`lute`,.8,-.3,he(e,4,`0 3 2 3 1 3 2 3`,.5,50)),V(0,`bass`,.7,0,_e(e,4,`r . 5 . r . 5 5`,.5,36)),V(0,`frame`,.6,.15,ve(16,4,`X..xX.x.`,`X..xX.xx`)),V(1,`fiddle`,.52,.25,pe(`D5 A4*.5 B4*.5 A4 F#4 | G4 A4*.5 B4*.5 A4*2 | C5 B4*.5 A4*.5 G4 E4 | G4 B4*.5 A4*.5 G4*2 | D5 A4*.5 B4*.5 A4 F#4 | G4 A4*.5 B4*.5 A4*2 | C5 B4*.5 C5*.5 G4 E4 | D4*3 -`),B(pe(`G4*1.5 A4*.5 B4 D5 | A4*1.5 F#4*.5 A4*2 | C5*1.5 B4*.5 G4 E4 | B4*1.5 A4*.5 G4*2 | D5*1.5 E5*.5 D5 A4 | C5*1.5 B4*.5 A4 E4 | E4 F#4 G4 E4 | D4*3 -`),32)),V(1,`chain`,.5,-.4,ve(16,4,`..x...x...x...x.`)),V(2,`snare`,.6,-.1,ve(16,4,`X..xx..xX..xx...`,`X..xx..xX.xxX.xx`)),V(2,`horn`,.5,-.25,pe(`D4*4 | D4*2 A3*2 | C4*4 | B3*2 D4*2 | D4*4 | D4*2 F#4*2 | E4*2 C4*2 | D4*4 | D4*4 | F#4*4 | E4*4 | D4*4 | F#4*4 | E4*4 | G4*2 E4*2 | D4*4`)),V(3,`strings`,.62,.3,ge(e,4,62)),V(3,`war`,.7,0,ve(16,4,`X.......x...X...`))]}},ruins:function(){let e=me(`Am Am G Am | F C Em Am | F G Am Am | F G Em Am`);return{bpm:224,gain:1,length:96,parts:[V(0,`lute`,.8,-.25,he(e,6,`0 2 3 4 3 2`,1,45)),V(0,`strings`,.4,.25,ge(e,6,52)),V(0,`bass`,.6,0,_e(e,6,`r . . 5 . .`,1,33)),V(1,`frame`,.65,.1,ve(16,6,`X..x.x`,`X.xx..`)),V(1,`flute`,.5,.2,pe(`A4*2 B4 C5*3 | E5*3 D5*2 C5 | B4*2 C5 D5*3 | C5*2 B4 A4*3 | A4*2 G4 F4*3 | G4*2 A4 C5*3 | B4*3 G4*2 E4 | A4*6`)),V(1,`fiddle`,.46,-.2,B(pe(`C5*3 A4*2 C5 | D5*3 B4*2 D5 | E5*3 C5*2 E5 | A5*3 G5*2 E5 | F5*2 E5 C5*3 | D5*2 C5 B4*2 G4 | B4*3 D5*3 | C5*2 B4 A4*3`),48)),V(2,`war`,.8,0,ve(16,6,`X.....X..x..`,`X.....X.x.x.`)),V(2,`horn`,.46,-.3,pe(`A3*6 | C4*6 | B3*6 | A3*6 | F3*6 | G3*6 | E3*6 | A3*6 | A3*6 | B3*6 | C4*6 | E4*6 | C4*6 | B3*6 | G3*6 | A3*6`)),V(3,`strings`,.6,.35,he(e,6,`3 3 4 3 3 5`,1,57,.8)),V(3,`snare`,.5,-.1,ve(16,6,`X..x.xX..xxx`))]}},pass:function(){let e=me(`Em Em C D | Em G D Em | C D Em Em | Am Em C D`);return{bpm:100,gain:1,length:64,parts:[V(0,`choir`,.62,.1,ge(e,4,55)),V(0,`bass`,.7,0,_e(e,4,`r . . r . . 5 .`,.5,28)),V(0,`anvil`,.4,.5,ve(16,4,`X.....x.........`,`X.....x.....x...`)),V(1,`strings`,.55,-.3,he(e,4,`0 0 2 0 0 2 0 3`,.5,40)),V(1,`frame`,.6,.15,ve(16,4,`X..x..x.`)),V(1,`horn`,.5,-.15,pe(`E4*3 G4 | B4*2 A4 G4 | E4*3 G4 | F#4*2 A4*2 | G4*3 E4 | D4*2 G4 B4 | A4*2 F#4 D4 | E4*4 | C5*2 B4 G4 | A4*2 F#4*2 | G4*1.5 F#4*.5 E4 B3 | E4*4 | C5*2 A4 E4 | G4*2 E4*2 | E4 G4 C5 B4 | A4*4`)),V(2,`war`,.9,0,ve(16,4,`X.....X.....x...`,`X.....X...x.x.x.`)),V(2,`lute`,.6,.35,he(e,4,`3 4 5 4 3 5 4 5`,.5,52)),V(3,`snare`,.56,-.2,ve(16,4,`X..X..X.X..X..xx`)),V(3,`fiddle`,.5,.3,pe(`B4*4 | G4*2 B4*2 | C5*4 | A4*2 D5*2 | B4*4 | B4*2 D5*2 | A4*4 | G4*2 B4*2 | E5*4 | D5*2 A4*2 | B4*4 | G4*2 E5*2 | E5*4 | B4*4 | G4*2 E5*2 | F#5*4`))]}},siege:function(){let e=me(`Dm Dm Eb Dm | Gm Dm Eb Dm | Bb C Dm Dm | Gm Eb A A`);return{bpm:118,gain:.82,length:64,parts:[V(0,`bass`,.8,0,_e(e,4,`r . r . r . r 5`,.5,26)),V(0,`strings`,.5,.25,ge(e,4,50)),V(0,`war`,.7,0,ve(16,4,`X.......x.x.....`)),V(1,`horn`,.56,-.2,pe(`D4*1.5 Eb4*.5 D4 A3 | D4*1.5 F4*.5 Eb4 D4 | G4*1.5 F4*.5 Eb4 G4 | D4*4 | Bb4*1.5 A4*.5 G4 Bb4 | A4*1.5 G4*.5 F4 D4 | Eb4*1.5 F4*.5 G4 Bb4 | A4*4 | F4*2 Bb4*2 | G4*2 C5*2 | A4*2 D5*2 | D5 C5 A4*2 | Bb4*1.5 A4*.5 G4*2 | G4*1.5 F4*.5 Eb4*2 | E4*2 C#4*2 | A3*4`)),V(1,`snare`,.55,.1,ve(16,4,`x.xxx.x.x.xxx.x.`,`x.xxx.x.xxxxX.x.`)),V(1,`chain`,.6,-.4,ve(16,4,`x.x.x.x.`)),V(2,`strings`,.6,-.3,he(e,4,`0 0 0 2 0 0 0 1`,.5,50)),V(2,`war`,.8,.1,ve(16,4,`....X.....X...X.`)),V(3,`choir`,.6,.1,ge(e,4,60)),V(3,`anvil`,.4,.45,ve(16,4,`X...X...X...X...`))]}},last:function(){let e=me(`${H} Bb C Dm F | Bb Gm A A`),t=`D5*1.5 C5*.5 Bb4 D5 | E5*1.5 D5*.5 C5 E5 | F5*1.5 E5*.5 D5 A4 | C5*2 A4*2 | D5*1.5 C5*.5 Bb4 F4 | G4*1.5 A4*.5 Bb4 D5 | C#5*2 E5*2 | A4*4`;return{bpm:124,gain:.86,length:64,parts:[V(0,`bass`,.8,0,_e(e,4,`r r . r r . r 5`,.5,26)),V(0,`war`,.8,0,ve(16,4,`X..x..X.`,`X..x..Xx`)),V(0,`strings`,.55,-.3,he(e,4,`0 2 3 2 0 2 3 2`,.5,50)),V(1,`horn`,.6,-.15,pe(`${ye} | ${be} | ${t}`)),V(1,`snare`,.55,.15,ve(16,4,`X..xx.x.X..xx.xx`)),V(2,`choir`,.6,.15,ge(e,4,60)),V(2,`fiddle`,.46,.3,pe(`${ye} | ${be} | ${t}`,12)),V(3,`anvil`,.42,.45,ve(16,4,`X...X...X...X.X.`)),V(3,`strings`,.55,.35,he(e,4,`3 5 4 5 3 5 4 5`,.5,62)),V(3,`cymbal`,.7,0,ve(16,4,`X...............`,`................`,`................`,`................`))]}},boss:function(){let e=me(`Dm Dm Bb Bb | Gm Gm A A | Dm F Bb C | Gm Bb A A`);return{bpm:140,gain:.78,length:64,parts:[V(0,`strings`,.62,-.25,he(e,4,`0 0 1 0 2 0 1 0`,.5,38)),V(0,`bass`,.85,0,_e(e,4,`r r r r r r 5 8`,.5,26)),V(0,`war`,.9,0,ve(16,4,`X.....X.X.....x.`,`X.....X.X...x.xx`)),V(1,`horn`,.62,-.1,pe(`D4*3 F4 | E4 D4 C#4 A3 | Bb3*3 D4 | F4 E4 D4 Bb3 | G4*3 Bb4 | A4 G4 F4 D4 | E4*3 C#4 | A3*4 | D5*3 A4 | C5 A4 F4 A4 | Bb4*3 F4 | G4 E4 C4 E4 | G4*2 Bb4*2 | D5*2 Bb4*2 | C#5*3 A4 | E5*4`)),V(1,`snare`,.55,.15,ve(16,4,`X.xxX.x.X.xxX.x.`)),V(2,`choir`,.66,.15,ge(e,4,57)),V(2,`cymbal`,.7,.2,ve(16,4,`X...............`,`................`)),V(3,`fiddle`,.5,.3,he(e,4,`3 4 5 4 3 4 5 4`,.5,62)),V(3,`anvil`,.4,-.4,ve(16,4,`X...X...X...X...`))]}},victory:function(){return{bpm:118,gain:1,length:14,once:!0,parts:[V(0,`horn`,.72,-.15,pe(`A3*.5 D4*.5 F#4*.5 A4*1.5 F#4*.5 A4*.5 | B4 A4*.5 G4*.5 A4 E4 | D4*4`,0)),V(0,`horn`,.5,.2,pe(`-*.5 A3*.5 D4*.5 F#4*1.5 D4*.5 F#4*.5 | G4 F#4*.5 E4*.5 E4 C#4 | A3*4`,0)),V(0,`strings`,.6,.1,ge(me(`D`),4,62),B(ge(me(`G A`),2,62),4),B(ge(me(`D`),4,62),8)),V(0,`snare`,.6,0,pe(`C4*.5 C4*.25 C4*.25 C4 C4 C4 | C4*.5 C4*.25 C4*.25 C4 C4*.25 C4*.25 C4*.25 C4*.25 C4*.25 C4*.25 C4*.25 C4*.25 | C4*2`)),V(0,`war`,.9,0,pe(`C4*4 | C4*2 C4*2 | C4*4`)),V(0,`cymbal`,.7,0,pe(`-*8 C4*4`)),V(0,`bass`,.8,0,pe(`D2*4 | G2*2 A2*2 | D2*4`))]}},defeat:function(){return{bpm:72,gain:1.2,length:12,once:!0,parts:[V(0,`fiddle`,.6,.1,pe(`A4*1.5 G4*.5 F4 D4 | E4*1.5 F4*.5 E4*.5 C#4*1.5 | D4*4`,-12)),V(0,`strings`,.55,-.15,ge(me(`Dm`),4,50),B(ge(me(`Am A`),2,50),4),B(ge(me(`Dm`),4,50),8)),V(0,`war`,.7,0,pe(`C4*4 | C4*4 | C4*4`,0,.7))]}}};Object.keys(xe);var Se=new Map;function Ce(e){let t=Se.get(e);return t||Se.set(e,t=xe[e]()),t}var we=.35,Te=.009,Ee=class{#e;#t;#n=null;#r=[];#i=0;constructor(e,t){this.#e=e,this.#t=t}get playing(){return this.#n?.id??null}play(e,t=1.4){if(this.#n?.id===e)return;let n=this.#e.currentTime;if(this.#n&&=(this.#n.bus.gain.cancelScheduledValues(n),this.#n.bus.gain.setTargetAtTime(0,n,t/3),this.#n.ends=n+t*1.6,this.#r.push(this.#n),null),!e)return;let r=Ce(e),i=this.#e.createGain();i.gain.value=r.gain,i.connect(this.#t.out);let a=[0,1,2,3].map(e=>{let t=this.#e.createGain();return t.gain.value=+(e<=this.#i),t.connect(i),t}),o=r.parts.map(e=>{let t=this.#e.createGain(),n=this.#e.createStereoPanner();return t.gain.value=ue(e.by).gain*e.gain,n.pan.value=e.pan,t.connect(n).connect(a[e.layer]),{part:e,next:0,round:0,out:t}});this.#n={id:e,from:n+.12,bus:i,layers:a,parts:o,ends:r.once?n+.12+r.length*60/r.bpm:1/0}}set level(e){let t=Math.max(0,Math.min(3,Math.round(e)));if(t===this.#i)return;this.#i=t;let n=this.#e.currentTime;this.#n?.layers.forEach((e,r)=>e.gain.setTargetAtTime(+(r<=t),n,r<=t?.35:1.1))}update(){let e=this.#e.currentTime;this.#r=this.#r.filter(t=>e<t.ends||(t.bus.disconnect(),!1));let t=this.#n;if(!t)return;if(e>t.ends+1.5){t.bus.disconnect(),this.#n=null;return}let{bpm:n,length:r,once:i}=Ce(t.id),a=60/n;for(let n of t.parts){let{notes:o}=n.part;for(;;){if(n.next===o.length){if(i)break;n.next=0,n.round++}let s=o[n.next],c=t.from+(n.round*r+s.at)*a;if(c>e+we)break;n.next++,c>e-.05&&n.part.layer<=this.#i&&this.#a(n.part,n.out,s,c,a)}}}#a(e,t,n,r,i){let a=this.#t.note(e.by,n.midi);if(!a)return;let o=ue(e.by),s=this.#e.createBufferSource();s.buffer=a.buffer,s.playbackRate.value=a.rate;let c=this.#e.createGain(),l=Math.max(this.#e.currentTime,r+(Math.random()-.5)*Te),u=n.vel*(.94+Math.random()*.12),d=Math.max(o.a,n.len*i);o.a>0?(c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(u,l+o.a)):c.gain.setValueAtTime(u,l),s.connect(c).connect(t),s.loop=o.holds===!0,s.start(l),o.roots.length>1&&(c.gain.setTargetAtTime(0,l+d,o.r*.4),s.stop(l+d+o.r*2.4))}},et=(e,t)=>t[e.int(t.length)];function tt(e,t,n,r,i){let a=A(n+.16);for(let o=0;o<t;o++){let t=e.next()**1.6*n,o=r*(i/r)**e.next();M(a,I([[o,.8,.03+e.next()*.07],[o*1.51,.4,.03],[o*2.76,.25,.02]]),t,.25+e.next()*.5),M(a,P(e,{kind:`band`,from:o*1.3,q:2.5,d:.02+e.next()*.03}),t,.9)}return a}function nt(e,t,n,r,i,a){let o=ne(e,t,r+i,2,14,.01,n);return M(o,P(e,{kind:`band`,from:1400,q:.6,a:r,d:i}),0,.25),L(ie(o,a),r,i)}var rt=[[700,1,6],[1150,.6,8],[2500,.3,10]],it=[[450,1,6],[820,.55,8],[2400,.15,10]],at=[[560,1,5],[1050,.45,7],[2300,.2,9]];function ot(e,t){let n=A(1.08);for(let r=0;r<4;r++)for(let i=0;i<t;i++){let i=r*.27+e.next()*(.02+t*.0022);N(n,P(e,{kind:`low`,from:300+e.next()*260,d:.05+e.next()*.03}),i,.9),e.next()<.5&&N(n,P(e,{kind:`high`,from:4200+e.next()*2500,d:.018}),i+.03*e.next(),.07),e.next()<.25&&N(n,I([[1900+e.next()*1800,.5,.05]]),i+.05*e.next(),.05)}return n}function st(e,t,n,r,i,a){let o=A(t+.6),s=new j(`band`,n,i),c=e.next()*6;for(let l=0;l<o.length;l++){let u=l/D,d=Math.sin(Math.PI*2*a*u/t+c)*.6+Math.sin(Math.PI*2*(a+1)*u/t)*.4;l%64==0&&s.tune(n*(1+d*r),i),o[l]=s.run(e.next()*2-1)*(.55+.45*d)}return ae(o,.6)}function ct(e,t){let n=A(.5),r=2+e.int(4);for(let i=0;i<r;i++)M(n,F(t*(1.05+e.next()*.25),t*(.8+e.next()*.2),.05+e.next()*.05,.012,.6),i*(.07+e.next()*.03));return n}function lt(e){let t=ne(e,610,.3,2,40,.02,470);for(let e=0;e<t.length;e++)t[e]*=.55+.45*Math.sin(Math.PI*2*62*e/D);return L(ie(t,[[1150,1,3],[1900,.7,4],[3100,.3,5]]),.03,.26)}var ut=[[1,1,1],[2,.6,.7],[2.4,.45,.55],[3,.3,.45],[4.5,.22,.3],[5.33,.16,.22],[6.8,.1,.14]],dt=(e,t,n=8e-4)=>I(ut.map(([n,r,i])=>[e*n,r,t*i]),n);function ft(e,t){let n=.55+t*.7,r=A(n+.35);M(r,F(120-t*25,34-t*6,n*.8,.002,.18),0,1.25),M(r,P(e,{kind:`low`,from:3600,to:110,d:n}),0,1.5),M(r,P(e,{kind:`band`,from:900,to:380,q:.6,d:n*.55}),0,1.1),M(r,P(e,{kind:`high`,from:1800,d:.03}),0,.8),R(r,1.9);for(let i=0;i<6+t*10;i++)M(r,P(e,{kind:`band`,from:300+e.next()*900,q:2,d:.03+e.next()*.04}),.16+e.next()*n*.8,.12+e.next()*.2);return z(r)}var pt={bolt:{gain:.34,max:9,gap:.03,drift:.09,takes:4,make:e=>{let t=A(.2);return M(t,te(e,142+e.next()*26,.1,.7,.13),0,1),M(t,I([[430,.5,.035],[830,.35,.025],[1690,.2,.015]]),0,.8),M(t,P(e,{kind:`high`,from:3e3,d:.014}),0,.4),M(t,P(e,{kind:`band`,from:2100,to:750,q:1.1,a:.008,d:.14}),.004,.7),z(t)}},arrow:{gain:.36,max:6,gap:.045,drift:.08,takes:3,make:e=>{let t=A(.36);return M(t,te(e,98+e.next()*14,.2,.45,.24),0,1),M(t,F(210,90,.05),0,.5),M(t,P(e,{kind:`band`,from:900,to:2400,q:1.3,a:.05,d:.24}),.01,.8),z(t)}},sling:{gain:.22,max:5,gap:.05,drift:.12,takes:3,make:e=>{let t=A(.2);return M(t,P(e,{kind:`band`,from:700,to:1900,q:1.6,a:.05,d:.08}),0,1),M(t,I([[760,.6,.03],[1300,.3,.02]]),.075,.5),z(t)}},blade:{gain:.3,max:5,gap:.05,drift:.12,takes:4,make:e=>{let t=A(.36),n=.85+e.next()*.35;return M(t,P(e,{kind:`band`,from:1400,to:3600,q:1.2,a:.045,d:.05}),0,.4),M(t,I([[1480*n,.6,.22],[2310*n,.8,.2],[3270*n,.6,.15],[4690*n,.4,.1]]),.055,.55),M(t,P(e,{kind:`high`,from:2600,d:.02}),.055,.6),M(t,F(190,85,.09),.055,.9),z(t)}},gonne:{gain:.62,max:4,gap:.07,drift:.07,takes:3,echo:.5,make:e=>{let t=A(.7);return M(t,P(e,{kind:`high`,from:1500,d:.03}),0,1),M(t,F(230,46,.26,.001,.14),0,1.4),M(t,P(e,{kind:`low`,from:5200,to:190,d:.5}),.002,1.3),z(R(t,2.2))}},flask:{gain:.3,max:3,gap:.08,drift:.1,takes:2,make:e=>{let t=A(.34);return M(t,P(e,{kind:`band`,from:500,to:1500,q:1.6,a:.09,d:.2}),0,1),M(t,I([[2350,.3,.05],[3900,.2,.04]]),0,.25),z(t)}},storm:{gain:.42,max:3,gap:.08,drift:.1,takes:3,echo:.4,make:e=>{let t=A(.5),n=0,r=0;for(let i=0;i<t.length;i++){r--<=0&&(n=e.next()*2-1,r=6+e.int(34));let a=i/D,o=e.next()<.004*Math.exp(-a*4)?1.6:0;t[i]=(n*(.6+.4*Math.sin(Math.PI*2*118*a))+o)*ee(a,.001,.36)}return re(t,`band`,3400,.7,700),M(t,F(160,60,.12),0,.5),z(R(t,2.4))}},thunk:{gain:.7,max:2,gap:.2,drift:.05,takes:2,echo:.3,make:e=>{let t=A(.8);return M(t,te(e,62,.4,.55,.5),0,1.1),M(t,I([[176,1,.12],[312,.6,.08],[640,.35,.05]]),0,1),M(t,P(e,{kind:`band`,from:420,to:1500,q:.9,a:.05,d:.5}),.02,.7),z(R(t,1.4))}},battery:{gain:.75,max:2,gap:.3,drift:.05,takes:1,echo:.9,make:e=>z(re(ft(e,1),`low`,1500))},thud:{gain:.2,max:6,gap:.035,drift:.16,takes:4,make:e=>{let t=A(.13);return M(t,F(175+e.next()*40,72,.075),0,1),M(t,P(e,{kind:`low`,from:1300,d:.04}),0,.9),z(t)}},clink:{gain:.15,max:5,gap:.04,drift:.16,takes:4,make:e=>{let t=.85+e.next()*.4,n=I([[2350*t,.9,.1],[3710*t,.6,.07],[5630*t,.35,.05]]);return M(n,P(e,{kind:`high`,from:5e3,d:.012}),0,.5),z(n)}},crumble:{gain:.36,max:7,gap:.035,drift:.14,takes:6,make:e=>{let t=A(.34);return M(t,F(150+e.next()*40,58,.1),0,.9),M(t,P(e,{kind:`low`,from:1700,to:500,d:.14}),0,.7),M(t,tt(e,7,.17,520,2700),.01,.8),z(t)}},collapse:{gain:.6,max:3,gap:.1,drift:.1,takes:3,echo:.2,make:e=>{let t=A(.95);return M(t,R(F(150,60,.26),2.5),.04,.6),M(t,P(e,{kind:`low`,from:1500,to:300,d:.35}),.03,1),M(t,tt(e,24,.6,330,2300),0,1.3),z(t)}},yelp:{gain:.3,max:3,gap:.09,drift:.12,takes:3,make:e=>{let t=A(.3);return M(t,nt(e,520+e.next()*90,300,.012,.15,[[900,1,4],[1900,.7,5],[3e3,.3,6]]),0,1),M(t,tt(e,5,.12,700,2600),.05,.5),z(t)}},fallen:{gain:.46,max:4,gap:.08,drift:.1,takes:4,make:e=>{let t=A(.62);M(t,nt(e,168+e.next()*34,96,.018,.24,e.next()<.5?at:rt),0,1);for(let n of[.15,.24,.3]){let r=940+e.next()*700;M(t,I([[r,.7,.13],[r*1.63,.5,.09],[r*2.71,.3,.05]]),n+e.next()*.02,.3*(1-n))}return M(t,F(170,80,.09),.15,.35),z(t)}},clash:{gain:.27,max:5,gap:.05,drift:.14,takes:4,make:e=>{let t=A(.24),n=.6+e.next()*.3;return M(t,I([[980*n,.8,.1],[1730*n,.6,.08],[2900*n,.4,.05]]),0,.6),M(t,P(e,{kind:`band`,from:1200,q:.8,d:.05}),0,.8),M(t,F(140,62,.1),0,1.1),z(t)}},gnaw:{gain:.3,max:3,gap:.08,drift:.14,takes:3,make:e=>{let t=A(.24);return M(t,nt(e,190,120,.02,.14,[[640,1,4],[1500,.7,5],[2700,.4,6]]),0,.9),M(t,P(e,{kind:`band`,from:2200,q:1.5,d:.03}),.08,1),z(R(t,2))}},crack:{gain:.6,max:2,gap:.1,drift:.08,takes:2,echo:.2,make:e=>{let t=A(.7);M(t,P(e,{kind:`high`,from:900,d:.05}),0,1.1),M(t,I([[210,1,.16],[385,.7,.12],[720,.5,.08],[1370,.3,.05]]),0,.9);for(let n=0;n<9;n++)M(t,I([[260+e.next()*800,.6,.05+e.next()*.05]]),.05+e.next()*.35,.4);return M(t,P(e,{kind:`band`,from:1500,to:500,q:.8,d:.3}),.01,.6),z(t)}},bang:{gain:.5,max:3,gap:.07,drift:.12,takes:3,echo:.3,make:e=>ft(e,0)},boom:{gain:.85,max:3,gap:.12,drift:.07,takes:2,echo:.6,make:e=>ft(e,1)},glass:{gain:.45,max:3,gap:.09,drift:.1,takes:3,echo:.2,make:e=>{let t=A(.8);for(let n=0;n<12;n++){let n=2400+e.next()*4800;M(t,I([[n,.7,.05+e.next()*.14],[n*1.7,.3,.04]]),e.next()**2*.16,.22)}return M(t,P(e,{kind:`low`,from:2600,to:420,a:.03,d:.7}),.015,.95),M(t,F(130,55,.16),.01,.7),z(t)}},whistle:{gain:.2,max:3,gap:.12,drift:.05,takes:2,make:e=>{let t=A(1),n=0;for(let e=0;e<t.length;e++){let r=e/D,i=1750*(480/1750)**(r*r)*(1+.006*Math.sin(r*60));n+=Math.PI*2*i/D,t[e]=Math.sin(n)*Math.min(1,r*3)*.7}return M(t,P(e,{kind:`band`,from:1900,to:700,q:3,a:.6,d:1.4}),0,1),z(t)}},slam:{gain:.85,max:3,gap:.12,drift:.06,takes:2,echo:.4,make:e=>{let t=A(1.1);return M(t,F(105,30,.6,.001,.12),0,1.5),M(t,P(e,{kind:`low`,from:2200,to:160,d:.5}),0,1.5),M(t,P(e,{kind:`band`,from:700,to:300,q:.7,d:.3}),0,1),M(t,I([[410,.8,.2],[690,.5,.16],[1130,.3,.1]]),0,.5),M(t,tt(e,12,.5,260,900),.12,.4),z(R(t,1.8))}},sizzle:{gain:.3,max:2,gap:.2,drift:.1,takes:2,make:e=>{let t=P(e,{kind:`high`,from:2400,a:.05,d:.9});for(let n=0;n<t.length;n++)e.next()<.0016&&(t[n]+=(e.next()-.5)*2.4);return z(re(t,`low`,8500))}},rain:{gain:.36,max:2,gap:.3,drift:.06,takes:2,make:e=>{let t=A(1);for(let n=0;n<26;n++)M(t,P(e,{kind:`band`,from:2600-e.next()*900,to:800,q:2,a:.08,d:.22}),e.next()*.55,.35);return z(t)}},warn:{gain:.26,max:2,gap:.22,takes:1,make:e=>{let t=ne(e,196,.62,3,12,.002,311);for(let e=0;e<t.length;e++)t[e]*=.62+.38*Math.sin(Math.PI*2*13*e/D);return z(L(re(t,`low`,700,1.2,2100),.3,.5))}},horde:{gain:.62,max:1,gap:2,takes:1,echo:1,make:e=>{let t=A(2.3);for(let[n,r,i]of[[98,0,.55],[92.5,.5,1.6]]){let a=ne(e,n,i+.12,4,11,.004);M(a,ne(e,n*1.5,i+.12,2,9,.004),0,.5),re(a,`low`,420,1.1,1500),M(t,L(a,.12,i*1.5),r,1)}return z(R(t,2.6))}},roar:{gain:.85,max:1,gap:1,drift:.06,takes:2,echo:.8,make:e=>{let t=ne(e,104,1.7,4,34,.02,52),n=0;for(let r=0;r<t.length;r++)n+=(e.next()*2-1-n)*.012,t[r]*=.6+.4*Math.sin(Math.PI*2*31*r/D)+n*6;return M(t,P(e,{kind:`band`,from:900,to:350,q:.7,a:.2,d:1.4}),0,.5),z(R(L(ie(t,[[330,1,2.6],[720,.8,3.5],[1650,.4,5],[2600,.2,6]]),.14,1.9),3.4))}},growl:{gain:.5,max:2,gap:.4,drift:.12,takes:2,echo:.3,make:e=>{let t=ne(e,78,.8,3,30,.02,60);for(let e=0;e<t.length;e++)t[e]*=.6+.4*Math.sin(Math.PI*2*27*e/D);return z(R(L(ie(t,[[380,1,3],[900,.6,4],[2e3,.25,6]]),.08,.8),3))}},chant:{gain:.3,max:1,gap:.8,drift:.04,takes:2,echo:.9,make:e=>{let t=ne(e,87.3,1.2,4,15,.006);return M(t,ne(e,130.8,1.2,3,13,.006),0,.6),z(L(ie(t,it),.25,1.5))}},join:{gain:.4,max:6,gap:.05,takes:1,echo:.25,make:e=>{let t=A(.6);return M(t,F(160,90,.05),0,.6),M(t,te(e,587.3,.4,.8),0,.9),M(t,te(e,880,.45,.85),.06,1),M(t,I([[1760,.4,.25],[2640,.2,.18]]),.06,.25),z(t)}},thock:{gain:.2,max:4,gap:.045,drift:.14,takes:4,make:e=>{let t=.85+e.next()*.35,n=I([[285*t,1,.08],[545*t,.6,.06],[1210*t,.3,.03]]);return M(n,P(e,{kind:`low`,from:1900,d:.02}),0,.8),z(n)}},crash:{gain:.6,max:3,gap:.08,drift:.08,takes:3,echo:.2,make:e=>{let t=A(.75);M(t,F(170,58,.16),0,1),M(t,P(e,{kind:`band`,from:2300,to:650,q:.7,d:.26}),0,1.2);for(let n=0;n<11;n++){let n=240+e.next()*720;M(t,I([[n,.8,.07],[n*1.9,.4,.04]]),e.next()**1.4*.36,.45)}return z(t)}},tick:{gain:.3,max:4,gap:.05,takes:1,make:e=>{let t=A(.34);return M(t,te(e,587.3,.26,.9),0,1),M(t,I([[1174.6,.4,.14],[2350,.15,.08]]),0,.5),z(t)}},gain:{gain:.52,max:2,gap:.12,takes:1,echo:.5,make:e=>{let t=A(1.3);[293.7,370,440,587.3,740].forEach((n,r)=>M(t,te(e,n,.9,.75),r*.035,.7));let n=ne(e,293.7,.9,3,7);return M(n,ne(e,440,.9,3,7),0,.8),M(t,L(re(n,`low`,700,.9,1700),.05,.9),.03,.8),M(t,F(140,60,.18),0,.8),z(t)}},loss:{gain:.6,max:2,gap:.12,takes:1,echo:.4,make:e=>{let t=A(1.2),n=ne(e,185,.95,3,9,.004,138.6);return M(n,ne(e,196,.95,3,9,.004,146.8),0,.9),M(t,L(re(n,`low`,1900,.9,620),.015,1),0,1.3),M(t,F(130,48,.35),0,.8),M(t,P(e,{kind:`low`,from:900,to:160,d:.4}),0,.7),z(R(t,1.7))}},boon:{gain:.5,max:2,gap:.15,takes:1,echo:.7,make:e=>{let t=A(1.7);return M(t,dt(587.3,1.4),.02,.5),M(t,I([[1250,.8,.2],[2710,.6,.16],[4380,.4,.1]]),0,.5),[587.3,880,1174.7,1480,1760].forEach((e,n)=>M(t,I([[e,.7,.4],[e*2,.2,.2]],.006),.05+n*.06,.24)),M(t,F(150,55,.3),0,.9),M(t,P(e,{kind:`high`,from:3e3,a:.25,d:.6}),0,.12),z(t)}},mend:{gain:.17,max:2,gap:.18,drift:.02,takes:1,echo:.6,make:()=>{let e=A(.9);return[880,1318.5,1760].forEach((t,n)=>M(e,I([[t,.8,.55],[t*2.01,.2,.3]],.02),n*.07,.5)),z(e)}},shatter:{gain:.6,max:1,gap:.3,takes:1,echo:.4,make:e=>{let t=A(1);M(t,P(e,{kind:`high`,from:1400,d:.08}),0,.9);for(let n=0;n<18;n++)M(t,I([[500+e.next()*1700,.7,.08+e.next()*.1]]),e.next()**1.5*.4,.35);return M(t,F(150,50,.25),0,1),z(t)}},heart:{gain:.6,max:1,gap:.5,takes:1,make:()=>{let e=A(.5);return M(e,F(118,58,.17,.006,.4),0,1),M(e,F(104,54,.17,.006,.4),.2,.7),z(re(R(e,4),`low`,620))}},rally:{gain:.7,max:1,gap:2,takes:1,echo:.8,make:e=>{let t=A(2);M(t,R(F(140,55,.4),2),0,.7);let n=ne(e,146.8,1.8,4,14,.005);for(let t of[220,293.7,440])M(n,ne(e,t,1.8,3,12,.005),0,.8);return M(t,L(ie(n,rt),.4,2),.02,3),M(t,P(e,{kind:`high`,from:3500,a:.7,d:.8}),0,.14),z(t)}},halt:{gain:.5,max:1,gap:.5,takes:1,echo:.5,make:e=>{let t=A(1.1);for(let n=0;n<7;n++)M(t,P(e,{kind:`band`,from:2100,q:.5,d:.07}),n*.055,.25+n*.05);return M(t,P(e,{kind:`band`,from:1500,q:.5,d:.16}),.4,.9),M(t,R(F(170,74,.35),2),.4,.9),z(t)}},toll:{gain:.5,max:1,gap:.6,takes:1,echo:1,make:()=>z(dt(146.8,3,.002))},tap:{gain:.3,max:2,gap:.03,takes:1,make:e=>{let t=I([[540,1,.05],[1090,.4,.03],[2300,.15,.015]]);return M(t,P(e,{kind:`low`,from:2400,d:.012}),0,.5),z(t)}},sheet:{gain:.16,max:1,gap:.08,takes:2,make:e=>z(P(e,{kind:`band`,from:800,to:2600,q:.8,a:.06,d:.2}))},stamp:{gain:.5,max:3,gap:.08,takes:1,echo:.4,make:e=>{let t=A(.8);return M(t,dt(880,.7),0,.5),M(t,I([[1320,.5,.12],[3100,.4,.07]]),0,.5),M(t,F(200,70,.1),0,1),M(t,P(e,{kind:`low`,from:1600,d:.03}),0,.8),z(t)}},few:{gain:.12,max:1,gap:0,loops:!0,make:e=>z(ot(e,3))},many:{gain:.3,max:1,gap:0,loops:!0,make:e=>z(ot(e,34))},hail:{gain:.3,max:1,gap:0,loops:!0,make:e=>{let t=A(1.6);for(let n=0;n<90;n++){let n=e.next()*1.6;N(t,te(e,120+e.next()*60,.08,.6,.1),n,.5),N(t,P(e,{kind:`band`,from:2300,to:800,q:1.2,a:.01,d:.14}),n,.6)}return z(t)}},rumble:{gain:.42,max:1,gap:0,loops:!0,make:e=>{let t=A(3);for(let n=0;n<210;n++)N(t,P(e,{kind:`low`,from:90+e.next()*190,d:.09+e.next()*.08}),e.next()*3,.8);for(let n=0;n<60;n++)N(t,I([[500+e.next()*1600,.6,.05]]),e.next()*3,.09);for(let n=0;n<7;n++)N(t,nt(e,90+e.next()*50,70,.08,.35,at),e.next()*3,.5);return z(t)}},fields:{gain:.2,max:1,gap:0,loops:!0,make:e=>{let t=st(e,9,420,.4,.6,2);for(let n=0;n<9;n++)N(t,ct(e,et(e,[2900,3600,4300])),e.next()*9,.05+e.next()*.06);return z(t)}},forest:{gain:.2,max:1,gap:0,loops:!0,make:e=>{let t=st(e,9,290,.45,.7,2);N(t,st(e,9,3100,.2,.5,3),0,.22);for(let n of[1.6,2.2,6.4])N(t,L(ne(e,392,.4,1,0,.004,370),.12,.5),n,.02);return N(t,ct(e,2500),4.4,.05),z(t)}},pass:{gain:.24,max:1,gap:0,loops:!0,make:e=>{let t=st(e,9,520,.5,5,2);return N(t,st(e,9,230,.4,.8,1),0,.8),z(t)}},siege:{gain:.24,max:1,gap:0,loops:!0,make:e=>{let t=st(e,9,330,.4,.7,2);for(let n of[2.4,5.1,7.7])N(t,re(ft(e,1),`low`,420),n,.5);for(let n of[1,1.5,6.6])N(t,lt(e),n,.06);return z(t)}},forge:{gain:.3,max:1,gap:0,loops:!0,make:e=>{let t=st(e,9,120,.35,.6,3);N(t,st(e,9,700,.3,.6,2),0,.12);for(let e=0;e<6;e++)N(t,I([[1130,.8,.5],[1890,.5,.35],[3020,.3,.2]]),e*1.5,.05);return z(t)}},hearth:{gain:.34,max:1,gap:0,loops:!0,make:e=>{let t=st(e,7,210,.25,.6,3);for(let n=0;n<95;n++)N(t,P(e,{kind:`band`,from:900+e.next()*3800,q:2,a:6e-4,d:.008+e.next()*.02}),e.next()*7,.15+e.next()**3*1.1);return z(t)}},caw:{gain:.3,max:1,gap:.4,drift:.08,takes:2,echo:.5,make:e=>z(M(M(A(.75),lt(e),0),lt(e),.36,.8))}};Object.keys(pt);var mt=e=>pt[e],ht=30,gt=class{#e=new Map;#t=new Map;#n=new Map;#r=new Map;#i=null;#a;#o;#s;#c;#l=null;#u=0;#d={sound:.8,music:.6};#f={piece:null,level:0};#p=1;#m=!1;constructor(){try{let e=new Worker(new URL(new URL(`forge-Sodjm9KB.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.addEventListener(`message`,e=>this.#h(e.data)),e.addEventListener(`error`,e=>console.warn(`sound is off: ${e.message}`))}catch(e){console.warn(`sound is off:`,e)}let e=()=>this.#g();for(let t of[`pointerup`,`touchend`,`click`,`keydown`])addEventListener(t,e,{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,()=>document.hidden?this.#_():this.#g())}#h(e){let t=new AudioBuffer({length:e.data.length,numberOfChannels:1,sampleRate:D});if(t.copyToChannel(e.data,0),e.kind===`sound`){let n=this.#e.get(e.id);n?n.takes.push(t):this.#e.set(e.id,{takes:[t],live:0,last:-9});return}let n=this.#t.get(e.id);n||this.#t.set(e.id,n=new Map),n.set(e.root,t)}#g(){this.#i?(this.#m=!1,this.#i.state!==`running`&&this.#i.resume()):(!navigator.userActivation||navigator.userActivation.hasBeenActive)&&this.#v()}#_(){this.#m=!0,this.#i?.suspend()}#v(){let e=new AudioContext({latencyHint:`interactive`});this.#i=e;let t=navigator.audioSession;t&&(t.type=`ambient`);let n=e.createDynamicsCompressor();n.threshold.value=-15,n.knee.value=12,n.ratio.value=5,n.attack.value=.004,n.release.value=.16,n.connect(e.destination);let r=(t,n)=>{let r=e.createGain();return r.gain.value=n,r.connect(t),r};this.#a=r(n,0),this.#s=r(n,this.#p),this.#o=r(this.#s,0);let i=e.createConvolver();i.buffer=_t(e),i.connect(r(n,.34)),this.#c=i,this.#s.connect(r(i,.42)),this.#l=new Ee(e,{note:(e,t)=>this.#y(e,t),out:this.#o}),this.setVolume(this.#d.sound,this.#d.music),this.music(this.#f.piece,this.#f.level),e.resume()}#y(e,t){let n=this.#t.get(e);if(!n)return null;let r=-99;for(let e of n.keys())Math.abs(e-t)<Math.abs(r-t)&&(r=e);return ue(e).roots.length>1&&Math.abs(r-t)>4?null:{buffer:n.get(r),rate:ue(e).roots.length===1?1:2**((t-r)/12)}}setVolume(e,t){if(this.#d={sound:e,music:t},!this.#i)return;let n=this.#i.currentTime;this.#a.gain.setTargetAtTime(e**1.7*1.15,n,.03),this.#o.gain.setTargetAtTime(t**1.7*.85,n,.03)}music(e,t=0,n=1.4){this.#f={piece:e,level:t},this.#l&&(this.#l.level=t,this.#l.play(e,n))}set intensity(e){this.#f.level=e,this.#l&&(this.#l.level=e)}duck(e,t){if(!this.#i)return;let n=this.#i.currentTime;this.#s.gain.cancelScheduledValues(n),this.#s.gain.setTargetAtTime(e,n,.05),this.#s.gain.setTargetAtTime(this.#p,n+t,.5)}hold(e){this.#p=e,this.#i&&(this.#s.gain.cancelScheduledValues(this.#i.currentTime),this.#s.gain.setTargetAtTime(e,this.#i.currentTime,.15))}play(e,t={}){let n=this.#i,r=this.#e.get(e);if(!n||n.state!==`running`||!r)return;let i=mt(e),a=n.currentTime+(t.after??0);if(r.live>=i.max||this.#u>=ht||a-r.last<i.gap)return;r.last=a;let o=n.createBufferSource();o.buffer=r.takes[Math.floor(Math.random()*r.takes.length)],o.playbackRate.value=(t.rate??1)*(1+(Math.random()-.5)*2*(i.drift??0));let s=n.createGain();s.gain.value=i.gain*(t.gain??1);let c=o.connect(s);if(t.pan){let e=n.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,t.pan)),c=c.connect(e)}if(c.connect(this.#a),i.echo){let e=n.createGain();e.gain.value=i.echo*this.#a.gain.value,c.connect(e).connect(this.#c)}r.live++,this.#u++,t.after&&this.#r.set(o,{bank:r,at:a}),o.onended=()=>{r.live--,this.#u--,this.#r.delete(o),s.disconnect()},o.start(a)}recall(){if(!this.#i)return;let e=this.#i.currentTime;for(let[t,{bank:n,at:r}]of this.#r)r<=e||(t.stop(),n.last=Math.min(n.last,e))}hum(e,t,n=1){let r=this.#i,i=this.#e.get(e);if(!r||!i)return;let a=this.#n.get(e);if(!a){if(t<.01)return;let o=r.createGain();o.gain.value=0,o.connect(this.#a);for(let[e,t]of[[-.55,0],[.55,.5]]){let a=r.createBufferSource();a.buffer=i.takes[0],a.loop=!0,a.playbackRate.value=n;let s=r.createStereoPanner();s.pan.value=e,a.connect(s).connect(o),a.start(0,t*a.buffer.duration)}this.#n.set(e,a={gain:o,want:0})}Math.abs(a.want-t)<.01||(a.want=t,a.gain.gain.setTargetAtTime(t*mt(e).gain,r.currentTime,.18))}hush(e=[]){for(let t of this.#n.keys())e.includes(t)||this.hum(t,0)}update(){this.#i?.state===`running`?this.#l.update():this.#i&&!this.#m&&navigator.userActivation?.isActive&&this.#i.resume()}};function _t(e){let t=Math.floor(e.sampleRate*1.9),n=e.createBuffer(2,t,e.sampleRate);for(let r=0;r<2;r++){let i=n.getChannelData(r),a=0;for(let n=0;n<t;n++){let t=n/e.sampleRate,r=Math.max(.08,.75-t*.6);a+=(Math.random()*2-1-a)*r,i[n]=a*Math.exp(-t*3.4)*Math.min(1,t*60)}for(let[t,n]of[[.019,.5],[.041,.36],[.067,.3],[.103,.22]])i[Math.floor((t+r*.006)*e.sampleRate)]+=n}return n}var vt={w:3.6,live:!1,drain:0},yt={rustling:1,turncoat:2.2,ironclad:3.6,hound:1.6,door:5,keg:3},bt=14,xt=class{t=0;flow=11;events=[];#e;#t;#n;at(e){return this.t=e,this.#e=void 0,this}on(e){return this.t=0,this.#e=e,this}after(e){return this.t+=e,this}push(e){return this.#e!==void 0&&(e.y=this.#e),this.#t&&(e.flag=this.#t),this.#n&&(e.unless=this.#n),this.events.push(e),this}wave(e,t,n=0,r={}){let i={k:`wave`,t:this.t,type:e,n:t,x:n,form:`block`,...r},a=t*(yt[e]??1);return i.form!==`line`&&i.form!==`wedge`&&!i.asleep&&a>bt&&(i.secs??=a/this.flow),this.push(i)}barrel(e,t,n,r={}){return this.push({k:`box`,t:this.t,look:`barrel`,x:e,hp:t,units:n,...r})}cage(e,t,n,r={}){return this.push({k:`box`,t:this.t,look:`cage`,x:e,hp:t,units:n,...r})}wagon(e,t,n,r={}){return this.push({k:`box`,t:this.t,look:`wagon`,x:e,hp:t,units:n,...r})}crate(e,t,n,r={}){return this.push({k:`box`,t:this.t,look:`crate`,x:e,hp:t,boon:n,...r})}chest(e,t,n,r={}){return this.push({k:`box`,t:this.t,look:`chest`,x:e,hp:t,boon:n,...r})}gate(e,t){return this.push({k:`gate`,t:this.t,x:e,op:`add`,unit:`crossbow`,...vt,...t})}gates(e,t){return this.gate(-St,{w:St*2,...e}),this.gate(St,{w:St*2,...t})}pick(e,t){return this.push({k:`pick`,t:this.t,x:e,boon:t})}keg(e){return this.push({k:`keg`,t:this.t,x:e})}spikes(e,t,n=1.2,r=`spikes`){return this.push({k:`spikes`,t:this.t,x:e,w:t,len:n,look:r})}divide(e){return this.push({k:`spikes`,t:this.t,x:0,w:.9,len:e,look:`stones`})}wall(e,t,n,r=`crossbow`){return this.gate(e,{v:-n,w:t,unit:r,live:!0})}fork(e,t){return this.push({k:`fork`,t:this.t,left:e,right:t})}stand(){return this.push({k:`stand`,t:this.t})}march(){return this.push({k:`march`,t:this.t})}clear(){return this.push({k:`clear`,t:this.t})}say(e){return this.push({k:`say`,t:this.t,text:e})}guns(e){return this.push({k:`guns`,t:this.t,shells:e})}when(e,t){return this.#t=e,t(this),this.#t=void 0,this}otherwise(e,t){return this.#n=e,t(this),this.#n=void 0,this}},St=2.25;function Ct(e){let t=new xt;return e(t),t.events.map((e,t)=>({e,i:t})).sort((e,t)=>e.e.t-t.e.t||e.i-t.i).map(({e})=>e)}function wt(e,t,n){return{sign:e,icons:t,events:Ct(n)}}function Tt(e,t){let n=0;for(let r of e)r.flag&&!t.has(r.flag)||r.unless&&t.has(r.unless)||(r.k===`wave`?n+=r.n:r.k===`box`&&r.ambush&&(n+=r.ambush.n));return n}var Et=e=>({text:`Bring ${e} soldiers home`,won:t=>t.strength>=e}),en=e=>({text:`Lose no more than ${e}`,won:t=>t.tally.lost<=e}),tn={text:`Lose no one`,won:e=>e.tally.lost===0},nn={text:`Never pass under a rust gate`,won:e=>e.tally.badGates===0},rn=e=>({text:`Break ${e} containers`,won:t=>t.tally.opened>=e}),an=e=>({text:`Win within ${e} seconds`,won:t=>t.time<=e}),on=e=>({text:`Win with a company that never passes ${e}`,won:t=>t.tally.peak<=e}),sn=(e,t)=>({text:`Bring ${t} ${(t===1?a[e].name:a[e].plural).toLowerCase()} home`,won:n=>n.roll[e]>=t}),cn=e=>({text:`Win without ${d[e].name}`,won:t=>!t.tally.boons.includes(e)}),ln=(e,t=1)=>({text:t===1?`Claim ${d[e].name}`:`Claim ${d[e].name} ${t===2?`twice`:`${t} times`}`,won:n=>n.tally.boons.filter(t=>t===e).length>=t}),un=[{id:`claims`,name:`Competing Claims`,chapter:2,biome:`forest`,mood:`dawn`,start:{crossbow:6,shield:2},brief:`Two families hold the gatehouse and each wants you under its own arch. Both keep changing the offer.`,lesson:`Do the sum before the gate. Doubling nine is worth less than twelve; doubling thirty is worth more than anything.`,medals:[Et(60),nn],after:[`toll`],map:[.1,47],events:Ct(e=>{e.flow=17,e.on(14).wave(`rustling`,15,0),e.on(25).say(`×2 doubles whoever is standing. Do the sum first.`).gates({v:12},{v:2,op:`mul`}),e.at(2).wave(`rustling`,45,-1.5,{cols:7}),e.at(6).barrel(-2.7,18,{crossbow:4}).barrel(2.7,15,{sapper:3}),e.at(9).wave(`rustling`,50,1.5,{cols:7}).wave(`ironclad`,2,1.5,{form:`line`,back:4}),e.at(13).say(`The hourglass gate runs down as you come near. Shots hold it up.`).gates({v:6},{v:12,live:!0,drain:6}),e.at(17).wave(`hound`,22,0,{form:`edges`}).wave(`rustling`,45,0,{cols:8}),e.at(22).barrel(-2.7,30,{crossbow:6}).crate(2.7,24,`pierce`),e.at(26).wave(`ironclad`,13,-1,{cols:5}).wave(`rustling`,60,1,{cols:8,back:3}),e.at(31).gates({v:2,op:`mul`},{v:14}),e.at(35).wave(`rustling`,119,0,{cols:11}),e.at(39).stand(),e.at(40).wave(`rustling`,237,0,{cols:12,horn:!0}).wave(`ironclad`,19,0,{form:`line`,gap:.9,back:6}),e.at(51).wave(`rustling`,171,0,{cols:12}).wave(`hound`,26,0,{form:`edges`}).wave(`ironclad`,13,0,{form:`line`,gap:1.2,back:8})})},{id:`abbey`,name:`The Abbey Road`,chapter:2,biome:`forest`,start:{crossbow:7,halberd:2},brief:`The brothers of Saint Wick were carted off in cages. They mend soldiers. You break soldiers. You should talk.`,lesson:`Pitch and powder hurt whoever is inside the cage. Free the menders with plain bolts, then set things on fire.`,medals:[sn(`mender`,5),cn(`fire`)],after:[`claims`],grants:`menders`,map:[-.95,57],events:Ct(e=>{e.flow=17,e.on(15).wave(`rustling`,12,0),e.on(25).crate(2.8,22,`fire`).barrel(-2.6,14,{crossbow:3}),e.at(2).wave(`rustling`,32,-1,{cols:7}),e.at(5).say(`Fire does not ask who is in the cage.`).cage(-2.5,16,{mender:2}).cage(2.5,21,{crossbow:4}),e.at(9).wave(`rustling`,29,1.5,{cols:7}).wave(`quiller`,5,0,{form:`line`,gap:2.6,back:4}),e.at(14).gates({v:5,unit:`longbow`},{v:-29,unit:`halberd`,live:!0}),e.at(17).wave(`ironclad`,7,0,{form:`line`,gap:1.2}),e.at(18).cage(0,26,{mender:2,shield:3}),e.at(22).wave(`rustling`,41,-1.5,{cols:8}).wave(`quiller`,6,0,{form:`line`,gap:2,back:4}),e.at(27).barrel(-2.7,34,{crossbow:6}).crate(2.7,26,`ward`),e.at(31).wave(`hound`,16,0,{form:`edges`}),e.at(34).cage(2.5,22,{mender:3}),e.at(38).stand(),e.at(39).wave(`rustling`,102,0,{cols:11,horn:!0}).wave(`quiller`,10,0,{form:`line`,gap:1.4,back:6}),e.at(48).wave(`rustling`,72,0,{cols:10}).wave(`ironclad`,10,0,{form:`line`,gap:1.4,back:4})})},{id:`camp`,name:`The Sappers’ Camp`,chapter:2,biome:`forest`,mood:`dusk`,start:{crossbow:6,sapper:3},brief:`The royal engineers barricaded themselves in so well that they cannot get out.`,lesson:`Three sappers keep a ballista shooting, and wood falls apart in front of them. Point them at the big wagons. A red gate counts every shot the same.`,medals:[rn(5),sn(`sapper`,6)],after:[`claims`],grants:`engineers`,map:[.95,57],events:Ct(e=>{e.flow=17,e.on(14).wave(`rustling`,13,0),e.on(26).say(`Red all the way across. Shoot it round before you get there.`).wall(0,9,31,`militia`),e.at(2).wave(`rustling`,33,1.2,{cols:7}),e.at(4).wagon(-2.4,45,{crossbow:7}).barrel(2.8,21,{sapper:3}),e.at(9).wave(`rustling`,43,-1.2,{cols:8}).wave(`hound`,6,0,{form:`edges`}),e.at(13).wall(-2.3,4.4,90,`militia`).gate(2.3,{v:4,unit:`halberd`,w:4.2}),e.at(17).cage(-2.4,64,{halberd:4,shield:2}),e.at(19).wave(`ironclad`,12,1,{form:`line`,gap:1.1}).wave(`rustling`,35,0,{cols:8,back:3}),e.at(24).wagon(2.3,70,{crossbow:10}).crate(-2.8,34,`volley`),e.at(28).wave(`rustling`,65,-1,{cols:9}),e.at(33).wall(0,9,170,`militia`),e.at(35).wave(`ironclad`,13,0,{form:`line`,gap:1.4}),e.at(39).stand(),e.at(40).wave(`rustling`,134,0,{cols:12,horn:!0}).wave(`ironclad`,12,0,{form:`line`,gap:1.6,back:6}),e.at(48).wave(`rustling`,94,0,{cols:10}).wave(`hound`,22,0,{form:`edges`})})},{id:`crows`,name:`Crows`,chapter:2,biome:`forest`,mood:`fog`,start:{crossbow:8,shield:2},brief:`Rich wagons, left right by the road, and nobody guarding them. Ask the crows about it.`,lesson:`Crows mean company. Break the wagon while it is still far off and the ambush springs far off too. Up close it springs on you.`,medals:[en(4),Et(30)],after:[`abbey`,`camp`],map:[.05,67],events:Ct(e=>{e.flow=17,e.on(13).wave(`rustling`,11,0),e.on(24).say(`Crows gather where something is waiting.`).barrel(-2.6,14,{crossbow:3},{ambush:{type:`rustling`,n:6,side:-1}}),e.at(1).wave(`rustling`,32,1.5,{cols:7}),e.at(5).wagon(2.4,38,{crossbow:8},{ambush:{type:`hound`,n:7,side:1}}).barrel(-2.8,18,{crossbow:3}),e.at(10).wave(`rustling`,39,-1,{cols:8}).wave(`quiller`,5,0,{form:`line`,gap:2.6,back:3}),e.at(15).gates({v:8},{v:-46,unit:`longbow`,live:!0}),e.at(18).wave(`rustling`,35,1.5,{cols:7}),e.at(21).chest(-2.5,42,`haste`,{ambush:{type:`ironclad`,n:5,side:-1}}).barrel(2.8,26,{halberd:4}),e.at(26).wave(`hound`,15,0,{form:`edges`}).wave(`rustling`,46,0,{cols:9}),e.at(31).wagon(-2.3,61,{crossbow:6,longbow:4},{ambush:{type:`hound`,n:12,side:-1}}).crate(2.8,30,`pierce`),e.at(36).wave(`ironclad`,13,0,{form:`line`,gap:1.1}),e.at(40).stand(),e.at(41).wave(`rustling`,124,0,{cols:12,horn:!0}).wave(`quiller`,8,0,{form:`line`,gap:1.9,back:6}),e.at(49).wave(`rustling`,77,0,{cols:11}).wave(`hound`,17,0,{form:`edges`})})},{id:`doors`,name:`Door to Door`,chapter:2,biome:`forest`,start:{crossbow:8,shield:2},brief:`They looted every castle on this road and kept the doors.`,lesson:`Straight shots stop at a door, bodkins too. Go over it with longbows and flasks, or burst powder against it.`,medals:[sn(`alchemist`,4),Et(32)],after:[`crows`],map:[-.6,77],events:Ct(e=>{e.flow=15,e.on(15).wave(`rustling`,12,0),e.on(25).wave(`door`,1,0).wave(`rustling`,7,0,{cols:2,back:1}).say(`Everyone behind a door is safe from straight shots.`),e.at(2).barrel(-2.6,16,{alchemist:2}).barrel(2.6,16,{crossbow:4}),e.at(6).wave(`door`,5,0,{form:`line`}).wave(`rustling`,28,0,{cols:5,back:1.2}),e.at(12).crate(-2.6,21,`blast`).crate(2.6,21,`pierce`),e.at(15).wave(`door`,6,-1.5,{form:`line`}).wave(`quiller`,6,-1.5,{form:`line`,gap:.9,back:2}),e.at(20).gates({v:5,unit:`longbow`},{v:10,unit:`militia`}),e.at(22).wave(`rustling`,42,1.5,{cols:8}),e.at(26).barrel(2.7,34,{alchemist:3}).barrel(-2.7,32,{crossbow:6}),e.at(30).wave(`door`,10,0,{form:`line`}).wave(`rustling`,58,0,{cols:9,back:1.2}),e.at(37).gates({v:9},{v:-78,unit:`halberd`,live:!0}),e.at(40).stand(),e.at(41).wave(`door`,11,0,{form:`line`,horn:!0}).wave(`rustling`,101,0,{cols:12,back:1.2}).wave(`quiller`,7,0,{form:`line`,gap:1.6,back:6}),e.at(52).wave(`door`,7,0,{form:`line`,gap:1.5}).wave(`rustling`,76,0,{cols:11,back:1.2})})},{id:`longshot`,name:`The Long Shot`,chapter:2,biome:`forest`,mood:`dusk`,start:{crossbow:9,shield:2},brief:`Slag mortars on the ridge. They outrange everything you brought, so bring something else.`,lesson:`The mortar waits at the far end of the road. Longbows and a ballista reach it; crossbows have to survive until it runs out of friends.`,medals:[en(2),Et(36)],after:[`doors`],map:[.35,87],events:Ct(e=>{e.flow=14,e.on(14).wave(`rustling`,10,0),e.on(27).say(`Slag. It burns where it lands: step off and stay off.`).wave(`mortar`,1,1.5),e.at(1).barrel(-2.6,18,{longbow:3}).barrel(2.6,18,{sapper:3}),e.at(5).wave(`rustling`,25,0,{cols:8}),e.when(`engineers`,e=>e.at(8).wagon(0,21,{sapper:3},{vy:1}).say(`The engineers you freed have brought a ballista crew.`)),e.at(10).wave(`mortar`,1,-2).wave(`rustling`,21,1.5,{cols:7}),e.at(15).gates({v:7},{v:-15,unit:`longbow`,live:!0}),e.at(19).wave(`hound`,8,0,{form:`edges`}).wave(`rustling`,21,0,{cols:8}),e.at(23).barrel(-2.7,34,{crossbow:6}).crate(2.7,29,`edge`),e.at(27).wave(`mortar`,2,0,{form:`line`,gap:5}).wave(`ironclad`,7,0,{form:`line`,gap:1.2}),e.at(33).barrel(2.7,37,{sapper:3,longbow:3}).barrel(-2.7,35,{shield:5}),e.at(37).wave(`rustling`,39,0,{cols:10}),e.at(41).stand(),e.at(42).wave(`mortar`,2,0,{form:`line`,gap:4}).wave(`rustling`,78,0,{cols:12,horn:!0}),e.at(50).wave(`rustling`,52,0,{cols:11}).wave(`ironclad`,7,0,{form:`line`,gap:1.3,back:3})})},{id:`mill`,name:`The Powder Mill`,chapter:2,biome:`forest`,optional:!0,start:{crossbow:8,shield:1,halberd:1},brief:`The Rustborn found the powder mill, and then they found volunteers.`,lesson:`A Kegback dies the same way near you or near them. Shoot it while it is still running with its friends.`,medals:[en(2),ln(`blast`,2)],after:[`doors`],grants:`powder`,map:[-1.25,86],events:Ct(e=>{e.flow=20,e.on(15).wave(`rustling`,23,0).wave(`keg`,1,0,{back:1.5}).say(`Kegbacks blow up on whoever is closest when they die.`),e.on(27).crate(2.6,16,`blast`).barrel(-2.6,18,{crossbow:4}),e.at(3).wave(`rustling`,76,-1,{cols:8}).wave(`keg`,6,-1,{form:`line`,gap:1.4,back:2}),e.at(8).keg(-1.2).keg(1.2).barrel(2.8,22,{crossbow:5}).barrel(-2.8,21,{longbow:3}),e.at(12).wave(`keg`,16,0,{form:`file`,gap:2.6}),e.at(15).wave(`rustling`,93,1.2,{cols:9}).keg(0),e.at(19).gates({v:9},{v:4,unit:`halberd`}),e.at(23).crate(-2.6,32,`blast`).crate(2.6,30,`frost`),e.at(27).wave(`keg`,18,0,{form:`line`,gap:1.4}).wave(`hound`,26,0,{form:`edges`}),e.at(32).wagon(2.4,61,{crossbow:8,shield:2}).keg(-3).keg(-.2),e.at(36).wave(`rustling`,126,0,{cols:11}).wave(`keg`,14,0,{form:`line`,gap:2,back:3}),e.at(41).stand(),e.at(42).wave(`rustling`,224,0,{cols:12,horn:!0}).wave(`keg`,21,0,{form:`line`,gap:1.2,back:3}),e.at(51).wave(`keg`,26,0,{cols:4,gap:1.8}).wave(`rustling`,156,0,{cols:11,back:4})})},{id:`cart`,name:`The Carrion Cart`,chapter:2,biome:`forest`,mood:`storm`,boss:`cart`,start:{crossbow:9,shield:2,longbow:2},brief:`It used to collect the dead. It has stopped waiting for them.`,lesson:`Its plates turn bolts, its powder racks do not. Save your drums for the moment the racks open, and keep off the lane when it charges.`,medals:[Et(33),en(5)],after:[`longshot`,`mill`],map:[0,97],events:Ct(e=>{e.flow=18,e.on(15).wave(`rustling`,27,0,{cols:7}),e.on(26).barrel(-2.6,21,{crossbow:5}).barrel(2.6,21,{longbow:4}),e.at(3).wave(`rustling`,70,1,{cols:8}).wave(`keg`,2,1,{form:`line`,gap:1.6,back:2}),e.at(8).fork(wt(`Fields`,[`crossbow`,`crossbow`],e=>{e.at(0).barrel(-2.4,26,{crossbow:6}),e.at(4).wave(`rustling`,81,0,{cols:9}),e.at(8).barrel(2.4,30,{crossbow:6})}),wt(`Quarry`,[`pierce`,`gonne`],e=>{e.at(0).crate(2.4,24,`pierce`),e.at(4).wave(`ironclad`,16,0,{cols:6}),e.at(8).barrel(-2.4,30,{gonne:3})})),e.when(`engineers`,e=>e.at(11).wagon(0,24,{sapper:3}).say(`The engineers sent a crew.`)),e.at(13).wave(`door`,11,0,{form:`line`}).wave(`rustling`,54,0,{cols:6,back:1.2}),e.at(18).gates({v:8,unit:`crossbow`},{v:-49,unit:`gonne`,live:!0}),e.at(22).wave(`hound`,22,0,{form:`edges`}),e.at(26).clear(),e.at(26.5).stand().say(`The Carrion Cart. Shoot the powder racks when they open.`),e.at(28).wave(`cart`,1,0),e.at(42).barrel(-3,21,{crossbow:5},{vy:2.4}),e.at(58).crate(3,21,`heal`,{vy:2.4}),e.at(74).crate(-3,21,`haste`,{vy:2.4})})}],dn=[{id:`plate`,name:`Plate`,chapter:3,biome:`pass`,start:{crossbow:9,shield:2},brief:`The garrison of the pass still wears its armor. It is the only part of them that still works.`,lesson:`Powder only dents plate, however pretty the chest it comes in. Bodkins, handgonnes and lightning go through.`,medals:[ln(`pierce`,2),Et(36)],after:[`cart`],map:[0,109],events:Ct(e=>{e.flow=20,e.on(15).wave(`rustling`,14,0,{cols:6}),e.on(26).say(`Powder is loud. Plate does not mind loud.`).chest(-2.5,18,`blast`).crate(2.6,21,`pierce`),e.at(2).wave(`ironclad`,8,0,{form:`line`,gap:1.1}),e.at(6).barrel(-2.7,23,{crossbow:5}).barrel(2.7,23,{gonne:2}),e.at(10).wave(`ironclad`,12,1,{cols:4}).wave(`rustling`,22,-2,{cols:5}),e.when(`menders`,e=>e.at(12).barrel(0,17,{mender:2}).say(`The abbey has sent two menders after you.`)),e.at(16).gates({v:10},{v:-52,unit:`gonne`,live:!0}),e.at(20).wave(`ironclad`,16,-1,{cols:5}).wave(`quiller`,6,0,{form:`line`,gap:2,back:5}),e.at(25).crate(-2.7,32,`pierce`).wagon(2.4,49,{crossbow:9}),e.at(30).wave(`hound`,16,0,{form:`edges`}).wave(`ironclad`,11,0,{form:`line`,gap:1.2}),e.at(35).gates({v:5,unit:`halberd`},{v:10,unit:`crossbow`}),e.at(38).stand(),e.at(39).wave(`ironclad`,33,0,{cols:10,horn:!0}).wave(`rustling`,65,0,{cols:11,back:5}),e.at(50).wave(`ironclad`,29,0,{cols:9}).wave(`quiller`,11,0,{form:`line`,gap:1.4,back:4})})},{id:`gallery`,name:`The Gunners’ Gallery`,chapter:3,biome:`pass`,mood:`dusk`,start:{gonne:2,crossbow:5,shield:2},brief:`The handgonners cut a gallery into the cliff and sold tickets. The Rust got in without one.`,lesson:`A handgonne ball passes through three bodies. Wait until they line up, then stand in front of the line.`,medals:[sn(`gonne`,10),rn(5)],after:[`plate`],grants:`gunners`,map:[-.95,119],events:Ct(e=>{e.flow=24,e.on(16).wave(`rustling`,18,0,{form:`file`,cols:2}),e.on(26).barrel(2.6,20,{gonne:2}).barrel(-2.6,17,{crossbow:4}),e.at(3).wave(`ironclad`,16,-1.5,{form:`file`,cols:2,gap:.9}),e.at(7).wave(`rustling`,48,2,{form:`file`,cols:3}),e.at(10).gates({v:3,unit:`gonne`,live:!0,drain:6},{v:8,unit:`crossbow`}),e.at(14).wave(`hulk`,1,0).say(`A Scraphulk. When both fists go up, be somewhere else.`),e.at(18).barrel(-2.7,36,{gonne:3}).barrel(2.7,29,{halberd:4}),e.at(22).wave(`ironclad`,23,1.5,{form:`file`,cols:3,gap:.9}).wave(`hound`,12,0,{form:`edges`}),e.at(27).crate(2.7,34,`volley`).wagon(-2.4,57,{crossbow:7,shield:3}),e.at(32).wave(`hulk`,1,-2).wave(`rustling`,66,1,{cols:8}),e.at(38).stand(),e.at(39).wave(`rustling`,117,0,{cols:11,horn:!0}).wave(`ironclad`,23,0,{form:`file`,cols:4,back:4}),e.at(49).wave(`hulk`,2,0,{form:`line`,gap:4}).wave(`rustling`,78,0,{cols:10})})},{id:`heronry`,name:`The Heronry`,chapter:3,biome:`pass`,mood:`dawn`,start:{longbow:5,shield:3},brief:`The last archers of the Heron school nest above the snow line and trust nobody who walks on roads.`,lesson:`Longbows find the healer behind the wall of shields. They need somebody to stand in front of them while they do it.`,medals:[sn(`longbow`,14),en(3)],after:[`plate`],grants:`herons`,map:[.95,119],events:Ct(e=>{e.flow=17,e.on(16).wave(`rustling`,14,0,{cols:6}),e.on(26).barrel(-2.6,17,{longbow:3}).barrel(2.6,15,{crossbow:4}),e.at(3).wave(`rustling`,34,0,{cols:8}).wave(`chanter`,1,0,{back:5}).say(`A Chanter mends the rest. Longbows look for it first.`),e.at(8).barrel(2.7,23,{halberd:4}).barrel(-2.7,23,{longbow:4}),e.at(12).wave(`door`,5,0,{form:`line`}).wave(`quiller`,6,0,{form:`line`,gap:1.2,back:3}),e.at(17).gates({v:6,unit:`longbow`},{v:-56,unit:`shield`,live:!0}),e.at(20).wave(`ironclad`,13,1,{cols:5}).wave(`chanter`,2,1,{form:`line`,gap:2,back:4}),e.at(25).crate(-2.6,29,`frost`).crate(2.6,31,`pierce`),e.at(28).wave(`hound`,17,0,{form:`edges`}),e.at(31).wagon(0,60,{longbow:6,shield:3}),e.at(35).wave(`mortar`,2,0,{form:`line`,gap:5}).wave(`rustling`,48,0,{cols:10}),e.at(39).stand(),e.at(40).wave(`ironclad`,19,0,{cols:10,horn:!0}).wave(`chanter`,4,0,{form:`line`,gap:2.6,back:5}).wave(`rustling`,58,0,{cols:11,back:3}),e.at(51).wave(`rustling`,86,0,{cols:12}).wave(`quiller`,7,0,{form:`line`,gap:1.4,back:5})})},{id:`giants`,name:`Sleeping Giants`,chapter:3,biome:`pass`,mood:`night`,start:{crossbow:9,shield:2,halberd:2},brief:`Scraphulks sleep standing up. There is treasure between their feet. Of course there is.`,lesson:`Sleepers wake when they are shot, or when you come close. Wake them one at a time, from as far away as a bolt carries.`,medals:[en(3),Et(34)],after:[`gallery`,`heronry`],map:[0,129],events:Ct(e=>{e.flow=21,e.on(14).wave(`rustling`,17,0,{cols:6}),e.on(27).wave(`hulk`,1,2.4,{asleep:!0}).say(`Asleep, until somebody shoots it or comes too close.`).barrel(-2.7,18,{crossbow:4}),e.at(3).wave(`rustling`,49,-1.5,{cols:7}),e.at(8).wave(`hulk`,1,-2.2,{asleep:!0}).wagon(-2.2,45,{crossbow:9},{vy:-.15}).barrel(2.7,23,{crossbow:4}),e.at(13).wave(`ironclad`,15,1.5,{cols:4}),e.at(17).gates({v:9},{v:-53,unit:`gonne`,live:!0}),e.at(21).wave(`hulk`,2,0,{form:`line`,gap:4.6,asleep:!0}).chest(0,43,`haste`),e.at(25).wave(`hound`,19,0,{form:`edges`}).wave(`rustling`,45,0,{cols:8}),e.at(30).wave(`hulk`,1,2.2,{asleep:!0}).crate(2.4,34,`edge`).barrel(-2.7,36,{shield:3,crossbow:4}),e.at(36).wave(`rustling`,74,0,{cols:10}),e.at(41).stand(),e.at(42).wave(`rustling`,129,0,{cols:12,horn:!0}).wave(`ironclad`,15,0,{form:`line`,gap:1,back:5}),e.at(51).wave(`hulk`,1,0).wave(`rustling`,92,0,{cols:11})})},{id:`bargain`,name:`The False Bargain`,chapter:3,biome:`pass`,start:{crossbow:10,shield:2},brief:`The gatekeeper of the upper pass takes soldiers now and promises more later. He is honest about the first half.`,lesson:`Paying ten to double what is left only pays if plenty is left. Count, then walk.`,medals:[Et(52),nn],after:[`giants`],map:[-.55,139],events:Ct(e=>{e.flow=21,e.on(15).wave(`rustling`,16,0,{cols:7}),e.on(27).say(`Pay eight now and double after. Or take six and walk.`).gates({v:-8},{v:6}),e.on(31).divide(7),e.on(35).gates({v:2,op:`mul`},{v:5,unit:`longbow`}),e.at(1).wave(`rustling`,38,0,{cols:8}),e.at(8).wave(`ironclad`,12,-1.5,{cols:4}).wave(`hound`,10,0,{form:`edges`}),e.at(13).barrel(2.7,28,{crossbow:6}).barrel(-2.7,27,{alchemist:3}),e.at(17).wave(`rustling`,53,0,{cols:10}).wave(`chanter`,1,0,{back:5}),e.at(22).gates({v:8,unit:`crossbow`},{v:-66,unit:`halberd`,live:!0}),e.at(26).wave(`ironclad`,14,1.5,{cols:5}).wave(`quiller`,7,0,{form:`line`,gap:1.6,back:4}),e.at(29).say(`Once you are past the first gate, the wall keeps you to your word.`).gates({v:8},{v:-10}),e.at(31).divide(7),e.at(33).gates({v:6,unit:`shield`},{v:2,op:`mul`}),e.at(37).wave(`rustling`,69,0,{cols:11}),e.at(42).stand(),e.at(43).wave(`rustling`,124,0,{cols:12,horn:!0}).wave(`ironclad`,16,0,{form:`line`,gap:.9,back:6}),e.at(53).wave(`rustling`,92,0,{cols:12}).wave(`hound`,19,0,{form:`edges`}).wave(`chanter`,2,0,{form:`line`,gap:4,back:5})})},{id:`slide`,name:`Avalanche Road`,chapter:3,biome:`pass`,mood:`storm`,start:{crossbow:9,shield:3,longbow:2},brief:`Half the road went down the mountain last winter. The other half is considering it.`,lesson:`Spikes cost blood for every pace you stand in them. Bunch up at the clear side early; a wide company needs time to move.`,medals:[en(4),an(78)],after:[`bargain`],map:[.55,149],events:Ct(e=>{e.flow=15,e.on(14).wave(`rustling`,10,1,{cols:6}),e.on(26).spikes(-2.4,4.4,3).barrel(2.6,18,{crossbow:4}),e.at(2).wave(`rustling`,20,-1.5,{cols:8}),e.at(5).spikes(2.4,4.4,4).crate(-2.7,22,`frost`),e.at(8).wave(`hound`,9,0,{form:`edges`}),e.at(10).fork(wt(`Ledge`,[`longbow`,`skull`],e=>{e.at(0).spikes(-3.2,2.6,9).spikes(3.2,2.6,9),e.at(2).cage(0,32,{longbow:6}),e.at(5).wave(`ironclad`,7,0,{cols:3}),e.at(10).crate(0,27,`frost`)}),wt(`Tunnel`,[`halberd`,`shield`],e=>{e.at(0).wall(0,9,7,`militia`),e.at(3).wave(`rustling`,29,0,{cols:9}),e.at(7).barrel(2.5,29,{halberd:4}).barrel(-2.5,28,{shield:4}),e.at(11).wave(`hulk`,1,0)})),e.at(14).spikes(0,3,5).gate(-3.1,{v:6,w:2.6}).gate(3.1,{v:6,w:2.6}),e.at(19).wave(`rustling`,31,0,{cols:10}).wave(`quiller`,5,0,{form:`line`,gap:1.6,back:4}),e.at(24).barrel(-2.7,36,{crossbow:8}).spikes(2.4,4.2,5),e.at(28).wave(`ironclad`,9,1,{cols:5}).wave(`hound`,7,0,{form:`edges`}),e.at(33).stand(),e.at(34).wave(`rustling`,65,0,{cols:12,horn:!0}).wave(`ironclad`,7,0,{form:`line`,gap:1.1,back:6}),e.at(43).wave(`hulk`,1,0).wave(`rustling`,48,0,{cols:11}).wave(`hound`,9,0,{form:`edges`})})},{id:`belltower`,name:`The Bell Tower`,chapter:3,biome:`pass`,mood:`night`,optional:!0,start:{crossbow:12,shield:5,mender:2},brief:`The bell calls everything in the valley to the tower. Somebody has to ring it so the rest can get away.`,lesson:`Nobody marches here. You hold. Break the crates between waves, and keep the Aegis for when both flanks come at once.`,medals:[Et(26),rn(5)],after:[`bargain`],grants:`ringers`,map:[-1.2,150],events:Ct(e=>{e.flow=18,e.on(39).stand().say(`Hold here until the bell stops.`),e.on(13).barrel(-3.2,27,{crossbow:5}).crate(3.2,29,`frost`),e.on(17).barrel(3.2,36,{halberd:4}).crate(-3.2,39,`pierce`).chest(0,63,`aegis`),e.at(1).wave(`rustling`,41,0,{cols:10}),e.at(8).wave(`hound`,15,0,{form:`edges`}).wave(`rustling`,28,0,{cols:8}),e.at(14).wave(`ironclad`,15,-1.5,{cols:5,horn:!0}),e.at(20).wave(`rustling`,71,0,{cols:11}).wave(`chanter`,2,0,{form:`line`,gap:4,back:5}),e.at(26).crate(-3.4,29,`heal`,{vy:2}).crate(3.4,29,`ward`,{vy:2}),e.at(28).wave(`hulk`,2,0,{form:`line`,gap:5}).wave(`hound`,16,0,{form:`edges`}),e.at(36).wave(`rustling`,83,0,{cols:12,horn:!0}).wave(`quiller`,9,0,{form:`line`,gap:1.5,back:5}),e.at(44).wave(`ironclad`,22,0,{cols:8}).wave(`keg`,9,0,{form:`line`,gap:1.4,back:4}),e.at(52).wave(`hound`,22,0,{form:`edges`}).wave(`rustling`,96,0,{cols:12,horn:!0}),e.at(60).wave(`hulk`,2,0,{form:`line`,gap:4}).wave(`rustling`,71,0,{cols:11,back:3})})},{id:`bulwark`,name:`Sister Bulwark`,chapter:3,biome:`pass`,mood:`dusk`,boss:`bulwark`,start:{crossbow:10,shield:3,gonne:2},brief:`She swore to hold the pass against everyone. Kept the oath, lost the reason.`,lesson:`Half of her is shield. Strike from the open side until the hammer rises, step behind the shield while it falls, then go back.`,medals:[Et(38),en(4)],after:[`slide`,`belltower`],map:[0,160],events:Ct(e=>{e.flow=21,e.on(15).wave(`rustling`,29,0,{cols:8}),e.on(26).barrel(-2.6,23,{crossbow:6}).barrel(2.6,24,{gonne:3}),e.at(3).wave(`ironclad`,21,0,{cols:6}),e.at(8).gates({v:9},{v:-65,unit:`longbow`,live:!0}),e.at(12).wave(`rustling`,86,0,{cols:10}).wave(`chanter`,1,0,{back:5}),e.at(16).barrel(2.7,32,{halberd:4,shield:2}).crate(-2.7,31,`edge`),e.when(`gunners`,e=>e.at(18).barrel(-.9,21,{gonne:2}).say(`Two gunners from the gallery catch up with you.`)),e.when(`herons`,e=>e.at(18).barrel(.9,21,{longbow:4}).say(`Four archers come down from the Heronry.`)),e.at(21).wave(`hound`,24,0,{form:`edges`}).wave(`ironclad`,14,0,{form:`line`,gap:1.2}),e.at(26).clear(),e.at(26.5).stand().say(`Sister Bulwark. Her shield covers one side, her hammer the other.`),e.at(28).wave(`bulwark`,1,0),e.at(44).barrel(-3.1,23,{crossbow:6},{vy:2.4}),e.at(60).crate(3.1,23,`heal`,{vy:2.4}),e.at(76).barrel(3.1,25,{gonne:3},{vy:2.4})})}],fn=[{id:`ember`,name:`Ember Rain`,chapter:5,biome:`forge`,start:{crossbow:14,shield:4,alchemist:2},brief:`The ground is on fire in long stripes. The Kegbacks like it here.`,lesson:`Pick the cool lane before you need it. Slowed Kegbacks are only a danger to each other.`,medals:[en(4),ln(`frost`,2)],after:[`mother`],map:[0,246],events:Ct(e=>{e.flow=24,e.on(15).wave(`rustling`,31,0,{cols:10}),e.on(26).spikes(2.5,4,7,`embers`).barrel(-2.7,27,{crossbow:7}),e.at(2).wave(`keg`,6,1,{form:`line`,gap:1.5}).wave(`rustling`,40,0,{cols:10,back:2}),e.at(7).spikes(-2.5,4,8,`embers`).crate(2.7,29,`frost`),e.at(11).wave(`hound`,17,0,{form:`edges`}).wave(`ironclad`,11,0,{cols:6}),e.at(16).spikes(0,3.4,8,`embers`).gate(-3.1,{v:9,w:2.8}).gate(3.1,{v:4,unit:`storm`,w:2.8}),e.at(21).wave(`keg`,11,0,{cols:5,gap:1.6}).wave(`hulk`,1,0,{back:4}),e.at(26).crate(-2.7,36,`frost`).wagon(2.4,59,{crossbow:9,shield:4}),e.at(31).spikes(-2.6,3.8,6,`embers`).wave(`rustling`,73,0,{cols:12}),e.at(36).wave(`herald`,1,0,{back:3}).wave(`hound`,20,0,{form:`edges`}).wave(`ironclad`,16,0,{cols:8}),e.at(41).stand(),e.at(42).wave(`rustling`,107,0,{cols:12,horn:!0}).wave(`keg`,10,0,{form:`line`,gap:1,back:3}),e.at(52).wave(`ironclad`,21,0,{cols:10}).wave(`keg`,9,0,{cols:4,gap:1.8,back:4}).wave(`hulk`,2,0,{form:`line`,gap:4,back:3})})},{id:`premature`,name:`The Premature Reward`,chapter:5,biome:`forge`,mood:`dusk`,start:{crossbow:14,shield:5,longbow:3},brief:`Somebody has left a saint’s relic on the road. The Rustborn will not go near it. They would like you to hurry.`,lesson:`Relics work once, and at once. Wear the chest down early, break it when the sky is already red.`,medals:[ln(`aegis`,3),en(10)],after:[`ember`],map:[-.5,256],events:Ct(e=>{e.flow=21,e.on(17).wave(`rustling`,21,0,{cols:9}),e.on(24).say(`The Aegis starts the moment the chest breaks.`).chest(0,17,`aegis`),e.on(38).wave(`mortar`,2,0,{form:`line`,gap:5}),e.at(6).barrel(-2.7,31,{gonne:4}).barrel(2.7,30,{crossbow:8}),e.at(9).wave(`rustling`,35,0,{cols:11}).wave(`quiller`,6,0,{form:`line`,gap:1.2,back:5}),e.at(14).chest(-2.5,29,`haste`).chest(2.5,29,`aegis`),e.at(18).wave(`hulk`,2,0,{form:`line`,gap:3.6}).wave(`hound`,12,0,{form:`edges`}),e.at(23).gates({v:15},{v:-41,unit:`halberd`,live:!0}),e.at(27).wave(`ironclad`,14,0,{cols:9}).wave(`mortar`,2,0,{form:`line`,gap:6,back:2}),e.at(32).chest(2.5,43,`aegis`).wagon(-2.4,62,{crossbow:8,longbow:5}),e.at(37).wave(`keg`,8,0,{cols:5,gap:1.5}).wave(`rustling`,40,0,{cols:12,back:4}),e.at(42).stand(),e.at(43).wave(`rustling`,72,0,{cols:12,horn:!0}).wave(`mortar`,3,0,{form:`line`,gap:3.4}),e.at(53).wave(`hulk`,2,0,{form:`line`,gap:4}).wave(`ironclad`,14,0,{cols:10,back:3}).wave(`hound`,12,0,{form:`edges`})})},{id:`foundry`,name:`The Foundry`,chapter:5,biome:`forge`,start:{gonne:4,crossbow:10,shield:4,sapper:3},brief:`They cast Ironclads here, one after another. The molds are still warm and the bodkins are on the shelf.`,lesson:`Everything here is armored. Upgrade one kind of arrowhead and refuse every other gift: a new head means starting over.`,medals:[ln(`pierce`,3),Et(62)],after:[`premature`],grants:`steel`,map:[-1,266],events:Ct(e=>{e.flow=25,e.on(15).wave(`ironclad`,15,0,{cols:5}),e.on(27).crate(-2.6,24,`pierce`).barrel(2.6,27,{crossbow:7}),e.at(3).wave(`ironclad`,27,0,{cols:8}),e.at(8).crate(2.7,31,`pierce`).barrel(-2.7,31,{gonne:4}),e.at(12).pick(-2.6,`frost`).pick(.4,`ricochet`).wave(`hulk`,2,0,{form:`line`,gap:4.4}),e.at(17).gates({v:5,unit:`gonne`},{v:-95,unit:`storm`,live:!0}),e.at(21).wave(`door`,12,0,{form:`line`}).wave(`ironclad`,20,0,{cols:8,back:2}).wave(`chanter`,2,0,{form:`line`,gap:4,back:6}),e.at(27).crate(-2.7,43,`pierce`).wagon(2.4,67,{crossbow:10,shield:4}),e.at(32).pick(2.4,`blast`).wave(`mortar`,4,0,{form:`line`,gap:3.4}).wave(`hulk`,1,0),e.at(37).gates({v:7,unit:`halberd`},{v:16,unit:`crossbow`}),e.at(41).stand(),e.at(42).wave(`ironclad`,59,0,{cols:11,horn:!0}).wave(`herald`,1,0,{back:4}),e.at(52).wave(`hulk`,4,0,{form:`line`,gap:3}).wave(`ironclad`,44,0,{cols:11,back:4})})},{id:`ossuary`,name:`The Ossuary`,chapter:5,biome:`forge`,mood:`night`,start:{crossbow:13,shield:4,mender:2,storm:2},brief:`The names of everyone the March has lost, cut into bone. Read them out and they may stay down.`,lesson:`Callers and Chanters feed each other. Break one half of the pair and the other half is only a man in a robe.`,medals:[sn(`mender`,5),Et(54)],after:[`premature`],grants:`rites`,map:[1,266],events:Ct(e=>{e.flow=25,e.on(15).wave(`turncoat`,21,0,{cols:7}),e.on(28).wave(`caller`,1,2).barrel(-2.6,27,{longbow:5}),e.at(3).wave(`rustling`,81,0,{cols:11}).wave(`chanter`,2,0,{form:`line`,gap:4,back:5}),e.at(8).cage(-2.5,37,{mender:3}).wagon(2.4,29,{crossbow:15},{mimic:{type:`turncoat`,n:34}}),e.at(12).wave(`turncoat`,38,0,{cols:9}).wave(`caller`,2,0,{form:`line`,gap:5,back:3}),e.at(17).gates({v:14,unit:`crossbow`},{v:8,unit:`longbow`}),e.at(21).wave(`hulk`,1,0).wave(`chanter`,4,0,{form:`line`,gap:2.4,back:3}).wave(`rustling`,71,0,{cols:11}),e.at(27).barrel(2.7,46,{halberd:6,shield:3}).barrel(-2.7,46,{storm:4}),e.at(30).crate(-2.7,36,`fire`),e.at(32).wave(`hound`,29,0,{form:`edges`}).wave(`caller`,2,0,{form:`line`,gap:6}),e.at(36).crate(0,39,`ward`).wave(`turncoat`,37,0,{cols:9}),e.at(41).stand(),e.at(42).wave(`turncoat`,65,0,{cols:12,horn:!0}).wave(`caller`,3,0,{form:`line`,gap:3,back:2}),e.at(53).wave(`rustling`,144,0,{cols:12}).wave(`chanter`,3,0,{form:`line`,gap:3,back:7}).wave(`turncoat`,38,0,{cols:11,back:5})})},{id:`friends`,name:`Old Friends`,chapter:5,biome:`forge`,mood:`dusk`,start:{crossbow:15,shield:5,halberd:3,mender:1},brief:`You will recognise them. Try not to.`,lesson:`Turncoats are tougher than Rustlings and slower than Hounds. Burst them in the block, or let halberds take them as they arrive.`,medals:[nn,Et(58)],after:[`foundry`,`ossuary`],map:[0,276],events:Ct(e=>{e.flow=28,e.on(15).wave(`turncoat`,25,0,{cols:8}),e.on(28).wagon(-2.4,36,{crossbow:9}).barrel(2.7,31,{alchemist:4}),e.at(4).wave(`turncoat`,59,0,{cols:10}),e.otherwise(`rites`,e=>e.at(7).wave(`turncoat`,36,0,{cols:8}).say(`Nobody has read their names. More of them get up.`)),e.at(10).gates({v:-96,unit:`halberd`,live:!0},{v:7,unit:`crossbow`}),e.at(14).wave(`ironclad`,31,0,{cols:8}).wave(`quiller`,13,0,{form:`line`,gap:1.4,back:4}),e.at(19).wagon(2.4,29,{gonne:8},{mimic:{type:`turncoat`,n:18}}).wagon(-2.4,50,{gonne:5}),e.at(24).wave(`turncoat`,83,0,{cols:11}).wave(`herald`,1,0,{back:4}),e.at(29).crate(2.7,38,`blast`).crate(-2.7,38,`fire`),e.at(33).wave(`hulk`,2,0,{form:`line`,gap:4}).wave(`turncoat`,54,0,{cols:10,back:2}),e.at(38).gates({v:20,unit:`crossbow`},{v:24,live:!0,drain:12}),e.at(42).stand(),e.at(43).wave(`turncoat`,108,0,{cols:12,horn:!0}).wave(`rustling`,134,0,{cols:12,back:4}),e.otherwise(`rites`,e=>e.at(47).wave(`turncoat`,54,0,{cols:11})),e.at(54).wave(`turncoat`,91,0,{cols:12}).wave(`hulk`,1,0,{back:3}).wave(`hound`,31,0,{form:`edges`})})},{id:`everything`,name:`Everything at Once`,chapter:5,biome:`forge`,start:{crossbow:15,shield:5,longbow:4,storm:2},brief:`The scouts drew you a map of what is waiting. They ran out of paper.`,lesson:`Healer, caller, mortar, then the rest. Kill the thing that makes the other things worse.`,medals:[Et(54),an(78)],after:[`friends`],map:[-.5,286],events:Ct(e=>{e.flow=28,e.on(15).wave(`rustling`,46,0,{cols:11}),e.on(29).wave(`mortar`,2,0,{form:`line`,gap:5}).wave(`chanter`,1,0),e.at(1).barrel(-2.7,31,{crossbow:8}).barrel(2.7,31,{longbow:6}),e.at(5).wave(`door`,10,0,{form:`line`}).wave(`quiller`,10,0,{form:`line`,gap:1.2,back:2}),e.at(10).wave(`hound`,24,0,{form:`edges`}).wave(`keg`,10,0,{form:`line`,gap:1.4}),e.at(14).gates({v:4,unit:`storm`},{v:-78,unit:`gonne`,live:!0}),e.at(18).wave(`ironclad`,28,0,{cols:9}).wave(`caller`,2,0,{form:`line`,gap:5,back:3}),e.at(23).chest(-2.5,43,`aegis`).wagon(2.4,62,{crossbow:9,halberd:4}),e.at(28).wave(`hulk`,2,0,{form:`line`,gap:4}).wave(`herald`,1,0,{back:2}).wave(`rustling`,84,0,{cols:12,back:1}),e.at(33).crate(2.7,43,`volley`).crate(-2.7,43,`edge`),e.at(37).wave(`turncoat`,58,0,{cols:11}).wave(`mortar`,2,0,{form:`line`,gap:5}),e.at(42).stand(),e.at(43).wave(`rustling`,152,0,{cols:12,horn:!0}).wave(`door`,10,0,{form:`line`,gap:1.4}).wave(`chanter`,2,0,{form:`line`,gap:4,back:7}),e.at(53).wave(`ironclad`,34,0,{cols:11}).wave(`hulk`,2,0,{form:`line`,gap:4,back:3}).wave(`hound`,28,0,{form:`edges`}),e.at(63).wave(`rustling`,152,0,{cols:12}).wave(`keg`,14,0,{form:`line`,gap:1.1,back:3}).wave(`caller`,2,0,{form:`line`,gap:5,back:6})})},{id:`headsman`,name:`The Headsmen`,chapter:5,biome:`forge`,mood:`night`,optional:!0,start:{halberd:6,crossbow:14,shield:5,mender:2},brief:`Eleven Heralds, eleven banners, one execution. Yours, if they get their way.`,lesson:`Under a banner they run faster and hit harder. Cut the banner down before the crowd beneath it arrives.`,medals:[sn(`halberd`,10),cn(`aegis`)],after:[`friends`],map:[1.2,287],events:Ct(e=>{e.flow=29,e.on(15).wave(`rustling`,60,0,{cols:11}).wave(`herald`,1,0,{back:3}),e.on(29).barrel(-2.7,31,{halberd:6}).barrel(2.7,30,{crossbow:9}),e.at(4).wave(`ironclad`,33,0,{cols:7}).wave(`herald`,1,0,{back:2.5}),e.at(9).crate(-2.7,35,`edge`).crate(2.7,35,`volley`),e.at(13).wave(`hound`,48,0,{form:`edges`}).wave(`herald`,1,0),e.at(18).gates({v:26,unit:`militia`},{v:6,unit:`gonne`}),e.at(22).wave(`hulk`,5,0,{form:`line`,gap:3}).wave(`herald`,1,0,{back:3}).wave(`quiller`,9,0,{form:`line`,gap:1.2,back:5}),e.at(28).pick(3.3,`aegis`).barrel(-3.3,39,{mender:3}).barrel(0,45,{crossbow:9}),e.at(33).wave(`rustling`,167,0,{cols:12}).wave(`herald`,2,0,{form:`line`,gap:4,back:4}).wave(`mortar`,2,0,{form:`line`,gap:5,back:6}),e.at(40).stand(),e.at(41).wave(`ironclad`,63,0,{cols:11,horn:!0}).wave(`herald`,2,0,{form:`line`,gap:5,back:3}),e.at(51).wave(`hulk`,5,0,{form:`line`,gap:3}).wave(`herald`,1,0,{back:3}).wave(`hound`,44,0,{form:`edges`}),e.at(61).wave(`turncoat`,108,0,{cols:12}).wave(`herald`,2,0,{form:`line`,gap:4,back:4})})},{id:`redgate`,name:`The Gate of the Red Forge`,chapter:5,biome:`forge`,mood:`dusk`,start:{crossbow:16,shield:5,gonne:4,sapper:3},brief:`Walls, then more walls, then the gate. There is also a drain, and it is lit.`,lesson:`Every wall here is a gate that wants shooting round, and it counts shots, not strength. Too few bows for that? Take the drain and lead the banner along the dark side of it.`,medals:[Et(60),rn(4)],after:[`everything`,`headsman`],map:[0,297],events:Ct(e=>{e.flow=27,e.on(15).wave(`rustling`,48,0,{cols:11}),e.on(28).wall(0,9,74,`militia`).wave(`quiller`,10,0,{form:`line`,gap:1.2,back:3}),e.when(`engineers`,e=>e.at(2).wagon(0,24,{sapper:6},{vy:.8}).say(`The royal engineers. They would not miss this.`)),e.at(3).wave(`ironclad`,24,0,{cols:8}).wave(`mortar`,2,0,{form:`line`,gap:5.5,back:3}),e.at(9).barrel(-2.7,35,{crossbow:9}).barrel(2.7,35,{sapper:6}),e.at(12).fork(wt(`Ramparts`,[`sapper`,`gonne`],e=>{e.at(0).wall(0,9,128,`militia`).wave(`door`,11,0,{form:`line`,back:2}),e.at(3).barrel(-2.6,39,{gonne:4}),e.at(5).wall(0,9,129,`militia`).wave(`quiller`,11,0,{form:`line`,gap:.8,back:3})}),wt(`Drain`,[`storm`,`storm`],e=>{e.at(0).spikes(-2.4,4.2,6,`embers`).wave(`ironclad`,14,2,{cols:5}),e.at(4).barrel(2.6,39,{storm:3}),e.at(6).spikes(2.7,3.8,5,`embers`).wave(`hound`,19,-2,{cols:5})})),e.at(17).wave(`hound`,28,0,{form:`edges`}).wave(`rustling`,75,0,{cols:12}),e.at(22).gates({v:-132,unit:`halberd`,live:!0},{v:16,unit:`crossbow`}),e.at(25).wall(-2.3,4.4,66,`militia`).wagon(2.4,62,{gonne:5,shield:4}),e.at(26).crate(-2.4,43,`edge`),e.at(30).wave(`hulk`,3,0,{form:`line`,gap:3}).wave(`mortar`,2,0,{form:`line`,gap:6,back:3}),e.at(36).wall(0,9,123,`militia`),e.at(38).wave(`ironclad`,30,0,{cols:10}).wave(`herald`,1,0,{back:4}),e.at(43).stand(),e.at(44).wave(`rustling`,156,0,{cols:12,horn:!0}).wave(`mortar`,3,0,{form:`line`,gap:3.4}),e.at(54).wave(`hulk`,4,0,{form:`line`,gap:3}).wave(`turncoat`,62,0,{cols:12,back:3}),e.at(64).wave(`ironclad`,45,0,{cols:11}).wave(`keg`,13,0,{form:`line`,gap:1.1,back:4}).wave(`hound`,28,0,{form:`edges`})})},{id:`king`,name:`The Hollow King`,chapter:5,biome:`forge`,mood:`night`,boss:`king`,start:{crossbow:16,shield:6,longbow:4,gonne:3,mender:2},brief:`There is nobody in the armor. There has not been for years. Put it down anyway.`,lesson:`Read the forge-marks: step once, then step back. He raises the dead, and the more you have lost the more get up.`,medals:[Et(50),en(16)],after:[`redgate`],map:[0,309],events:Ct(e=>{e.flow=21,e.on(16).wave(`rustling`,42,0,{cols:11}),e.on(29).barrel(-2.7,35,{crossbow:9}).barrel(2.7,35,{halberd:5,shield:2}),e.at(4).wave(`ironclad`,17,0,{cols:9}).wave(`chanter`,2,0,{form:`line`,gap:4,back:5}),e.at(9).gates({v:5,unit:`storm`},{v:14,unit:`crossbow`}),e.when(`engineers`,e=>e.at(12).barrel(-3.1,24,{sapper:6}).say(`Everyone you freed along the road has come.`)),e.when(`menders`,e=>e.at(13.2).barrel(-3.1,24,{mender:4}).say(`Everyone you freed along the road has come.`)),e.when(`gunners`,e=>e.at(12).barrel(0,24,{gonne:4})),e.when(`herons`,e=>e.at(13.2).barrel(0,24,{longbow:7})),e.when(`storm`,e=>e.at(12).barrel(3.1,24,{storm:3})),e.when(`oath`,e=>e.at(13.2).barrel(3.1,24,{shield:6})),e.at(16).wave(`hulk`,2,0,{form:`line`,gap:4}).wave(`hound`,15,0,{form:`edges`}),e.at(21).crate(-2.7,43,`edge`).crate(2.7,43,`volley`),e.at(25).clear(),e.at(25.5).stand().say(`The Hollow King.`),e.at(27).wave(`king`,1,0),e.at(46).barrel(-3,31,{crossbow:10},{vy:2.4}),e.at(64).crate(3,27,`heal`,{vy:2.4}),e.at(80).barrel(3,34,{shield:4,halberd:4},{vy:2.4}),e.at(96).chest(-3,29,`aegis`,{vy:2.4}),e.at(112).crate(3,27,`heal`,{vy:2.4})})}],pn=[{id:`dust`,name:`Three Against the Dust`,chapter:1,biome:`fields`,mood:`dawn`,start:{crossbow:3},brief:`The village levy is hiding in cider barrels. Get them out before the dust on the road gets here.`,lesson:`The number on a barrel is the number of bolts it takes. Stand in front of it until it breaks. Every pair of hands you free shoots with you for the rest of the battle.`,medals:[Et(15),tn],after:[],map:[0,0],events:Ct(e=>{e.flow=8,e.on(12).wave(`rustling`,2,0,{form:`line`}),e.on(18).say(`Drag left or right. They shoot straight ahead, and only straight ahead.`).barrel(-2.5,4,{crossbow:1}),e.on(26).barrel(2.5,7,{crossbow:2}).wave(`rustling`,4,-1.6,{form:`line`}),e.at(1.5).wave(`rustling`,6,1.8),e.at(5).say(`Two barrels, one company. Which comes first?`).barrel(-2.6,12,{crossbow:2}).barrel(2.6,19,{crossbow:4}),e.at(6.5).wave(`rustling`,10,-2),e.at(12).wave(`rustling`,14,1.4).barrel(-2.7,15,{crossbow:3}),e.at(17).barrel(2.7,21,{crossbow:3}).wave(`rustling`,14,-2.2),e.at(22).say(`Here they come. Keep them in front of you.`).wave(`rustling`,26,0,{cols:7}),e.at(24).barrel(-2.7,23,{crossbow:4}),e.at(29).stand(),e.at(30).wave(`rustling`,84,0,{cols:11,horn:!0})})},{id:`tithe`,name:`The Tithe Barn`,chapter:1,biome:`fields`,start:{crossbow:4},brief:`The road runs between tithe gates. Whatever the banner passes under, the whole company passes under.`,lesson:`A gate is for whoever is under the banner. A gate between two targets counts: once it is near, every shot that hits it raises it by one, out of the red and as far as you can take it.`,medals:[nn,Et(38)],after:[`dust`],map:[.5,9],events:Ct(e=>{e.flow=8,e.on(20).say(`The banner decides which gate you take.`).gates({v:3},{v:-2}),e.on(13).wave(`rustling`,4,-1.5),e.at(0).wave(`rustling`,10,-1.2),e.at(2).say(`The one between the targets counts. Every shot that hits it is one soldier.`).gates({v:-16,live:!0},{v:4}),e.at(5).wave(`rustling`,12,1.8),e.at(9).say(`On the run they shoot half as often. Pick a spot, then hold it.`).barrel(-2.7,15,{crossbow:3}).wave(`rustling`,12,1),e.at(13).gates({v:5},{v:-60,live:!0}),e.at(15.5).wave(`rustling`,24,0,{cols:8}),e.at(19).barrel(2.6,23,{crossbow:5}).barrel(-2.6,14,{shield:2}),e.at(22).wave(`rustling`,27,1.5,{cols:7}),e.at(25).say(`There is no top to it. There is only not enough time.`).gates({v:7},{v:-120,live:!0}),e.at(28).stand(),e.at(29).wave(`rustling`,55,-1.2,{cols:9,horn:!0}),e.at(35).wave(`rustling`,49,1.4,{cols:9})})},{id:`hedge`,name:`Hedgerow`,chapter:1,biome:`fields`,start:{crossbow:5},brief:`Something runs along the hedges, faster than a horse. The halberdiers in the barrels will know what to do with it.`,lesson:`Hounds run the verge and turn in on the rear rank. Meet them at the road edge, or free a few halberdiers first.`,medals:[en(3),rn(4)],after:[`tithe`],map:[-.35,18],events:Ct(e=>{e.flow=10,e.on(16).wave(`rustling`,6,0),e.on(24).barrel(-2.6,11,{halberd:2}).barrel(2.6,9,{crossbow:2}),e.at(1).say(`Hounds! They take the verge and bite from behind.`).wave(`hound`,2,0,{form:`edges`}),e.at(4).wave(`rustling`,19,1.5),e.at(6).barrel(-2.6,15,{crossbow:4}).barrel(2.6,15,{halberd:3}),e.at(10).wave(`hound`,8,0,{form:`edges`}),e.at(12).wave(`rustling`,22,-1.5),e.at(15).gates({v:5},{v:-16,unit:`halberd`,live:!0}),e.at(18).wave(`hound`,8,0,{form:`edges`}).wave(`rustling`,16,0),e.at(21).barrel(0,23,{crossbow:6}),e.at(24).stand(),e.at(25).wave(`rustling`,69,0,{cols:11,horn:!0}),e.at(27).wave(`hound`,14,0,{form:`edges`}),e.at(33).wave(`hound`,14,0,{form:`edges`,horn:!0})})},{id:`ricks`,name:`Burning Ricks`,chapter:1,biome:`fields`,mood:`dusk`,optional:!0,start:{crossbow:6},brief:`Somebody left powder kegs all over the haymaking. Somebody else set the hay alight.`,lesson:`A keg takes a whole crowd with it, yours included. Shoot it while it stands among them, not beside you.`,medals:[en(2),Et(13)],after:[`hedge`],map:[-1.1,24],events:Ct(e=>{e.flow=8,e.on(17).say(`One spark and a keg takes everything near it.`).keg(0).wave(`rustling`,9,0),e.on(27).crate(-2.6,12,`fire`).barrel(2.6,12,{crossbow:3}),e.at(2).keg(-1.5).keg(1.8).wave(`rustling`,25,0,{cols:9}),e.at(7).spikes(2.4,4,2,`embers`).barrel(-2.6,17,{crossbow:4}),e.at(9).wave(`rustling`,17,1.5).keg(1.5),e.at(13).crate(2.6,16,`fire`).barrel(-2.6,18,{shield:2,crossbow:2}),e.at(15).wave(`rustling`,26,-1,{cols:8}).keg(-1),e.at(20).spikes(-2.4,4,2,`embers`).keg(-3.4),e.at(21).barrel(2.7,23,{crossbow:6}),e.at(25).stand(),e.at(26).keg(-2.4).keg(0).keg(2.4).wave(`rustling`,58,0,{cols:12,horn:!0}),e.at(33).wave(`rustling`,39,0,{cols:10}).wave(`hound`,5,0,{form:`edges`})})},{id:`slings`,name:`Slings and Harrows`,chapter:1,biome:`fields`,mood:`fog`,start:{crossbow:5,shield:1},brief:`Quillers in the fog. They do not come to you. The red circle does.`,lesson:`Step out of the red circle before it fills. Longbows reach over the front rank to the Quillers behind it.`,medals:[en(2),Et(20)],after:[`hedge`],map:[.45,27],events:Ct(e=>{e.flow=8,e.on(18).wave(`rustling`,7,-1),e.on(25).wave(`quiller`,1,1.5).say(`Red ground is about to be hit. Do not be there.`),e.at(1).barrel(-2.6,12,{longbow:2}).barrel(2.6,12,{crossbow:3}),e.at(5).wave(`rustling`,17,0).wave(`quiller`,2,0,{form:`line`,gap:3,back:3}),e.at(10).barrel(2.6,17,{shield:3}).barrel(-2.6,15,{longbow:3}),e.at(13).wave(`rustling`,24,1,{cols:8}).wave(`quiller`,3,0,{form:`line`,gap:2.4,back:4}),e.at(18).gates({v:7,unit:`militia`},{v:3,unit:`longbow`}),e.at(21).wave(`hound`,7,0,{form:`edges`}),e.at(24).barrel(-2.6,23,{crossbow:5}).barrel(2.6,23,{shield:2,longbow:2}),e.at(27).stand(),e.at(28).wave(`rustling`,65,0,{cols:11,horn:!0}).wave(`quiller`,4,0,{form:`line`,gap:2,back:5}),e.at(36).wave(`rustling`,37,-1.5,{cols:8}).wave(`quiller`,4,0,{form:`line`,gap:2,back:4})})},{id:`toll`,name:`The Toll Bridge`,chapter:1,biome:`fields`,mood:`dusk`,boss:`gorr`,start:{crossbow:6,shield:1},brief:`Gorr took the bridge toll for thirty years. He is still taking it.`,lesson:`He swings where you are standing. Leave the lane, then empty everything into him while the maul is stuck.`,medals:[en(2),Et(18)],after:[`slings`,`ricks`],map:[0,36],events:Ct(e=>{e.flow=10,e.on(18).wave(`rustling`,12,0),e.on(27).barrel(-2.6,14,{crossbow:3}).barrel(2.6,18,{halberd:2,shield:1}),e.at(3).wave(`rustling`,23,-1).wave(`hound`,2,0,{form:`edges`}),e.at(7).gates({v:5},{v:-17,unit:`longbow`,live:!0}),e.at(11).wave(`rustling`,29,1.5,{cols:7}).wave(`quiller`,2,0,{form:`line`,gap:3,back:3}),e.at(15).crate(2.6,20,`edge`).barrel(-2.6,22,{crossbow:5}),e.at(20).wave(`rustling`,26,0).wave(`hound`,5,0,{form:`edges`}),e.at(24).clear(),e.at(24.5).stand().say(`Gorr the Tollkeeper. Leave the lane he aims at.`),e.at(26).wave(`gorr`,1,0),e.at(38).barrel(-3,14,{crossbow:3},{vy:2.4}),e.at(50).crate(3,15,`heal`,{vy:2.4})})}],mn=[{id:`guns`,name:`Under the Guns`,chapter:4,biome:`siege`,start:{crossbow:12,shield:4,longbow:2},brief:`Two armies left their artillery behind. Both sets still work, and both have you in range.`,lesson:`Every soldier you add makes the target wider. A small company that keeps moving walks through shellfire that flattens a crowd.`,medals:[en(3),Et(50)],after:[`bulwark`],map:[0,172],events:Ct(e=>{e.flow=20,e.on(15).wave(`rustling`,18,0,{cols:8}),e.on(29).wave(`mortar`,2,0,{form:`line`,gap:4.4}),e.at(1).barrel(-2.6,20,{longbow:4}).barrel(2.6,21,{crossbow:6}),e.when(`powder`,e=>e.at(3).guns(6).say(`The mill sends powder. Your own guns open up.`)),e.at(5).wave(`rustling`,36,0,{cols:10}),e.at(9).pick(3.2,`battery`).wave(`ironclad`,8,-2,{cols:4}),e.at(14).gates({v:16,unit:`militia`},{v:-54,unit:`sapper`,live:!0}),e.at(18).wave(`mortar`,2,0,{form:`line`,gap:5.5}).wave(`rustling`,38,0,{cols:10}),e.at(23).barrel(-2.7,35,{crossbow:8}).crate(2.7,30,`edge`),e.at(27).wave(`hound`,13,0,{form:`edges`}).wave(`quiller`,6,0,{form:`line`,gap:1.4}),e.at(31).pick(-3.2,`battery`).wave(`ironclad`,10,1,{cols:5}),e.at(35).wagon(2.4,56,{crossbow:8,shield:4}).barrel(-2.8,35,{longbow:6}),e.at(40).stand(),e.at(41).wave(`mortar`,2,0,{form:`line`,gap:3.4}).wave(`rustling`,66,0,{cols:12,horn:!0}),e.at(51).wave(`ironclad`,10,0,{cols:7}).wave(`rustling`,50,0,{cols:12,back:5})})},{id:`multiplier`,name:`The Multiplier`,chapter:4,biome:`siege`,mood:`dawn`,start:{crossbow:9,shield:3},brief:`A gate that pays out whatever you shoot into it. There is a horde behind it, but the sign does not mention that.`,lesson:`Shots that raise a gate are shots the horde does not get. Feed the gate while the road is clear, not after.`,medals:[Et(60),en(4)],after:[`guns`],map:[-.45,182],events:Ct(e=>{e.flow=21,e.on(14).wave(`rustling`,18,0,{cols:7}),e.on(29).say(`It pays out one for every shot. It has never said how much is too much.`).gates({v:-18,live:!0},{v:9}),e.at(2).wave(`rustling`,56,1.2,{cols:9}),e.at(7).barrel(2.7,26,{crossbow:7}).crate(-2.7,26,`volley`),e.at(11).wave(`ironclad`,14,-1,{cols:5}).wave(`hound`,9,0,{form:`edges`}),e.at(15).gates({v:2,op:`mul`},{v:14,unit:`crossbow`}),e.at(19).wave(`rustling`,74,0,{cols:11}).wave(`quiller`,8,0,{form:`line`,gap:1.6,back:5}),e.at(24).barrel(-2.7,40,{halberd:5}).barrel(2.7,40,{alchemist:5}),e.at(28).wave(`hulk`,2,0,{form:`line`,gap:4}).wave(`rustling`,49,0,{cols:9}),e.at(34).gates({v:12,unit:`crossbow`},{v:-250,live:!0}),e.at(38).wave(`rustling`,83,0,{cols:11}),e.at(43).stand(),e.at(44).wave(`rustling`,150,0,{cols:12,horn:!0}).wave(`ironclad`,24,0,{cols:10,back:7}),e.at(54).wave(`rustling`,132,0,{cols:12}).wave(`hound`,24,0,{form:`edges`}).wave(`hulk`,1,0,{back:4})})},{id:`cellar`,name:`The Storm Cellar`,chapter:4,biome:`siege`,mood:`storm`,start:{storm:2,crossbow:9,shield:3},brief:`Stormcallers keep their best weather underground. The Rustborn have found the stairs.`,lesson:`Lightning wants a crowd. Let them bunch up in front of the stormcallers and leave the lone brutes to everybody else.`,medals:[sn(`storm`,8),ln(`chain`)],after:[`multiplier`],grants:`storm`,map:[-1,192],events:Ct(e=>{e.flow=24,e.on(15).wave(`rustling`,39,0,{cols:9}),e.on(27).barrel(-2.6,26,{storm:2}).barrel(2.6,24,{crossbow:6}),e.at(3).wave(`ironclad`,20,0,{cols:6}),e.at(8).chest(2.5,32,`blast`).crate(-2.6,33,`chain`),e.at(11).wave(`ironclad`,18,1.5,{cols:5}).wave(`chanter`,1,1.5,{back:4}),e.at(15).gates({v:3,unit:`storm`},{v:11}),e.at(19).wave(`rustling`,88,0,{cols:11}).wave(`hound`,12,0,{form:`edges`}),e.at(24).cage(-2.5,42,{storm:3,mender:1}).cage(2.5,47,{halberd:5,shield:2}),e.at(29).wave(`hulk`,1,0).wave(`ironclad`,27,0,{cols:9,back:3}),e.at(35).barrel(2.7,43,{crossbow:9}).crate(-2.7,38,`volley`),e.at(39).wave(`rustling`,123,0,{cols:12}).wave(`quiller`,13,0,{form:`line`,gap:1.4,back:5}),e.at(44).stand(),e.at(45).wave(`rustling`,200,0,{cols:12,horn:!0}).wave(`ironclad`,45,0,{cols:10,back:7}),e.at(56).wave(`rustling`,156,0,{cols:12}).wave(`ironclad`,35,0,{cols:8,back:6}).wave(`chanter`,2,0,{form:`line`,gap:4,back:8})})},{id:`wall`,name:`The Shield Wall`,chapter:4,biome:`siege`,mood:`fog`,start:{shield:8,halberd:3,crossbow:5},brief:`An old regiment stands in the fog, shields locked, waiting to be relieved. It has been forty years.`,lesson:`A wall wins slowly. Keep menders behind it and let the enemy come to you; everything they send dies at arm’s length.`,medals:[sn(`shield`,12),Et(30)],after:[`multiplier`],grants:`oath`,map:[1,192],events:Ct(e=>{e.flow=25,e.on(15).wave(`rustling`,40,0,{cols:9}),e.on(27).barrel(-2.6,24,{shield:4}).barrel(2.6,25,{mender:2}),e.at(3).wave(`hound`,25,0,{form:`edges`}),e.at(7).wave(`rustling`,86,0,{cols:11}),e.at(11).gates({v:5,unit:`shield`},{v:-8,unit:`halberd`,live:!0}),e.at(15).wave(`ironclad`,23,0,{cols:9}).wave(`quiller`,12,0,{form:`line`,gap:1.3,back:5}),e.at(20).cage(2.5,45,{mender:2,shield:3}).cage(-2.5,43,{crossbow:9}),e.at(25).wave(`rustling`,119,0,{cols:12}).wave(`keg`,11,0,{form:`line`,gap:1.6,back:3}),e.at(30).crate(-2.7,32,`heal`).crate(2.7,32,`ward`),e.at(34).wave(`hulk`,2,0,{form:`line`,gap:4}).wave(`hound`,23,0,{form:`edges`}),e.at(39).gates({v:6,unit:`halberd`},{v:12,unit:`crossbow`}),e.at(43).stand(),e.at(44).wave(`rustling`,193,0,{cols:12,horn:!0}).wave(`herald`,1,0,{back:5}),e.at(53).wave(`hound`,38,0,{form:`edges`}).wave(`ironclad`,29,0,{cols:10}).wave(`rustling`,107,0,{cols:12,back:5})})},{id:`graves`,name:`Gravediggers`,chapter:4,biome:`siege`,mood:`night`,start:{crossbow:13,shield:4,longbow:3},brief:`They bury their dead here every evening. The Gravecallers dig them up again before breakfast.`,lesson:`A Gravecaller is worth four Rustlings every few seconds. Kill it first and the crowd stops growing.`,medals:[Et(42),en(4)],after:[`cellar`,`wall`],map:[0,202],events:Ct(e=>{e.flow=22,e.on(15).wave(`rustling`,32,0,{cols:8}),e.on(28).wave(`caller`,1,0).say(`A Gravecaller. As long as it stands, they keep coming.`),e.at(2).barrel(-2.6,27,{longbow:5}).barrel(2.6,27,{crossbow:7}),e.at(7).wave(`ironclad`,18,0,{cols:6}).wave(`caller`,1,-2.5,{back:3}),e.at(12).gates({v:7,unit:`longbow`},{v:-52,unit:`storm`,live:!0}),e.at(16).wave(`rustling`,73,0,{cols:11}).wave(`chanter`,2,0,{form:`line`,gap:4,back:5}),e.when(`menders`,e=>e.at(19).barrel(0,26,{mender:3}).say(`The brothers of Saint Wick come to bury the dead properly.`)),e.at(21).barrel(2.7,41,{gonne:4}).crate(-2.7,35,`fire`),e.at(25).wave(`caller`,2,0,{form:`line`,gap:5}).wave(`hound`,23,0,{form:`edges`}),e.at(30).wagon(0,71,{crossbow:10,shield:3}),e.at(34).wave(`ironclad`,23,0,{cols:8}).wave(`rustling`,55,0,{cols:10,back:4}),e.at(39).stand(),e.at(40).wave(`caller`,5,0,{form:`line`,gap:3}).wave(`rustling`,146,0,{cols:12,horn:!0}),e.at(51).wave(`ironclad`,30,0,{cols:10}).wave(`caller`,2,0,{form:`line`,gap:5,back:4}).wave(`rustling`,91,0,{cols:12,back:5})})},{id:`crowded`,name:`The Crowded House`,chapter:4,biome:`siege`,start:{militia:22,crossbow:10,shield:4},brief:`Half the valley has joined up. It is wonderful, and there is nowhere to stand.`,lesson:`Thirty extra slings are thirty extra targets. Trade the crowd for a few people who know what they are doing.`,medals:[on(56),sn(`storm`,5)],after:[`graves`],map:[-.5,212],events:Ct(e=>{e.flow=18,e.on(15).wave(`rustling`,25,0,{cols:10}),e.on(28).say(`The road narrows. Not everyone will fit.`).spikes(-3.6,1.8,5).spikes(3.6,1.8,5),e.at(1).wave(`quiller`,3,0,{form:`line`,gap:2.4}).wave(`rustling`,30,0,{cols:9}),e.at(6).gates({v:24,unit:`militia`},{v:3,unit:`storm`}),e.at(9).wave(`ironclad`,9,0,{cols:7}),e.at(13).barrel(-2.6,35,{longbow:6}).barrel(2.6,37,{gonne:4}),e.at(17).wave(`quiller`,4,0,{form:`line`,gap:1.6}).wave(`rustling`,39,0,{cols:11}),e.at(20).spikes(-2.9,3.2,5).spikes(3.8,1.4,5).crate(1.3,35,`edge`),e.at(27).wave(`hulk`,1,0).wave(`mortar`,1,0,{back:3}).wave(`rustling`,26,0,{cols:10}),e.at(32).gates({v:30,unit:`militia`},{v:-80,unit:`storm`,live:!0}),e.at(36).wave(`ironclad`,8,0,{cols:8}).wave(`hound`,9,0,{form:`edges`}),e.at(41).stand(),e.at(42).wave(`mortar`,1,0).wave(`ironclad`,11,0,{cols:10,horn:!0}).wave(`rustling`,53,0,{cols:12,back:4}),e.at(54).wave(`hulk`,2,0,{form:`line`,gap:4}).wave(`rustling`,56,0,{cols:12}).wave(`quiller`,4,0,{form:`line`,gap:1.4,back:6})})},{id:`judas`,name:`The Judas Wagon`,chapter:4,biome:`siege`,mood:`dusk`,start:{crossbow:13,shield:4,halberd:3},brief:`Wagons full of volunteers, waving. Some of them have been dead since spring.`,lesson:`Look at the eyes before you shoot the lock. Living soldiers hop and wave. The others wait.`,medals:[Et(40),en(10)],after:[`crowded`],map:[.55,222],events:Ct(e=>{e.flow=22,e.on(15).wave(`rustling`,38,0,{cols:9}),e.on(28).say(`Ember eyes and flaking rust. Leave that one shut.`).wagon(-2.3,16,{crossbow:8},{mimic:{type:`turncoat`,n:20}}).barrel(2.7,26,{crossbow:6}),e.at(3).wave(`ironclad`,16,1,{cols:5}),e.at(7).wagon(2.3,38,{halberd:5,shield:2}).wagon(-2.3,35,{gonne:6},{mimic:{type:`turncoat`,n:32}}),e.at(12).wave(`rustling`,85,0,{cols:11}).wave(`caller`,1,0,{back:5}),e.at(17).gates({v:14},{v:-54,unit:`longbow`,live:!0}),e.at(21).cage(-2.5,43,{storm:5},{mimic:{type:`ironclad`,n:18}}).cage(2.5,53,{storm:3}),e.at(26).wave(`hound`,24,0,{form:`edges`}).wave(`turncoat`,34,0,{cols:9}),e.at(31).wagon(-2.3,56,{crossbow:12}).wagon(2.3,62,{shield:10},{mimic:{type:`turncoat`,n:48}}),e.at(36).wave(`hulk`,1,0).wave(`rustling`,85,0,{cols:11}),e.at(41).stand(),e.at(42).wave(`turncoat`,65,0,{cols:11,horn:!0}).wave(`rustling`,117,0,{cols:12,back:4}),e.at(52).wave(`ironclad`,32,0,{cols:9}).wave(`turncoat`,51,0,{cols:11,back:4}).wave(`hound`,24,0,{form:`edges`})})},{id:`noman`,name:`No Man’s Road`,chapter:4,biome:`siege`,mood:`storm`,optional:!0,start:{crossbow:14,shield:5,gonne:3,mender:2},brief:`The straight way through the trenches. Nobody has taken it twice, and that is not a figure of speech.`,lesson:`Two rivals for every second of fire. Decide what you will ignore before it arrives.`,medals:[Et(55),rn(5)],after:[`crowded`],grants:`grenadiers`,map:[-1.25,222],events:Ct(e=>{e.flow=18,e.on(15).wave(`rustling`,33,0,{cols:10}),e.on(28).wall(-2.3,4.4,65,`militia`).barrel(2.6,30,{alchemist:3}).wave(`quiller`,4,0,{form:`line`,gap:2,back:3}),e.at(3).wave(`ironclad`,13,0,{cols:6}).wave(`mortar`,2,0,{form:`line`,gap:5.5,back:2}),e.at(9).spikes(0,3,6).barrel(-3.2,32,{crossbow:7}).barrel(3.2,32,{shield:5}),e.at(13).wave(`hulk`,1,-2).wave(`rustling`,45,0,{cols:10}),e.at(18).gates({v:10,unit:`crossbow`,live:!0,drain:6},{v:-74,unit:`halberd`,live:!0}),e.at(22).wave(`hound`,16,0,{form:`edges`}).wave(`caller`,1,0),e.at(26).wall(0,9,85,`militia`),e.at(28).crate(-2.7,40,`edge`).wagon(2.4,62,{crossbow:8,mender:2}),e.at(33).wave(`hulk`,2,0,{form:`line`,gap:4.4}).wave(`ironclad`,13,0,{cols:8,back:3}),e.at(39).stand(),e.at(40).wave(`mortar`,3,0,{form:`line`,gap:3.4}).wave(`rustling`,101,0,{cols:12,horn:!0}),e.at(50).wave(`hulk`,2,0,{form:`line`,gap:4}).wave(`ironclad`,17,0,{cols:10}).wave(`hound`,16,0,{form:`edges`}),e.at(60).wave(`rustling`,101,0,{cols:12}).wave(`herald`,1,0,{back:5})})},{id:`mother`,name:`The Rustmother`,chapter:4,biome:`siege`,mood:`night`,boss:`mother`,start:{crossbow:14,shield:4,longbow:4,mender:1},brief:`Everything that crawls out of the Siege Lands crawled out of her first.`,lesson:`Cocoons before anything else: what hatches feeds her. Pour everything into her while she screams.`,medals:[Et(46),en(4)],after:[`judas`,`noman`],map:[0,233],events:Ct(e=>{e.flow=20,e.on(15).wave(`rustling`,50,0,{cols:10}),e.on(28).barrel(-2.6,32,{crossbow:8}).barrel(2.6,32,{alchemist:4}),e.at(4).wave(`ironclad`,22,0,{cols:8}),e.at(9).fork(wt(`Hospital`,[`mender`,`shield`],e=>{e.at(0).cage(-2.4,38,{mender:3}),e.at(3).wave(`rustling`,78,0,{cols:11}),e.at(8).barrel(2.5,43,{shield:6,halberd:3})}),wt(`Battery`,[`gonne`,`battery`],e=>{e.at(0).barrel(2.4,40,{gonne:4}),e.at(3).wave(`hulk`,1,0).wave(`quiller`,7,0,{form:`line`,gap:1.5,back:3}),e.at(8).crate(-2.5,30,`battery`).crate(2.5,38,`edge`)})),e.when(`storm`,e=>e.at(12).barrel(-.9,27,{storm:2}).say(`Two stormcallers have followed the weather here.`)),e.when(`oath`,e=>e.at(12).barrel(.9,27,{shield:5}).say(`The old regiment has found something worth relieving.`)),e.at(15).gates({v:14},{v:7,unit:`longbow`}),e.at(19).wave(`turncoat`,31,0,{cols:10}).wave(`hound`,15,0,{form:`edges`}),e.at(24).clear(),e.at(24.5).stand().say(`The Rustmother. Burst the cocoons before they open.`),e.at(26).wave(`mother`,1,0),e.at(44).barrel(-3.2,30,{crossbow:8},{vy:2.4}),e.at(62).crate(3.2,26,`heal`,{vy:2.4}),e.at(80).crate(-3.2,29,`haste`,{vy:2.4})})}],hn=[{n:1,name:`The Muster`,biome:`fields`,text:`Three volunteers, one banner, and a road that goes the wrong way.`},{n:2,name:`The Broken Road`,biome:`forest`,text:`The old kingdom built well. The Rust has been unbuilding it.`},{n:3,name:`The Iron Pass`,biome:`pass`,text:`Everything here is made of plate, including the people.`},{n:4,name:`The Siege Lands`,biome:`siege`,text:`Nobody remembers who was besieging whom.`},{n:5,name:`The Last March`,biome:`forge`,text:`The Red Forge has been lit for a hundred years. Go and put it out.`}],gn=[...pn,...un,...dn,...mn,...fn],_n=new Map(gn.map(e=>[e.id,e])),vn={menders:{name:`Brothers of Saint Wick`,text:`Two menders.`,units:{mender:2}},engineers:{name:`Royal Engineers`,text:`Three sappers and their ballista.`,units:{sapper:3}},powder:{name:`Mill Powder`,text:`Four shells before the first volley.`,shells:4},gunners:{name:`Gallery Gunners`,text:`Two handgonners.`,units:{gonne:2}},herons:{name:`Heron Archers`,text:`Three longbows.`,units:{longbow:3}},ringers:{name:`Bell Ringers`,text:`Three halberdiers.`,units:{halberd:3}},storm:{name:`Cellar Stormcallers`,text:`Two stormcallers.`,units:{storm:2}},oath:{name:`The Relieved`,text:`Four shieldbearers.`,units:{shield:4}},grenadiers:{name:`Trench Alchemists`,text:`Three alchemists.`,units:{alchemist:3}},steel:{name:`Foundry Company`,text:`Four crossbows and two shields in new steel.`,units:{crossbow:4,shield:2}},rites:{name:`Keepers of Names`,text:`Two menders and a stormcaller.`,units:{mender:2,storm:1}}},yn=class{w;r;constructor(e,t){this.w=e,this.r=t}n(e){return Math.round(e*Math.min(6,1+.27*(this.w-1)))}few(e){return Math.round(e*Math.min(3,1+.09*(this.w-1)))}hp(e){return Math.round(e*(1+.24*(this.w-1)))}get side(){return this.r.next()<.5?-1:1}any(e){return e[this.r.int(e.length)]}},bn=[`edge`,`pierce`,`blast`,`fire`,`frost`,`chain`,`ricochet`],xn=[`heal`,`ward`,`haste`,`battery`];function Sn(e){let t=e.side;return Ct(n=>{n.flow=16,n.on(17).wave(`rustling`,12,0,{cols:7}),n.on(25).barrel(-2.6*t,16,{crossbow:6}).barrel(2.6*t,15,{shield:3,crossbow:1}),n.at(0).wave(`rustling`,34,0,{cols:9}),n.at(6).crate(2.7*t,18,e.any(bn)),n.at(8).wave(`rustling`,30,-1.4*t,{cols:8}),n.at(12).wave(`hound`,6,0,{form:`edges`}),n.at(14).wave(`rustling`,12,t,{cols:6})})}var Cn={volunteers:{from:2,lay(e,t){let n=t.side;e.at(0).barrel(-2.6*n,t.hp(17),{crossbow:6}).barrel(2.6*n,t.hp(16),{shield:3,crossbow:1}),e.at(2).wave(`rustling`,t.n(34),0,{cols:9}),e.at(8).crate(2.7*n,t.hp(18),t.any(bn)),e.at(10).wave(`rustling`,t.n(30),-1.4*n,{cols:8}),e.at(13).wave(`hound`,t.n(6),0,{form:`edges`})}},arches:{from:2,lay(e,t){e.at(0).gates({v:8},{v:-t.hp(16),unit:`longbow`,live:!0}),e.at(2).wave(`rustling`,t.n(40),t.side,{cols:9}),e.at(8).gates({v:14,live:!0,drain:8},{v:3,unit:`halberd`}),e.at(11).wave(`rustling`,t.n(36),0,{cols:10}).wave(`ironclad`,t.n(6),0,{form:`line`,gap:1.2,back:5})}},hedges:{from:2,lay(e,t){let n=t.side;e.at(0).barrel(2.7*n,t.hp(20),{halberd:4}).crate(-2.7*n,t.hp(18),`frost`),e.at(3).wave(`hound`,t.n(14),0,{form:`edges`}),e.at(7).wave(`rustling`,t.n(40),0,{cols:9}),e.at(12).wave(`hound`,t.n(16),0,{form:`edges`}).barrel(0,t.hp(23),{crossbow:6})}},doors:{from:2,lay(e,t){let n=t.side;e.at(0).barrel(2.6*n,t.hp(20),{alchemist:3}).barrel(-2.6*n,t.hp(19),{crossbow:6}),e.at(3).wave(`door`,t.few(6),0,{form:`line`}).wave(`rustling`,t.n(36),0,{cols:8,back:1.2}),e.at(10).crate(-2.6*n,t.hp(21),`blast`),e.at(12).wave(`door`,t.few(6),0,{form:`line`}).wave(`quiller`,t.few(5),0,{form:`line`,gap:1.4,back:3})}},plates:{from:3,lay(e,t){let n=t.side;e.at(0).crate(2.7*n,t.hp(21),`pierce`).chest(-2.7*n,t.hp(18),`blast`),e.at(3).wave(`ironclad`,t.n(15),0,{cols:7}),e.at(8).barrel(-2.7*n,t.hp(23),{gonne:4}).barrel(2.7*n,t.hp(21),{crossbow:7}),e.at(11).wave(`ironclad`,t.n(13),0,{cols:8}).wave(`rustling`,t.n(22),0,{cols:9,back:3})}},powder:{from:3,lay(e,t){let n=t.side;e.at(0).keg(-1.4).keg(1.4).wave(`rustling`,t.n(40),0,{cols:9}),e.at(4).barrel(2.7*n,t.hp(22),{crossbow:7}),e.at(8).wave(`keg`,t.few(9),0,{form:`line`,gap:1.3}),e.at(11).crate(-2.7*n,t.hp(21),t.any([`frost`,`ricochet`,`fire`])),e.at(13).wave(`rustling`,t.n(34),0,{cols:10}).wave(`keg`,t.few(6),0,{form:`line`,gap:1.8,back:2})}},quills:{from:3,lay(e,t){let n=t.side;e.at(0).barrel(2.6*n,t.hp(20),{longbow:5}).barrel(-2.6*n,t.hp(20),{shield:4}),e.at(3).wave(`rustling`,t.n(30),0,{cols:9}).wave(`quiller`,t.few(8),0,{form:`line`,gap:1.4,back:4}),e.at(11).wave(`rustling`,t.n(30),n,{cols:8}).wave(`quiller`,t.few(8),0,{form:`line`,gap:1.4,back:4})}},choir:{from:4,lay(e,t){let n=t.side;e.at(0).cage(2.5*n,t.hp(25),{mender:3}).crate(-2.6*n,t.hp(22),`fire`),e.at(3).wave(`ironclad`,t.n(10),0,{cols:7}).wave(`chanter`,t.few(2),0,{form:`line`,gap:3,back:4}),e.at(10).gates({v:5,unit:`longbow`},{v:9}),e.at(12).wave(`rustling`,t.n(44),0,{cols:11}).wave(`chanter`,t.few(2),0,{form:`line`,gap:3,back:5})}},graves:{from:5,lay(e,t){let n=t.side;e.at(0).barrel(2.7*n,t.hp(25),{storm:3}).barrel(-2.7*n,t.hp(24),{crossbow:8}),e.at(2).wave(`caller`,t.few(2),0,{form:`line`,gap:4}).wave(`rustling`,t.n(30),0,{cols:9}),e.at(11).crate(2.7*n,t.hp(24),t.any(xn)),e.at(12).wave(`caller`,t.few(1),-2*n).wave(`rustling`,t.n(40),0,{cols:10})}},slag:{from:5,lay(e,t){let n=t.side;e.at(0).wave(`mortar`,t.few(2),0,{form:`line`,gap:4}).pick(3.1*n,`battery`),e.at(3).wave(`rustling`,t.n(40),0,{cols:10}),e.at(7).barrel(-2.7*n,t.hp(25),{longbow:6}).barrel(2.7*n,t.hp(25),{sapper:6}),e.at(12).wave(`ironclad`,t.n(12),0,{cols:8}).spikes(2.6*n,3.6,5,`embers`)}},sleepers:{from:6,lay(e,t){let n=t.side;e.at(0).wave(`hulk`,1,2.3*n,{asleep:!0}).wagon(2.2*n,t.hp(36),{crossbow:9,shield:3},{vy:-.15}).barrel(-2.7*n,t.hp(24),{crossbow:5}),e.at(5).wave(`rustling`,t.n(46),0,{cols:11}),e.at(11).wave(`hulk`,t.few(1),0,{form:`line`,gap:3.4}).wave(`hound`,t.n(12),0,{form:`edges`}),e.at(13).crate(-2.7*n,t.hp(27),t.any(bn))}},friends:{from:6,lay(e,t){let n=t.side;e.at(0).wagon(2.4*n,t.hp(21),{crossbow:12},{mimic:{type:`turncoat`,n:t.n(12)}}).wagon(-2.4*n,t.hp(28),{gonne:4,shield:2}),e.at(3).wave(`turncoat`,t.n(24),0,{cols:10}),e.at(9).gates({v:10},{v:3,unit:`storm`}),e.at(12).wave(`turncoat`,t.n(26),0,{cols:11})}},banners:{from:7,lay(e,t){let n=t.side;e.at(0).barrel(2.7*n,t.hp(27),{halberd:5}).crate(-2.7*n,t.hp(27),`volley`),e.at(3).wave(`rustling`,t.n(46),0,{cols:11}).wave(`herald`,t.few(1),0,{form:`line`,gap:4,back:4}),e.at(12).wave(`ironclad`,t.n(14),0,{cols:9}).wave(`herald`,t.few(1),0,{back:3})}}},wn=[[`gorr`,1.7],[`cart`,2.6],[`bulwark`,2.4],[`mother`,3],[`king`,3.3]];function Tn(e,t,n){let r=new yn(e,t),i=(1+.05*(e-1))*1.16**Math.max(0,e-6),a=Math.floor(e/6)-1,[o,s]=wn[Math.max(0,a)%wn.length],c={k:`watch`,t:0,n:e,foeHp:i,bossHp:s*1.7**a};if(e===1)return[c,...Sn(r)];if(e%6==0)return[c,...En(o,r)];let l=r.any(Object.keys(Cn).filter(t=>Cn[t].from<=e&&!n.includes(t)));return n.push(l),n.length>3&&n.shift(),[c,...Ct(t=>{t.flow=16+2*e,Cn[l].lay(t,r),t.at(19).wave(`rustling`,r.n(8),r.side,{cols:8})})]}function En(e,t){return Ct(n=>{n.flow=16+2*t.w,n.at(0).wave(`rustling`,t.n(30),0,{cols:11}),n.at(3).barrel(-2.7,t.hp(22),{crossbow:8}).crate(2.7,t.hp(22),`pierce`),n.at(8).clear(),n.at(8.5).stand(),n.at(9).wave(e,1,0),n.at(24).crate(3,t.hp(18),`heal`,{vy:2.4}),n.at(40).barrel(-3,t.hp(21),{crossbow:8},{vy:2.4}),n.at(41).clear(),n.at(41.5).march(),n.at(42).chest(0,t.hp(17),`volley`).wave(`rustling`,t.n(16),0,{cols:10})})}var er=[[`fields`,`dusk`],[`pass`,`night`],[`forest`,`fog`],[`forge`,`dusk`],[`siege`,`storm`],[`fields`,`night`],[`pass`,`dawn`],[`forest`,`dusk`],[`forge`,`night`],[`siege`,`dawn`]];function tr(e){let[t,n]=er[e%er.length];return{id:`watch`,name:`The Long Watch`,chapter:5,biome:t,...n?{mood:n}:{},start:{crossbow:10,shield:3,halberd:1},brief:`The King is down and the road is still there. Stand on it for as long as you can.`,lesson:`Nobody holds the Long Watch for ever. What you turned down early is what you will miss late.`,medals:[],events:[],after:[],map:[0,0]}}var nr=1e3,rr=1001,ir=1002,ar=1003,or=1004,sr=1005,cr=1006,lr=1007,ur=1008,dr=1009,fr=1010,pr=1011,mr=1012,hr=1013,gr=1014,_r=1015,vr=1016,yr=1017,br=1018,xr=1020,Sr=35902,Cr=35899,wr=1021,Tr=1022,Er=1023,ei=1026,ti=1027,ni=1028,ri=1029,ii=1030,ai=1031,oi=1033,si=33776,ci=33777,li=33778,ui=33779,di=35840,fi=35841,pi=35842,mi=35843,hi=36196,gi=37492,_i=37496,vi=37488,yi=37489,bi=37490,xi=37491,Si=37808,Ci=37809,wi=37810,Ti=37811,Ei=37812,ea=37813,ta=37814,na=37815,ra=37816,ia=37817,aa=37818,oa=37819,sa=37820,ca=37821,la=36492,ua=36494,da=36495,fa=36283,pa=36284,ma=36285,ha=36286,ga=2300,_a=2301,va=2302,ya=2303,ba=2400,xa=2401,Sa=2402,Ca=3200,wa=`srgb`,Ta=`srgb-linear`,Ea=`linear`,eo=`srgb`,to=7680,no=35044,ro=35048,io=2e3;function ao(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function oo(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function so(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function co(){let e=so(`canvas`);return e.style.display=`block`,e}var lo={};function uo(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function fo(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function po(...e){e=fo(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=fo(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mo(...e){let t=e.join(` `);t in lo||(lo[t]=!0,po(...e))}function ho(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var go={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_o=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},vo=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),yo=Math.PI/180,bo=180/Math.PI;function xo(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(vo[e&255]+vo[e>>8&255]+vo[e>>16&255]+vo[e>>24&255]+`-`+vo[t&255]+vo[t>>8&255]+`-`+vo[t>>16&15|64]+vo[t>>24&255]+`-`+vo[n&63|128]+vo[n>>8&255]+`-`+vo[n>>16&255]+vo[n>>24&255]+vo[r&255]+vo[r>>8&255]+vo[r>>16&255]+vo[r>>24&255]).toLowerCase()}function So(e,t,n){return Math.max(t,Math.min(n,e))}function Co(e,t){return(e%t+t)%t}function wo(e,t,n){return(1-n)*e+n*t}function To(e){return 2**Math.floor(Math.log2(e))}function Eo(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function es(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Eo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ts(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Eo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=So(this.x,e.x,t.x),this.y=So(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=So(this.x,e,t),this.y=So(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(So(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(So(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ns=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:po(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(So(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(is.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(is.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=So(this.x,e.x,t.x),this.y=So(this.y,e.y,t.y),this.z=So(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=So(this.x,e,t),this.y=So(this.y,e,t),this.z=So(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(So(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rs.copy(this).projectOnVector(e),this.sub(rs)}reflect(e){return this.sub(rs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(So(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rs=new G,is=new ns,as=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return mo(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(os.makeScale(e,t)),this}rotate(e){return mo(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(os.makeRotation(-e)),this}translate(e,t){return mo(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(os.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},os=new as,ss=new as().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cs=new as().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ls=function(){let e={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=us(e.r),e.g=us(e.g),e.b=us(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ds(e.r),e.g=ds(e.g),e.b=ds(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ea:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ta]:{primaries:t,whitePoint:r,transfer:Ea,toXYZ:ss,fromXYZ:cs,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wa},outputColorSpaceConfig:{drawingBufferColorSpace:wa}},[wa]:{primaries:t,whitePoint:r,transfer:eo,toXYZ:ss,fromXYZ:cs,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wa}}}),e}();function us(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ds(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var fs,ps=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=so(`canvas`)),fs.width=e.width,fs.height=e.height;let t=fs.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=so(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=us(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(us(t[e]/255)*255):t[e]=us(t[e]);return{data:t,width:e.width,height:e.height}}return po(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ms=0,hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ms++}),this.uuid=xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(gs(r[t].image)):e.push(gs(r[t]))}else e=gs(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function gs(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ps.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(po(`Texture: Unable to serialize Texture.`),{})}var _s=0,vs=new G,ys=class e extends _o{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=rr,i=rr,a=cr,o=ur,s=Er,c=dr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_s++}),this.uuid=xo(),this.name=``,this.source=new hs(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new as,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vs).x}get height(){return this.source.getSize(vs).y}get depth(){return this.source.getSize(vs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){po(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?po(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x-=Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y-=Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ys.DEFAULT_IMAGE=null,ys.DEFAULT_MAPPING=300,ys.DEFAULT_ANISOTROPY=1;var bs=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=So(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=So(this.x,e.x,t.x),this.y=So(this.y,e.y,t.y),this.z=So(this.z,e.z,t.z),this.w=So(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=So(this.x,e,t),this.y=So(this.y,e,t),this.z=So(this.z,e,t),this.w=So(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(So(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xs=class extends _o{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bs(0,0,e,t),this.scissorTest=!1,this.viewport=new bs(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ys({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ss=class extends xs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cs=class extends ys{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ar,this.minFilter=ar,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ws=class extends ys{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ar,this.minFilter=ar,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ts=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Es.setFromMatrixColumn(e,0).length(),i=1/Es.setFromMatrixColumn(e,1).length(),a=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tc,e,nc)}lookAt(e,t,n){let r=this.elements;return ac.subVectors(e,t),ac.lengthSq()===0&&(ac.z=1),ac.normalize(),rc.crossVectors(n,ac),rc.lengthSq()===0&&(Math.abs(n.z)===1?ac.x+=1e-4:ac.z+=1e-4,ac.normalize(),rc.crossVectors(n,ac)),rc.normalize(),ic.crossVectors(ac,rc),r[0]=rc.x,r[4]=ic.x,r[8]=ac.x,r[1]=rc.y,r[5]=ic.y,r[9]=ac.y,r[2]=rc.z,r[6]=ic.z,r[10]=ac.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Es.set(r[0],r[1],r[2]).length(),o=Es.set(r[4],r[5],r[6]).length(),s=Es.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ec.copy(this);let c=1/a,l=1/o,u=1/s;return ec.elements[0]*=c,ec.elements[1]*=c,ec.elements[2]*=c,ec.elements[4]*=l,ec.elements[5]*=l,ec.elements[6]*=l,ec.elements[8]*=u,ec.elements[9]*=u,ec.elements[10]*=u,t.setFromRotationMatrix(ec),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=io,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=io,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Es=new G,ec=new Ts,tc=new G(0,0,0),nc=new G(1,1,1),rc=new G,ic=new G,ac=new G,oc=new Ts,sc=new ns,cc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(So(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-So(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(So(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-So(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(So(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-So(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:po(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sc.setFromEuler(this),this.setFromQuaternion(sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cc.DEFAULT_ORDER=`XYZ`;var lc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},uc=0,dc=new G,fc=new ns,pc=new Ts,mc=new G,hc=new G,gc=new G,_c=new ns,vc=new G(1,0,0),yc=new G(0,1,0),bc=new G(0,0,1),xc={type:`added`},Sc={type:`removed`},Cc={type:`childadded`,child:null},wc={type:`childremoved`,child:null},Tc=!0,Ec=!0,el=class e extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uc++}),this.uuid=xo(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new cc,r=new ns,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ts},normalMatrix:{value:new as}}),this.matrix=new Ts,this.matrixWorld=new Ts,this.matrixAutoUpdate=Tc,this.matrixWorldAutoUpdate=Ec,this.matrixWorldNeedsUpdate=!1,this.layers=new lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fc.setFromAxisAngle(e,t),this.quaternion.multiply(fc),this}rotateOnWorldAxis(e,t){return fc.setFromAxisAngle(e,t),this.quaternion.premultiply(fc),this}rotateX(e){return this.rotateOnAxis(vc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(bc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mc.copy(e):mc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pc.lookAt(hc,mc,this.up):pc.lookAt(mc,hc,this.up),this.quaternion.setFromRotationMatrix(pc),r&&(pc.extractRotation(r.matrixWorld),fc.setFromRotationMatrix(pc),this.quaternion.premultiply(fc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xc),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sc),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pc.multiply(e.parent.matrixWorld)),e.applyMatrix4(pc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xc),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hc,e,gc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hc,_c,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mo(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Tc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mo(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Tc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mo(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mo(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ec=e}};el.DEFAULT_UP=new G(0,1,0);var tl=class extends el{constructor(){super(),this.isGroup=!0,this.type=`Group`}},nl={type:`move`},rl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tl;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},il={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},al={h:0,s:0,l:0},ol={h:0,s:0,l:0};function sl(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var cl=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ls.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ls.workingColorSpace){return this.r=e,this.g=t,this.b=n,ls.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ls.workingColorSpace){if(e=Co(e,1),t=So(t,0,1),n=So(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=sl(i,r,e+1/3),this.g=sl(i,r,e),this.b=sl(i,r,e-1/3)}return ls.colorSpaceToWorking(this,r),this}setStyle(e,t=wa){function n(t){t!==void 0&&parseFloat(t)<1&&po(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:po(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);po(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wa){let n=il[e.toLowerCase()];return n===void 0?po(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wa){return ls.workingToColorSpace(ll.copy(this),e),Math.round(So(ll.r*255,0,255))*65536+Math.round(So(ll.g*255,0,255))*256+Math.round(So(ll.b*255,0,255))}getHexString(e=wa){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ls.workingColorSpace){ls.workingToColorSpace(ll.copy(this),t);let n=ll.r,r=ll.g,i=ll.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ls.workingColorSpace){return ls.workingToColorSpace(ll.copy(this),t),e.r=ll.r,e.g=ll.g,e.b=ll.b,e}getStyle(e=wa){ls.workingToColorSpace(ll.copy(this),e);let t=ll.r,n=ll.g,r=ll.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(al),this.setHSL(al.h+e,al.s+t,al.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(al),e.getHSL(ol),al.s===0&&(al.h=ol.h),ol.s===0&&(ol.h=al.h);let n=wo(al.h,ol.h,t),r=wo(al.s,ol.s,t),i=wo(al.l,ol.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ll=new cl;cl.NAMES=il;var ul=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new cl(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dl=class extends el{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cc,this.environmentIntensity=1,this.environmentRotation=new cc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fl=new G,pl=new G,ml=new G,hl=new G,gl=new G,_l=new G,vl=new G,yl=new G,bl=new G,xl=new G,Sl=new bs,Cl=new bs,wl=new bs,Tl=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fl.subVectors(e,t),r.cross(fl);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fl.subVectors(r,t),pl.subVectors(n,t),ml.subVectors(e,t);let a=fl.dot(fl),o=fl.dot(pl),s=fl.dot(ml),c=pl.dot(pl),l=pl.dot(ml),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hl)!==null&&hl.x>=0&&hl.y>=0&&hl.x+hl.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,hl)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,hl.x),s.addScaledVector(a,hl.y),s.addScaledVector(o,hl.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Sl.setScalar(0),Cl.setScalar(0),wl.setScalar(0),Sl.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),wl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sl,i.x),a.addScaledVector(Cl,i.y),a.addScaledVector(wl,i.z),a}static isFrontFacing(e,t,n,r){return fl.subVectors(n,t),pl.subVectors(e,t),fl.cross(pl).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fl.subVectors(this.c,this.b),pl.subVectors(this.a,this.b),fl.cross(pl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;gl.subVectors(r,n),_l.subVectors(i,n),yl.subVectors(e,n);let s=gl.dot(yl),c=_l.dot(yl);if(s<=0&&c<=0)return t.copy(n);bl.subVectors(e,r);let l=gl.dot(bl),u=_l.dot(bl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(gl,a);xl.subVectors(e,i);let f=gl.dot(xl),p=_l.dot(xl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_l,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return vl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(vl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(gl,a).addScaledVector(_l,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},El=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tu.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tu.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tu):tu.fromBufferAttribute(r,t),tu.applyMatrix4(e.matrixWorld),this.expandByPoint(tu);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nu.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nu.copy(e.boundingBox)),nu.applyMatrix4(e.matrixWorld),this.union(nu)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,tu),tu.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lu),uu.subVectors(this.max,lu),ru.subVectors(e.a,lu),iu.subVectors(e.b,lu),au.subVectors(e.c,lu),!mu(pu,ru,iu,au,uu)))return!1;ou.subVectors(iu,ru),su.subVectors(au,iu),cu.subVectors(ru,au);let t=[0,-ou.z,ou.y,0,-su.z,su.y,0,-cu.z,cu.y,ou.z,0,-ou.x,su.z,0,-su.x,cu.z,0,-cu.x,-ou.y,ou.x,0,-su.y,su.x,0,-cu.y,cu.x,0];return mu(t,ru,iu,au,uu)?(du.crossVectors(ou,su),t=[du.x,du.y,du.z],mu(t,ru,iu,au,uu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tu).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tu).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(eu[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),eu[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),eu[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),eu[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),eu[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),eu[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),eu[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),eu[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(eu)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},eu=[new G,new G,new G,new G,new G,new G,new G,new G],tu=new G,nu=new El,ru=new G,iu=new G,au=new G,ou=new G,su=new G,cu=new G,lu=new G,uu=new G,du=new G,fu=new G,pu=[1,0,0,0,1,0,0,0,1];function mu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fu.fromArray(e,a);let o=i.x*Math.abs(fu.x)+i.y*Math.abs(fu.y)+i.z*Math.abs(fu.z),s=t.dot(fu),c=n.dot(fu),l=r.dot(fu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hu=new G,gu=new W,_u=0,vu=class extends _o{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_u++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=no,this.updateRanges=[],this.gpuType=_r,this.version=0,this._normalizationScale=e===void 0?void 0:Eo(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gu.fromBufferAttribute(this,t),gu.applyMatrix3(e),this.setXY(t,gu.x,gu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hu.fromBufferAttribute(this,t),hu.applyMatrix3(e),this.setXYZ(t,hu.x,hu.y,hu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hu.fromBufferAttribute(this,t),hu.applyMatrix4(e),this.setXYZ(t,hu.x,hu.y,hu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hu.fromBufferAttribute(this,t),hu.applyNormalMatrix(e),this.setXYZ(t,hu.x,hu.y,hu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hu.fromBufferAttribute(this,t),hu.transformDirection(e),this.setXYZ(t,hu.x,hu.y,hu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?es(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ts(e,this.array):Math.round(e*t)}},yu=class extends vu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bu=class extends vu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xu=class extends vu{constructor(e,t,n){super(new Float32Array(e),t,n)}},Su=new El,Cu=new G,wu=new G,Tu=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Su.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cu.subVectors(e,this.center);let t=Cu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cu.copy(e.center).add(wu)),this.expandByPoint(Cu.copy(e.center).sub(wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Eu=0,ed=new Ts,td=new el,nd=new G,rd=new El,id=new El,ad=new G,od=new G,sd=new G,cd=class e extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=xo(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ao(e)?bu:yu)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new as().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ed.makeRotationFromQuaternion(e),this.applyMatrix4(ed),this}rotateX(e){return ed.makeRotationX(e),this.applyMatrix4(ed),this}rotateY(e){return ed.makeRotationY(e),this.applyMatrix4(ed),this}rotateZ(e){return ed.makeRotationZ(e),this.applyMatrix4(ed),this}translate(e,t,n){return ed.makeTranslation(e,t,n),this.applyMatrix4(ed),this}scale(e,t,n){return ed.makeScale(e,t,n),this.applyMatrix4(ed),this}lookAt(e){return td.lookAt(e),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nd).negate(),this.translate(nd.x,nd.y,nd.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&po(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new El);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];rd.setFromBufferAttribute(n),this.morphTargetsRelative?(od.addVectors(this.boundingBox.min,rd.min),sd.addVectors(this.boundingBox.max,rd.max),this.boundingBox.expandByPoint(od),this.boundingBox.expandByPoint(sd)):(this.boundingBox.expandByPoint(rd.min),this.boundingBox.expandByPoint(rd.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(rd.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];id.setFromBufferAttribute(n),this.morphTargetsRelative?(od.addVectors(rd.min,id.min),sd.addVectors(rd.max,id.max),rd.expandByPoint(od),rd.expandByPoint(sd)):(rd.expandByPoint(id.min),rd.expandByPoint(id.max))}rd.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ad.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ad));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ad.fromBufferAttribute(a,t),o&&(nd.fromBufferAttribute(e,t),ad.add(nd)),r=Math.max(r,n.distanceToSquared(ad))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vu(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ad.fromBufferAttribute(e,t),ad.normalize(),e.setXYZ(t,ad.x,ad.y,ad.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vu(a,r,i)}if(this.index===null)return po(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ld=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=no,this.updateRanges=[],this.version=0,this.uuid=xo()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ud(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=xo()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var dd=new G,fd=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Eo(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dd.fromBufferAttribute(this,t),dd.applyMatrix4(e),this.setXYZ(t,dd.x,dd.y,dd.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dd.fromBufferAttribute(this,t),dd.applyNormalMatrix(e),this.setXYZ(t,dd.x,dd.y,dd.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dd.fromBufferAttribute(this,t),dd.transformDirection(e),this.setXYZ(t,dd.x,dd.y,dd.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){uo(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new vu(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){uo(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?es(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ts(e,this.data.array):Math.round(e*t)}},pd=new G,md=new G,hd=new as,gd=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=pd.subVectors(n,t).cross(md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(pd),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hd.getNormalMatrix(e),r=this.coplanarPoint(pd).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_d=0,vd=class extends _o{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=xo(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new cl(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){po(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?po(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new cl().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new gd().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},yd=new G,bd=new G,xd=new G,Sd=new G,Cd=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yd.copy(this.origin).addScaledVector(this.direction,t),yd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bd.copy(e).add(t).multiplyScalar(.5),xd.copy(t).sub(e).normalize(),Sd.copy(this.origin).sub(bd);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xd),o=Sd.dot(this.direction),s=-Sd.dot(xd),c=Sd.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bd).addScaledVector(xd,d),f}intersectSphere(e,t){if(e.radius<0)return null;yd.subVectors(e.center,this.origin);let n=yd.dot(this.direction),r=yd.dot(yd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,yd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,I=T-N*D,te=E-P*D,ne=O-N*A,re=k-P*A,ie=j-N*M,L=ee-P*M,R=ie*re-L*ne,z=I*L-te*ie,ae=ne*te-re*I;if(r){if(R<0||z<0||ae<0)return null}else if((R<0||z<0||ae<0)&&(R>0||z>0||ae>0))return null;let oe=R+z+ae;if(oe===0)return null;let se=F*(R*D+z*A+ae*M);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wd=class extends vd{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new cl(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Td=new Ts,Ed=new Cd,ef=new Tu,tf=new G,nf=new G,rf=new G,af=new G,of=new G,sf=new G,cf=new G,lf=new W,uf=new W,df=new W,ff=new bs,pf=new bs,mf=new G,hf=new G,gf=class extends el{constructor(e=new cd,t=new wd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pf.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ff.fromBufferAttribute(a[e],t),o?pf.addScaledVector(ff,r):pf.addScaledVector(ff.sub(n),r))}n.add(pf)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ef.copy(n.boundingSphere),ef.applyMatrix4(i),Ed.copy(e.ray).recast(e.near),ef.containsPoint(Ed.origin)===!1&&(Ed.intersectSphere(ef,tf)===null||Ed.origin.distanceToSquared(tf)>(e.far-e.near)**2)||(Td.copy(i).invert(),Ed.copy(e.ray).applyMatrix4(Td),(n.boundingBox===null||Ed.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ed)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _f(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hf.copy(s),hf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hf);return c<n.near||c>n.far?null:{distance:c,point:hf.clone(),object:e}}function vf(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,nf),e.getVertexAttribute(`position`,c,rf),e.getVertexAttribute(`position`,l,af);let u=_f(e,t,n,r,nf,rf,af,mf);if(u){let t=new G;Tl.getBarycoord(mf,nf,rf,af,t),i&&(e.getVertexAttribute(`uv`,s,lf),e.getVertexAttribute(`uv`,c,uf),e.getVertexAttribute(`uv`,l,df),u.uv=new W().addScaledVector(lf,t.x).addScaledVector(uf,t.y).addScaledVector(df,t.z)),a&&(e.getVertexAttribute(`uv1`,s,lf),e.getVertexAttribute(`uv1`,c,uf),e.getVertexAttribute(`uv1`,l,df),u.uv1=new W().addScaledVector(lf,t.x).addScaledVector(uf,t.y).addScaledVector(df,t.z)),o&&(e.getVertexAttribute(`normal`,s,of),e.getVertexAttribute(`normal`,c,sf),e.getVertexAttribute(`normal`,l,cf),u.normal=new G().addScaledVector(of,t.x).addScaledVector(sf,t.y).addScaledVector(cf,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};Tl.getNormal(nf,rf,af,n.normal),u.face=n,u.barycoord=t}return u}var yf=class extends ys{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ar,l=ar,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bf=class extends vu{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xf=new Ts,Sf=new Ts,Cf=[],wf=new El,Tf=new Ts,Ef=new gf,ep=new Tu,tp=class extends gf{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Tf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new El),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xf),wf.copy(e.boundingBox).applyMatrix4(xf),this.boundingBox.union(wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xf),ep.copy(e.boundingSphere).applyMatrix4(xf),this.boundingSphere.union(ep)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ef.geometry=this.geometry,Ef.material=this.material,Ef.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ep.copy(this.boundingSphere),ep.applyMatrix4(n),e.ray.intersectsSphere(ep)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xf),Sf.multiplyMatrices(n,xf),Ef.matrixWorld=Sf,Ef.raycast(e,Cf);for(let e=0,n=Cf.length;e<n;e++){let n=Cf[e];n.instanceId=i,n.object=this,t.push(n)}Cf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yf(new Float32Array(r*this.count),r,this.count,ni,_r));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},np=new Tu,rp=new W(.5,.5),ip=new G,ap=class{constructor(e=new gd,t=new gd,n=new gd,r=new gd,i=new gd,a=new gd){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=io,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),np.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),np.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(np)}intersectsSprite(e){return np.center.set(0,0,0),np.radius=.7071067811865476+rp.distanceTo(e.center),np.applyMatrix4(e.matrixWorld),this.intersectsSphere(np)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ip.x=r.normal.x>0?e.max.x:e.min.x,ip.y=r.normal.y>0?e.max.y:e.min.y,ip.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ip)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},op=new Ts,sp=class e{constructor(){this.coordinateSystem=io,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ap),n[e].setFromProjectionMatrix(op,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ap),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cp=class extends vd{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new cl(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lp=new Ts,up=new Cd,dp=new Tu,fp=new G,pp=class extends el{constructor(e=new cd,t=new cp){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dp.copy(n.boundingSphere),dp.applyMatrix4(r),dp.radius+=i,e.ray.intersectsSphere(dp)===!1)return;lp.copy(r).invert(),up.copy(e.ray).applyMatrix4(lp);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);fp.fromBufferAttribute(l,n),mp(fp,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)fp.fromBufferAttribute(l,a),mp(fp,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function mp(e,t,n,r,i,a,o){let s=up.distanceSqToPoint(e);if(s<n){let n=new G;up.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hp=class extends ys{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gp=class extends ys{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_p=class extends ys{constructor(e,t,n=gr,r,i,a,o=ar,s=ar,c,l=ei,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vp=class extends _p{constructor(e,t=gr,n=301,r,i,a=ar,o=ar,s,c=ei){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yp=class extends ys{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bp=class e extends cd{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xu(c,3)),this.setAttribute(`normal`,new xu(l,3)),this.setAttribute(`uv`,new xu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xp=class e extends cd{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new xu(u,3)),this.setAttribute(`normal`,new xu(d,3)),this.setAttribute(`uv`,new xu(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sp=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){po(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new W:new G);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new Ts;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(So(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(So(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cp=class extends Sp{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wp=class extends Cp{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Tp(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ep=new G,em=new G,tm=new Tp,nm=new Tp,rm=new Tp,im=class extends Sp{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(em.subVectors(r[0],r[1]).add(r[0]),c=em);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ep.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ep),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),tm.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),nm.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),rm.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(tm.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),nm.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),rm.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(tm.calc(s),nm.calc(s),rm.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function am(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function om(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function sm(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var cm=class extends Sp{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(sm(e,r.x,i.x,a.x,o.x),sm(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lm=class extends Sp{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(sm(e,r.x,i.x,a.x,o.x),sm(e,r.y,i.y,a.y,o.y),sm(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},um=class extends Sp{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dm=class extends Sp{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fm=class extends Sp{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(om(e,r.x,i.x,a.x),om(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pm=class extends Sp{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(om(e,r.x,i.x,a.x),om(e,r.y,i.y,a.y),om(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mm=class extends Sp{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(am(o,s.x,c.x,l.x,u.x),am(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},hm=Object.freeze({__proto__:null,ArcCurve:wp,CatmullRomCurve3:im,CubicBezierCurve:cm,CubicBezierCurve3:lm,EllipseCurve:Cp,LineCurve:um,LineCurve3:dm,QuadraticBezierCurve:fm,QuadraticBezierCurve3:pm,SplineCurve:mm}),gm=class extends Sp{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new hm[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new hm[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},_m=class extends gm{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new um(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new fm(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new cm(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new mm([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Cp(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vm=class extends _m{constructor(e){super(e),this.uuid=xo(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new _m().fromJSON(n))}return this}};function ym(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=bm(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=eh(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Sm(a,o,n,s,c,l,0),o}function bm(e,t,n,r,i){let a;if(i===wh(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=xh(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=xh(i/r|0,e[i],e[i+1],a);return a&&ph(a,a.next)&&(Sh(a),a=a.next),a}function xm(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ph(n,n.next)||fh(n.prev,n,n.next)===0)){if(Sh(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Sm(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ah(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?wm(e,r,i,a):Cm(e))t.push(c.i,e.i,l.i),Sh(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Tm(xm(e),t),Sm(e,t,n,r,i,a,2)):o===2&&Em(e,t,n,r,i,a):Sm(xm(e),t,n,r,i,a,1);break}}}function Cm(e){let t=e.prev,n=e,r=e.next;if(fh(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&uh(i,s,a,c,o,l,m.x,m.y)&&fh(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function wm(e,t,n,r){let i=e.prev,a=e,o=e.next;if(fh(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=sh(p,m,t,n,r),v=sh(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&uh(s,u,c,d,l,f,y.x,y.y)&&fh(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&uh(s,u,c,d,l,f,b.x,b.y)&&fh(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&uh(s,u,c,d,l,f,y.x,y.y)&&fh(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&uh(s,u,c,d,l,f,b.x,b.y)&&fh(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Tm(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ph(r,i)&&mh(r,n,n.next,i)&&vh(r,i)&&vh(i,r)&&(t.push(r.i,n.i,i.i),Sh(n),Sh(n.next),n=e=i),n=n.next}while(n!==e);return xm(n)}function Em(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&dh(o,e)){let s=bh(o,e);o=xm(o,o.next),s=xm(s,s.next),Sm(o,t,n,r,i,a,0),Sm(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function eh(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=bm(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ch(o))}i.sort(th);for(let e=0;e<i.length;e++)n=nh(i[e],n);return n}function th(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function nh(e,t){let n=rh(e,t);if(!n)return t;let r=bh(n,e);return xm(r,r.next),xm(n,n.next)}function rh(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ph(e,n))return n;do{if(ph(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&lh(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);vh(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ih(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ih(e,t){return fh(e.prev,e,t.prev)<0&&fh(t.next,e,e.next)<0}function ah(e,t,n,r){let i=e;do i.z===0&&(i.z=sh(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,oh(i)}function oh(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function sh(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ch(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function lh(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function uh(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&lh(e,t,n,r,i,a,o,s)}function dh(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!_h(e,t)&&(vh(e,t)&&vh(t,e)&&yh(e,t)&&(fh(e.prev,e,t.prev)||fh(e,t.prev,t))||ph(e,t)&&fh(e.prev,e,e.next)>0&&fh(t.prev,t,t.next)>0)}function fh(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ph(e,t){return e.x===t.x&&e.y===t.y}function mh(e,t,n,r){let i=gh(fh(e,t,n)),a=gh(fh(e,t,r)),o=gh(fh(n,r,e)),s=gh(fh(n,r,t));return!!(i!==a&&o!==s||i===0&&hh(e,n,t)||a===0&&hh(e,r,t)||o===0&&hh(n,e,r)||s===0&&hh(n,t,r))}function hh(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function gh(e){return e>0?1:e<0?-1:0}function _h(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&mh(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function vh(e,t){return fh(e.prev,e,e.next)<0?fh(e,t,e.next)>=0&&fh(e,e.prev,t)>=0:fh(e,t,e.prev)<0||fh(e,e.next,t)<0}function yh(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function bh(e,t){let n=Ch(e.i,e.x,e.y),r=Ch(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function xh(e,t,n,r){let i=Ch(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Sh(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ch(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wh(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Th=class{static triangulate(e,t,n=2){return ym(e,t,n)}},Eh=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];eg(e),tg(n,e);let a=e.length;t.forEach(eg);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,tg(n,t[e]);let o=Th.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function eg(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function tg(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ng=class e extends cd{constructor(e=new vm([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new xu(r,3)),this.setAttribute(`uv`,new xu(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?rg:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Eh.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Eh.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let P;if(p===0)P=Eh.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=Eh.triangulateShape(e,t)}let F=P.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];re(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];re(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);R(o[0]),R(o[1]),R(o[2])}function ie(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);R(s[0]),R(s[1]),R(s[3]),R(s[1]),R(s[2]),R(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function R(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ig(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new hm[i.type]().fromJSON(i)),new e(r,t.options)}},rg={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}};function ig(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ag=class e extends cd{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=So(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new xu(a,3)),this.setAttribute(`uv`,new xu(o,2)),this.setAttribute(`normal`,new xu(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},og=class e extends cd{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xu(p,3)),this.setAttribute(`normal`,new xu(m,3)),this.setAttribute(`uv`,new xu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},sg=class e extends cd{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new xu(p,3)),this.setAttribute(`normal`,new xu(m,3)),this.setAttribute(`uv`,new xu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function cg(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ug(i))i.isRenderTargetTexture?(po(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ug(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function lg(e){let t={};for(let n=0;n<e.length;n++){let r=cg(e[n]);for(let e in r)t[e]=r[e]}return t}function ug(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dg(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ls.workingColorSpace}var pg={clone:cg,merge:lg},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gg=class extends vd{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cg(e.uniforms),this.uniformsGroups=dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new cl().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new bs().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new as().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ts().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_g=class extends gg{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vg=class extends vd{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new cl(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new cl(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cc,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yg=class extends vd{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ca,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bg=class extends vd{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xg(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Sg(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Cg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},wg=class extends Cg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ba,endingEnd:ba}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case xa:i=e,o=2*t-n;break;case Sa:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case xa:a=e,s=2*n-t;break;case Sa:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Tg=class extends Cg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Eg=class extends Cg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},e_=class extends Cg{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=r_(n,t,g,y,r);i[p]=t_(x,o,_,b,m)}return i}};function t_(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function n_(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function r_(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=t_(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=n_(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var i_=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xg(t,this.TimeBufferType),this.values=xg(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xg(e.times,Array),values:xg(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Sg(e.settings)&&(n.settings={inTangents:xg(e.settings.inTangents,Array),outTangents:xg(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new e_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ga:t=this.InterpolantFactoryMethodDiscrete;break;case _a:t=this.InterpolantFactoryMethodLinear;break;case va:t=this.InterpolantFactoryMethodSmooth;break;case ya:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return po(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Sg(this.settings)&&(a_(this.settings.inTangents,e),a_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Sg(this.settings)&&(o_(this.settings.inTangents,e),o_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&oo(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===va,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Sg(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function a_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function o_(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}i_.prototype.ValueTypeName=``,i_.prototype.TimeBufferType=Float32Array,i_.prototype.ValueBufferType=Float32Array,i_.prototype.DefaultInterpolation=_a;var s_=class extends i_{constructor(e,t,n){super(e,t,n)}};s_.prototype.ValueTypeName=`bool`,s_.prototype.ValueBufferType=Array,s_.prototype.DefaultInterpolation=ga,s_.prototype.InterpolantFactoryMethodLinear=void 0,s_.prototype.InterpolantFactoryMethodSmooth=void 0;var c_=class extends i_{constructor(e,t,n,r){super(e,t,n,r)}};c_.prototype.ValueTypeName=`color`;var l_=class extends i_{constructor(e,t,n,r){super(e,t,n,r)}};l_.prototype.ValueTypeName=`number`;var u_=class extends Cg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ns.slerpFlat(i,0,a,c-o,a,c,s);return i}},d_=class extends i_{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new u_(this.times,this.values,this.getValueSize(),e)}};d_.prototype.ValueTypeName=`quaternion`,d_.prototype.InterpolantFactoryMethodSmooth=void 0;var f_=class extends i_{constructor(e,t,n){super(e,t,n)}};f_.prototype.ValueTypeName=`string`,f_.prototype.ValueBufferType=Array,f_.prototype.DefaultInterpolation=ga,f_.prototype.InterpolantFactoryMethodLinear=void 0,f_.prototype.InterpolantFactoryMethodSmooth=void 0;var p_=class extends i_{constructor(e,t,n,r){super(e,t,n,r)}};p_.prototype.ValueTypeName=`vector`;var m_=class extends el{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new cl(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},h_=class extends m_{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(el.DEFAULT_UP),this.updateMatrix(),this.groundColor=new cl(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},g_=new Ts,__=new G,v_=new G,y_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=dr,this.map=null,this.mapPass=null,this.matrix=new Ts,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ap,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new bs(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;__.setFromMatrixPosition(e.matrixWorld),t.position.copy(__),v_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(v_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){g_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(g_,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(g_)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},b_=new G,x_=new ns,S_=new G,C_=class extends el{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ts,this.projectionMatrix=new Ts,this.projectionMatrixInverse=new Ts,this.coordinateSystem=io,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(b_,x_,S_),S_.x===1&&S_.y===1&&S_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(b_,x_,S_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(b_,x_,S_),S_.x===1&&S_.y===1&&S_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(b_,x_,S_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},w_=new G,T_=new W,E_=new W,e1=class extends C_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){w_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(w_.x,w_.y).multiplyScalar(-e/w_.z),w_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(w_.x,w_.y).multiplyScalar(-e/w_.z)}getViewSize(e,t){return this.getViewBounds(e,T_,E_),t.subVectors(E_,T_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},t1=class extends C_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},n1=class extends y_{constructor(){super(new t1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},r1=class extends m_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(el.DEFAULT_UP),this.updateMatrix(),this.target=new el,this.shadow=new n1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},i1=class extends cd{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},a1=class extends ld{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},o1=-90,s1=1,c1=class extends el{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new e1(o1,s1,e,t);r.layers=this.layers,this.add(r);let i=new e1(o1,s1,e,t);i.layers=this.layers,this.add(i);let a=new e1(o1,s1,e,t);a.layers=this.layers,this.add(a);let o=new e1(o1,s1,e,t);o.layers=this.layers,this.add(o);let s=new e1(o1,s1,e,t);s.layers=this.layers,this.add(s);let c=new e1(o1,s1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},l1=class extends e1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},u1=RegExp(`[\\[\\]\\.:\\/]`,`g`),d1=`[^\\[\\]\\.:\\/]`,f1=`((?:WC+[\\/:])*)`.replace(`WC`,d1),p1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,d1),m1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,d1),h1=RegExp(`^`+f1+`([^\\[\\]:\\/]+)?`+p1+m1+`$`),g1=[`material`,`materials`,`bones`,`map`],_1=[`__proto__`,`constructor`,`prototype`],v1=class{constructor(e,t,n){let r=n||y1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},y1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(u1,``)}static parseTrackName(e){let t=h1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);g1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){po(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_1.includes(r)||_1.includes(n.objectIndex)||_1.includes(i)||_1.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};y1.Composite=v1,y1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},y1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},y1.prototype.GetterByBindingType=[y1.prototype._getValue_direct,y1.prototype._getValue_array,y1.prototype._getValue_arrayElement,y1.prototype._getValue_toArray],y1.prototype.SetterByBindingTypeAndVersioning=[[y1.prototype._setValue_direct,y1.prototype._setValue_direct_setNeedsUpdate,y1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[y1.prototype._setValue_array,y1.prototype._setValue_array_setNeedsUpdate,y1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[y1.prototype._setValue_arrayElement,y1.prototype._setValue_arrayElement_setNeedsUpdate,y1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[y1.prototype._setValue_fromArray,y1.prototype._setValue_fromArray_setNeedsUpdate,y1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function b1(e,t,n,r){let i=x1(r);switch(n){case wr:return e*t;case ni:case ri:return e*t/i.components*i.byteLength;case ii:case ai:return e*t*2/i.components*i.byteLength;case Tr:return e*t*3/i.components*i.byteLength;case Er:case oi:return e*t*4/i.components*i.byteLength;case si:case ci:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case li:case ui:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fi:case mi:return Math.max(e,16)*Math.max(t,8)/4;case di:case pi:return Math.max(e,8)*Math.max(t,8)/2;case hi:case gi:case vi:case yi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _i:case bi:case xi:case Si:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ci:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case wi:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ti:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ei:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ea:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ta:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case na:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ra:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ia:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case aa:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case oa:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case sa:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ca:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case la:case ua:case da:return Math.ceil(e/4)*Math.ceil(t/4)*16;case fa:case pa:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ma:case ha:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function x1(e){switch(e){case dr:case fr:return{byteLength:1,components:1};case mr:case pr:case vr:return{byteLength:2,components:1};case yr:case br:return{byteLength:2,components:4};case gr:case hr:case _r:return{byteLength:4,components:1};case Sr:case Cr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?po(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function S1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function C1(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var w1={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},T1=class extends Ss{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new bp(5,5,5),i=new gg({name:`CubemapFromEquirect`,uniforms:cg(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gf(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=cr),new c1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},E1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new c1(1,10,null),this._boxMesh=new gf(new bp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=r0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=n0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function e0(e,t,n){return new T1(e,{minFilter:ur,generateMipmaps:t,type:vr,colorSpace:Ta,depthBuffer:n})}function t0(e,t,n){return new gg({name:e,uniforms:t,vertexShader:w1.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function n0(e){return t0(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function r0(e){return t0(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i0=256,a0=256,o0=512,s0=class{constructor(e){this._cubeMapGenerator=new E1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(To(6/i),16),i0),o=Math.min(2*a,a0),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=e0(a,!1,!1),n.texture.minFilter=cr);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(To(n),a0),o0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=e0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function c0(){return t0(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var K={common:{diffuse:{value:new cl(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new as},alphaMap:{value:null},alphaMapTransform:{value:new as},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new as}},envmap:{envMap:{value:null},envMapRotation:{value:new as},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new as}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new as}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new as},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new as},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new as},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new as}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new as}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new as}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new cl(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new cl(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new as},alphaTest:{value:0},uvTransform:{value:new as}},sprite:{diffuse:{value:new cl(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new as},alphaMap:{value:null},alphaMapTransform:{value:new as},alphaTest:{value:0}}},l0={basic:{uniforms:lg([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:w1.meshbasic_vert,fragmentShader:w1.meshbasic_frag},lambert:{uniforms:lg([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new cl(0)},envMapIntensity:{value:1}}]),vertexShader:w1.meshlambert_vert,fragmentShader:w1.meshlambert_frag},phong:{uniforms:lg([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new cl(0)},specular:{value:new cl(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:w1.meshphong_vert,fragmentShader:w1.meshphong_frag},standard:{uniforms:lg([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new cl(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:w1.meshphysical_vert,fragmentShader:w1.meshphysical_frag},toon:{uniforms:lg([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new cl(0)}}]),vertexShader:w1.meshtoon_vert,fragmentShader:w1.meshtoon_frag},matcap:{uniforms:lg([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:w1.meshmatcap_vert,fragmentShader:w1.meshmatcap_frag},points:{uniforms:lg([K.points,K.fog]),vertexShader:w1.points_vert,fragmentShader:w1.points_frag},dashed:{uniforms:lg([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:w1.linedashed_vert,fragmentShader:w1.linedashed_frag},depth:{uniforms:lg([K.common,K.displacementmap]),vertexShader:w1.depth_vert,fragmentShader:w1.depth_frag},normal:{uniforms:lg([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:w1.meshnormal_vert,fragmentShader:w1.meshnormal_frag},sprite:{uniforms:lg([K.sprite,K.fog]),vertexShader:w1.sprite_vert,fragmentShader:w1.sprite_frag},background:{uniforms:{uvTransform:{value:new as},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:w1.background_vert,fragmentShader:w1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new as}},vertexShader:w1.backgroundCube_vert,fragmentShader:w1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:w1.cube_vert,fragmentShader:w1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:w1.equirect_vert,fragmentShader:w1.equirect_frag},distance:{uniforms:lg([K.common,K.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:w1.distance_vert,fragmentShader:w1.distance_frag},shadow:{uniforms:lg([K.lights,K.fog,{color:{value:new cl(0)},opacity:{value:1}}]),vertexShader:w1.shadow_vert,fragmentShader:w1.shadow_frag}};l0.physical={uniforms:lg([l0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new as},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new as},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new as},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new as},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new as},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new as},sheen:{value:0},sheenColor:{value:new cl(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new as},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new as},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new as},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new as},attenuationDistance:{value:0},attenuationColor:{value:new cl(0)},specularColor:{value:new cl(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new as},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new as},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new as}}]),vertexShader:w1.meshphysical_vert,fragmentShader:w1.meshphysical_frag};var u0={r:0,b:0,g:0},d0=new Ts,f0=new as;f0.set(-1,0,0,0,1,0,0,0,1);function p0(e,t,n,r,i,a){let o=new cl(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new s0(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(u0,fg(e)),n.buffers.color.setClear(u0.r,u0.g,u0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gf(new bp(1,1,1),new gg({name:`BackgroundCubeMaterial`,uniforms:cg(l0.backgroundCube.uniforms),vertexShader:l0.backgroundCube.vertexShader,fragmentShader:l0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(f0),l.material.toneMapped=ls.getTransfer(i.colorSpace)!==eo,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gf(new og(2,2),new gg({name:`BackgroundMaterial`,uniforms:cg(l0.background.uniforms),vertexShader:l0.background.vertexShader,fragmentShader:l0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ls.getTransfer(i.colorSpace)!==eo,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function m0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function h0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function g0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(po(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&po(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&po(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function _0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new gd,s=new as,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var v0=256,y0=3,b0=20,x0=256,S0=16,C0=3,w0=new G,T0=new cl,E0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new E1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=w0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(T0));let h=new c1(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(v0,To(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?v0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=e0(e,!1,!1),n=Math.log2(e)-y0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=e0(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ev(),this._integrationMaterial=tv());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/S0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-C0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(x0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nv());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ev(){return t0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tv(){return t0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:S0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nv(){return t0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function rv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new T1(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new E0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new E0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function iv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mo(`WebGLRenderer: `+e+` extension not supported.`),t}}}function av(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?bu:yu)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ov(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function sv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function cv(e,t,n){let r=new WeakMap,i=new bs;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Cs(h,p,m,u);g.type=_r,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function lv(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var uv={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function dv(e,t,n,r,i,a){let o=new Ss(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new cd;u.setAttribute(`position`,new xu([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new xu([0,2,0,0,2,0],2));let d=new _g({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new gf(u,d),p=new t1(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ss(t,n,{type:vr,depthBuffer:!1,stencilBuffer:!1}),c=new Ss(t,n,{type:vr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _p(t,n),a===!0&&(l.format=ti,l.type=xr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ls.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=uv[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var fv=new ys,pv=new _p(1,1),mv=new vp(1),hv=new Cs,gv=new ws,_v=new hp,vv=[],yv=[],bv=new Float32Array(16),xv=new Float32Array(9),Sv=new Float32Array(4);function Cv(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=vv[i];if(a===void 0&&(a=new Float32Array(i),vv[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function wv(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Tv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ev(e,t){let n=yv[t];n===void 0&&(n=new Int32Array(t),yv[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ey(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ty(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wv(n,t))return;e.uniform2fv(this.addr,t),Tv(n,t)}}function ny(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(wv(n,t))return;e.uniform3fv(this.addr,t),Tv(n,t)}}function ry(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wv(n,t))return;e.uniform4fv(this.addr,t),Tv(n,t)}}function iy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wv(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Tv(n,t)}else{if(wv(n,r))return;Sv.set(r),e.uniformMatrix2fv(this.addr,!1,Sv),Tv(n,r)}}function ay(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wv(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Tv(n,t)}else{if(wv(n,r))return;xv.set(r),e.uniformMatrix3fv(this.addr,!1,xv),Tv(n,r)}}function oy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(wv(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Tv(n,t)}else{if(wv(n,r))return;bv.set(r),e.uniformMatrix4fv(this.addr,!1,bv),Tv(n,r)}}function sy(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wv(n,t))return;e.uniform2iv(this.addr,t),Tv(n,t)}}function ly(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wv(n,t))return;e.uniform3iv(this.addr,t),Tv(n,t)}}function uy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wv(n,t))return;e.uniform4iv(this.addr,t),Tv(n,t)}}function dy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function fy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(wv(n,t))return;e.uniform2uiv(this.addr,t),Tv(n,t)}}function py(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(wv(n,t))return;e.uniform3uiv(this.addr,t),Tv(n,t)}}function my(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(wv(n,t))return;e.uniform4uiv(this.addr,t),Tv(n,t)}}function hy(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function gy(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?hy(pv):fv,n.setTexture2D(t||a,i)}function _y(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||gv,i)}function vy(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?hy(mv):_v,n.setTextureCube(t||a,i)}function yy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||hv,i)}function by(e){switch(e){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return ry;case 35674:return iy;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return sy;case 35667:case 35671:return cy;case 35668:case 35672:return ly;case 35669:case 35673:return uy;case 5125:return dy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return yy}}function xy(e,t){e.uniform1fv(this.addr,t)}function Sy(e,t){let n=Cv(t,this.size,2);e.uniform2fv(this.addr,n)}function Cy(e,t){let n=Cv(t,this.size,3);e.uniform3fv(this.addr,n)}function wy(e,t){let n=Cv(t,this.size,4);e.uniform4fv(this.addr,n)}function Ty(e,t){let n=Cv(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ey(e,t){let n=Cv(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function e2(e,t){let n=Cv(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function t2(e,t){e.uniform1iv(this.addr,t)}function n2(e,t){e.uniform2iv(this.addr,t)}function r2(e,t){e.uniform3iv(this.addr,t)}function i2(e,t){e.uniform4iv(this.addr,t)}function a2(e,t){e.uniform1uiv(this.addr,t)}function o2(e,t){e.uniform2uiv(this.addr,t)}function s2(e,t){e.uniform3uiv(this.addr,t)}function c2(e,t){e.uniform4uiv(this.addr,t)}function l2(e,t,n){let r=this.cache,i=t.length,a=Ev(n,i),o;wv(r,a)||(e.uniform1iv(this.addr,a),Tv(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?hy(pv):fv;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function u2(e,t,n){let r=this.cache,i=t.length,a=Ev(n,i);wv(r,a)||(e.uniform1iv(this.addr,a),Tv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||gv,a[e])}function d2(e,t,n){let r=this.cache,i=t.length,a=Ev(n,i),o;wv(r,a)||(e.uniform1iv(this.addr,a),Tv(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?hy(mv):_v;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function f2(e,t,n){let r=this.cache,i=t.length,a=Ev(n,i);wv(r,a)||(e.uniform1iv(this.addr,a),Tv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||hv,a[e])}function p2(e){switch(e){case 5126:return xy;case 35664:return Sy;case 35665:return Cy;case 35666:return wy;case 35674:return Ty;case 35675:return Ey;case 35676:return e2;case 5124:case 35670:return t2;case 35667:case 35671:return n2;case 35668:case 35672:return r2;case 35669:case 35673:return i2;case 5125:return a2;case 36294:return o2;case 36295:return s2;case 36296:return c2;case 35678:case 36198:case 36298:case 36306:case 35682:return l2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return f2}}var m2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=by(t.type)}},h2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p2(t.type)}},g2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_2=/(\w+)(\])?(\[|\.)?/g;function v2(e,t){e.seq.push(t),e.map[t.id]=t}function y2(e,t,n){let r=e.name,i=r.length;for(_2.lastIndex=0;;){let a=_2.exec(r),o=_2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){v2(n,l===void 0?new m2(s,e,t):new h2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new g2(s),v2(n,e)),n=e}}}var b2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);y2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function x2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var S2=37297,C2=0;function w2(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var T2=new as;function E2(e){ls._getMatrix(T2,ls.workingColorSpace,e);let t=`mat3( ${T2.elements.map(e=>e.toFixed(4))} )`;switch(ls.getTransfer(e)){case Ea:return[t,`LinearTransferOETF`];case eo:return[t,`sRGBTransferOETF`];default:return po(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function e4(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+w2(e.getShaderSource(t),r)}return i}var t4={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},n4=new G;function r4(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function i4(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function a4(e){return e!==``}function o4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c4=/^[ \t]*#include +<([\w\d./]+)>/gm;function l4(e){return e.replace(c4,u4)}function u4(e,t){let n=w1[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l4(n)}var d4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f4(e){return e.replace(d4,p4)}function p4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function m4(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var h4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},g4={302:`ENVMAP_MODE_REFRACTION`},_4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return h4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:g4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_4[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(a4).join(`
`),p=r4(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a4).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a4).join(`
`)).length>0&&(g+=`
`)):(h=[m4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(a4).join(`
`),g=[m4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:w1.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=t4[t];return n===void 0?(po(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,w1.colorspace_pars_fragment,function(e,t){let n=E2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ls.getLuminanceCoefficients(n4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${n4.x.toFixed(4)}, ${n4.y.toFixed(4)}, ${n4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(a4).join(`
`)),o=l4(o),o=o4(o,n),o=s4(o,n),s=l4(s),s=o4(s,n),s=s4(s,n),o=f4(o),s=f4(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=x2(i,i.VERTEX_SHADER,v),x=x2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=e4(i,b,`vertex`),n=e4(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):po(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new b2(i,m),w=i4(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,S2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=C2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var y4=0,b4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x4(e),t.set(e,n)),n}},x4=class{constructor(e){this.id=y4++,this.code=e,this.usedTimes=0}};function S4(e,t,n,r,i,a){let o=new lc,s=new b4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&po(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=l0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,R=!!i.displacementMap,z=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,B=le&&!!i.diffuseRoughnessMap,V=fe&&!!i.iridescenceMap,ye=fe&&!!i.iridescenceThicknessMap,be=pe&&!!i.sheenColorMap,H=pe&&!!i.sheenRoughnessMap,xe=!!i.specularMap,Se=!!i.specularColorMap,Ce=!!i.specularIntensityMap,we=me&&!!i.transmissionMap,Te=me&&!!i.thicknessMap,Ee=!!i.gradientMap,et=!!i.alphaMap,tt=i.alphaTest>0,nt=!!i.alphaHash,rt=!!i.extensions,it=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(it=e.toneMapping);let at=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ot={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ls.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?at.length-1:null,envMapSize:te?at[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:L,displacementMap:R,emissiveMap:z,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:B,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:V,iridescenceThicknessMap:ye,sheen:pe,sheenColorMap:be,sheenRoughnessMap:H,specularMap:xe,specularColorMap:Se,specularIntensityMap:Ce,transmission:me,transmissionMap:we,thicknessMap:Te,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:et,alphaTest:tt,alphaHash:nt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:R&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:V&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:H&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:Se&&p(i.specularColorMap.channel),specularIntensityMapUv:Ce&&p(i.specularIntensityMap.channel),transmissionMapUv:we&&p(i.transmissionMap.channel),thicknessMapUv:Te&&p(i.thicknessMap.channel),alphaMapUv:et&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||et),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:it,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&ls.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&ls.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:rt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(rt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=l0[t];n=pg.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new v4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function C4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function w4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||w4),r.length>1&&r.sort(t||T4),i.length>1&&i.sort(t||T4)}}}function e3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new E4,e.set(t,[i])):n>=r.length?(i=new E4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new cl};break;case`SpotLight`:n={position:new G,direction:new G,color:new cl,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new cl,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new cl,groundColor:new cl};break;case`RectAreaLight`:n={color:new cl,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function n3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var r3=0;function i3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function a3(e){let t=new t3,n=n3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new Ts,o=new Ts;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(i3);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=r3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function o3(e){let t=new a3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function s3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new o3(e),t.set(n,[a])):r>=i.length?(a=new o3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var c3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,u3=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],d3=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],f3=new Ts,p3=new G,m3=new G;function h3(e,t,n){let r=new ap,i=new W,a=new W,o=new bs,s=new yg,c=new bg,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new gg({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:c3,fragmentShader:l3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new cd;m.setAttribute(`position`,new vu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new gf(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(po(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){po(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){po(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ss(i.x,i.y,{format:ii,type:vr,minFilter:cr,magFilter:cr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new _p(i.x,i.y,_r),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ei,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ar,d.map.depthTexture.magFilter=ar}else l.isPointLight?(d.map=new T1(i.x),d.map.depthTexture=new vp(i.x,gr)):(d.map=new Ss(i.x,i.y),d.map.depthTexture=new _p(i.x,i.y,gr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ei,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=cr,d.map.depthTexture.magFilter=cr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ar,d.map.depthTexture.magFilter=ar);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),p3.setFromMatrixPosition(l.matrixWorld),e.position.copy(p3),m3.copy(e.position),m3.add(u3[t]),e.up.copy(d3[t]),e.lookAt(m3),e.updateMatrixWorld(),n.makeTranslation(-p3.x,-p3.y,-p3.z),f3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(f3,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ss(i.x,i.y,{format:ii,type:vr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function g3(e,t){let n=new function(){let t=!1,n=new bs,r=null,i=new bs(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=go[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new cl(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new bs().fromArray(P),te=new bs().fromArray(F);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),oe(!1),se(1),ie(e.CULL_FACE),ae(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let R={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};R[103]=e.MIN,R[104]=e.MAX;let z={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ae(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(R[n],R[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(z[r],z[i],z[o],z[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?L(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ce(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ae,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?ae(0):ae(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:se,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ce,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new cl(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _3(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):so(`canvas`)}function v(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),po(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&po(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];po(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||po(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ea:ls.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,po(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function P(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)po(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)po(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[nr]:e.REPEAT,[rr]:e.CLAMP_TO_EDGE,[ir]:e.MIRRORED_REPEAT},ne={[ar]:e.NEAREST,[or]:e.NEAREST_MIPMAP_NEAREST,[sr]:e.NEAREST_MIPMAP_LINEAR,[cr]:e.LINEAR,[lr]:e.LINEAR_MIPMAP_NEAREST,[ur]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&mo(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ar,s=s!==1003&&s!==1006&&a.mipmaps.length>0?or:ar),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function L(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=P(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function R(e,t,n){return Math.floor(Math.floor(e/n)/t)}function z(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=R(n.start,r.width,4),c=R(t.start,r.width,4);n.start<=i+1&&a===c&&R(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=L(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ls.getPrimaries(ls.workingColorSpace),r=o.colorSpace===``?null:ls.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=me(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ti,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&z(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=b1(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else po(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?po(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=b1(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=he(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=he(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function oe(t,o,s){if(o.image.length!==6)return;let c=L(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ls.getPrimaries(ls.workingColorSpace),r=o.colorSpace===``?null:ls.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ti,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?po(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ls.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&po(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&po(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function v3(e,t){return{convert:function(n,r=``){let i,a=ls.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var y3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,x3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gg({vertexShader:y3,fragmentShader:b3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gf(new og(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S3=class extends _o{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new x3,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new e1;T.viewport=new bs;let E=new e1;E.viewport=new bs;let D=[T,E],O=new l1,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new rl,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new rl,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new rl,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&po(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&po(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ti:ei,a=_.stencil?xr:gr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ss(d.textureWidth,d.textureHeight,{format:Er,type:dr,depthTexture:new _p(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ss(f.framebufferWidth,f.framebufferHeight,{format:Er,type:dr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),P(e,O,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=bo*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,I=new S1;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new e1,o.layers.enable(n),o.viewport=new bs,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new yp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},C3=new Ts,w3=new as;w3.set(-1,0,0,0,1,0,0,0,1);function T3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(C3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(w3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function E3(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?po(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):po(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var e6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),t6=null;function n6(){return t6===null&&(t6=new yf(e6,16,16,ii,vr),t6.name=`DFG_LUT`,t6.minFilter=cr,t6.magFilter=cr,t6.wrapS=rr,t6.wrapT=rr,t6.generateMipmaps=!1,t6.needsUpdate=!0),t6}var r6=class{constructor(e={}){let{canvas:t=co(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=dr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([oi,ai,ri]),g=new Set([dr,gr,mr,xr,yr,br]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=wa;let j=0,ee=0,M=null,N=-1,P=null,F=new bs,I=new bs,te=null,ne=new cl(0),re=0,ie=t.width,L=t.height,R=1,z=null,ae=null,oe=new bs(0,0,ie,L),se=new bs(0,0,ie,L),ce=!1,le=new ap,ue=new sp,de=!1,fe=!1,pe=new Ts,me=new G,he=new bs,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return M===null?R:1}let B=n;function V(e,n){return t.getContext(e,n)}let ye,be,H,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gt,!1),t.addEventListener(`webglcontextrestored`,_t,!1),t.addEventListener(`webglcontextcreationerror`,vt,!1),B===null){let t=`webgl2`;if((B=V(t,e))===null)throw V(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mt()}catch(e){throw t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),U(`WebGLRenderer: `+e.message),e}function mt(){ye=new iv(B),ye.init(),dt=new v3(B,ye),be=new g0(B,ye,e,dt),H=new g3(B,ye),be.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),xe=new sv(B),Se=new C4,Ce=new _3(B,ye,H,Se,be,dt,xe),we=new rv(T),Te=new C1(B),ft=new m0(B,Te),Ee=new av(B,Te,xe,ft),et=new lv(B,Ee,Te,ft,xe),ct=new cv(B,be,Ce),at=new _0(Se),tt=new S4(T,we,ye,be,ft,at),nt=new T3(T,Se),rt=new e3,it=new s3(ye),st=new p0(T,we,H,et,p,s),ot=new h3(T,et,be),pt=new E3(B,xe,be,H),lt=new h0(B,ye,xe),ut=new ov(B,ye,xe),xe.programs=tt.programs,T.capabilities=be,T.extensions=ye,T.properties=Se,T.renderLists=rt,T.shadowMap=ot,T.state=H,T.info=xe}m!==1009&&(w=new dv(m,t.width,t.height,o,r,i));let ht=new S3(T,B);this.xr=ht,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(e){e!==void 0&&e!==R&&(R=e,this.setSize(ie,L,!1))},this.getSize=function(e){return e.set(ie,L)},this.setSize=function(e,n,r=!0){ht.isPresenting?po(`WebGLRenderer: Can't change size while VR device is presenting.`):(ie=e,L=n,t.width=Math.floor(e*R),t.height=Math.floor(n*R),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ie*R,L*R).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,L=n,R=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){po(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),H.viewport(F.copy(oe).multiplyScalar(ve()).round())},this.getScissor=function(e){return e.copy(se)},this.setScissor=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),H.scissor(I.copy(se).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(e){H.setScissorTest(ce=e)},this.setOpaqueSort=function(e){z=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=st.getClearColor(),r=st.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),w!==null&&w.dispose(),st.dispose(),rt.dispose(),it.dispose(),Ce.dispose(),Se.dispose(),we.dispose(),et.dispose(),Ee.dispose(),ft.dispose(),pt.dispose(),tt.dispose(),ht.dispose(),ht.removeEventListener(`sessionstart`,St),ht.removeEventListener(`sessionend`,Ct),wt.stop()};function gt(e){e.preventDefault(),uo(`WebGLRenderer: Context Lost.`),E=!0}function _t(){uo(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;mt(),xe.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function vt(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yt(e){let t=e.target;t.removeEventListener(`dispose`,yt),function(e){(function(e){let t=Se.get(e).programs;t!==void 0&&(t.forEach(function(e){tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&tt.releaseShaderCache(e)})(e),Se.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ln(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ee.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ft.setup(i,r,s,n,c);let h,g=lt;if(c!==null&&(h=Te.get(c),(g=ut).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*ve()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=Se.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),de===!0&&at.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,an(e,t,r),e.side=0,e.needsUpdate=!0,an(e,t,r),e.side=2):an(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=it.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),fe=this.localClippingEnabled,(de=at.init(this.clippingPlanes,fe))===!0&&at.setGlobalState(this.clippingPlanes,t),D!==null&&ot.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Se.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(){wt.stop()}function Ct(){wt.start()}let wt=new S1;wt.setAnimationLoop(function(e){xt&&xt(e)}),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){xt=e,ht.setAnimationLoop(e),e===null?wt.stop():wt.start()},ht.addEventListener(`sessionstart`,St),ht.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ht.enabled===!0&&ht.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(t),t=ht.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=it.get(e,C.length),x.init(t),x.state.textureUnits=Ce.getTextureUnits(),C.push(x),pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ue.setFromArrayCamera(t):le.setFromProjectionMatrix(pe,io,t.reversedDepth),fe=this.localClippingEnabled,de=at.init(this.clippingPlanes,fe),b=rt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,T.sortObjects)}Tt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(z,ae),(_e=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1)&&st.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),de===!0&&at.beginShadows();let i=x.state.shadowsArray;if(ot.render(i,e,t),de===!0&&at.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)en(n,r,e,i[t]);_e&&st.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(b,e,n,n.viewport)}}else r.length>0&&en(n,r,e,t),_e&&st.render(e),Et(b,e,t)}M!==null&&ee===0&&(Ce.updateMultisampleRenderTarget(M),Ce.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ft.resetDefaultState(),N=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],Ce.setTextureUnits(x.state.textureUnits),de===!0&&at.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pe);let i=et.update(e),a=e.material;a.visible&&b.push(e,i,a,n,he.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=et.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),he.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(pe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,he.z,s,t)}}else a.visible&&b.push(e,i,a,n,he.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),de===!0&&at.setGlobalState(T.clippingPlanes,n),r&&H.viewport(F.copy(r)),i.length>0&&tn(i,t,n),a.length>0&&tn(a,t,n),o.length>0&&tn(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function en(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ss(1,1,{generateMipmaps:!0,type:e?vr:dr,minFilter:ur,samples:Math.max(4,be.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ls.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),(re=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),_e&&st.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),de===!0&&at.setGlobalState(T.clippingPlanes,r),tn(e,n,r),Ce.updateMultisampleRenderTarget(a),Ce.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,nn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ce.updateMultisampleRenderTarget(a),Ce.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nn(o,t,n,s,l,c)}}function nn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function rn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function an(e,t,n){t.isScene!==!0&&(t=ge);let r=Se.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=tt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=we.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return cn(e,s),d}else s.uniforms=tt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=at.uniform),cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=rn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function on(e,t,n,r,i){let a=Se.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=an(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=b2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function cn(e,t){let n=Se.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ln(e,t,n,r,i){t.isScene!==!0&&(t=ge),Ce.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ls.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=we.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Se.get(r),b=x.state.lights;if(de===!0&&(fe===!0||e!==P)){let t=e===P&&r.id===N;at.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==at.numPlanes||v.numIntersection!==at.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===rn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?on(r,t,i,s,h):an(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||P!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(B,`projectionMatrix`,e.projectionMatrix),A.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(B,me.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&A.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(B,`sunShadowMap`,b.state.sunShadowMap,Ce),b.state.directionalShadowMap.length>0&&A.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,Ce),b.state.spotShadowMap.length>0&&A.setValue(B,`spotShadowMap`,b.state.spotShadowMap,Ce),b.state.pointShadowMap.length>0&&A.setValue(B,`pointShadowMap`,b.state.pointShadowMap,Ce)),i.isSkinnedMesh){A.setOptional(B,i,`bindMatrix`),A.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(B,`boneTexture`,e.boneTexture,Ce))}i.isBatchedMesh&&(A.setOptional(B,i,`batchingTexture`),A.setValue(B,`batchingTexture`,i._matricesTexture,Ce),A.setOptional(B,i,`batchingIdTexture`),A.setValue(B,`batchingIdTexture`,i._indirectTexture,Ce),A.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(B,`batchingColorTexture`,i._colorsTexture,Ce));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ct.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=n6()),O){if(A.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&un(j,k),a&&r.fog===!0&&nt.refreshFogUniforms(j,a),nt.refreshMaterialUniforms(j,r,R,L,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}b2.upload(B,sn(v),j,Ce)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(b2.upload(B,sn(v),j,Ce),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(B,`center`,i.center),A.setValue(B,`modelViewMatrix`,i.modelViewMatrix),A.setValue(B,`normalMatrix`,i.normalMatrix),A.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pt.update(n,w),pt.bind(n,w)}}return w}function un(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=Se.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Se.get(e.texture).__webglTexture=t,Se.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Se.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=Se.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest,H.viewport(F),H.scissor(I),H.setScissorTest(te),N=-1;return}if(o.__webglFramebuffer===void 0)Ce.setupRenderTarget(e);else if(o.__hasExternalTextures)Ce.rebindTextures(e,Se.get(e.texture).__webglTexture,Se.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Se.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ce.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Se.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ce.useMultisampledRTT(e)===!1?Se.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),I.copy(e.scissor),te=e.scissorTest}else F.copy(oe).multiplyScalar(R).round(),I.copy(se).multiplyScalar(R).round(),te=ce;if(n!==0&&(r=O),H.bindFramebuffer(B.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(F),H.scissor(I),H.setScissorTest(te),i){let r=Se.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Se.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Se.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}N=-1};function dn(e){let t=Se.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=be.textureFormatReadable(e.format),t.__typeReadable=be.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Se.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(B.READ_FRAMEBUFFER);H.bindFramebuffer(B.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=dn(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,dt.convert(c),dt.convert(l),a)}finally{H.bindFramebuffer(B.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Se.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(B.READ_FRAMEBUFFER);H.bindFramebuffer(B.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let f=dn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,dt.convert(u),dt.convert(d),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(B.READ_FRAMEBUFFER,o);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ho(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,p),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(p),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ce.setTexture2D(e,0),H.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dt.convert(t.format),_=dt.convert(t.type),v;t.isData3DTexture?(Ce.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ce.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Ce.setTexture2D(t,0),v=B.TEXTURE_2D),H.activeTexture(B.TEXTURE0),H.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(B.UNPACK_ROW_LENGTH),b=H.getParameter(B.UNPACK_IMAGE_HEIGHT),x=H.getParameter(B.UNPACK_SKIP_PIXELS),S=H.getParameter(B.UNPACK_SKIP_ROWS),C=H.getParameter(B.UNPACK_SKIP_IMAGES);H.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(B.UNPACK_SKIP_PIXELS,l),H.pixelStorei(B.UNPACK_SKIP_ROWS,u),H.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Se.get(e),r=Se.get(t),h=Se.get(n.__renderTarget),g=Se.get(r.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Se.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Se.has(e)){let n=Se.get(e),r=Se.get(t);H.bindFramebuffer(B.READ_FRAMEBUFFER,k),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(B.UNPACK_ROW_LENGTH,y),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(B.UNPACK_SKIP_PIXELS,x),H.pixelStorei(B.UNPACK_SKIP_ROWS,S),H.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){Se.get(e).__webglFramebuffer===void 0&&Ce.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ce.setTextureCube(e,0):e.isData3DTexture?Ce.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ce.setTexture2DArray(e,0):Ce.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,H.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return io}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ls._getDrawingBufferColorSpace(e),t.unpackColorSpace=ls._getUnpackColorSpace()}},i6={fields:{name:`Harrowfield`,road:`dirt`,verge:`meadow`,haze:`#cfe3ea`,sun:{color:`#fff0cf`,power:3.1,from:[-.62,1,.42]},sky:{above:`#cfe6ff`,below:`#a8b070`,power:1.75},rim:`#fff3d0`,fog:[40,96],hill:{rise:2.2,start:5.6,width:13},rock:`#a39a80`,motes:`pollen`,moteCount:46,scatter:[{prop:`wheat`,n:190,from:5.4,to:11.5,scale:[.95,1.3]},{prop:`tuft`,n:120,from:4.7,to:13,scale:[.8,1.5]},{prop:`fence`,n:26,from:5.05,to:5.25,scale:[1,1],face:!0},{prop:`bush`,n:44,from:5.8,to:20,scale:[.8,1.7]},{prop:`hay`,n:14,from:7,to:17,scale:[.9,1.2]},{prop:`oak`,n:46,from:8.2,to:34,scale:[1,1.7]},{prop:`poplar`,n:26,from:9.5,to:34,scale:[1.1,1.6]},{prop:`cottage`,n:5,from:12,to:24,scale:[1.1,1.3],face:!0},{prop:`windmill`,n:3,from:10,to:16,scale:[1.1,1.35],face:!0}]},forest:{name:`The Broken Road`,road:`cobble`,verge:`moss`,haze:`#bcd9d2`,sun:{color:`#ffedc9`,power:2.7,from:[-.5,1,.5]},sky:{above:`#c4e4e2`,below:`#6f8d72`,power:1.75},rim:`#eafff0`,fog:[34,84],hill:{rise:3.4,start:5.6,width:11},rock:`#9a9787`,motes:`leaf`,moteCount:40,scatter:[{prop:`fern`,n:150,from:4.9,to:15,scale:[.9,1.7]},{prop:`mushroom`,n:34,from:4.9,to:10,scale:[.9,1.5]},{prop:`rock`,n:34,from:5,to:20,scale:[.6,1.6]},{prop:`stump`,n:16,from:5.5,to:15,scale:[.9,1.3]},{prop:`birch`,n:84,from:6.9,to:32,scale:[.95,1.5]},{prop:`spruce`,n:74,from:8.4,to:36,scale:[1.1,1.9]},{prop:`column`,n:15,from:5.7,to:10,scale:[.9,1.25]},{prop:`arch`,n:4,from:9,to:14,scale:[1,1.2],face:!0},{prop:`statue`,n:4,from:6.8,to:8.5,scale:[.9,1.1],face:!0}]},pass:{name:`The Iron Pass`,road:`snow`,verge:`snow`,haze:`#dbe8f5`,sun:{color:`#fff6ea`,power:2.7,from:[-.7,1,.3]},sky:{above:`#cfe2fb`,below:`#93a7c4`,power:1.75},rim:`#ffffff`,fog:[36,88],hill:{rise:8.5,start:5.7,width:8},rock:`#77839a`,motes:`snow`,moteCount:110,scatter:[{prop:`snowrock`,n:80,from:4.95,to:16,scale:[.6,1.5]},{prop:`snowpine`,n:92,from:6.6,to:34,scale:[.9,1.7]},{prop:`spire`,n:34,from:9.5,to:34,scale:[1,2.1]},{prop:`mine`,n:5,from:7.3,to:9.5,scale:[.9,1.1],face:!0},{prop:`stakes`,n:8,from:5.3,to:6,scale:[.8,1]},{prop:`deadtree`,n:14,from:6,to:15,scale:[.9,1.3]}]},siege:{name:`The Siege Lands`,road:`mud`,verge:`mire`,haze:`#c9bdb0`,sun:{color:`#ffd9a6`,power:2.8,from:[-.8,.8,.35]},sky:{above:`#d2cbd6`,below:`#7f7361`,power:1.65},rim:`#ffe2b8`,fog:[30,80],hill:{rise:1.7,start:5.4,width:12},rock:`#8d8371`,motes:`ash`,moteCount:60,scatter:[{prop:`drygrass`,n:110,from:4.8,to:15,scale:[.8,1.5]},{prop:`stakes`,n:44,from:5.2,to:18,scale:[.85,1.25]},{prop:`wreck`,n:20,from:5.6,to:18,scale:[.9,1.3]},{prop:`deadtree`,n:44,from:5.9,to:30,scale:[.9,1.6]},{prop:`rustflag`,n:20,from:5.5,to:18,scale:[.9,1.25],face:!0},{prop:`tent`,n:18,from:8.2,to:28,scale:[.9,1.3],face:!0},{prop:`bones`,n:12,from:5.4,to:14,scale:[.7,1.1]},{prop:`rock`,n:26,from:5,to:20,scale:[.5,1.2]},{prop:`siegetower`,n:5,from:8.4,to:17,scale:[1,1.2],face:!0}]},forge:{name:`The Red Forge`,road:`basalt`,verge:`cinder`,haze:`#3f2832`,sun:{color:`#ffd9b6`,power:2.9,from:[-.55,1,.3]},sky:{above:`#b3b6e0`,below:`#c0552c`,power:1.85},rim:`#ffb27a`,fog:[30,84],hill:{rise:4.2,start:6.6,width:9},rock:`#4d4a58`,motes:`ember`,moteCount:90,scatter:[{prop:`basalt`,n:84,from:5.7,to:32,scale:[.6,1.8]},{prop:`vent`,n:26,from:5.6,to:22,scale:[.6,1.2]},{prop:`anvil`,n:13,from:5.4,to:11,scale:[.7,1.1]},{prop:`bones`,n:14,from:5.3,to:12,scale:[.7,1.2]},{prop:`rustflag`,n:18,from:5.4,to:14,scale:[.9,1.4],face:!0},{prop:`stakes`,n:14,from:5.3,to:12,scale:[.8,1.1]},{prop:`chimney`,n:7,from:9.5,to:22,scale:[.9,1.3],face:!0},{prop:`deadtree`,n:18,from:6,to:18,scale:[.8,1.2]}]}};function a6(e,t){switch(t){case`dawn`:return{...e,haze:o6(e.haze,`#ffd9b8`,.55),sun:{color:`#ffd7a0`,power:e.sun.power*.95,from:[-1.1,.75,.2]},sky:{...e.sky,above:o6(e.sky.above,`#ffd8c2`,.45)}};case`dusk`:return{...e,haze:o6(e.haze,`#d98a6a`,.5),sun:{color:`#ffb070`,power:e.sun.power*.95,from:[1.1,.7,.25]},sky:{...e.sky,above:o6(e.sky.above,`#b79ad0`,.55),power:e.sky.power*.9}};case`night`:return{...e,haze:o6(e.haze,`#1d2a4d`,.78),sun:{color:`#a9c4ff`,power:e.sun.power*.62,from:[.6,1,.3]},sky:{above:`#6f86c4`,below:o6(e.sky.below,`#26304f`,.6),power:e.sky.power*.8},rim:`#bcd2ff`};case`fog`:return{...e,haze:o6(e.haze,`#dfe6e4`,.6),fog:[25,66],sun:{...e.sun,power:e.sun.power*.62},sky:{...e.sky,power:e.sky.power*1.2}};case`storm`:return{...e,haze:o6(e.haze,`#5b6a7a`,.6),fog:[24,70],sun:{color:`#d9e4f2`,power:e.sun.power*.6,from:e.sun.from},sky:{...e.sky,power:e.sky.power*.95}};default:return e}}function o6(e,t,n){let r=(e,t)=>parseInt(e.slice(1+t*2,3+t*2),16);return`#${[0,1,2].map(i=>Math.round(r(e,i)+(r(t,i)-r(e,i))*n).toString(16).padStart(2,`0`)).join(``)}`}var s6={shoot:0,bow:1,swing:2,lob:3,cast:4,thrust:5,bite:6,slam:7,mortar:8},c6={uTime:{value:0},uRim:{value:new cl(`#fff1d8`)},uInkScale:{value:1}},l6=`
attribute vec4 aLimb;
attribute vec4 iPose;
attribute vec4 iMove;
attribute vec4 iLife;
attribute vec4 iTint;
uniform float uTime;
uniform float uStyle;

void turnX(inout vec3 p, inout vec3 n, vec3 o, float a) {
  float s = sin(a), c = cos(a);
  p -= o;
  p = vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c) + o;
  n = vec3(n.x, n.y * c - n.z * s, n.y * s + n.z * c);
}
void turnZ(inout vec3 p, inout vec3 n, vec3 o, float a) {
  float s = sin(a), c = cos(a);
  p -= o;
  p = vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z) + o;
  n = vec3(n.x * c - n.y * s, n.x * s + n.y * c, n.z);
}
void turnY(inout vec3 p, inout vec3 n, float a) {
  float s = sin(a), c = cos(a);
  p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  n = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c);
}

void pose(inout vec3 p, inout vec3 n) {
  float id = aLimb.w;
  vec3 o = aLimb.xyz;
  float ph = iMove.x;
  float st = iMove.y;
  float act = iMove.z;
  float hit = iMove.w;
  float seed = iLife.w;
  float s = sin(ph);
  float kick = act < 1.0 ? 1.0 - act : 0.0;
  float breath = sin(uTime * 2.1 + seed * 40.0);

  bool arm = id == 4.0 || id == 8.0;
  if (id == 1.0) turnX(p, n, o, s * st * 0.95);
  else if (id == 2.0) turnX(p, n, o, -s * st * 0.95);
  else if (id == 10.0) turnX(p, n, o, ph);
  else if (id == 6.0) {
    turnX(p, n, o, 0.12 + st * 0.5 + breath * 0.05 + sin(uTime * 7.0 + seed * 9.0 + p.x * 4.0) * 0.07 * (0.4 + st) + kick * 0.15);
  } else if (id == 9.0) {
    float d = max(0.0, o.y - p.y);
    p.z += sin(uTime * 4.6 + d * 3.6 + p.x * 2.2 + seed * 9.0) * 0.14 * d;
    p.x += cos(uTime * 3.1 + d * 2.4 + seed * 5.0) * 0.05 * d;
    n.z += cos(uTime * 4.6 + d * 3.6 + p.x * 2.2 + seed * 9.0) * 0.5 * d;
  } else if (id == 3.0 || id == 11.0) {
    if (uStyle == 1.0) { turnX(p, n, o, -0.95 - kick * 0.12); }
    else if (uStyle == 7.0) { turnX(p, n, o, act < 1.0 ? mix(-2.9, 0.5, smoothstep(0.6, 0.78, act)) * (1.0 - smoothstep(0.88, 1.0, act)) * smoothstep(0.0, 0.25, act) : s * st * 0.4); }
    else if (uStyle == 4.0) turnX(p, n, o, -kick * 1.4 - s * st * 0.35);
    else turnX(p, n, o, s * st * 0.28 + breath * 0.02);
  } else if (arm) {
    if (uStyle == 0.0) { p.z -= kick * kick * 0.2; turnX(p, n, o, -kick * kick * 0.4 + breath * 0.015); }
    else if (uStyle == 1.0) { turnX(p, n, o, -1.0); p.z -= 0.12 * smoothstep(0.2, 1.0, act); }
    else if (uStyle == 2.0) turnX(p, n, o, act < 1.0 ? mix(-2.3, 0.75, smoothstep(0.05, 0.4, act)) * (1.0 - smoothstep(0.55, 1.0, act)) : -s * st * 0.35 + breath * 0.03);
    else if (uStyle == 3.0) turnX(p, n, o, act < 1.0 ? mix(-2.8, 0.2, smoothstep(0.0, 0.35, act)) * (1.0 - smoothstep(0.5, 1.0, act)) : -s * st * 0.3);
    else if (uStyle == 4.0) { p.y += kick * 0.22; turnX(p, n, o, -kick * 0.5 + breath * 0.03); }
    else if (uStyle == 5.0) turnX(p, n, o, act < 1.0 ? mix(-0.5, 1.35, smoothstep(0.0, 0.35, act)) * (1.0 - smoothstep(0.5, 1.0, act)) : breath * 0.02 + s * st * 0.1);
    else if (uStyle == 7.0) turnX(p, n, o, act < 1.0 ? mix(-2.9, 0.75, smoothstep(0.62, 0.8, act)) * (1.0 - smoothstep(0.9, 1.0, act)) * smoothstep(0.0, 0.25, act) : -s * st * 0.4);
    else if (uStyle == 8.0) { p.y -= kick * kick * 0.16; p.z -= kick * kick * 0.3; }
  } else if (id == 5.0 || id == 12.0) {
    turnX(p, n, o, s * s * st * 0.12 + breath * 0.025 - kick * 0.08);
    turnZ(p, n, o, s * st * 0.06);
  }
  if (id != 1.0 && id != 2.0 && id != 10.0) {
    p.y += abs(cos(ph)) * st * 0.075;
    p.y *= 1.0 + breath * 0.008 * (1.0 - st);
  }
  vec3 zero = vec3(0.0);
  if (uStyle == 6.0) { p.z += kick * kick * 0.4; p.y += sin(act * 3.14159) * kick * 0.25; }
  turnX(p, n, zero, st * 0.11 - hit * 0.32);
  turnZ(p, n, zero, s * st * 0.05);

  float dead = iLife.y;
  if (dead > 0.0) {
    float fall = min(dead * 3.2, 1.0);
    turnY(p, n, (seed - 0.5) * 1.6 * fall);
    turnX(p, n, zero, -1.52 * fall * fall);
    p.y += 0.12 * fall + sin(fall * 3.14159) * 0.35 - smoothstep(0.6, 1.0, dead) * 0.55;
  }
  p *= iLife.x;
  turnY(p, n, iPose.w);
  p += iPose.xyz;
}
`,u6=`
varying float vGlow;
varying float vFlash;
varying float vChill;
`;function d6(e,t){e.uniforms.uTime=c6.uTime,e.uniforms.uStyle={value:t}}var f6=`if (aLimb.w == 11.0 && iTint.w < 0.5) figure = iPose.xyz;`;function p6(e){let t=new vg({vertexColors:!0});return t.onBeforeCompile=t=>{d6(t,e),t.uniforms.uRim=c6.uRim,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${l6}${u6}`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = normal; vec3 figure = position; pose(figure, objectNormal); ${f6}`).replace(`#include <begin_vertex>`,`vec3 transformed = figure;`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vColor.rgb *= max(iTint.rgb, vec3(0.0));
        vGlow = (aLimb.w == 7.0 || aLimb.w == 8.0 || aLimb.w == 12.0) ? 1.0 : 0.0;
        vGlow *= 1.0 - smoothstep(0.2, 0.7, iLife.y);
        vFlash = iLife.z;
        vChill = max(0.0, iTint.w - 1.5);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uRim;
${u6}`).replace(`#include <opaque_fragment>`,`vec3 eye = normalize(vViewPosition);
        float rim = pow(1.0 - max(dot(normal, eye), 0.0), 2.6);
        outgoingLight += rim * uRim * 0.34 * (0.35 + diffuseColor.rgb);
        float lamp = 0.72 + 0.5 * max(dot(normal, eye), 0.0);
        outgoingLight = mix(outgoingLight, diffuseColor.rgb * 1.55 * lamp + 0.05, vGlow);
        outgoingLight = mix(outgoingLight, vec3(0.62, 0.86, 1.0), vChill * 0.55);
        outgoingLight = mix(outgoingLight, vec3(1.0, 0.95, 0.85), vFlash * 0.7);
        #include <opaque_fragment>`)},t.customProgramCacheKey=()=>`crowd`,t}function m6(e,t){let n=new wd({color:t,side:1,fog:!0});return n.onBeforeCompile=t=>{d6(t,e),t.uniforms.uInkScale=c6.uInkScale,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 aHull;
uniform float uInkScale;
${l6}`).replace(`#include <begin_vertex>`,`vec3 hull = aHull; vec3 figure = position; pose(figure, hull); ${f6} if (dot(aHull, aHull) < 0.3) figure = iPose.xyz; vec3 transformed = figure;`).replace(`#include <project_vertex>`,`vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        mvPosition.xyz += normalize(mat3(modelViewMatrix) * hull + vec3(0.0, 0.0, 0.0001)) * (-mvPosition.z) * 0.00105 * uInkScale;
        gl_Position = projectionMatrix * mvPosition;`)},n.customProgramCacheKey=()=>`crowd-ink`,n}function h6(e){let t=new yg;return t.onBeforeCompile=t=>{d6(t,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${l6}`).replace(`#include <begin_vertex>`,`vec3 hull = vec3(0.0, 1.0, 0.0); vec3 figure = position; pose(figure, hull); ${f6} vec3 transformed = figure;`)},t.customProgramCacheKey=()=>`crowd-shade`,t}var g6=class{mesh;hull;geometry;data;n=0;#e;constructor(e,t,n,r){let i=new i1;for(let t of[`position`,`normal`,`color`,`aHull`,`aLimb`])i.setAttribute(t,e.getAttribute(t));i.instanceCount=0,this.geometry=i,this.data=new Float32Array(t*16),this.#e=this.#t();let a=s6[n];this.mesh=new gf(i,p6(a)),this.mesh.customDepthMaterial=h6(a),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.hull=new gf(i,m6(a,r)),this.hull.frustumCulled=!1,this.mesh.visible=this.hull.visible=!1}#t(){let e=new a1(this.data,16,1);return e.setUsage(ro),[`iPose`,`iMove`,`iLife`,`iTint`].forEach((t,n)=>this.geometry.setAttribute(t,new fd(e,4,n*4))),e}#n(){this.geometry.dispose();let e=this.data;this.data=new Float32Array(e.length*2),this.data.set(e),this.#e=this.#t()}addTo(e){return e.add(this.mesh,this.hull),this}begin(){this.n=0}next(){this.n*16>=this.data.length&&this.#n();let e=this.n++*16,t=this.data;return t[e+5]=0,t[e+6]=1,t[e+7]=0,t[e+8]=1,t[e+9]=0,t[e+10]=0,t[e+12]=1,t[e+13]=1,t[e+14]=1,t[e+15]=1,e}end(e){this.geometry.instanceCount=this.n,this.mesh.visible=this.n>0,this.hull.visible=e&&this.n>0,this.n>0&&(this.#e.clearUpdateRanges(),this.#e.addUpdateRange(0,this.n*16),this.#e.needsUpdate=!0)}dispose(){this.geometry.dispose();for(let e of[this.mesh,this.hull])e.material.dispose();this.mesh.customDepthMaterial?.dispose(),this.mesh.removeFromParent(),this.hull.removeFromParent()}};function _6(e,t,n,r){let i=document.createElement(`canvas`);i.width=e,i.height=t;let a=i.getContext(`2d`);return a.lineCap=`round`,{c:a,w:e,h:t,r:new E(n),wrapX:r}}function v6(e,t,n,r,i){let a=e.wrapX?[0,t<r?e.w:t>e.w-r?-e.w:0]:[0,0],o=[0,n<r?e.h:n>e.h-r?-e.h:0];for(let r=0;r<2;r++)if(!(r&&a[1]===0))for(let s=0;s<2;s++)s&&o[1]===0||(e.c.save(),e.c.translate(t+a[r],n+o[s]),i(),e.c.restore())}function y6(e,t,n,r,i,a,o,s){v6(e,t,n,r+i,()=>{e.c.rotate(a),e.c.globalAlpha=s,e.c.fillStyle=o,e.c.beginPath(),e.c.ellipse(0,0,r,i,0,0,Math.PI*2),e.c.fill()})}function b6(e,t,n,r,i,a,o,s=.34){for(let c=0;c<n;c++){let n=r*(.5+e.r.next());y6(e,e.r.next()*e.w,e.r.next()*e.h,n,n*s*(.6+e.r.next()*.8),a+(e.r.next()-.5)*o,t[e.r.int(t.length)],i*(.6+e.r.next()*.6))}}function x6(e,t,n,r,i,a,o){let s=e.r.next()*Math.PI;y6(e,t+r*.25,n+r*.3,r*1.1,r*.85,s,o,.35),y6(e,t,n,r,r*.76,s,a,1),y6(e,t-r*.12,n-r*.16,r*.72,r*.5,s,i,.85)}function S6(e){let t=new gp(e.c.canvas);return t.colorSpace=wa,t.wrapS=e.wrapX?nr:t.wrapS,t.wrapT=nr,t.minFilter=ur,t.anisotropy=8,t.generateMipmaps=!0,t}function C6(e){let t=_6(1024,2048,11,!1),{c:n,w:r,h:i,r:a}=t,o=e=>1-Math.abs(e/r-.5)*2;if(n.globalAlpha=1,e===`dirt`){n.fillStyle=`#c8a572`,n.fillRect(0,0,r,i),b6(t,[`#d8b983`,`#bd9a66`,`#cfae7b`,`#c39f6b`],900,90,.35,Math.PI/2,.7);for(let e of[.27,.73])for(let n=0;n<260;n++)y6(t,r*e+(a.next()-.5)*70+Math.sin(n*.12)*14,n/260*i,50+a.next()*40,9+a.next()*10,Math.PI/2+(a.next()-.5)*.2,a.next()<.6?`#a98555`:`#dcbf8c`,.3);b6(t,[`#e4c995`,`#b08a57`],700,26,.32,Math.PI/2,1.4);for(let e=0;e<150;e++){let e=a.next()*r;a.next()<o(e)*.75||x6(t,e,a.next()*i,4+a.next()*9,`#e6d5b4`,`#b19a78`,`#7d5f3c`)}for(let e=0;e<240;e++)y6(t,a.next()<.5?a.next()*.13*r:r-a.next()*.13*r,a.next()*i,10+a.next()*16,3,-Math.PI/2+(a.next()-.5)*1.1,a.next()<.5?`#8fa04e`:`#a8b25c`,.7)}else if(e===`cobble`){n.fillStyle=`#9c988a`,n.fillRect(0,0,r,i),b6(t,[`#aaa595`,`#8f8b7d`,`#a09b8a`],500,80,.4,0,3);for(let e=0;e<i;e+=78){let i=-(e/78%2)*50;for(;i<r;){let r=84+a.next()*56,s=i+r/2;if(!(a.next()<.16+(1-o(s))*.4)){let i=[`#c7c1ae`,`#bab4a2`,`#d0cab6`,`#b3ae9f`,`#c2bba6`][a.int(5)],o=(a.next()-.5)*6;v6(t,s,e+39+o,78,()=>{n.rotate((a.next()-.5)*.05),n.globalAlpha=.5,n.fillStyle=`#5c594f`,w6(n,-r/2+4,-33,r-5,72,14),n.globalAlpha=1,n.fillStyle=i,w6(n,-r/2+3,-36,r-8,69,13),n.globalAlpha=.45,n.fillStyle=`#e9e4d2`,w6(n,-r/2+8,-33,r-22,78*.34,10)})}else if(a.next()<.6)for(let n=0;n<6;n++)y6(t,s+(a.next()-.5)*r,e+a.next()*78,14+a.next()*18,7+a.next()*8,a.next()*3,[`#7d8a55`,`#8d7b5c`,`#6f7a4c`][a.int(3)],.6);i+=r}}b6(t,[`#6f7a4c`,`#8d9a62`],160,22,.45,0,3),b6(t,[`#d8d2bf`,`#8b877a`],400,30,.18,0,3)}else if(e===`snow`){n.fillStyle=`#d3dde8`,n.fillRect(0,0,r,i),b6(t,[`#e3ebf3`,`#c3cfde`,`#dae3ed`],800,95,.42,Math.PI/2,.8);for(let e=0;e<420;e++)y6(t,r*(.5+(a.next()-.5)*.62),a.next()*i,34+a.next()*50,13+a.next()*16,Math.PI/2+(a.next()-.5)*.7,a.next()<.5?`#aab6c4`:`#b7c2cf`,.34);for(let e=0;e<130;e++)x6(t,a.next()*r,a.next()*i,5+a.next()*12,`#aab4c0`,`#7f8b99`,`#93a4b8`);for(let e=0;e<260;e++)y6(t,a.next()*r,a.next()*i,9,6,a.next()*3,`#9fb0c4`,.35);b6(t,[`#f6faff`],420,34,.5,Math.PI/2,1.6)}else if(e===`mud`){n.fillStyle=`#9a8d7d`,n.fillRect(0,0,r,i),b6(t,[`#a89b8a`,`#8b7e6f`,`#a19382`,`#93897c`],900,90,.4,Math.PI/2,.9);for(let e of[.22,.42,.6,.79])for(let n=0;n<230;n++)y6(t,r*e+(a.next()-.5)*56+Math.sin(n*.09+e*9)*26,n/230*i,46+a.next()*40,8+a.next()*12,Math.PI/2+(a.next()-.5)*.3,a.next()<.6?`#7a6d5f`:`#b9ac99`,.32);for(let e=0;e<16;e++){let e=a.next()*r,n=a.next()*i,o=24+a.next()*46;y6(t,e,n,o*1.12,o*.62,.1,`#6e6256`,.8),y6(t,e,n,o,o*.5,.1,`#8fa0a8`,.75),y6(t,e-o*.2,n-o*.1,o*.5,o*.14,.1,`#c5d2d6`,.7)}for(let e=0;e<15;e++){let e=a.next()*r,o=a.next()*i,s=(a.next()-.5)*.7;v6(t,e,o,120,()=>{n.rotate(s),n.globalAlpha=.5,n.fillStyle=`#4f453b`,n.fillRect(-68,-9,140,26),n.globalAlpha=1,n.fillStyle=`#b09471`,n.fillRect(-70,-13,140,24),n.fillStyle=`#8b7153`,n.fillRect(-70,5,140,6)})}b6(t,[`#c3b7a3`,`#776a5c`],500,20,.3,Math.PI/2,2)}else{n.fillStyle=`#5a5967`,n.fillRect(0,0,r,i),b6(t,[`#666574`,`#4d4c59`,`#5f5e6c`,`#6f6d7b`],900,80,.42,.4,3);let e=[];for(let t=0;t<26;t++)e.push([a.next()*r,a.next()*i]);n.lineJoin=`round`;for(let[r,i]of e){let e=0,s=0,c=[[0,0]],l=a.next()*Math.PI*2;for(let t=0;t<6;t++)l+=(a.next()-.5)*1.5,e+=Math.cos(l)*46,s+=Math.sin(l)*46,c.push([e,s]);let u=1-o(r);v6(t,r,i,290,()=>{for(let[e,t,r]of[[19,`#312f3a`,.85],[8,`#d8401a`,.3+u*.7],[3.2,`#ffb84e`,.2+u*.8]])n.globalAlpha=r,n.strokeStyle=t,n.lineWidth=e,n.beginPath(),c.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.stroke()})}for(let e=0;e<170;e++)x6(t,a.next()*r,a.next()*i,4+a.next()*11,`#82818f`,`#4e4d5a`,`#363542`);b6(t,[`#7e7c8b`,`#474653`],500,26,.24,.4,3)}let s=n.createLinearGradient(0,0,r,0);return s.addColorStop(0,`rgba(40,30,30,0.34)`),s.addColorStop(.12,`rgba(40,30,30,0)`),s.addColorStop(.88,`rgba(40,30,30,0)`),s.addColorStop(1,`rgba(40,30,30,0.34)`),n.globalAlpha=1,n.fillStyle=s,n.fillRect(0,0,r,i),S6(t)}function w6(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a),e.fill()}function T6(e){let t=_6(1024,1024,23,!0),{c:n,w:r,h:i,r:a}=t,[o,s,c]={meadow:[`#86a745`,[`#97b652`,`#7a9a3d`,`#a3bf5b`,`#6e8f3a`],[`#b9cf6b`,`#668a35`,`#d0d97c`]],moss:[`#5f8a5e`,[`#6d9a68`,`#527b55`,`#7aa571`,`#497050`],[`#8fb87f`,`#40654a`,`#a9c58a`]],snow:[`#e6edf5`,[`#f3f7fb`,`#d5dfeb`,`#eaf0f7`,`#c8d5e5`],[`#ffffff`,`#c0cfe2`,`#f7fbff`]],mire:[`#7d7562`,[`#8b826d`,`#6e6656`,`#857a62`,`#676052`],[`#9d946f`,`#5a5347`,`#a89f80`]],cinder:[`#403e4b`,[`#494755`,`#363440`,`#53505e`,`#2f2d38`],[`#625f70`,`#282631`,`#75656a`]]}[e];if(n.fillStyle=o,n.fillRect(0,0,r,i),b6(t,s,700,80,.5,.3,3),e===`snow`){b6(t,c,500,48,.45,.1,.8,.22);for(let e=0;e<40;e++)x6(t,a.next()*r,a.next()*i,5+a.next()*13,`#a7b2c0`,`#7e8a99`,`#b3c2d6`)}else for(let e=0;e<3600;e++)y6(t,a.next()*r,a.next()*i,11+a.next()*15,2.2+a.next()*2,-Math.PI/2+(a.next()-.5)*1.2,c[a.int(c.length)],.5);if(e===`meadow`)for(let e=0;e<150;e++){let e=[`#f7e27a`,`#ffffff`,`#f3a6b8`,`#f7e27a`][a.int(4)],n=a.next()*r,o=a.next()*i;for(let r=0;r<4;r++)y6(t,n+(a.next()-.5)*26,o+(a.next()-.5)*26,4,3.4,0,e,.95)}else if(e===`moss`)for(let e=0;e<120;e++)y6(t,a.next()*r,a.next()*i,8,5,a.next()*3,[`#d9c36a`,`#c79b4c`,`#e6ddb0`][a.int(3)],.75);else if(e===`mire`)for(let e=0;e<9;e++){let e=a.next()*r,n=a.next()*i,o=28+a.next()*40;y6(t,e,n,o*1.15,o*.8,0,`#544c40`,.9),y6(t,e,n,o,o*.62,0,`#738086`,.8)}else if(e===`cinder`)for(let e=0;e<90;e++)y6(t,a.next()*r,a.next()*i,5,2,a.next()*3,[`#ff8a3c`,`#ffb45a`,`#c2451e`][a.int(3)],.8);return S6(t)}var E6=null;function eb(){return E6??=tb()}function tb(){let e=_6(256,256,5,!0);e.c.fillStyle=`#808080`,e.c.fillRect(0,0,256,256);for(let[t,n,r]of[[60,60,.22],[200,26,.2],[800,9,.18]])for(let i=0;i<t;i++){let t=n*(.6+e.r.next());y6(e,e.r.next()*256,e.r.next()*256,t,t*.8,e.r.next()*3,e.r.next()<.5?`#000000`:`#ffffff`,r)}let t=S6(e);return t.colorSpace=``,t}var nb={position:new vu(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),index:[0,1,2,0,2,3]},rb=class{mesh;data;stride;cap;n=0;#e=[];#t=[];#n;#r;constructor(e,t,n,r){this.cap=e,this.#n=Object.values(t),this.stride=this.#n.reduce((e,t)=>e+t,0),this.data=new Float32Array(e*this.stride);let i=new i1;i.setAttribute(`position`,nb.position),i.setIndex(nb.index);for(let[n,r]of Object.entries(t)){let t=new Float32Array(e*r),a=new bf(t,r);a.setUsage(ro),i.setAttribute(n,a),this.#e.push(a),this.#t.push(t)}i.instanceCount=0,this.#r=i,this.mesh=new gf(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=r}begin(){this.n=0}next(){return this.n<this.cap?this.n++*this.stride:-1}end(){let{n:e,data:t,stride:n}=this,r=0;for(let i=0;i<this.#t.length;i++){let a=this.#n[i],o=this.#t[i];for(let i=0;i<e;i++)for(let e=0;e<a;e++)o[i*a+e]=t[i*n+r+e];r+=a;let s=this.#e[i];s.clearUpdateRanges(),s.addUpdateRange(0,e*a),s.needsUpdate=e>0}this.#r.instanceCount=e,this.mesh.visible=e>0}dispose(){this.#r.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},q={soft:0,puff:1,streak:2,ring:3,star:4,flake:5,cross:6,flame:7};function ib(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`),n=(e,n)=>{t.save(),t.translate(e%4*128+64,Math.floor(e/4)*128+64),n(),t.restore()},r=(e,n)=>{let r=t.createRadialGradient(0,0,0,0,0,e);for(let[e,t]of n)r.addColorStop(e,`rgba(255,255,255,${t})`);t.fillStyle=r,t.beginPath(),t.arc(0,0,e,0,7),t.fill()};return n(0,()=>r(62,[[0,1],[.3,.62],[1,0]])),n(1,()=>{for(let[e,n,i,a]of[[-14,8,34,.75],[16,10,32,.75],[0,-12,36,.8],[-22,-8,22,.6],[24,-8,22,.6]])t.save(),t.translate(e,n),r(i,[[0,a],[.62,a*.85],[1,0]]),t.restore()}),n(2,()=>{let e=t.createLinearGradient(-60,0,60,0);e.addColorStop(0,`rgba(255,255,255,0)`),e.addColorStop(.75,`rgba(255,255,255,1)`),e.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=e,t.beginPath(),t.ellipse(0,0,60,9,0,0,7),t.fill()}),n(3,()=>{t.strokeStyle=`#fff`,t.lineWidth=9,t.globalAlpha=.95,t.beginPath(),t.arc(0,0,52,0,7),t.stroke(),t.lineWidth=18,t.globalAlpha=.25,t.stroke()}),n(4,()=>{t.fillStyle=`#fff`,t.beginPath();for(let e=0;e<16;e++){let n=e/16*Math.PI*2,r=e%2?13:e%4==0?60:36;t.lineTo(Math.cos(n)*r,Math.sin(n)*r)}t.fill(),r(34,[[0,1],[1,0]])}),n(5,()=>{t.fillStyle=`#fff`,t.beginPath();for(let[e,n]of[[-34,-10],[-6,-38],[30,-24],[38,12],[4,36],[-30,24]])t.lineTo(e,n);t.fill()}),n(6,()=>{t.fillStyle=`#fff`,t.beginPath(),t.roundRect(-13,-42,26,84,8),t.roundRect(-42,-13,84,26,8),t.fill()}),n(7,()=>{let e=(e,n)=>{let r=t.createLinearGradient(0,-52*e,0,42*e);r.addColorStop(0,`rgba(255,255,255,${n*.15})`),r.addColorStop(.45,`rgba(255,255,255,${n*.7})`),r.addColorStop(.8,`rgba(255,255,255,${n})`),r.addColorStop(1,`rgba(255,255,255,${n*.4})`),t.fillStyle=r,t.beginPath(),t.moveTo(4*e,-52*e),t.bezierCurveTo(10*e,-20*e,32*e,-8*e,28*e,18*e),t.bezierCurveTo(24*e,44*e,-24*e,44*e,-28*e,18*e),t.bezierCurveTo(-32*e,-4*e,-10*e,-14*e,4*e,-52*e),t.fill()};t.shadowColor=`#fff`,t.shadowBlur=11,e(1,.5),t.shadowBlur=6,t.translate(0,10),e(.6,.8)}),new gp(e)}var ab=1100,ob=class{#e;#t;#n=0;#r=new Float32Array(ab*20);constructor(e){let t=ib(),n=e=>new gg({uniforms:{uMap:{value:t}},transparent:!0,depthWrite:!1,blending:e?2:1,vertexShader:`
          attribute vec3 iAt; attribute vec4 iShape; attribute vec4 iCol; varying vec2 vUv; varying vec4 vCol;
          void main() {
            float c = cos(iShape.y), s = sin(iShape.y);
            vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c) * iShape.x;
            vec4 mv = viewMatrix * vec4(iAt, 1.0);
            mv.xy += q; mv.z += 0.25;
            gl_Position = projectionMatrix * mv;
            vec2 cell = vec2(mod(iShape.z, 4.0), 1.0 - floor(iShape.z / 4.0));
            vUv = (cell + position.xy * 0.5 + 0.5) / vec2(4.0, 2.0);
            vCol = iCol;
          }`,fragmentShader:`
          uniform sampler2D uMap; varying vec2 vUv; varying vec4 vCol;
          void main() {
            float a = texture2D(uMap, vUv).a * vCol.a;
            if (a < 0.004) discard;
            gl_FragColor = vec4(vCol.rgb, a);
            #include <colorspace_fragment>
          }`}),r={iAt:3,iShape:4,iCol:4};this.#e=new rb(ab,r,n(!1),8),this.#t=new rb(ab,r,n(!0),9),e.add(this.#e.mesh,this.#t.mesh)}add(e,t,n,r,i,a,o,s,c,l,u,d,f,p=0,m=0,h=Math.random()*6.3,g=0){if(this.#n>=ab)return;let _=this.#n++*20,v=this.#r;v[_]=n,v[_+1]=i,v[_+2]=-r,v[_+3]=a,v[_+4]=s,v[_+5]=-o,v[_+6]=0,v[_+7]=c,v[_+8]=l,v[_+9]=u,v[_+10]=d.r,v[_+11]=d.g,v[_+12]=d.b,v[_+13]=f,v[_+14]=h,v[_+15]=g,v[_+16]=p,v[_+17]=m,v[_+18]=e,v[_+19]=+!!t}update(e,t){let n=this.#r,r=this.#e,i=this.#t;r.begin(),i.begin();for(let a=0;a<this.#n;a++){let o=a*20;if(n[o+6]+=e,n[o+6]>=n[o+7]){this.#n--,a<this.#n&&n.copyWithin(o,this.#n*20,this.#n*20+20),a--;continue}let s=Math.max(0,1-n[o+17]*e);n[o+3]*=s,n[o+4]=n[o+4]*s-n[o+16]*e,n[o+5]*=s,n[o]+=n[o+3]*e,n[o+1]+=n[o+4]*e,n[o+2]+=n[o+5]*e+t,n[o+1]<.04&&(n[o+1]=.04,n[o+4]=-n[o+4]*.3,n[o+3]*=.6),n[o+14]+=n[o+15]*e;let c=n[o+6]/n[o+7],l=n[o+19]>0?i:r,u=l.next();if(u<0)continue;let d=l.data;d[u]=n[o],d[u+1]=n[o+1],d[u+2]=n[o+2];let f=1-(1-c)*(1-c);d[u+3]=n[o+8]+(n[o+9]-n[o+8])*f,d[u+4]=n[o+14],d[u+5]=n[o+18],d[u+6]=0;let p=n[o+18]===q.flame;d[u+7]=n[o+10],d[u+8]=n[o+11]*(p?1.25-c*.85:1),d[u+9]=n[o+12]*(p?1.6-c*1.5:1),d[u+10]=n[o+13]*(c<.12?c/.12:1-((c-.12)/.88)**1.6)}r.end(),i.end()}clear(){this.#n=0}dispose(){this.#e.dispose(),this.#t.dispose()}},sb=class{#e;#t=0;#n=new Float32Array(2880);#r=new Ts;#i=new ns;#a=new G;#o=new G;#s=new G;constructor(e){this.#e=new tp(new bp(1,1,1),new vg,180),this.#e.instanceMatrix.setUsage(ro),this.#e.setColorAt(0,new cl),this.#e.frustumCulled=!1,this.#e.castShadow=!0,this.#e.count=0,e.add(this.#e)}add(e,t,n,r,i,a,o,s,c,l=1.1){if(this.#t>=180)return;let u=this.#t*16;this.#n.set([e,n,-t,r,a,-i,0,l,o,s,Math.random()*6,6+Math.random()*12,Math.random()-.5,Math.random()-.5,Math.random()-.5,0],u),this.#e.setColorAt(this.#t,c),this.#t++}update(e,t){let n=this.#n,r=this.#e.instanceColor;for(let i=0;i<this.#t;i++){let a=i*16;if(n[a+6]+=e,n[a+6]>=n[a+7]){this.#t--,i<this.#t&&(n.copyWithin(a,this.#t*16,this.#t*16+16),r.array.copyWithin(i*3,this.#t*3,this.#t*3+3)),i--;continue}n[a+4]-=15*e,n[a]+=n[a+3]*e,n[a+1]+=n[a+4]*e,n[a+2]+=n[a+5]*e+t,n[a+1]<.05&&(n[a+1]=.05,n[a+4]*=-.35,n[a+3]*=.55,n[a+5]*=.55,n[a+11]*=.5),n[a+10]+=n[a+11]*e;let o=Math.min(1,(n[a+7]-n[a+6])*4);this.#i.setFromAxisAngle(this.#s.set(n[a+12],n[a+13],n[a+14]).normalize(),n[a+10]),this.#r.compose(this.#a.set(n[a],n[a+1],n[a+2]),this.#i,this.#o.set(n[a+8]*o,n[a+8]*.4*o,n[a+9]*o)),this.#e.setMatrixAt(i,this.#r)}this.#e.count=this.#t,this.#e.visible=this.#t>0,this.#e.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0}clear(){this.#t=0,this.#e.count=0}dispose(){this.#e.geometry.dispose(),this.#e.material.dispose(),this.#e.dispose(),this.#e.removeFromParent()}},cb={warn:0,warnRect:1,scorch:2,shadow:3,ring:4,banner:5,fire:6,acid:7,glowRect:8,web:9},lb=class{quads;constructor(e,t=!1){let n=new gg({depthTest:!t,uniforms:{uTime:c6.uTime,uNoise:{value:eb()}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:`
        attribute vec4 iBox; attribute vec4 iKind; attribute vec4 iCol;
        varying vec2 vQ; varying vec4 vKind; varying vec4 vCol; varying vec2 vHalf;
        void main() {
          vec2 q = position.xy * (iBox.zw + 0.12);
          vQ = q; vHalf = iBox.zw; vKind = iKind; vCol = iCol;
          gl_Position = projectionMatrix * viewMatrix * vec4(iBox.x + q.x, 0.035 + iKind.z * 0.02, -(iBox.y + q.y), 1.0);
        }`,fragmentShader:`
        uniform float uTime; uniform sampler2D uNoise; varying vec2 vQ; varying vec4 vKind; varying vec4 vCol; varying vec2 vHalf;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
        void main() {
          float kind = vKind.x, prog = vKind.y, seed = vKind.w;
          vec3 col = vCol.rgb; float a = 0.0;
          float R = vHalf.x;
          if (kind < 0.5) {
            // Round warning: a firm rim, hatching, and a disc that fills as time runs out.
            float d = length(vQ);
            float rim = smoothstep(0.11, 0.05, abs(d - R + 0.07));
            float fill = smoothstep(0.03, -0.03, d - R * prog);
            float hatch = step(0.55, fract((vQ.x + vQ.y) * 1.6 + uTime * 0.5));
            float inside = smoothstep(0.02, -0.04, d - R);
            a = max(rim * 0.95, inside * (0.2 + 0.1 * hatch) + fill * 0.34);
            col = mix(col, vec3(1.0, 0.92, 0.7), rim * (0.35 + 0.35 * sin(uTime * 16.0) * prog));
          } else if (kind < 1.5 || (kind > 7.5 && kind < 8.5)) {
            vec2 d2 = abs(vQ) - vHalf;
            float d = max(d2.x, d2.y);
            float inside = smoothstep(0.02, -0.04, d);
            if (kind < 1.5) {
              float rim = smoothstep(0.1, 0.03, abs(d + 0.07));
              // Fills from the far end towards the company, like the blow will.
              float reach = 1.0 - (vQ.y + vHalf.y) / (2.0 * vHalf.y);
              float fill = smoothstep(0.02, -0.02, reach - prog);
              float chev = step(0.6, fract(vQ.y * 0.55 + abs(vQ.x) * 0.55 + uTime * 1.4));
              a = max(rim * 0.9, inside * (0.17 + 0.13 * chev) + inside * fill * 0.3);
              col = mix(col, vec3(1.0, 0.92, 0.7), rim * 0.35);
            } else {
              float edge = smoothstep(0.0, -vHalf.y, d);
              a = inside * (0.45 + 0.55 * edge) * (0.75 + 0.25 * sin(uTime * 5.0));
            }
          } else if (kind < 2.5) {
            float d = length(vQ) / R + (noise(vQ * 3.0 + seed * 50.0) - 0.5) * 0.55;
            a = smoothstep(1.0, 0.35, d) * 0.62;
          } else if (kind < 3.5) {
            a = smoothstep(1.0, 0.15, length(vQ / vHalf)) * 0.5;
          } else if (kind < 4.5) {
            float d = length(vQ) / R;
            a = smoothstep(0.16, 0.0, abs(d - prog * 0.94)) * (1.0 - prog);
          } else if (kind < 5.5) {
            // Where the banner stands: the point that decides gates and forks.
            float d = length(vQ);
            float ang = atan(vQ.y, vQ.x) + uTime * 0.7;
            a = smoothstep(0.07, 0.02, abs(d - R + 0.08)) * step(0.32, fract(ang * 1.2732)) * 0.95;
            a = max(a, smoothstep(R, 0.0, d) * 0.22);
          } else if (kind < 6.5) {
            // Black where it has burnt out, and a bed of coals drifting through it.
            vec2 w = vQ * 0.21 + vec2(seed * 7.0, seed * 3.0);
            float n = texture2D(uNoise, w + vec2(0.0, uTime * 0.07)).r * 0.55 + texture2D(uNoise, w * 2.7 - vec2(uTime * 0.05, uTime * 0.11)).r * 0.45;
            float d = vHalf.y > R * 1.5 ? max(abs(vQ.x) / vHalf.x, abs(vQ.y) / vHalf.y) : length(vQ) / R;
            float body = smoothstep(1.02, 0.7, d + (n - 0.5) * 1.1);
            float heat = n + (1.0 - d) * 0.1;
            col = mix(vec3(0.13, 0.04, 0.035), vec3(0.95, 0.2, 0.02), smoothstep(0.43, 0.56, heat));
            col = mix(col, vec3(1.0, 0.74, 0.2), smoothstep(0.56, 0.68, heat));
            a = body * mix(0.62, 0.97, smoothstep(0.43, 0.56, heat));
          } else {
            float n = texture2D(uNoise, vQ * 0.24 + vec2(uTime * 0.05, seed * 5.0)).r;
            float d = length(vQ) / R;
            float body = smoothstep(1.0, 0.86, d + (n - 0.5) * 0.6);
            float bub = smoothstep(0.6, 0.66, texture2D(uNoise, vQ * 0.55 + uTime * 0.06).r);
            col = mix(col, vec3(0.92, 1.0, 0.55), bub * 0.7);
            a = body * 0.7;
          }
          a *= vCol.a;
          if (a < 0.005) discard;
          gl_FragColor = vec4(col, a);
          #include <colorspace_fragment>
        }`});this.quads=new rb(t?48:320,{iBox:4,iKind:4,iCol:4},n,t?6:2),e.add(this.quads.mesh)}add(e,t,n,r,i,a,o,s,c=0,l=0){let u=this.quads.next();if(u<0)return;let d=this.quads.data;d[u]=t,d[u+1]=n,d[u+2]=r,d[u+3]=i,d[u+4]=e,d[u+5]=a,d[u+6]=c,d[u+7]=l,d[u+8]=o.r,d[u+9]=o.g,d[u+10]=o.b,d[u+11]=s}dispose(){this.quads.dispose()}},ub=class{quads;constructor(e){let t=new gg({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
        attribute vec4 iA; attribute vec4 iB; attribute vec4 iCol; varying vec2 vQ; varying vec4 vCol;
        void main() {
          vec4 a = viewMatrix * vec4(iA.xyz, 1.0), b = viewMatrix * vec4(iB.xyz, 1.0);
          vec4 p = mix(a, b, position.y * 0.5 + 0.5);
          vec2 dir = normalize(b.xy - a.xy + vec2(0.0001, 0.0));
          p.xy += vec2(-dir.y, dir.x) * position.x * mix(iA.w, iB.w, position.y * 0.5 + 0.5);
          p.z += 0.15;
          gl_Position = projectionMatrix * p;
          vQ = position.xy; vCol = iCol;
        }`,fragmentShader:`
        varying vec2 vQ; varying vec4 vCol;
        void main() {
          float mid = 1.0 - abs(vQ.x);
          float paint = step(vCol.a, 0.0);
          float a = mix(pow(mid, 1.6), smoothstep(0.0, 0.45, mid), paint) * abs(vCol.a) * smoothstep(-1.0, 0.1, vQ.y);
          gl_FragColor = vec4(mix(vCol.rgb + pow(mid, 6.0) * 0.6, mix(vCol.rgb, vec3(1.0), smoothstep(0.35, 0.85, mid)), paint), a);
          #include <colorspace_fragment>
          gl_FragColor.rgb *= a;
          gl_FragColor.a *= paint;
        }`});this.quads=new rb(700,{iA:4,iB:4,iCol:4},t,7),e.add(this.quads.mesh)}add(e,t,n,r,i,a,o,s,c,l){let u=this.quads.next();if(u<0)return;let d=this.quads.data;d[u]=e,d[u+1]=n,d[u+2]=-t,d[u+3]=r,d[u+4]=i,d[u+5]=o,d[u+6]=-a,d[u+7]=s,d[u+8]=c.r,d[u+9]=c.g,d[u+10]=c.b,d[u+11]=l}dispose(){this.quads.dispose()}},db=class{quads;constructor(e){let t=new gg({transparent:!0,depthWrite:!1,side:2,uniforms:{uTime:c6.uTime},vertexShader:`
        attribute vec4 iAt; attribute vec4 iCol; varying vec2 vQ; varying vec4 vCol; varying float vW;
        void main() {
          vQ = vec2(position.x, position.y * 0.5 + 0.5); vCol = iCol; vW = iAt.z;
          gl_Position = projectionMatrix * viewMatrix * vec4(iAt.x + position.x * iAt.z, vQ.y * iAt.w, -iAt.y, 1.0);
        }`,fragmentShader:`
        uniform float uTime; varying vec2 vQ; varying vec4 vCol; varying float vW;
        void main() {
          float u = vQ.x * vW;
          float sheen = smoothstep(0.55, 1.0, sin((u + vQ.y * 0.9) * 2.6 - uTime * 2.2));
          float rim = smoothstep(0.93, 1.0, vQ.y) + smoothstep(0.05, 0.0, vQ.y);
          float a = mix(0.62, 0.3, vQ.y) + sheen * 0.16 + rim * 0.35;
          gl_FragColor = vec4(mix(vCol.rgb, vec3(1.0), sheen * 0.3 + rim * 0.45), a * vCol.a);
          #include <colorspace_fragment>
        }`});this.quads=new rb(16,{iAt:4,iCol:4},t,5),e.add(this.quads.mesh)}add(e,t,n,r,i,a){let o=this.quads.next();if(o<0)return;let s=this.quads.data;s[o]=e,s[o+1]=t,s[o+2]=n,s[o+3]=r,s[o+4]=i.r,s[o+5]=i.g,s[o+6]=i.b,s[o+7]=a}},fb=class{mesh;#e;#t;#n;#r;n=0;cap;constructor(e,t=700){this.cap=t;let n=new i1,r=new cd;r.setAttribute(`position`,new vu(new Float32Array([[0,0,.5],[.5,0,-.2],[0,.5,-.2],[0,0,.5],[0,.5,-.2],[-.5,0,-.2],[0,0,-.5],[0,.5,-.2],[.5,0,-.2],[0,0,-.5],[-.5,0,-.2],[0,.5,-.2],[0,0,.5],[-.5,0,-.2],[.5,0,-.2],[0,0,-.5],[.5,0,-.2],[-.5,0,-.2]].flat()),3)),n.setAttribute(`position`,r.getAttribute(`position`)),this.#e=new Float32Array(t*4),this.#t=new Float32Array(t*4),this.#n=new Float32Array(t*4);for(let[e,t]of[[`iAt`,this.#e],[`iDir`,this.#t],[`iCol`,this.#n]]){let r=new bf(t,4);r.setUsage(ro),n.setAttribute(e,r)}n.instanceCount=0,this.#r=n;let i=new gg({vertexShader:`
        attribute vec4 iAt; attribute vec4 iDir; attribute vec4 iCol; varying vec3 vCol; varying float vL;
        void main() {
          vec3 f = normalize(iDir.xyz);
          vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0), f) + vec3(0.0001, 0.0, 0.0));
          vec3 u = cross(f, r);
          vec3 p = iAt.xyz + r * position.x * iAt.w + u * position.y * iAt.w + f * position.z * iDir.w;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
          vL = 0.72 + position.y * 0.9 + position.z * 0.3;
          vCol = iCol.rgb;
        }`,fragmentShader:`varying vec3 vCol; varying float vL; void main() { gl_FragColor = vec4(vCol * vL, 1.0); 
#include <colorspace_fragment>
 }`});this.mesh=new gf(n,i),this.mesh.frustumCulled=!1,e.add(this.mesh)}add(e,t,n,r,i,a,o,s,c){if(this.n>=this.cap)return;let l=this.n++*4;this.#e[l]=e,this.#e[l+1]=n,this.#e[l+2]=-t,this.#e[l+3]=o,this.#t[l]=r,this.#t[l+1]=a,this.#t[l+2]=-i,this.#t[l+3]=s,this.#n[l]=c.r,this.#n[l+1]=c.g,this.#n[l+2]=c.b}end(){this.#r.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of[`iAt`,`iDir`,`iCol`]){let t=this.#r.getAttribute(e);t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=this.n>0}}dispose(){this.#r.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},J={body:0,legL:1,legR:2,armL:3,armR:4,head:5,cloth:6,glow:7,glowR:8,flag:9,wheel:10,door:11,eyes:12},pb=new Ts,mb=new ns,hb=new cc,gb=new G,_b=new G,vb=new G,yb=new G,bb=new G,xb=new G,Sb=new cl,Cb=class{#e=[];#t=[];#n=[];#r=[];#i=0;#a=[0,0,0];#o=new Ts;on(e,t=0,n=0,r=0){return this.#i=e,this.#a=[t,n,r],this}frame(e){return e?this.#o.copy(wb(e)):this.#o.identity(),this}add(e,t,n={},r=!1){pb.multiplyMatrices(this.#o,wb(n));let i=pb.determinant()<0,a=e.index?e.toNonIndexed():e,o=a.getAttribute(`position`),s=a.getAttribute(`normal`);Sb.set(t);let c=new Ts().copy(pb).invert().transpose();for(let e=0;e<o.count;e+=3){let t=i?[e,e+2,e+1]:[e,e+1,e+2];if(vb.fromBufferAttribute(o,t[0]).applyMatrix4(pb),yb.fromBufferAttribute(o,t[1]).applyMatrix4(pb),bb.fromBufferAttribute(o,t[2]).applyMatrix4(pb),xb.copy(yb).sub(vb).cross(gb.copy(bb).sub(vb)).normalize(),!(xb.lengthSq()<.5))for(let e=0;e<3;e++){let n=e===0?vb:e===1?yb:bb;this.#e.push(n.x,n.y,n.z),r?(_b.fromBufferAttribute(s,t[e]).transformDirection(c),this.#t.push(_b.x,_b.y,_b.z)):this.#t.push(xb.x,xb.y,xb.z),this.#n.push(Sb.r,Sb.g,Sb.b),this.#r.push(...this.#a,this.#i)}}return this}box(e,t,n,r,i={},a=1){let o=new bp(e,t,n);if(a!==1){let e=o.getAttribute(`position`);for(let t=0;t<e.count;t++)e.getY(t)>0&&e.setXYZ(t,e.getX(t)*a,e.getY(t),e.getZ(t)*a)}return this.add(o,r,i)}bevel(e,t,n,r,i,a={}){return this.add(Tb(e,t,n,r),i,a)}tube(e,t,n,r,i,a={},o=!0){return this.add(new xp(e,t,n,r,1),i,a,o&&r>5)}ball(e,t,n={},r=9,i=7){return this.add(new sg(e,r,i),t,n,!0)}dome(e,t,n={},r=10,i=.5){return this.add(new sg(e,r,5,0,Math.PI*2,0,Math.PI*i),t,n,!0)}cone(e,t,n,r,i={}){return this.add(new xp(0,e,t,n,1),r,i,!1)}lathe(e,t,n,r={},i=!0){let a=new ag(e.map(([e,t])=>new W(e,t)),t);return this.add(a,n,r,i)}plate(e,t,n,r={}){let i=new ng(new vm(e.map(([e,t])=>new W(e,t))),{depth:t,bevelEnabled:!1});return i.translate(0,0,-t/2),this.add(i,n,r)}sheet(e,t,n={}){let r=[];for(let t=1;t<e.length-1;t++)r.push(...e[0],...e[t],...e[t+1],...e[0],...e[t+1],...e[t]);let i=new cd;return i.setAttribute(`position`,new vu(new Float32Array(r),3)),i.computeVertexNormals(),this.add(i,t,n)}get triangles(){return this.#e.length/9}build(e=.45){let t=this.#e.length/3,n=new Float32Array(this.#e),r=new Float32Array(this.#t),i=new Float32Array(this.#n),a=.001;for(let e=0;e<t;e++)a=Math.max(a,n[e*3+1]);let o=new Map,s=[];for(let c=0;c<t;c++){let t=n[c*3+1]/Math.min(a,1.6),l=r[c*3+1],u=this.#r[c*4+3],d=u===J.glow||u===J.glowR||u===J.eyes?1:1-e*(1-Math.min(1,Math.max(0,t*1.25+.1)))+l*.1;i[c*3]*=d,i[c*3+1]*=d,i[c*3+2]*=d;let f=`${Math.round(n[c*3]*500)},${Math.round(n[c*3+1]*500)},${Math.round(n[c*3+2]*500)},${u}`;s.push(f);let p=o.get(f);p?(p[0]+=r[c*3],p[1]+=r[c*3+1],p[2]+=r[c*3+2]):o.set(f,[r[c*3],r[c*3+1],r[c*3+2]])}let c=new Float32Array(t*3);for(let e=0;e<t;e++){let t=o.get(s[e]),n=Math.hypot(...t)||1;c[e*3]=t[0]/n,c[e*3+1]=t[1]/n,c[e*3+2]=t[2]/n}let l=new cd;return l.setAttribute(`position`,new vu(n,3)),l.setAttribute(`normal`,new vu(r,3)),l.setAttribute(`color`,new vu(i,3)),l.setAttribute(`aHull`,new vu(c,3)),l.setAttribute(`aLimb`,new vu(new Float32Array(this.#r),4)),l}};function wb(e){return hb.set(e.rx??0,e.ry??0,e.rz??0,`YXZ`),new Ts().compose(new G(e.x??0,e.y??0,e.z??0),mb.setFromEuler(hb),new G(e.sx??1,e.sy??1,e.sz??1))}function Tb(e,t,n,r){let i=e/2,a=t/2,o=n/2,s=[],c=(e,t,n,r,i)=>{let a=new G().subVectors(t,e).cross(new G().subVectors(n,e)).dot(i)>=0?[e,t,n,e,n,r]:[e,n,t,e,r,n];for(let e of a)s.push(e.x,e.y,e.z)},l=(e,t,n)=>new G(e,t,n);for(let e of[-1,1]){c(l(e*i,-a+r,-o+r),l(e*i,a-r,-o+r),l(e*i,a-r,o-r),l(e*i,-a+r,o-r),l(e,0,0)),c(l(-i+r,e*a,-o+r),l(i-r,e*a,-o+r),l(i-r,e*a,o-r),l(-i+r,e*a,o-r),l(0,e,0)),c(l(-i+r,-a+r,e*o),l(i-r,-a+r,e*o),l(i-r,a-r,e*o),l(-i+r,a-r,e*o),l(0,0,e));for(let t of[-1,1]){c(l(e*i,t*(a-r),-o+r),l(e*i,t*(a-r),o-r),l(e*(i-r),t*a,o-r),l(e*(i-r),t*a,-o+r),l(e,t,0)),c(l(e*i,-a+r,t*(o-r)),l(e*i,a-r,t*(o-r)),l(e*(i-r),a-r,t*o),l(e*(i-r),-a+r,t*o),l(e,0,t)),c(l(-i+r,e*a,t*(o-r)),l(i-r,e*a,t*(o-r)),l(i-r,e*(a-r),t*o),l(-i+r,e*(a-r),t*o),l(0,e,t));for(let n of[-1,1]){let c=l(e*i,t*(a-r),n*(o-r)),u=l(e*(i-r),t*a,n*(o-r)),d=l(e*(i-r),t*(a-r),n*o),f=new G().subVectors(u,c).cross(new G().subVectors(d,c));for(let r of f.dot(l(e,t,n))>=0?[c,u,d]:[c,d,u])s.push(r.x,r.y,r.z)}}}let u=new cd;return u.setAttribute(`position`,new vu(new Float32Array(s),3)),u.computeVertexNormals(),u}var Y={steel:`#b9c6d2`,steelDark:`#7d8b9b`,iron:`#5a626d`,black:`#2b2d35`,brass:`#e0a83c`,gold:`#f5c653`,wood:`#8a5a33`,woodDark:`#5d3a22`,leather:`#7a4a2b`,leatherDark:`#4a2e20`,skin:`#e8b48c`,cream:`#f1e6cc`,linen:`#d8c39a`,blue:`#2f6fc4`,blueDeep:`#1f4a92`,blueLight:`#5fa3ea`,teal:`#1f8f8a`,purple:`#6b4bc0`,rust:`#b2452a`,rustDark:`#7c2c1f`,rustLight:`#d9683a`,scab:`#5b2a22`,ash:`#8f8078`,bone:`#d9cbb0`,ember:`#ffb13d`,hot:`#ff6a2a`};function Eb(e,t){let n=t.bulk??1,r=t.legs??Y.leatherDark,i=t.boots??Y.black;for(let[a,o]of[[J.legL,.11*n],[J.legR,-.11*n]])t.robe?(e.on(a,o,.2,0),e.box(.15,.11,.24,i,{x:o,y:.055,z:.16},.86)):(e.on(a,o,.4,0),e.tube(.085*n,.075*n,.26,6,r,{x:o,y:.27}),e.box(.16*n,.14,.25,i,{x:o,y:.07,z:.03},.86));e.on(J.body),e.tube(.21*n,.29*n,.24,8,t.skirt??t.cloth,{y:.43,sz:.82}),e.tube(.23*n,.21*n,.32,8,t.cloth,{y:.68,sz:.8}),e.tube(.225*n,.225*n,.055,8,t.belt??Y.brass,{y:.535,sz:.86});let a=t.arms??t.cloth,o=t.hands??Y.skin;return e.on(J.armL,.25*n,.8,0),e.tube(.075,.07,.3,6,a,{x:.27*n,y:.68,z:.05,rx:-.45}),e.ball(.07,o,{x:.27*n,y:.55,z:.13},6,4),e.ball(.1,a,{x:.25*n,y:.81},7,5),e.on(J.armR,-.25*n,.8,0),t.grip?(e.tube(.075,.07,.3,6,a,{x:-.25*n,y:.7,z:.12,rx:-1}),e.ball(.07,o,{x:-.25*n,y:.63,z:.25},6,4)):(e.tube(.075,.07,.3,6,a,{x:-.27*n,y:.68,z:.05,rx:-.45}),e.ball(.07,o,{x:-.27*n,y:.55,z:.13},6,4)),e.ball(.1,a,{x:-.25*n,y:.81},7,5),e}function e8(e,t=Y.skin,n=.175){return e.on(J.head,0,.84,0),e.ball(n,t,{y:.99},9,7),e}function t8(e,t,n=.99,r=.165,i=.065,a=.032){return e.on(J.eyes,0,.84,0),e.ball(a,t,{x:i,y:n,z:r},5,4),e.ball(a,t,{x:-i,y:n,z:r},5,4),e}function n8(e,t=.985,n=.162){return t8(e,`#2b1c1a`,t,n,.062,.024)}function r8(e,t,n=.42,r=.62){return e.on(J.cloth,0,.84,-.18),e.sheet([[-n*.42,.86,-.17],[n*.42,.86,-.17],[n*.62,.86-r,-.3],[0,.84-r,-.36],[-n*.62,.86-r,-.3]],t),e}function i8(e,t,n=.1){e.on(J.body),e.tube(.085,.07,.36,6,Y.leather,{x:n,y:.74,z:-.22,rz:-.35,rx:.12});for(let r=0;r<3;r++)e.box(.035,.14,.035,t,{x:n+.07+(r-1)*.04,y:.98,z:-.24+r%2*.05,rz:-.35});return e}function a8(e,t,n=1.24,r=.26){return e.on(J.head,0,.84,0),e.ball(.075,t,{y:n,z:-.03,sy:1.1,sz:1.3},6,5),e.ball(.07,t,{y:n-.02,z:-.13,sz:r*6,sy:.9},6,5),e.ball(.05,t,{y:n-.1,z:-.27,sy:1.6},6,4),e}var o8={militia(){let e=Eb(new Cb,{cloth:Y.linen,skirt:`#b99c6b`,legs:`#6d5a42`,boots:Y.leather,belt:Y.blue,arms:Y.linen});return n8(e8(e)),e.lathe([[.37,1.04],[.36,1.07],[.17,1.12],[.14,1.22],[0,1.27]],10,`#efcb62`,{}),e.lathe([[.175,1.105],[.17,1.15]],10,Y.blue,{}),e.on(J.armR,-.25,.8,0),e.tube(.012,.012,.4,4,Y.leatherDark,{x:-.31,y:.72,z:.2,rz:.5},!1),e.ball(.055,Y.ash,{x:-.4,y:.9,z:.2},6,4),e.on(J.body),e.box(.2,.18,.12,Y.leather,{x:.24,y:.47,z:-.06,rz:.1}),e},crossbow(){let e=Eb(new Cb,{cloth:Y.blue,skirt:Y.blueDeep,legs:`#4b4f63`,grip:!0,arms:Y.blueLight,hands:Y.leather});return n8(e8(e)),e.lathe([[.31,1.03],[.32,1.05],[.185,1.1],[.165,1.2],[.09,1.28],[0,1.3]],12,Y.steel,{}),e.lathe([[.19,1.09],[.185,1.13]],12,Y.brass,{}),i8(e,Y.cream),e.on(J.armR,-.25,.8,0),e.box(.07,.07,.56,Y.wood,{x:-.08,y:.68,z:.36}),e.box(.6,.045,.06,Y.steelDark,{x:-.08,y:.7,z:.58}),e.box(.045,.045,.2,Y.steelDark,{x:.21,y:.7,z:.5,ry:.6}),e.box(.045,.045,.2,Y.steelDark,{x:-.37,y:.7,z:.5,ry:-.6}),e},longbow(){let e=Eb(new Cb,{cloth:Y.teal,skirt:`#17706d`,legs:`#5a4a35`,boots:Y.leather,belt:Y.leatherDark,arms:Y.cream});e8(e),e.lathe([[.215,.86],[.225,.99],[.19,1.13],[.09,1.25],[0,1.3]],9,Y.teal,{z:-.03}),e.ball(.155,Y.skin,{y:1,z:.075},8,6),e.ball(.15,`#17706d`,{y:.93,z:.095,sy:.75},8,5),n8(e,1.045,.215),e.cone(.09,.28,6,`#17706d`,{y:1.2,z:-.2,rx:-1.9}),r8(e,Y.teal,.44,.5),i8(e,`#ffffff`,.08),e.on(J.armL,.25,.8,0);let t=`#c98f4a`;return e.box(.045,.4,.055,t,{x:.33,y:.72,z:.3}),e.box(.04,.34,.045,t,{x:.33,y:1.06,z:.23,rx:-.42}),e.box(.04,.34,.045,t,{x:.33,y:.38,z:.23,rx:.42}),e.box(.012,.96,.012,Y.cream,{x:.33,y:.72,z:.16}),e},shield(){let e=Eb(new Cb,{cloth:Y.steelDark,skirt:Y.blue,legs:Y.iron,boots:Y.steelDark,bulk:1.16,arms:Y.steel,hands:Y.steelDark});e8(e,Y.steel,.17),e.tube(.19,.205,.3,9,Y.steel,{y:1.01}),e.tube(.12,.19,.07,9,Y.steel,{y:1.19}),e.box(.05,.26,.03,Y.brass,{y:1.02,z:.195}),e.box(.3,.035,.03,Y.black,{y:1.05,z:.185}),a8(e,Y.blueLight,1.27),r8(e,Y.blueDeep,.5,.56),e.on(J.armL,.25,.8,0);let t=[[-.36,.38],[.36,.38],[.37,-.02],[.22,-.36],[0,-.52],[-.22,-.36],[-.37,-.02]];return e.plate(t,.07,Y.gold,{x:.1,y:.66,z:.36}),e.plate(t.map(([e,t])=>[e*.86,t*.87+.005]),.09,Y.blue,{x:.1,y:.66,z:.365}),e.box(.09,.66,.03,Y.cream,{x:.1,y:.64,z:.42}),e.box(.52,.09,.03,Y.cream,{x:.1,y:.78,z:.42}),e.on(J.armR,-.25,.8,0),e.box(.05,.46,.09,Y.steel,{x:-.33,y:.76,z:.26,rx:.5}),e.box(.2,.045,.06,Y.brass,{x:-.33,y:.57,z:.16,rx:.5}),e},halberd(){let e=Eb(new Cb,{cloth:Y.steel,skirt:Y.cream,legs:Y.steelDark,boots:Y.steelDark,bulk:1.1,grip:!0,arms:Y.steel,hands:Y.steelDark});return e.on(J.body),e.ball(.15,Y.steel,{x:.29,y:.86,sy:.75},7,5),e.ball(.15,Y.steel,{x:-.29,y:.86,sy:.75},7,5),n8(e8(e,Y.skin,.165),.965,.155),e.dome(.21,Y.steel,{y:1,sz:1.12},10,.55),e.box(.26,.05,.2,Y.steel,{y:1,z:-.2,rx:-.35}),a8(e,Y.cream,1.24,.34),e.on(J.armR,-.25,.8,0),e.tube(.028,.028,1.7,6,Y.wood,{x:-.25,y:.86,z:.27,rx:.12},!1),e.frame({x:-.25,y:1.5,z:.34,rx:.12}),e.plate([[.02,-.17],[.27,-.23],[.33,0],[.27,.23],[.02,.14]],.035,Y.steel,{ry:-1.2}),e.plate([[-.02,-.06],[-.19,.02],[-.02,.08]],.035,Y.steel,{ry:-1.2}),e.cone(.05,.34,4,Y.steel,{y:.33}),e.frame(),e},gonne(){let e=Eb(new Cb,{cloth:Y.blueDeep,skirt:Y.gold,legs:Y.cream,boots:Y.leatherDark,grip:!0,arms:Y.gold,hands:Y.skin});e.on(J.body),e.box(.1,.52,.03,Y.leather,{y:.7,z:.2,rz:.7});for(let t=0;t<4;t++)e.tube(.028,.028,.1,5,Y.brass,{x:-.13+t*.085,y:.82-t*.075,z:.225});return n8(e8(e)),e.lathe([[.36,1.08],[.36,1.11],[.18,1.13],[.17,1.22],[0,1.25]],9,Y.blueDeep,{rz:.12}),e.ball(.075,`#ffffff`,{x:.17,y:1.24,z:-.08,sz:2.4,sy:.8,rx:.25},6,5),e.ball(.07,`#ffffff`,{x:.2,y:1.2,z:-.28,sz:1.8,sy:.7,rx:-.3},6,5),e.on(J.armR,-.25,.8,0),e.tube(.052,.06,.92,7,Y.iron,{x:-.13,y:.76,z:.52,rx:1.5}),e.tube(.075,.07,.1,7,Y.brass,{x:-.13,y:.79,z:.96,rx:1.5}),e.box(.09,.13,.44,Y.wood,{x:-.13,y:.7,z:.1,rx:-.1}),e},alchemist(){let e=Eb(new Cb,{cloth:`#6a7a3a`,skirt:`#53602d`,legs:Y.leatherDark,boots:Y.black,belt:Y.leather,arms:`#7f9145`,hands:Y.leatherDark});return e8(e,Y.leather,.175),e.dome(.2,Y.leatherDark,{y:1},9,.6),e.cone(.075,.24,6,Y.linen,{y:.95,z:.24,rx:1.75}),e.on(J.glow),e.tube(.055,.055,.04,8,`#b7ff6b`,{x:.075,y:1.02,z:.17,rx:1.4}),e.tube(.055,.055,.04,8,`#b7ff6b`,{x:-.075,y:1.02,z:.17,rx:1.4}),e.on(J.body),e.tube(.05,.05,.3,6,Y.brass,{x:.14,y:1,z:-.3}),e.box(.36,.1,.2,Y.wood,{y:.55,z:-.29}),e.on(J.glow),e.ball(.19,`#8dff5a`,{y:.78,z:-.31},9,7),e.on(J.body),e.tube(.07,.09,.1,7,Y.brass,{y:.99,z:-.31}),e.on(J.glowR,-.25,.8,0),e.ball(.09,`#c8ff70`,{x:-.29,y:.55,z:.22},7,5),e},storm(){let e=Eb(new Cb,{cloth:Y.purple,skirt:`#4d34a0`,boots:Y.black,belt:Y.gold,grip:!0,arms:`#8364dd`,robe:!0});return e.on(J.body),e.tube(.22,.37,.46,9,`#4d34a0`,{y:.3,sz:.9}),e.tube(.36,.375,.05,9,Y.gold,{y:.09,sz:.9}),n8(e8(e,Y.skin,.165),.99,.155),e.lathe([[.3,1.04],[.29,1.07],[.17,1.12],[.1,1.33],[0,1.6]],9,Y.purple,{rx:-.14}),e.lathe([[.185,1.1],[.17,1.15]],9,Y.gold,{rx:-.14}),e.on(J.armR,-.25,.8,0),e.tube(.028,.03,1.25,6,Y.woodDark,{x:-.27,y:.72,z:.27},!1),e.tube(.09,.03,.14,5,Y.gold,{x:-.27,y:1.36,z:.27}),e.on(J.glowR,-.25,.8,0),e.ball(.115,`#8ff2ff`,{x:-.27,y:1.48,z:.27},8,6),e},mender(){let e=Eb(new Cb,{cloth:`#fbf6e8`,skirt:Y.cream,boots:Y.leather,belt:Y.teal,grip:!0,arms:Y.cream,robe:!0});return e.on(J.body),e.tube(.22,.34,.42,9,`#fbf6e8`,{y:.3,sz:.88}),e.tube(.33,.345,.05,9,Y.teal,{y:.11,sz:.88}),e.tube(.15,.15,.04,10,Y.teal,{y:.68,z:-.2,rx:1.57}),e.box(.2,.06,.05,`#ffffff`,{y:.68,z:-.215}),e.box(.06,.2,.05,`#ffffff`,{y:.68,z:-.215}),e8(e),e.lathe([[.25,.86],[.23,1],[.2,1.13],[.1,1.2],[0,1.21]],9,`#fbf6e8`,{z:-.03}),e.ball(.155,Y.skin,{y:.98,z:.09},8,6),n8(e,1,.232),e.lathe([[.26,.86],[.255,.91]],9,Y.teal,{z:-.03}),e.on(J.armR,-.25,.8,0),e.tube(.026,.026,1.1,6,Y.wood,{x:-.27,y:.74,z:.27},!1),e.box(.03,.03,.2,Y.wood,{x:-.27,y:1.27,z:.35}),e.tube(.05,.1,.05,6,Y.brass,{x:-.27,y:1.21,z:.44}),e.on(J.glowR,-.25,.8,0),e.tube(.075,.075,.13,6,`#ffe08a`,{x:-.27,y:1.12,z:.44}),e},sapper(){let e=Eb(new Cb,{cloth:`#b9772f`,skirt:Y.leather,legs:`#4b4f63`,boots:Y.leatherDark,bulk:1.08,grip:!0,arms:Y.blue,hands:Y.leatherDark});return e8(e),e.ball(.12,`#6b3b1c`,{y:.92,z:.09,sy:.9},7,5),n8(e,1.01,.163),e.dome(.21,Y.brass,{y:1},9,.52),e.lathe([[.25,1.02],[.24,1.05],[.2,1.06]],9,Y.brass,{}),e.tube(.03,.03,.09,5,Y.cream,{y:1.13,z:.18}),e.on(J.eyes,0,.84,0),e.ball(.045,Y.ember,{y:1.21,z:.18,sy:1.5},5,4),e.on(J.body),e.bevel(.42,.42,.22,.04,Y.wood,{y:.74,z:-.3}),e.box(.46,.06,.24,Y.leatherDark,{y:.84,z:-.3}),e.tube(.03,.03,.5,5,Y.steelDark,{x:.16,y:1,z:-.32,rz:-.2}),e.tube(.03,.03,.42,5,Y.woodDark,{x:-.1,y:1,z:-.32,rz:.15}),e.on(J.armR,-.25,.8,0),e.tube(.03,.03,.74,6,Y.woodDark,{x:-.27,y:.85,z:.28,rx:.25},!1),e.bevel(.16,.17,.36,.03,Y.iron,{x:-.27,y:1.2,z:.36,rx:.25}),e}},s8=`#ffb347`;function c8(e,t=1,n=Y.rust,r=!1){return Eb(e,{cloth:n,skirt:Y.rustDark,legs:Y.scab,boots:Y.black,belt:Y.black,bulk:t,arms:Y.ash,hands:Y.ash,robe:r})}var l8={rustling(){let e=c8(new Cb);return e8(e,Y.ash,.17),t8(e,s8),e.on(J.head,0,.84,0),e.dome(.205,Y.rustDark,{y:1.02,rz:.12},8,.5),e.lathe([[.22,1],[.215,1.05]],8,Y.rustLight,{rz:.12}),e.cone(.05,.14,5,Y.iron,{y:1.26,rz:.12}),e.on(J.armR,-.25,.8,0),e.tube(.025,.025,.3,5,Y.woodDark,{x:-.29,y:.6,z:.24,rx:.9},!1),e.plate([[-.06,0],[.12,-.02],[.14,.34],[-.03,.4]],.035,Y.iron,{x:-.29,y:.68,z:.34,rx:.9,ry:1.57}),e},hound(){let e=new Cb,t=`#6e2f22`;e.on(J.body),e.ball(.22,t,{y:.48,z:.02,sz:2.1,sy:.95},9,6),e.ball(.21,Y.rustDark,{y:.53,z:.24,sz:1.1},8,6);for(let t=0;t<5;t++)e.cone(.055,.26-Math.abs(t-1.5)*.035,4,Y.bone,{y:.74-t*.02,z:.24-t*.15,rx:-.6});e.on(J.cloth,0,.55,-.4),e.cone(.05,.42,5,t,{y:.62,z:-.56,rx:-2.2});for(let[n,r,i]of[[J.legL,.14,.28],[J.legR,-.14,.28],[J.legR,.14,-.28],[J.legL,-.14,-.28]])e.on(n,r,.42,i),e.tube(.07,.045,.34,5,t,{x:r,y:.26,z:i}),e.box(.1,.09,.15,Y.black,{x:r,y:.045,z:i+.03});return e.on(J.head,0,.55,.4),e.ball(.155,t,{y:.62,z:.5,sz:1.15},8,6),e.box(.16,.12,.25,Y.scab,{y:.57,z:.68},.8),e.box(.13,.03,.2,Y.bone,{y:.51,z:.7}),e.cone(.05,.16,4,t,{x:.09,y:.79,z:.44,rz:-.3}),e.cone(.05,.16,4,t,{x:-.09,y:.79,z:.44,rz:.3}),e.on(J.eyes,0,.55,.4),e.ball(.035,s8,{x:.075,y:.67,z:.62},5,4),e.ball(.035,s8,{x:-.075,y:.67,z:.62},5,4),e},ironclad(){let e=`#6b7079`,t=Eb(new Cb,{cloth:e,skirt:Y.rustDark,legs:Y.iron,boots:Y.black,belt:Y.rustLight,bulk:1.32,arms:Y.iron,hands:Y.black});t.on(J.body),t.bevel(.58,.3,.46,.06,e,{y:.78});for(let e of[-.4,.4])t.dome(.23,Y.steelDark,{x:e,y:.82,sy:.85},9,.55),t.lathe([[.235,0],[.24,.05]],9,Y.rustLight,{x:e,y:.79}),t.cone(.05,.2,5,Y.bone,{x:e*1.15,y:1.06,rz:e>0?-.4:.4});t.on(J.head,0,.84,0),t.tube(.17,.2,.3,8,Y.steelDark,{y:1.04}),t.cone(.18,.14,8,e,{y:1.26}),t.box(.05,.3,.05,Y.rustLight,{y:1.1,z:.18}),t.on(J.eyes,0,.84,0),t.box(.24,.045,.03,Y.hot,{y:1.07,z:.185}),t.on(J.armR,-.33,.8,0),t.tube(.035,.035,.62,6,Y.woodDark,{x:-.4,y:.72,z:.24,rx:.5},!1),t.ball(.15,Y.iron,{x:-.4,y:1.02,z:.4},7,5);for(let e=0;e<5;e++){let n=e/5*Math.PI*2;t.cone(.045,.12,4,Y.bone,{x:-.4+Math.cos(n)*.16,y:1.02+Math.sin(n)*.16,z:.42,rz:n-Math.PI/2})}return t},door(){let e=c8(new Cb,1.12);e8(e,Y.ash,.165),e.dome(.2,Y.leatherDark,{y:1.02},8,.55),t8(e,s8,1,.16),e.on(J.door),e.box(1,1.12,.1,Y.wood,{y:.62,z:.44,rx:-.12});for(let t=-2;t<=2;t++)e.box(.02,1.1,.12,Y.woodDark,{x:t*.2,y:.62,z:.44,rx:-.12});for(let t of[.26,.98])e.box(1.06,.1,.14,Y.iron,{y:t,z:.44-(t-.62)*.12,rx:-.12});e.tube(.09,.09,.04,8,Y.rustLight,{x:.3,y:.62,z:.52,rx:1.45});for(let t of[-.42,.42])for(let n of[.26,.98])e.ball(.045,Y.rustLight,{x:t,y:n,z:.53-(n-.62)*.12},5,4);return e},quiller(){let e=c8(new Cb,.94,`#8c3b2a`);e8(e,Y.ash,.16),t8(e,`#ff8f6b`,.98,.15),e.on(J.head,0,.84,0),e.lathe([[.2,.88],[.2,1.02],[.15,1.14],[0,1.2]],8,Y.scab,{z:-.03}),e.on(J.body);for(let t=0;t<7;t++){let n=(t/6-.5)*2.1;e.cone(.03,.62,4,t%2?Y.bone:Y.rustLight,{x:Math.sin(n)*.32,y:.86+Math.cos(n)*.34,z:-.2,rz:-n})}return e.on(J.armL,.24,.8,0),e.box(.04,.3,.05,Y.bone,{x:.31,y:.7,z:.28}),e.box(.035,.28,.04,Y.bone,{x:.31,y:.95,z:.21,rx:-.5}),e.box(.035,.28,.04,Y.bone,{x:.31,y:.45,z:.21,rx:.5}),e},keg(){let e=c8(new Cb,1.05,`#5b4038`);e8(e,Y.ash,.165),t8(e,`#fff08a`,.97,.15,.065,.042),e.on(J.body),e.tube(.25,.25,.5,10,`#c0392b`,{y:.92,z:-.3,rz:1.57}),e.tube(.285,.285,.2,10,`#d8483a`,{y:.92,z:-.3,rz:1.57});for(let t of[-.19,.19])e.tube(.275,.275,.05,10,Y.black,{x:t,y:.92,z:-.3,rz:1.57});return e.tube(.02,.02,.22,5,Y.cream,{y:1.27,z:-.3}),e.on(J.glow),e.ball(.075,`#fff1a0`,{y:1.4,z:-.3},6,5),e},chanter(){let e=c8(new Cb,1,`#8b2f4c`,!0);return e.on(J.body),e.tube(.22,.36,.46,9,`#6d2039`,{y:.3,sz:.9}),e.tube(.35,.365,.05,9,Y.bone,{y:.09,sz:.9}),e8(e,Y.ash,.155),t8(e,`#c8ff70`,.99,.145),e.on(J.head,0,.84,0),e.plate([[-.17,0],[.17,0],[.2,.24],[0,.52],[-.2,.24]],.2,`#8b2f4c`,{y:1.06}),e.plate([[-.04,0],[.04,0],[.04,.36],[-.04,.36]],.23,Y.bone,{y:1.08}),e.on(J.armR,-.25,.8,0),e.tube(.028,.028,1.2,6,Y.iron,{x:-.3,y:.76,z:.26},!1),e.box(.3,.035,.035,Y.iron,{x:-.3,y:1.34,z:.3}),e.tube(.09,.07,.13,7,Y.brass,{x:-.42,y:1.16,z:.3}),e.on(J.glowR,-.25,.8,0),e.ball(.07,`#c8ff70`,{x:-.42,y:1.26,z:.3},6,5),e},caller(){let e=c8(new Cb,1.02,`#4d3a63`,!0);e.on(J.body),e.tube(.22,.38,.46,9,`#3d2d52`,{y:.3,sz:.9}),e8(e,Y.bone,.17),t8(e,`#ff5fd0`,.99,.155,.065,.045),e.on(J.head,0,.84,0),e.box(.13,.13,.2,Y.bone,{y:.92,z:.2},.8);for(let t of[-1,1])e.tube(.03,.035,.36,5,Y.bone,{x:t*.2,y:1.28,rz:-t*.6}),e.tube(.022,.028,.26,5,Y.bone,{x:t*.36,y:1.44,rz:t*.25}),e.tube(.02,.025,.2,5,Y.bone,{x:t*.2,y:1.42,rz:t*.3});return r8(e,`#5a3f78`,.5,.66),e.on(J.armR,-.25,.8,0),e.tube(.03,.025,1.3,6,Y.woodDark,{x:-.3,y:.78,z:.26},!1),e.on(J.glowR,-.25,.8,0),e.ball(.11,`#ff5fd0`,{x:-.3,y:1.5,z:.26},7,5),e},mortar(){let e=new Cb;e.on(J.body),e.bevel(1.3,.16,1.2,.05,Y.woodDark,{y:.34}),e.box(.16,.14,1.5,Y.wood,{x:.5,y:.3,z:-.1}),e.box(.16,.14,1.5,Y.wood,{x:-.5,y:.3,z:-.1});for(let[t,n]of[[-.72,.34],[.72,.34],[-.72,-.5],[.72,-.5]])e.on(J.wheel,t,.29,n),e.tube(.29,.29,.12,10,Y.wood,{x:t,y:.29,z:n,rz:1.57}),e.tube(.1,.1,.16,6,Y.iron,{x:t,y:.29,z:n,rz:1.57}),e.box(.13,.5,.06,Y.woodDark,{x:t,y:.29,z:n});e.on(J.armR,0,.5,0),e.frame({y:.72,z:0,rx:.42}),e.lathe([[0,-.36],[.34,-.3],[.5,-.06],[.5,.2],[.4,.44],[.46,.5],[.46,.58],[.34,.58]],12,Y.iron,{}),e.lathe([[.515,.02],[.525,.12],[.515,.16]],12,Y.rustLight,{}),e.on(J.glowR,0,.5,0),e.tube(.34,.34,.04,12,Y.hot,{y:.55}),e.ball(.22,Y.ember,{y:.54,sy:.5},8,5),e.frame();for(let t of[-.42,.42])e.on(J.body),e.tube(.15,.2,.4,7,Y.rust,{x:t,y:.62,z:-.95}),e.ball(.15,Y.ash,{x:t,y:.93,z:-.92},7,5),e.dome(.17,Y.rustDark,{x:t,y:.95,z:-.92},7,.5),e.on(J.glow),e.ball(.03,s8,{x:t+.05,y:.94,z:-.78},4,3),e.ball(.03,s8,{x:t-.05,y:.94,z:-.78},4,3);return e},herald(){let e=Eb(new Cb,{cloth:Y.rustDark,skirt:Y.black,legs:Y.iron,boots:Y.black,belt:Y.gold,bulk:1.22,arms:Y.iron,hands:Y.black});e.on(J.body);for(let t of[-.36,.36])e.dome(.2,Y.gold,{x:t,y:.82,sy:.8},8,.55);e8(e,Y.ash,.17),t8(e,Y.hot,1,.16,.07,.04),e.on(J.head,0,.84,0),e.dome(.22,Y.black,{y:1.03},9,.52);for(let t of[-1,1])e.cone(.07,.34,6,Y.bone,{x:t*.26,y:1.2,rz:-t*.9}),e.cone(.05,.24,6,Y.bone,{x:t*.39,y:1.4,rz:-t*.1});e.on(J.body),e.tube(.035,.035,2.3,6,Y.woodDark,{x:.06,y:1.35,z:-.28},!1),e.box(1,.06,.06,Y.woodDark,{x:.06,y:2.42,z:-.28}),e.ball(.1,Y.gold,{x:.06,y:2.56,z:-.28},7,5),e.on(J.flag,.06,2.42,-.28);for(let t=0;t<4;t++){let n=2.4-t*.24;e.sheet([[-.4,n,-.27],[.52,n,-.27],[.52,n-.24,-.27],[-.4,n-.24,-.27]],t%3==0?`#d93a24`:`#c42f1c`)}return e.sheet([[-.4,1.44,-.27],[.06,1.44,-.27],[-.17,1.2,-.27]],`#c42f1c`),e.sheet([[.06,1.44,-.27],[.52,1.44,-.27],[.06+.23,1.2,-.27]],`#c42f1c`),e.sheet([[.06,2.2,-.235],[.28,1.86,-.235],[.06,1.52,-.235],[-.16,1.86,-.235]],Y.gold),e.on(J.armR,-.3,.8,0),e.box(.07,.7,.12,Y.steelDark,{x:-.4,y:.92,z:.34,rx:.5}),e.box(.24,.06,.08,Y.gold,{x:-.4,y:.62,z:.18,rx:.5}),e},hulk(){let e=new Cb,t=`#6a5a55`;for(let[t,n]of[[J.legL,.36],[J.legR,-.36]])e.on(t,n,.75,0),e.tube(.2,.24,.6,7,Y.scab,{x:n,y:.45}),e.bevel(.46,.3,.62,.06,Y.iron,{x:n,y:.15,z:.06});e.on(J.body),e.ball(.72,t,{y:1.28,sz:.85,sy:.92},11,8),e.bevel(1.2,.36,.8,.1,Y.rustDark,{y:1.72,z:-.06}),e.lathe([[.7,1.05],[.74,1.1],[.7,1.16]],12,Y.rustLight,{sz:.87});for(let t of[-.24,.02,.26])e.tube(.09,.09,.5,6,Y.iron,{x:t,y:2.05,z:-.4});e.on(J.glow),e.box(.5,.3,.1,Y.hot,{y:1.26,z:.58}),e.on(J.body);for(let t=-2;t<=2;t++)e.box(.045,.36,.06,Y.black,{x:t*.12,y:1.26,z:.64});e.on(J.head,0,1.75,.2),e.bevel(.38,.32,.36,.06,Y.iron,{y:1.88,z:.34}),e.box(.42,.12,.2,Y.rustLight,{y:1.76,z:.44}),e.on(J.eyes,0,1.75,.2),e.box(.26,.06,.04,Y.ember,{y:1.92,z:.53});for(let[n,r]of[[J.armL,.82],[J.armR,-.82]]){e.on(n,r*.9,1.7,0),e.ball(.32,Y.rustDark,{x:r,y:1.68},8,6),e.tube(.19,.24,.7,7,t,{x:r*1.08,y:1.18,z:.08,rx:-.15}),e.bevel(.5,.48,.52,.09,Y.iron,{x:r*1.12,y:.72,z:.18});for(let t=0;t<3;t++)e.cone(.06,.16,4,Y.bone,{x:r*1.12+(t-1)*.15,y:.72,z:.5,rx:1.57})}return e},turncoat(){let e=Eb(new Cb,{cloth:`#4a5570`,skirt:Y.scab,legs:`#3c3a44`,grip:!0,arms:`#5f6579`,hands:Y.ash,belt:Y.rust});return e8(e,Y.ash),t8(e,s8,.98,.165),e.on(J.head,0,.84,0),e.lathe([[.31,1.03],[.32,1.05],[.185,1.1],[.165,1.2],[.09,1.28],[0,1.3]],12,`#8a6a58`,{rz:.14}),e.lathe([[.19,1.09],[.185,1.13]],12,Y.rust,{rz:.14}),e.on(J.armR,-.25,.8,0),e.box(.07,.07,.56,Y.woodDark,{x:-.08,y:.68,z:.36}),e.box(.6,.045,.06,Y.rustDark,{x:-.08,y:.7,z:.58}),e},gorr(){let e=new Cb,t=`#b98a68`;for(let[t,n]of[[J.legL,.42],[J.legR,-.42]])e.on(t,n,.95,0),e.tube(.27,.25,.7,8,Y.leatherDark,{x:n,y:.62}),e.bevel(.5,.3,.72,.07,Y.black,{x:n,y:.15,z:.08}),e.tube(.28,.28,.12,8,Y.rustLight,{x:n,y:.4});e.on(J.body),e.ball(.92,t,{y:1.55,sz:.85,sy:.95},12,9),e.tube(.86,.72,.4,10,Y.rust,{y:1.02,sz:.88}),e.lathe([[.87,1.18],[.9,1.25],[.86,1.32]],12,Y.gold,{sz:.88}),e.box(.34,.34,.1,Y.gold,{y:1.24,z:.76}),e.box(.16,1.5,.08,Y.leather,{y:1.68,z:.72,rz:.72});for(let t=0;t<4;t++)e.tube(.09,.09,.05,8,Y.gold,{x:-.38+t*.25,y:1.98-t*.21,z:.8,rx:1.57});e.bevel(1.5,.34,.8,.12,Y.leatherDark,{y:2.12,z:-.08}),e.on(J.head,0,2.2,.1),e.ball(.36,t,{y:2.42,z:.22},9,7),e.ball(.2,`#7c3a20`,{y:2.24,z:.46,sy:1.2},7,5),e.lathe([[.46,2.56],[.45,2.61],[.3,2.66],[.26,2.9],[0,2.94]],10,Y.black,{z:.16}),e.lathe([[.31,2.64],[.29,2.72]],10,Y.gold,{z:.16}),e.on(J.eyes,0,2.2,.1),e.ball(.055,Y.hot,{x:.13,y:2.47,z:.53},5,4),e.ball(.055,Y.hot,{x:-.13,y:2.47,z:.53},5,4),e.on(J.armL,.92,2.1,0),e.ball(.34,t,{x:.98,y:2.02},8,6),e.tube(.22,.2,.85,7,t,{x:1.08,y:1.5,z:.16,rx:-.3}),e.ball(.24,t,{x:1.1,y:1.05,z:.32},7,5),e.on(J.armR,-.92,2.1,0),e.ball(.34,t,{x:-.98,y:2.02},8,6),e.tube(.22,.2,.85,7,t,{x:-1.08,y:1.55,z:.28,rx:-.6}),e.ball(.24,t,{x:-1.08,y:1.2,z:.55},7,5),e.frame({x:-1.08,y:1.9,z:.72,rx:.3}),e.tube(.09,.09,2.9,7,Y.cream,{y:.1});for(let t=0;t<4;t++)e.tube(.1,.1,.3,7,`#c9362a`,{y:-.95+t*.62});return e.bevel(.72,.6,1,.12,`#8d8f96`,{y:1.62}),e.box(.78,.12,1.06,Y.iron,{y:1.62}),e.frame(),e},cart(){let e=new Cb;e.on(J.body),e.bevel(2.7,.3,3.2,.08,Y.woodDark,{y:.72}),e.bevel(2.3,1,2.6,.12,`#5d4a45`,{y:1.35,z:-.15});for(let[t,n,r]of[[-.68,1.45,.06],[.68,1.38,-.08]])e.bevel(1.12,.92,.12,.04,Y.iron,{x:t,y:n,z:1.22,rz:r});for(let t of[-1.24,1.24])for(let n of[-.9,.3])e.bevel(.12,.8,1,.04,Y.steelDark,{x:t,y:1.4,z:n});for(let t=0;t<7;t++)e.cone(.1,.7,5,Y.bone,{x:(t-3)*.42,y:.78,z:1.85,rx:1.45});e.bevel(1.7,.16,1.9,.05,Y.rustDark,{y:1.95,z:-.2}),e.tube(.2,.24,.9,8,Y.iron,{x:.62,y:2.35,z:-.6}),e.tube(.28,.2,.16,8,Y.rustLight,{x:.62,y:2.85,z:-.6}),e.on(J.armR,0,2,0),e.tube(.2,.3,1.1,9,Y.black,{x:-.3,y:2.3,z:.4,rx:.9}),e.tube(.25,.25,.14,9,Y.brass,{x:-.3,y:2.62,z:.8,rx:.9}),e.on(J.glow);for(let t of[-.72,.72])e.tube(.24,.24,.55,9,`#ff5b3d`,{x:t,y:.98,z:1.42,rz:1.57}),e.ball(.07,`#fff1a0`,{x:t,y:1.26,z:1.5},5,4);e.on(J.body),e.ball(.24,Y.bone,{y:2.02,z:1.1},8,6),e.on(J.glow),e.ball(.05,Y.hot,{x:.09,y:2.06,z:1.31},5,4),e.ball(.05,Y.hot,{x:-.09,y:2.06,z:1.31},5,4);for(let t of[-1.42,1.42])for(let n of[-1.05,.95])e.on(J.wheel,t,.56,n),e.tube(.56,.56,.2,12,Y.wood,{x:t,y:.56,z:n,rz:1.57}),e.tube(.6,.6,.1,12,Y.iron,{x:t,y:.56,z:n,rz:1.57}),e.box(.24,.98,.1,Y.woodDark,{x:t,y:.56,z:n}),e.box(.24,.1,.98,Y.woodDark,{x:t,y:.56,z:n});return e},bulwark(){let e=new Cb,t=`#8b93a3`;for(let[n,r]of[[J.legL,.3],[J.legR,-.3]])e.on(n,r,1.05,0),e.tube(.2,.19,.75,8,t,{x:r,y:.66}),e.bevel(.34,.26,.56,.06,Y.iron,{x:r,y:.13,z:.06});e.on(J.body),e.tube(.42,.78,.85,10,Y.rustDark,{y:.98,sz:.85}),e.tube(.5,.42,.75,10,t,{y:1.72,sz:.8}),e.lathe([[.44,1.36],[.47,1.41],[.44,1.47]],10,Y.gold,{sz:.82}),e.plate([[-.2,.25],[.2,.25],[.24,-.1],[0,-.32],[-.24,-.1]],.06,Y.cream,{y:1.76,z:.44});for(let n of[-.58,.58])e.dome(.32,t,{x:n,y:2,sy:.9},9,.55),e.lathe([[.325,0],[.33,.06]],9,Y.gold,{x:n,y:1.96});e.on(J.head,0,2.1,0),e.ball(.24,t,{y:2.36},10,7);for(let t of[-1,1])e.plate([[0,0],[.12,.06],[.2,.62],[.05,.42],[-.02,.2]],.05,Y.cream,{x:t*.22,y:2.4,ry:t>0?.3:Math.PI-.3});return e.box(.06,.42,.06,Y.gold,{y:2.42,z:.22}),e.on(J.eyes,0,2.1,0),e.box(.28,.05,.04,`#ff7d4a`,{y:2.38,z:.225}),e.on(J.cloth,0,2.1,-.36),e.sheet([[-.5,2.08,-.34],[.5,2.08,-.34],[.8,.5,-.66],[.3,.35,-.76],[-.3,.35,-.76],[-.8,.5,-.66]],Y.rust),e.on(J.armR,-.56,2,0),e.tube(.15,.14,.7,7,t,{x:-.7,y:1.62,z:.14,rx:-.4}),e.ball(.17,Y.iron,{x:-.72,y:1.28,z:.3},7,5),e.frame({x:-.72,y:1.7,z:.46,rx:.4}),e.tube(.06,.06,1.9,6,Y.woodDark,{y:0},!1),e.bevel(.42,.44,.9,.08,Y.iron,{y:.98}),e.box(.46,.1,.94,Y.gold,{y:.98}),e.frame(),e.on(J.armL,.56,2,0),e.tube(.15,.14,.7,7,t,{x:.7,y:1.62,z:.14,rx:-.4}),e},mother(){let e=new Cb;e.on(J.body),e.ball(1.25,`#7a2d25`,{y:1,z:-.75,sy:.82,sz:1.2},14,10);for(let t=0;t<9;t++){let n=t/9*Math.PI*2;e.cone(.13,.62,5,Y.scab,{x:Math.cos(n)*.86,y:1.75+Math.sin(t*2.1)*.08,z:-.75+Math.sin(n)*.95,rx:Math.sin(n)*.7,rz:-Math.cos(n)*.7})}e.on(J.glow);for(let[t,n,r,i]of[[.72,1.35,.02,.2],[-.78,1.2,-.1,.24],[.32,1.78,-.6,.2],[-.36,1.82,-.95,.22],[1.08,1,-.8,.22],[-1.1,1.05,-.9,.2]])e.ball(i,`#ff9a3c`,{x:t,y:n,z:r},8,6);for(let t=0;t<6;t++){let n=t%2?1:-1,r=.35-Math.floor(t/2)*.85;e.on(t%4<2?J.legL:J.legR,n*.9,.95,r),e.tube(.1,.13,1.1,6,Y.scab,{x:n*1.35,y:1.22,z:r,rz:n*1.05}),e.tube(.03,.1,1.4,6,Y.bone,{x:n*1.95,y:.68,z:r+.05,rz:n*.28})}e.on(J.body),e.tube(.3,.46,.95,9,Y.rust,{y:1.85,z:.25,rx:.16}),e.on(J.head,0,2.3,.35),e.ball(.27,Y.ash,{y:2.55,z:.42},9,7);for(let t=0;t<7;t++){let n=(t/6-.5)*2.5;e.cone(.06,.6,5,Y.scab,{x:Math.sin(n)*.38,y:2.62+Math.cos(n)*.36,z:.3,rz:-n})}e.on(J.eyes,0,2.3,.35);for(let[t,n]of[[.1,2.6],[-.1,2.6],[.17,2.5],[-.17,2.5]])e.ball(.045,Y.ember,{x:t,y:n,z:.66},5,4);for(let[t,n]of[[J.armL,1],[J.armR,-1]]){e.on(t,n*.34,2.2,.35),e.tube(.08,.1,.8,6,Y.ash,{x:n*.6,y:1.98,z:.6,rz:n*.9,rx:-.5});for(let t=0;t<3;t++)e.cone(.04,.42,4,Y.bone,{x:n*.98+(t-1)*.09,y:1.72,z:.86,rx:2.5})}return e},king(){let e=new Cb,t=`#4c4650`;for(let[n,r]of[[J.legL,.36],[J.legR,-.36]])e.on(n,r,1.2,0),e.tube(.22,.24,.9,8,t,{x:r,y:.74}),e.bevel(.42,.3,.7,.07,Y.black,{x:r,y:.15,z:.08}),e.cone(.09,.3,5,Y.gold,{x:r,y:1,z:.3,rx:.9});e.on(J.body),e.tube(.5,.74,.6,9,Y.scab,{y:1.3,sz:.82}),e.tube(.72,.5,.95,9,t,{y:1.95,sz:.78}),e.on(J.glow),e.plate([[-.14,.4],[.14,.4],[.26,.05],[0,-.42],[-.26,.05]],.1,Y.hot,{y:2,z:.52}),e.on(J.body);for(let n of[-1,1]){e.dome(.44,t,{x:n*.82,y:2.34,sy:.85},9,.55),e.lathe([[.445,0],[.45,.07]],9,Y.gold,{x:n*.82,y:2.28});for(let t=0;t<3;t++)e.cone(.08,.5,5,Y.gold,{x:n*(.7+t*.18),y:2.78-t*.12,rz:-n*(.15+t*.35)})}e.on(J.head,0,2.45,0),e.tube(.25,.29,.44,9,t,{y:2.72}),e.lathe([[.31,2.88],[.34,2.96],[.31,3.02]],10,Y.gold,{});for(let t=0;t<7;t++){let n=t/7*Math.PI*2+Math.PI/2;e.cone(.07,.46+(t===0?.2:0),4,Y.gold,{x:Math.cos(n)*.29,y:3.2,z:Math.sin(n)*.29})}return e.on(J.eyes,0,2.45,0),e.box(.36,.09,.05,Y.ember,{y:2.76,z:.27}),e.box(.08,.3,.05,Y.ember,{y:2.62,z:.28}),e.on(J.cloth,0,2.4,-.42),e.sheet([[-.85,2.42,-.4],[.85,2.42,-.4],[1.25,.4,-1],[.6,.12,-1.25],[0,.3,-1.1],[-.6,.12,-1.25],[-1.25,.4,-1]],`#8e1f1a`),e.on(J.armL,.8,2.3,0),e.tube(.17,.16,.85,7,t,{x:.96,y:1.86,z:.12,rx:-.3}),e.ball(.2,Y.black,{x:.98,y:1.42,z:.26},7,5),e.on(J.armR,-.8,2.3,0),e.tube(.17,.16,.85,7,t,{x:-.96,y:1.9,z:.22,rx:-.6}),e.ball(.2,Y.black,{x:-.98,y:1.56,z:.5},7,5),e.frame({x:-.98,y:1.7,z:.62,rx:.28}),e.tube(.06,.06,.7,6,Y.leatherDark,{y:-.2},!1),e.box(.95,.12,.16,Y.gold,{y:.2}),e.frame(),e.on(J.glowR,-.8,2.3,0),e.frame({x:-.98,y:1.7,z:.62,rx:.28}),e.plate([[-.16,.26],[.16,.26],[.15,2],[0,2.4],[-.15,2]],.07,`#ffb35c`,{}),e.frame(),e}};function u8(){let e=new Cb,t=[[-.7,1.25],[0,1.45],[.7,1.25],[.78,.1],[.5,-.95],[0,-1.3],[-.5,-.95],[-.78,.1]];return e.plate(t,.14,Y.gold,{y:1.35}),e.plate(t.map(([e,t])=>[e*.9,t*.92]),.2,`#7f8898`,{y:1.35}),e.box(.16,2.2,.06,Y.rust,{y:1.35,z:.12}),e.box(1.1,.16,.06,Y.rust,{y:1.7,z:.12}),e.ball(.2,Y.gold,{y:1.7,z:.1},8,6),e.build(.25)}function d8(){let e=new Cb;e.on(J.body),e.bevel(.5,.14,1.1,.03,Y.wood,{y:.42}),e.box(.12,.12,1.5,Y.woodDark,{y:.55,z:.1});for(let t of[-.36,.36])e.on(J.wheel,t,.26,-.1),e.tube(.26,.26,.09,10,Y.wood,{x:t,y:.26,z:-.1,rz:1.57}),e.tube(.08,.08,.13,6,Y.brass,{x:t,y:.26,z:-.1,rz:1.57});e.on(J.armR,0,.6,.5),e.box(.24,.2,.2,Y.brass,{y:.64,z:.62});for(let t of[-1,1])e.box(.72,.09,.09,Y.steelDark,{x:t*.42,y:.66,z:.56,ry:t*.45}),e.box(.015,.015,.8,Y.cream,{x:t*.36,y:.66,z:.05,ry:-t*.95});return e.box(.05,.05,1.1,Y.cream,{y:.66,z:.35}),e.cone(.07,.24,4,Y.steel,{y:.66,z:1,rx:1.57}),e.build(.35)}function f8(e){return(o8[e]??l8[e])().build()}function p8(e,t,n,r=-Math.PI/2){let i=``;for(let a=0;a<e*2;a++){let o=r+a*Math.PI/e,s=a%2?n:t;i+=`${a?`L`:`M`}${(12+Math.cos(o)*s).toFixed(2)} ${(12+Math.sin(o)*s).toFixed(2)}`}return`${i}Z`}var m8={pierce:{d:`M12 .8 16 10l-2.8-1V17l3 2.6v3.6L12 20.4l-4.200 2.800v-3.600l3-2.600V9L8 10z`},blast:{d:p8(9,11.4,5.2)},fire:{d:`M12.300.800c.8 4.400 6.700 7 6.700 13.200A7 7 0 0 1 12 21.700 7 7 0 0 1 5 14.500c0-3.600 2.400-5 3-8.200 1.500 1.200 2.200 2.600 2.200 4.300C12 8.300 12.800 5 12.300.800zM12 13c-1.500 2-2.600 2.900-2.600 4.600A2.600 2.600 0 0 0 12 20.200a2.600 2.600 0 0 0 2.600-2.600C14.600 15.900 13.200 15 12 13z`},frost:{d:`M12 2v20M3.340 7l17.320 10M20.660 7 3.340 17M9.400 3.600 12 6.200l2.600-2.600M9.400 20.400l2.600-2.600 2.600 2.600M3.400 10.500l3.600-1-1-3.600M20.600 13.500l-3.600 1 1 3.600M20.600 10.500l-3.600-1 1-3.600M3.400 13.500l3.600 1-1 3.600`,line:2.1},chain:{d:`M14.500.8 3.600 13.600h6.200L7.800 23.200 20.600 9.600h-7z`},ricochet:{d:`M2.500 21 8.500 8l5.200 8L20 4.500M14.200 5.400 20.400 3.600l1.300 6.300`,line:2.7},edge:{d:`M2 15.800 13.200 4.600 18.200 1.800 15.400 6.800 4.200 18zM2 19.600h20v3.400H2zM17.500 8.300h3v2.900h2.900v3h-2.900v2.900h-3v-2.900h-2.900v-3h2.900z`},volley:{d:`M12 .8l3.200 7-2.100-.7V17l2.100 2v3.200L12 20.200l-3.200 2V19l2.100-2V7.100l-2.100.7zM4.800 5.200l2.700 5.900-1.700-.6v7.700l1.700 1.600v2.600l-2.700-1.700-2.700 1.700v-2.600l1.700-1.600v-7.700l-1.700.6zM19.200 5.200l2.700 5.900-1.700-.6v7.700l1.700 1.600v2.600l-2.700-1.700-2.700 1.700v-2.600l1.700-1.600v-7.700l-1.700.6z`},haste:{d:`M12 1.500 22 11.500h-5.200L12 6.700l-4.800 4.800H2zM12 11l10 10h-5.200L12 16.200 7.200 21H2z`},aegis:{d:`M12 1 21.500 4.200v7.300c0 6-4 9.600-9.500 11.700C6.500 21.100 2.500 17.500 2.500 11.500V4.200zM12 6.200l-1.500 3.900-4.100.2 3.200 2.600-1.100 4 3.500-2.300 3.500 2.300-1.100-4 3.200-2.600-4.100-.2z`},ward:{d:`M2.800 7.600 5.700 2.500l2.900 5.100V21.500H2.800zM9.100 7.600 12 2.500l2.900 5.100V21.500H9.100zM15.400 7.600l2.900-5.100 2.900 5.100V21.500h-5.800zM1.500 11.500h21v2.600h-21z`},heal:{d:`M12 21.800C5 16.300 1.800 12.700 1.800 8.500 1.800 5 4.400 2.700 7.400 2.700c2 0 3.700 1 4.600 2.700.9-1.700 2.600-2.700 4.600-2.700 3 0 5.600 2.300 5.600 5.800 0 4.200-3.200 7.800-10.200 13.300z`},battery:{d:`M7 10.800 19.200 3.300l3.400 5.500L10.400 16.300zM7.600 12.600a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 3.200a1.800 1.800 0 1 0 0 3.600 1.800 1.800 0 0 0 0-3.600zM1.200 9.300l4-2.500 1.700 2.800-4 2.500z`}},h8={stag:{d:`M9.500 22.500 8.700 15 6.500 12.700l1.700-2L5 9.500 3 5.500 5 6.200 4.200 2l3 4.200.6 2.200 2.400 1V7.500l1.800 1.200 1.800-1.200v1.900l2.400-1 .6-2.200 3-4.200L19 6.200l2-.7-2 4-3.200 1.200 1.700 2-2.200 2.300-.8 7.500z`},hammer:{d:`M4 3.500 12 1.500l8 2v6l-6 1V22.500h-4V10.500l-6-1z`},oak:{d:`M10.600 22.500l.6-6.500-3.400 1.300-.8-2.500-3 .2 1-2.800L2.500 10l2.400-1.900-.4-2.900 3 .3L8.900 2.600 12 1.200l3.100 1.400 1.400 2.900 3-.3-.4 2.900L21.500 10l-2.500 2.200 1 2.800-3-.2-.8 2.500-3.400-1.300.6 6.500z`},heron:{d:`M7 3.200 1.500 5l5.800 1.300c1 .8.700 2-.2 3.600C5 13.500 7 17 11 17.600V22H9.500v1h5V22H13v-4.300c4.500-.4 8-3.400 9.500-9.200-3.300 2.300-6.300 2.200-9 1.200-1.700-.7-2.300-1.600-1.900-3.200C12 4 10.500 1.800 8.700 1.800c-.9 0-1.500.6-1.700 1.400z`},lantern:{d:`M10 1.500h4v2h2.500l1.500 3H6l1.500-3H10zM6.500 8h11l-1 11h-9zM12 9.800c-1.600 2-2.400 3.100-2.400 4.700a2.400 2.400 0 0 0 4.800 0c0-1.600-.8-2.700-2.400-4.700zM6 20.300h12V22.500H6z`},bell:{d:`M10.500 1.500h3v2c3.500.8 5 3.400 5 7.500 0 3.500.8 5 2.500 6.500v1.500H3v-1.500C4.700 16 5.500 14.500 5.500 11c0-4.100 1.500-6.700 5-7.500zM9.300 20.300h5.400a2.700 2.700 0 0 1-5.400 0z`},wolf:{d:`M3 1.500 8 6h8l5-4.500.5 8.500L23 13l-5 3-2.500 4.500L12 22.800 8.500 20.500 6 16l-5-3 1.500-3zM7.500 11l1.200 2.400 2.300.3zM16.500 11 13 13.700l2.300-.3z`}},g8={...m8,...h8,pause:{d:`M5 3h5v18H5zM14 3h5v18h-5z`},hand:{d:`M8.400 12V3.600a2.100 2.100 0 0 1 4.200 0V9.200l5.900 1.300c1.700.4 2.700 1.900 2.400 3.600l-1.100 6.300c-.3 1.600-1.500 2.600-3.100 2.600h-4.300c-1.200 0-2.200-.5-2.900-1.400L4.300 15.200c-.7-.9-.5-2.200.4-2.800.8-.6 1.900-.5 2.600.2z`},play:{d:`M5 2.500 21 12 5 21.500z`},retry:{d:`M12 3.200a8.800 8.800 0 1 1-8.300 5.900l3 1.100A5.600 5.600 0 1 0 12 6.400v3.400L5.800 4.900 12 0z`},map:{d:`M2 5l6.500-2.500 7 2.500L22 2.500V19l-6.500 2.500-7-2.500L2 21.500zm7 .3v11.900l6 2.100V7.400z`},gear:{d:`${p8(8,11.4,8.6,-Math.PI/2)}M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z`},sound:{d:`M3 8.500h4L13 3v18l-6-5.500H3zM15.500 8a5.500 5.500 0 0 1 0 8zM17.500 4.500a9.500 9.500 0 0 1 0 15v-2.700a7 7 0 0 0 0-9.600z`},mute:{d:`M3 8.500h4L13 3v18l-6-5.500H3zM15.200 9.200l1.600-1.600 2.200 2.200 2.200-2.200 1.600 1.600-2.200 2.200 2.200 2.200-1.600 1.600-2.200-2.200-2.200 2.200-1.600-1.600 2.200-2.200z`},music:{d:`M8 4.500 21 1.500v14.700a3.600 3.200 0 1 1-2.500-3V7L10.500 9v9.800a3.600 3.200 0 1 1-2.500-3z`},skull:{d:`M12 1.500c5.500 0 9 3.500 9 8.700 0 3.100-1.200 5-3 6.300v3.500h-3v2.500h-2V20h-2v2.500H9V20H6v-3.500c-1.800-1.300-3-3.200-3-6.300 0-5.200 3.500-8.700 9-8.700zM8.300 9a2.300 2.300 0 1 0 0 4.600 2.300 2.300 0 0 0 0-4.600zm7.400 0a2.300 2.300 0 1 0 0 4.600 2.300 2.300 0 0 0 0-4.600zM12 13.500l-1.300 2.600h2.600z`},medal:{d:p8(5,11,4.7)},crown:{d:`M2 6.500l5 4.500 5-8 5 8 5-4.500-2 13H4zM4 21h16v1.800H4z`},lock:{d:`M6 10V7.500a6 6 0 0 1 12 0V10h1.500v12h-15V10zm3 0h6V7.500a3 3 0 0 0-6 0zm3 3.500a2 2 0 0 0-1 3.700V20h2v-2.800a2 2 0 0 0-1-3.700z`},back:{d:`M14.500 3 5.500 12l9 9 2.800-2.800L11 12l6.300-6.200z`},next:{d:`M9.500 3l9 9-9 9-2.800-2.800L13 12 6.700 5.800z`},close:{d:`M4.800 2 12 9.200 19.200 2 22 4.800 14.800 12 22 19.200 19.200 22 12 14.800 4.800 22 2 19.200 9.200 12 2 4.800z`},swords:{d:`M2 2l5 1 7.500 8.200L22 3l.5-1L21 7l-5.700 6.500 2.500 2.700 1.700-1.700 1.500 1.500-2 2L22 21l-1.500 1.500-3-3-2 2-1.500-1.500 1.700-1.700L12 15 8.300 18.300 10 20l-1.500 1.500-2-2-3 3L2 21l3-3-2-2 1.500-1.500 1.700 1.700L9.800 12.500 3 5z`},person:{d:`M12 1.500a4.800 4.800 0 1 1 0 9.600 4.800 4.800 0 0 1 0-9.600zM3 22.500c0-6 3.500-9.700 9-9.700s9 3.700 9 9.700z`},link:{d:`M10.600 13.400a4.500 4.500 0 0 1 0-6.400l3.200-3.200a4.500 4.500 0 0 1 6.400 6.400l-1.800 1.800-1.700-1.700 1.800-1.800a2.100 2.100 0 0 0-3-3l-3.200 3.200a2.100 2.100 0 0 0 0 3zM13.400 10.600a4.500 4.500 0 0 1 0 6.400l-3.200 3.200a4.500 4.500 0 0 1-6.400-6.400l1.800-1.800 1.700 1.700-1.800 1.800a2.100 2.100 0 0 0 3 3l3.200-3.200a2.100 2.100 0 0 0 0-3z`},hourglass:{d:`M4 1.500h16V4h-1.500c0 4-2.500 6-4.500 8 2 2 4.500 4 4.500 8H20v2.500H4V20h1.500c0-4 2.500-6 4.500-8-2-2-4.500-4-4.500-8H4zM8.500 6.500c.8 1.800 2.200 3 3.500 4.200 1.300-1.200 2.700-2.400 3.500-4.200z`},fork:{d:`M10.300 23v-8L4 8.700V11H1.500V3.500H9V6H6.300L12 11.800 17.700 6H15V3.500h7.500V11H20V8.700L13.700 15v8z`},flag:{d:`M4 1.500h2.500v1.200C9 1.500 11 2 13 3s4.500 1.200 7.500 0v11c-3 1.200-5.500 1-7.500 0s-4-1.500-6.500-.3v9H4z`},check:{d:`M9.500 20.500 1.500 12.500l3-3 5 5L19.500 4l3 3z`}};function _8(e,t=``){let n=g8[e];return`<svg class="ico ${t}" viewBox="0 0 24 24" aria-hidden="true"><path ${n.line?`fill="none" stroke="currentColor" stroke-width="${n.line}" stroke-linecap="round" stroke-linejoin="round"`:`fill="currentColor" fill-rule="evenodd"`} d="${n.d}"/></svg>`}var v8={pierce:[`#cfd9e4`,`#5c7188`],blast:[`#ffb347`,`#b6451b`],fire:[`#ff8a3c`,`#a82a14`],frost:[`#9fe6ff`,`#2b7fb8`],chain:[`#c4a7ff`,`#5a3bb8`],ricochet:[`#b8e07a`,`#4c7d2c`],edge:[`#d8f0ff`,`#3f6f9e`],volley:[`#ffe08a`,`#a8741a`],haste:[`#ffd05c`,`#c0561a`],aegis:[`#fff3b8`,`#c4902a`],ward:[`#c8e29a`,`#4d7a3a`],heal:[`#ff9db0`,`#b32c4c`],battery:[`#c9ced8`,`#454d5c`]},y8=`0123456789+-×÷%/!?.:’ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`,b8=60,x8=80,S8=84,C8=12,w8=`
  attribute vec3 iAt; attribute vec4 iRect; attribute vec4 iUv; attribute vec4 iCol; attribute float iTilt;
  uniform vec2 uView; varying vec2 vUv; varying vec4 vCol;
  void main() {
    vec4 p = projectionMatrix * viewMatrix * vec4(iAt, 1.0);
    vec2 q = iRect.xy + position.xy * iRect.zw * 0.5;
    float c = cos(iTilt), s = sin(iTilt);
    q = vec2(q.x * c - q.y * s, q.x * s + q.y * c);
    p.xy += q * 2.0 / uView * p.w;
    gl_Position = p;
    vUv = iUv.xy + (position.xy * 0.5 + 0.5) * iUv.zw;
    vCol = iCol;
  }`,T8=class{#e;#t;#n={value:new W(1,1)};#r=new Map;#i=new Map;#a=new Map;#o;#s;constructor(e,t){this.#o=this.#c(),this.#s=this.#l(t);let n={iAt:3,iRect:4,iUv:4,iCol:4,iTilt:1},r={transparent:!0,depthTest:!1,depthWrite:!1};this.#t=new rb(120,n,new gg({...r,uniforms:{uMap:{value:this.#s},uView:this.#n},vertexShader:w8,fragmentShader:`uniform sampler2D uMap; varying vec2 vUv; varying vec4 vCol;
          void main() { vec4 t = texture2D(uMap, vUv); if (t.a < 0.01) discard; gl_FragColor = vec4(t.rgb * vCol.rgb, t.a * vCol.a);
          #include <colorspace_fragment>
          }`}),11),this.#e=new rb(900,n,new gg({...r,uniforms:{uMap:{value:this.#o},uView:this.#n},vertexShader:w8,fragmentShader:`uniform sampler2D uMap; varying vec2 vUv; varying vec4 vCol;
          void main() { vec4 t = texture2D(uMap, vUv); float a = t.g * vCol.a; if (a < 0.01) discard;
          gl_FragColor = vec4(mix(vec3(0.012, 0.012, 0.02), vCol.rgb, t.r), a);
          #include <colorspace_fragment>
          }`}),12),e.add(this.#t.mesh,this.#e.mesh)}#c(){let e=document.createElement(`canvas`);e.width=960,e.height=S8*Math.ceil(73/C8);let t=e.getContext(`2d`);t.font=`900 ${b8}px "Alegreya Sans", system-ui, sans-serif`,t.textBaseline=`alphabetic`,t.textAlign=`center`,t.lineJoin=`round`,[...y8].forEach((e,n)=>{let r=n%C8*x8+x8/2,i=Math.floor(n/C8)*S8+62;t.strokeStyle=`#00ff00`,t.lineWidth=13,t.strokeText(e,r,i),t.fillStyle=`#ffff00`,t.fillText(e,r,i),this.#r.set(e,t.measureText(e).width/b8),this.#i.set(e,n)});let n=new gp(e);return n.minFilter=cr,n.generateMipmaps=!1,n}#l(e){let t=[...u,...r,`skull`,`fork`],n=document.createElement(`canvas`);n.width=1024,n.height=512;let i=n.getContext(`2d`);t.forEach((t,n)=>{this.#a.set(t,n),i.save(),i.translate(n%8*128,Math.floor(n/8)*128);let r=e.get(t);r?i.drawImage(r,0,0,128,128):ex(i,128,g8[t],...v8[t]??[`#f3d9a8`,`#7a4a2a`]),i.restore()});let a=new gp(n);return a.colorSpace=wa,a}resize(e,t){this.#n.value.set(e,t)}begin(){this.#e.begin(),this.#t.begin()}end(){this.#e.end(),this.#t.end()}width(e,t){let n=0;for(let t of e)n+=t===` `?.24:this.#r.get(t)??0;return n*t}text(e,t,n,r,i,a,o=1,s=0,c=0,l=0){let u=s-this.width(e,i)/2,d=this.#e;for(let s of e){if(s===` `){u+=.24*i;continue}let e=this.#r.get(s),f=this.#i.get(s);if(e===void 0||f===void 0)continue;let p=d.next();if(p<0)return;let m=d.data,h=f%C8,g=Math.floor(f/C8),_=Math.ceil(73/C8)*S8;m[p]=t,m[p+1]=r,m[p+2]=-n,m[p+3]=u+e*i/2,m[p+4]=c,m[p+5]=x8/b8*i,m[p+6]=S8/b8*i,m[p+7]=h/C8,m[p+8]=1-(g+1)*S8/_,m[p+9]=1/C8,m[p+10]=S8/_,m[p+11]=a.r,m[p+12]=a.g,m[p+13]=a.b,m[p+14]=o,m[p+15]=l,u+=e*i}}badge(e,t,n,r,i,a=1,o=0,s=0,c=1){let l=this.#a.get(e),u=l===void 0?-1:this.#t.next();if(u<0)return;let d=this.#t.data;d[u]=t,d[u+1]=r,d[u+2]=-n,d[u+3]=o,d[u+4]=s,d[u+5]=i,d[u+6]=i,d[u+7]=l%8/8,d[u+8]=1-(Math.floor(l/8)+1)/4,d[u+9]=1/8,d[u+10]=.25,d[u+11]=c,d[u+12]=c,d[u+13]=c,d[u+14]=a,d[u+15]=0}dispose(){this.#e.dispose(),this.#t.dispose(),this.#o.dispose(),this.#s.dispose()}},E8=class{#e;#t={value:new W(1,1)};constructor(e){this.#e=new rb(460,{iAt:3,iRect:4,iFill:4},new gg({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uView:this.#t},vertexShader:`
          attribute vec3 iAt; attribute vec4 iRect; attribute vec4 iFill;
          uniform vec2 uView; varying vec2 vQ; varying vec2 vSize; varying vec4 vFill;
          void main() {
            vec4 p = projectionMatrix * viewMatrix * vec4(iAt, 1.0);
            p.xy += (iRect.xy + position.xy * iRect.zw * 0.5) * 2.0 / uView * p.w;
            gl_Position = p; vQ = position.xy * 0.5 + 0.5; vSize = iRect.zw; vFill = iFill;
          }`,fragmentShader:`
          varying vec2 vQ; varying vec2 vSize; varying vec4 vFill;
          void main() {
            vec2 px = vQ * vSize;
            float edge = min(min(px.x, vSize.x - px.x), min(px.y, vSize.y - px.y));
            vec3 col = vQ.x < vFill.w ? vFill.rgb * (0.8 + 0.4 * vQ.y) : vec3(0.03, 0.03, 0.05);
            float a = 0.92;
            if (edge < 1.0) { col = vec3(0.012, 0.012, 0.02); a = 0.85; }
            gl_FragColor = vec4(col, a);
            #include <colorspace_fragment>
          }`}),10),e.add(this.#e.mesh)}resize(e,t){this.#t.value.set(e,t)}begin(){this.#e.begin()}end(){this.#e.end()}add(e,t,n,r,i,a,o,s=0){let c=this.#e.next();if(c<0)return;let l=this.#e.data;l[c]=e,l[c+1]=n,l[c+2]=-t,l[c+3]=0,l[c+4]=s,l[c+5]=r,l[c+6]=i,l[c+7]=o.r,l[c+8]=o.g,l[c+9]=o.b,l[c+10]=a}};function ex(e,t,n,r,i){let a=t/2;e.fillStyle=`rgba(10,12,20,0.55)`,e.beginPath(),e.arc(a,a+t*.02,t*.475,0,7),e.fill();let o=e.createLinearGradient(0,0,0,t);o.addColorStop(0,`#fff2c4`),o.addColorStop(.5,`#d9a441`),o.addColorStop(1,`#7a4d17`),e.fillStyle=o,e.beginPath(),e.arc(a,a,t*.45,0,7),e.fill();let s=e.createRadialGradient(a*.75,a*.6,2,a,a,t*.42);s.addColorStop(0,r),s.addColorStop(1,i),e.fillStyle=s,e.beginPath(),e.arc(a,a,t*.385,0,7),e.fill(),e.save(),e.translate(a-t*.27,a-t*.27),e.scale(t*.54/24,t*.54/24);let c=new Path2D(n.d);for(let[t,r]of[[1.3,`rgba(20,12,16,0.55)`],[0,`#ffffff`]])e.save(),e.translate(0,t),n.line?(e.strokeStyle=r,e.lineWidth=n.line,e.lineCap=`round`,e.lineJoin=`round`,e.stroke(c)):(e.fillStyle=r,e.fill(c,`evenodd`)),e.restore();e.restore()}var tx={oak:`#a9713d`,oakDark:`#7a4e2a`,oakLight:`#c78d50`,iron:`#59616e`,brass:`#e0a83c`,gold:`#ffcf57`,rust:`#a4432a`},nx={barrel(e){e.lathe([[.001,0],[.5,0],[.62,.3],[.64,.52],[.62,.75],[.5,1.04],[.001,1.04]],14,tx.oak);for(let t=0;t<14;t+=2){let n=t/14*Math.PI*2;e.box(.16,.96,.03,t%4?tx.oakLight:tx.oakDark,{x:Math.sin(n)*.6,z:Math.cos(n)*.6,y:.52,ry:n})}for(let[t,n]of[[.16,.585],[.88,.585]])e.tube(n+.015,n+.015,.1,14,tx.iron,{y:t});e.tube(.645,.645,.08,14,tx.iron,{y:.52}),e.tube(.47,.47,.04,14,tx.oakLight,{y:1.04})},cage(e){e.bevel(1.86,.2,1.3,.05,tx.oakDark,{y:.14}),e.bevel(1.86,.16,1.3,.05,tx.iron,{y:1.62});for(let t=0;t<7;t++){let n=-.84+t*.28;e.box(.06,1.4,.06,tx.iron,{x:n,y:.9,z:.58}),e.box(.06,1.4,.06,tx.iron,{x:n,y:.9,z:-.58})}for(let t of[-.29,0,.29])for(let n of[-.84,.84])e.box(.06,1.4,.06,tx.iron,{x:n,y:.9,z:t});e.box(.3,.32,.1,tx.brass,{y:.92,z:.64});for(let t of[-.62,.62])e.tube(.2,.2,.14,10,tx.oak,{x:t,y:.18,z:.62,rx:1.57})},wagon(e){e.bevel(2.4,.22,1.66,.05,tx.oak,{y:.62}),e.box(2.4,.42,.1,tx.oakLight,{y:.9,z:.8}),e.box(2.4,.42,.1,tx.oakLight,{y:.9,z:-.8});for(let t of[-1.16,1.16])e.box(.1,.5,1.7,tx.oakDark,{x:t,y:.92});for(let t of[-.9,-.3,.3,.9])e.box(.1,.5,.05,tx.iron,{x:t,y:.88,z:.86});for(let[t,n]of[[-.82,.9],[.82,.9],[-.82,-.9],[.82,-.9]])e.on(J.wheel,t,.42,n),e.tube(.42,.42,.13,12,tx.oakDark,{x:t,y:.42,z:n,rx:1.57},!1),e.tube(.33,.33,.15,12,tx.oakLight,{x:t,y:.42,z:n,rx:1.57},!1),e.tube(.1,.1,.2,8,tx.iron,{x:t,y:.42,z:n,rx:1.57});e.on(J.body)},crate(e){e.bevel(1.16,.96,.96,.04,tx.oak,{y:.5});for(let t of[-.54,.54])for(let n of[-.44,.44])e.box(.16,1.02,.16,tx.oakDark,{x:t,y:.51,z:n});for(let t of[.08,.94])for(let n of[-.45,.45])e.box(1.2,.14,.14,tx.oakLight,{y:t,z:n});for(let t of[.08,.94])for(let n of[-.55,.55])e.box(.14,.14,1,tx.oakLight,{x:n,y:t});e.box(1.3,.11,.05,tx.oakDark,{y:.5,z:.49,rz:.66}),e.box(1.3,.11,.05,tx.oakDark,{y:.5,z:-.49,rz:-.66})},chest(e){e.bevel(1.26,.62,.92,.05,`#7d3a2c`,{y:.35}),e.tube(.46,.46,1.26,12,`#96482f`,{y:.68,rz:1.57});for(let t of[-.5,0,.5])e.tube(.485,.485,.13,12,tx.gold,{x:t,y:.68,rz:1.57}),e.box(.13,.66,.97,tx.gold,{x:t,y:.35});e.box(1.3,.1,.97,tx.gold,{y:.68}),e.bevel(.3,.34,.12,.04,`#ffe9a3`,{y:.58,z:.5}),e.box(.07,.13,.04,`#4a2e20`,{y:.55,z:.57})},keg(e){e.lathe([[.001,0],[.32,0],[.4,.22],[.4,.48],[.32,.72],[.001,.72]],12,`#8d2f22`);for(let t of[.12,.6])e.tube(.38,.38,.08,12,tx.iron,{y:t});e.tube(.415,.415,.14,12,`#f0d9a8`,{y:.36}),e.tube(.03,.03,.3,5,`#d9c08a`,{y:.82,x:.05,rz:-.35}),e.on(J.glow),e.ball(.09,`#ffd76a`,{y:.98,x:.1},6,5),e.on(J.body)},spikes(e){e.bevel(.94,.09,.94,.03,tx.oakDark,{y:.05});for(let t=0;t<3;t++)for(let n=0;n<3;n++){let r=(t+n)%2?.42:.54;e.cone(.085,r,5,t===1?`#c3ccd6`:`#97a2af`,{x:(t-1)*.3,z:(n-1)*.3,y:.08+r/2,rx:(n-1)*.14,rz:(1-t)*.14})}},embers(e){for(let[t,n,r]of[[-.28,-.22,.2],[.24,-.28,.17],[0,.12,.23],[-.32,.3,.14],[.34,.26,.18]])e.bevel(r*1.7,r,r*1.6,r*.3,`#3a3034`,{x:t,y:r*.35,z:n,ry:t*9});e.on(J.glow);for(let[t,n,r]of[[.02,-.2,.13],[-.2,.06,.11],[.2,.02,.12],[.02,.4,.1]])e.ball(r,`#ff7a2a`,{x:t,y:.06,z:n,sy:.7},6,4);e.on(J.body)},stones(e){for(let[t,n,r,i,a,o,s]of[[-.2,.17,-.27,.46,.36,.5,`#8f8b80`],[.22,.16,-.22,.42,.34,.56,`#a5a092`],[-.18,.18,.26,.5,.38,.48,`#9b968a`],[.25,.17,.3,.4,.36,.42,`#858177`],[0,.47,-.24,.54,.27,.46,`#b0ab9d`],[.03,.48,.24,.5,.29,.5,`#a39e91`]])e.bevel(i,a,o,.07,s,{x:t,y:n,z:r,ry:(t+r)*.5});e.bevel(.3,.05,.34,.02,`#8aa05a`,{x:-.05,y:.63,z:.2})},post(e){e.bevel(.42,.34,.42,.06,`#c7c2b4`,{y:.17}),e.bevel(.26,1.9,.26,.04,`#e3dece`,{y:1.2}),e.bevel(.36,.16,.36,.04,tx.brass,{y:2.16}),e.ball(.15,tx.gold,{y:2.36},8,6)},rustpost(e){e.bevel(.42,.34,.42,.06,`#4b3a38`,{y:.17}),e.bevel(.24,1.9,.24,.04,`#7c2c1f`,{y:1.2}),e.cone(.16,.5,5,`#b2452a`,{y:2.38});for(let t of[.7,1.2,1.7])for(let n of[-1,1])e.cone(.05,.22,4,`#2b2d35`,{x:n*.17,y:t,rz:-n*1.57})},tallypost(e){e.bevel(.42,.34,.42,.06,`#4a4033`,{y:.17}),e.bevel(.24,1.9,.24,.04,tx.oak,{y:1.2}),[[.5,tx.gold],[.42,`#f6efdc`],[.3,`#c33a2c`],[.18,`#f6efdc`],[.09,`#c33a2c`]].forEach(([t,n],r)=>e.tube(t,t,.08,16,n,{y:2.3+r*.012,z:.02+r*.02,rx:1.05},!1))},sign(e){for(let[t,n,r]of[[0,0,.5],[.42,.5,.36],[-.38,.75,.34],[.1,1.3,.42],[-.3,-.5,.36],[.36,-.9,.4],[-.1,-1.5,.36],[.05,2.1,.3],[.1,-2.2,.28]])e.bevel(r*1.5,r*1.1,r*1.4,r*.3,r>.38?`#a29d90`:`#8d897e`,{x:t,y:r*.45,z:n,ry:t*7+n});e.box(.16,2.6,.16,tx.oakDark,{y:1.5}),e.cone(.14,.2,6,tx.brass,{y:2.9}),e.plate([[.05,-.2],[1.35,-.2],[1.68,.03],[1.35,.26],[.05,.26]],.1,tx.oakLight,{y:2.25,z:.1,rz:.07}),e.plate([[-.05,-.2],[-1.35,-.2],[-1.68,.03],[-1.35,.26],[-.05,.26]],.1,tx.oak,{y:1.72,z:.1,rz:.07})},cocoon(e){e.ball(.56,`#8f7360`,{y:.72,sy:1.35},10,8);for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.tube(.03,.07,.75,5,`#c9b49a`,{x:Math.sin(n)*.6,z:Math.cos(n)*.6,y:.24,rx:Math.cos(n)*.9,rz:-Math.sin(n)*.9})}e.on(J.glow);for(let[t,n,r,i]of[[.2,.9,.46,.12],[-.22,.66,.5,.1],[.06,.42,.53,.09],[-.1,1.12,.36,.08]])e.ball(i,`#ff5a2a`,{x:t,y:n,z:r},6,5);e.on(J.body)},grave(e){e.box(.07,.62,.03,`#c9d3dd`,{y:.36,rz:.12}),e.box(.28,.06,.06,tx.brass,{y:.64,x:-.04,rz:.12}),e.box(.05,.18,.05,`#4a2e20`,{y:.76,x:-.05,rz:.12}),e.dome(.15,`#8b98a8`,{x:-.06,y:.8,rz:.2},8,.5)},banner(e){e.tube(.035,.045,2.5,6,`#6b4428`,{y:1.25}),e.cone(.09,.26,5,tx.gold,{y:2.6}),e.box(.82,.055,.055,tx.brass,{y:2.36});let t=e=>.045+(2.34-e)*.13,n=(n,r,...i)=>void e.sheet(i.map(([e,n])=>[e,n,t(n)+r]),n);e.on(J.flag,0,2.36,0);for(let e=0;e<5;e++){let t=2.34-e*.2,r=e===4?.12:0;n(e===0||e===4?`#e9b84a`:`#2f6fc4`,0,[-.38,t],[.38,t],[.38,t-.2-r],[0,t-.2+r],[-.38,t-.2-r])}for(let e of[-.03,.03]){n(`#f4ead2`,e,[0,2.13],[.17,1.92],[0,1.96],[-.17,1.92]),n(`#f4ead2`,e,[-.035,1.97],[.035,1.97],[.035,1.56],[-.035,1.56]);for(let t of[-1,1])n(`#f4ead2`,e,[t*.02,1.7],[t*.13,1.6],[t*.13,1.5],[t*.02,1.6])}e.on(J.body)},pedestal(e){e.tube(.42,.52,.18,8,`#c7c2b4`,{y:.09},!1),e.tube(.3,.36,.34,8,`#e3dece`,{y:.34},!1),e.tube(.38,.34,.1,8,tx.brass,{y:.54},!1)}},rx=Object.keys(nx);function ix(e){let t=new Cb;return nx[e](t),t.build(.3)}var ax={oak(e){e.tube(.16,.26,1.3,7,`#6f4a30`,{y:.65,rz:.05});let t=[`#5f8f35`,`#6fa03c`,`#7fb046`,`#58852f`];for(let[n,r,i,a,o]of[[0,2,0,.95,0],[.62,1.7,.25,.68,1],[-.6,1.8,.1,.72,3],[.1,2.55,-.15,.68,2],[-.1,1.75,.6,.6,1]])e.ball(a,t[o],{x:n,y:r,z:i,sy:.86},8,6)},poplar(e){e.tube(.1,.15,1,6,`#7a5a3a`,{y:.5}),e.ball(.52,`#6b9a3a`,{y:1.5,sy:1.5},8,7),e.ball(.42,`#7eae45`,{y:2.5,sy:1.6},8,7),e.ball(.24,`#8dbd52`,{y:3.3,sy:1.7},7,6)},birch(e){e.tube(.07,.12,2.3,6,`#ece8dd`,{y:1.15,rz:.04});for(let t of[.5,.95,1.5])e.box(.14,.05,.1,`#4b4640`,{y:t,x:.05});for(let[t,n,r,i,a]of[[0,2.6,0,.72,`#4f9b7a`],[.45,2.25,.2,.5,`#5fae86`],[-.42,2.35,-.05,.52,`#418a6c`],[.05,3.15,0,.48,`#72bd92`]])e.ball(i,a,{x:t,y:n,z:r,sy:.88},8,6)},spruce(e){e.tube(.11,.16,.7,6,`#5a3d28`,{y:.35});for(let t=0;t<4;t++)e.cone(.98-t*.21,1.05-t*.1,8,t%2?`#2f6b57`:`#28604f`,{y:1+t*.66,ry:t*.5})},snowpine(e){e.tube(.11,.16,.7,6,`#4d3a30`,{y:.35});for(let t=0;t<4;t++)e.cone(.96-t*.21,1-t*.1,8,`#31594f`,{y:1+t*.64,ry:t*.5}),e.cone(.76-t*.17,.72-t*.08,8,`#f2f7fc`,{y:1.17+t*.64,ry:t*.5+.2})},bush(e){e.ball(.42,`#6a9a3c`,{y:.3,sy:.8},8,6),e.ball(.32,`#7dad48`,{x:.32,y:.24,z:.12,sy:.8},7,5),e.ball(.3,`#5b8a33`,{x:-.3,y:.24,z:.05,sy:.8},7,5)},fern(e){for(let t=0;t<6;t++)e.frame({ry:t/6*Math.PI*2}).sheet([[0,0,0],[.09,.28,.26],[0,.3,.6],[-.09,.28,.26]],t%2?`#4f9468`:`#65aa78`);e.frame()},wheat(e){let t=new E(3);for(let n=0;n<12;n++){let r=(t.next()-.5)*.9,i=(t.next()-.5)*.9,a=.62+t.next()*.24;e.box(.03,a,.03,`#c99b3a`,{x:r,y:a/2,z:i}),e.box(.085,.22,.085,n%3?`#efc452`:`#f7d673`,{x:r,y:a+.06,z:i},.5)}},tuft(e){for(let t=0;t<5;t++)e.frame({ry:t*1.3}).sheet([[-.05,0,.04],[.05,0,.04],[.02,.36,.2]],t%2?`#9dbb52`:`#7fa142`);e.frame()},drygrass(e){for(let t=0;t<6;t++)e.frame({ry:t*1.1}).sheet([[-.04,0,.04],[.04,0,.04],[.02,.42,.24]],t%2?`#b8a877`:`#978a63`);e.frame()},rock(e){e.bevel(.9,.55,.7,.16,`#9b978d`,{y:.2,rz:.12,ry:.4}),e.bevel(.5,.4,.5,.12,`#b1ada2`,{x:.42,y:.12,z:.2,ry:1.1})},snowrock(e){e.bevel(1,.7,.8,.18,`#74808f`,{y:.26,rz:.1,ry:.4}),e.bevel(.86,.2,.68,.08,`#f5f9fd`,{y:.62,rz:.1,ry:.4})},fence(e){for(let t of[-.7,.7])e.box(.11,.8,.11,`#8a6743`,{x:t,y:.38,rz:t*.06});e.box(1.65,.08,.05,`#a27b52`,{y:.6,rz:.03}),e.box(1.65,.08,.05,`#95704a`,{y:.34,rz:-.03})},hay(e){e.tube(.52,.52,.86,12,`#e0b84f`,{y:.5,rz:1.57}),e.tube(.4,.4,.88,12,`#f0cf70`,{y:.5,rz:1.57}),e.tube(.18,.18,.9,10,`#cfa440`,{y:.5,rz:1.57})},windmill(e){e.tube(.95,1.45,4.2,9,`#efe6d2`,{y:2.1}),e.tube(1.5,1.55,.5,9,`#a9a295`,{y:.25}),e.cone(1.25,1.3,9,`#3f6ea8`,{y:4.8}),e.box(.5,.95,.2,`#6f4a30`,{y:.95,z:1.28,rx:-.12}),e.box(.36,.4,.2,`#6f4a30`,{y:2.7,z:1.12}),e.tube(.14,.14,.6,6,`#6f4a30`,{y:4.1,z:1.2,rx:1.57}),e.on(13,0,4.1,1.5);for(let t=0;t<4;t++)e.frame({y:4.1,z:1.5,rz:t*Math.PI/2+.3}),e.box(.09,2.7,.07,`#7a5638`,{y:1.35}),e.box(.62,2,.035,`#fbf3df`,{x:.32,y:1.6});e.frame()},cottage(e){e.bevel(2.4,1.4,1.9,.05,`#efe3c8`,{y:.7});for(let t of[-1.1,0,1.1])e.box(.12,1.42,1.96,`#7a5638`,{x:t,y:.7});e.plate([[-1.25,0],[1.25,0],[0,1.25]],2.7,`#c25b43`,{y:1.38,ry:1.57}),e.box(.36,.95,.36,`#a9a295`,{x:.75,y:2.25,z:-.3}),e.box(.5,.85,.1,`#6f4a30`,{y:.45,z:.97})},column(e){e.bevel(.85,.26,.85,.05,`#cfcaba`,{y:.13}),e.tube(.3,.33,1.9,9,`#ded9c9`,{y:1.15}),e.tube(.22,.3,.3,7,`#c4bfae`,{y:2.2,rz:.25}),e.bevel(.5,.34,.45,.06,`#cfcaba`,{x:.75,y:.17,z:.35,ry:.6}),e.ball(.24,`#6f9a68`,{x:.2,y:.36,z:.3,sy:.6},7,5)},arch(e){for(let t of[-1.7,1.7])e.bevel(.95,4.2,1.1,.08,`#c9c3b1`,{x:t,y:2.1}),e.bevel(1.2,.3,1.3,.06,`#ded8c6`,{x:t,y:3.1});for(let t=0;t<7;t++){let n=t/6*Math.PI;e.bevel(.62,.66,1.05,.06,t%2?`#d5cfbd`:`#bfb9a7`,{x:Math.cos(n)*1.42,y:4.1+Math.sin(n)*1.35,rz:n-Math.PI/2})}e.bevel(3.1,.75,1.15,.08,`#c9c3b1`,{x:-.7,y:6}),e.ball(.5,`#5b9a78`,{x:-1.7,y:6.4,sy:.6},7,5),e.ball(.36,`#6fae88`,{x:1.75,y:4.4,z:.5,sy:.7},7,5)},statue(e){e.bevel(1.7,.8,1.7,.08,`#b9b4a4`,{y:.4}),e.tube(.4,.62,1.9,8,`#cbc6b6`,{y:1.75}),e.ball(.34,`#cbc6b6`,{y:3},8,6),e.box(.14,2.6,.14,`#cbc6b6`,{x:.68,y:2}),e.plate([[-.3,.35],[.3,.35],[.3,-.05],[0,-.45],[-.3,-.05]],.14,`#b9b4a4`,{x:-.45,y:1.7,z:.45}),e.ball(.3,`#6f9a68`,{x:.3,y:.85,z:.6,sy:.5},7,5)},stump(e){e.tube(.34,.44,.42,9,`#6f5138`,{y:.2}),e.tube(.3,.3,.04,9,`#c9a878`,{y:.42})},mushroom(e){for(let[t,n,r]of[[0,0,1],[.26,.14,.66],[-.2,.2,.5]])e.tube(.05*r,.07*r,.24*r,6,`#f2ead8`,{x:t,y:.12*r,z:n}),e.dome(.19*r,`#d9a13c`,{x:t,y:.2*r,z:n},8,.5)},spire(e){e.bevel(1.5,2.6,1.3,.3,`#6d7888`,{y:1.1,rz:.08}),e.bevel(1,2.2,.9,.25,`#7d899a`,{x:.5,y:2.4,rz:-.1,ry:.5}),e.bevel(.9,.3,.85,.1,`#f5f9fd`,{x:.42,y:3.5,rz:-.1,ry:.5}),e.bevel(.9,.25,1.1,.1,`#f5f9fd`,{x:-.45,y:2.38,rz:.08})},mine(e){e.bevel(3.2,2.7,2.2,.5,`#6d7888`,{y:1.1,z:-.9}),e.bevel(2.9,.4,2,.16,`#f5f9fd`,{y:2.45,z:-.9}),e.box(1.5,1.7,.3,`#22252c`,{y:.85,z:.2});for(let t of[-.85,.85])e.box(.24,1.9,.3,`#7a5638`,{x:t,y:.95,z:.32});e.box(2.2,.28,.34,`#8a6743`,{y:1.95,z:.32}),e.on(J.glow),e.ball(.13,`#ffd27a`,{x:.55,y:1.55,z:.5},6,5),e.on(J.body)},deadtree(e){e.tube(.11,.24,1.7,6,`#4a3f39`,{y:.85,rz:.1}),e.tube(.04,.09,1.1,5,`#4a3f39`,{x:.28,y:1.9,rz:-.6}),e.tube(.035,.08,.95,5,`#4a3f39`,{x:-.42,y:1.75,rz:.85}),e.tube(.03,.05,.6,5,`#4a3f39`,{x:.62,y:2.35,z:.1,rz:.2})},stakes(e){e.box(1.7,.13,.13,`#6b4d36`,{y:.42});for(let t=0;t<5;t++)e.cone(.07,1.25,5,`#8b6a4b`,{x:(t-2)*.36,y:.5,rx:.8}),e.cone(.07,1.25,5,`#7d5e42`,{x:(t-2)*.36+.16,y:.5,rx:-.8})},tent(e){e.plate([[-1.2,0],[1.2,0],[0,1.7]],2.2,`#a04a35`,{y:0}),e.plate([[-.36,0],[.36,0],[0,1.05]],2.26,`#3a2522`,{y:0}),e.tube(.04,.04,2.1,5,`#5d3a22`,{y:1.05,z:1.1})},siegetower(e){for(let[t,n]of[[-.9,-.8],[.9,-.8],[-.9,.8],[.9,.8]])e.box(.22,5,.22,`#4b3c33`,{x:t,y:2.4,z:n,rz:.06});for(let t of[1,2.5,4])e.box(2.1,.16,1.9,`#5f4c3f`,{x:-t*.05,y:t,rz:.05});e.box(2,1.2,.12,`#6d5545`,{y:1.7,z:.9,rz:.1}),e.box(1.3,1.1,.12,`#5a463a`,{x:-.3,y:3.2,z:.9,rz:-.06}),e.on(J.glow),e.ball(.16,`#ff7a35`,{x:.7,y:1.15,z:.7},6,5),e.ball(.12,`#ffb45a`,{x:-.6,y:2.65,z:.6},6,5),e.on(J.body)},rustflag(e){e.tube(.045,.06,2.7,6,`#4b3c33`,{y:1.35,rz:.05}),e.box(.8,.06,.06,`#4b3c33`,{x:-.05,y:2.55}),e.on(J.flag,-.05,2.55,.04);for(let t=0;t<4;t++)e.sheet([[-.4,2.53-t*.28,.04],[.3,2.53-t*.28,.04],[.3-(t===3?.3:0),2.25-t*.28,.04],[-.4,2.25-t*.28,.04]],t%2?`#a5331f`:`#b93b24`);e.on(J.body)},wreck(e){e.bevel(1.4,.2,1,.04,`#6b4d36`,{y:.45,rz:.35}),e.tube(.42,.42,.13,10,`#7d5e42`,{x:-.62,y:.4,z:.45,rx:1.3}),e.tube(.42,.42,.13,10,`#6b4d36`,{x:.75,y:.12,z:.7}),e.box(1.3,.09,.12,`#8b6a4b`,{x:.3,y:.8,rz:.7})},basalt(e){let t=new E(8);for(let n=0;n<8;n++){let r=.7+t.next()*2.4;e.tube(.36,.38,r,6,[`#4c4753`,`#59535f`,`#403c46`][n%3],{x:(t.next()-.5)*1.7,y:r/2,z:(t.next()-.5)*1.5,ry:t.next()*.4},!1)}},vent(e){e.lathe([[1,0],[.62,.55],[.5,.62],[.36,.5]],9,`#4c4753`,{}),e.on(J.glow),e.tube(.42,.42,.05,9,`#ff7a2e`,{y:.5}),e.on(J.body)},chimney(e){e.tube(.75,1.35,6.2,9,`#4d4550`,{y:3.1});for(let t of[1.4,3.4,5.3])e.tube(1.3-t*.09,1.34-t*.09,.26,9,`#8a4a30`,{y:t});e.tube(.95,.8,.5,9,`#5d5560`,{y:6.3}),e.on(J.glow),e.tube(.7,.7,.05,9,`#ff9a3c`,{y:6.56}),e.box(.7,.95,.1,`#ff6a2a`,{y:.75,z:1.28,rx:-.1}),e.on(J.body);for(let t=-1;t<=1;t++)e.box(.08,1,.12,`#2b2730`,{x:t*.22,y:.75,z:1.33,rx:-.1})},anvil(e){e.bevel(.8,.5,.6,.08,`#5d5560`,{y:.25}),e.bevel(.5,.35,.4,.06,`#4d4550`,{y:.65}),e.bevel(1.3,.34,.55,.08,`#6f6773`,{y:.98}),e.cone(.22,.6,6,`#6f6773`,{x:.9,y:1.02,rz:-1.57})},bones(e){for(let t=0;t<5;t++)e.tube(.05,.07,1.3,5,`#d9cbb0`,{x:(t-2)*.3,y:.55,z:.1,rx:.5+t%2*.12,rz:(t-2)*.12});e.ball(.28,`#e6dac2`,{x:.95,y:.24,z:.4},7,5)},crow(e){e.ball(.11,`#22242c`,{y:.16,sz:1.7},6,5),e.ball(.075,`#2b2d36`,{y:.27,z:.15},6,4),e.cone(.03,.1,4,`#d9a13c`,{y:.26,z:.25,rx:1.57}),e.sheet([[-.05,.18,0],[-.32,.28,-.05],[-.1,.16,-.22]],`#22242c`),e.sheet([[.05,.18,0],[.32,.28,-.05],[.1,.16,-.22]],`#22242c`)}},ox={oak:.05,poplar:.07,birch:.06,spruce:.035,snowpine:.03,bush:.05,fern:.12,wheat:.26,tuft:.2,drygrass:.2,deadtree:.015};function sx(e){let t=new Cb;return ax[e](t),t.build(.34)}var cx={militia:`lob`,crossbow:`shoot`,longbow:`bow`,shield:`swing`,halberd:`swing`,gonne:`shoot`,alchemist:`lob`,storm:`cast`,mender:`cast`,sapper:`shoot`,rustling:`swing`,hound:`bite`,ironclad:`swing`,door:`swing`,quiller:`bow`,keg:`shoot`,chanter:`cast`,caller:`cast`,mortar:`mortar`,herald:`swing`,hulk:`slam`,turncoat:`swing`,gorr:`slam`,cart:`mortar`,bulwark:`slam`,mother:`cast`,king:`slam`},lx={militia:.5,crossbow:.32,longbow:.5,shield:.45,halberd:.62,gonne:.55,alchemist:.6,storm:.5,mender:.7,sapper:.3,quiller:.8,mortar:.7,chanter:.8,caller:1.2},ux=`#141c30`,dx=`#1d0f0d`,fx=class{root=new tl;cast=new Map;items=new Map;marks;alarms;darts;streaks;veils;particles;debris;bars;labels;constructor(e){let t=(e,t,n,r)=>new g6(e,t,n,r).addTo(this.root);for(let e of r)this.cast.set(e,t(f8(e),24,cx[e],ux));for(let e of c)this.cast.set(e,t(f8(e),e===`rustling`?256:64,cx[e],dx));for(let e of rx)this.items.set(e,t(ix(e),16,`shoot`,`#1b1512`));this.items.set(`shield-half`,t(u8(),2,`shoot`,dx)),this.items.set(`ballista`,t(d8(),6,`mortar`,ux)),this.items.set(`crow`,t(sx(`crow`),24,`bite`,`#101218`)),this.marks=new lb(this.root),this.alarms=new lb(this.root,!0),this.darts=new fb(this.root),this.streaks=new ub(this.root),this.veils=new db(this.root),this.particles=new ob(this.root),this.debris=new sb(this.root),this.bars=new E8(this.root),this.labels=new T8(this.root,e)}figure(e){return this.cast.get(e)}begin(){for(let e of this.cast.values())e.begin();for(let e of this.items.values())e.begin();this.marks.quads.begin(),this.alarms.quads.begin(),this.streaks.quads.begin(),this.veils.quads.begin(),this.darts.n=0,this.bars.begin(),this.labels.begin()}end(e){for(let t of this.cast.values())t.end(e);for(let t of this.items.values())t.end(e);this.marks.quads.end(),this.alarms.quads.end(),this.streaks.quads.end(),this.veils.quads.end(),this.darts.end(),this.bars.end(),this.labels.end()}clear(){this.particles.clear(),this.debris.clear(),this.begin(),this.end(!1)}resize(e,t){this.labels.resize(e,t),this.bars.resize(e,t)}shadows(e){for(let t of[this.cast,this.items])for(let n of t.values())n.mesh.castShadow=e}},X=e=>new cl(e),px=15,mx=1.6,hx=Math.PI*2/112;function gx(e,t,n){let r=Math.abs(t),i=Math.min(1,Math.max(0,(r-e.hill.start)/e.hill.width)),a=t<0?0:2.3,o=.66+.34*Math.sin(n*hx*3+a)+Math.sin(n*hx*7+r*.32+a)*.17+Math.sin(n*hx*13-r*.6)*.08;return e.hill.rise*i*i*(3-2*i)*o-.12*Math.exp(-(r-5.1)*(r-5.1)*2.5)}var _x=`
uniform vec3 uHill;
float hill(float x, float s) {
  float a = abs(x);
  float t = clamp((a - uHill.y) / uHill.z, 0.0, 1.0);
  float side = x < 0.0 ? 0.0 : 2.3;
  float k = ${hx.toFixed(8)};
  float w = 0.66 + 0.34 * sin(s * k * 3.0 + side) + sin(s * k * 7.0 + a * 0.32 + side) * 0.17 + sin(s * k * 13.0 - a * 0.6) * 0.08;
  return uHill.x * t * t * (3.0 - 2.0 * t) * w - 0.12 * exp(-(a - 5.1) * (a - 5.1) * 2.5);
}
`,vx=class{group=new tl;sun;sky;fog;biome;#e={value:0};#t={value:0};#n;#r=[];#i=[];constructor(e,t,n){this.biome=e,this.fog=new ul(new cl(e.haze),e.fog[0],e.fog[1]),this.sun=new r1(e.sun.color,e.sun.power);let[r,i,a]=e.sun.from;this.sun.position.set(r*40,i*40,a*40-15),this.sun.target.position.set(0,0,-15),this.sky=new h_(e.sky.above,e.sky.below,e.sky.power),this.group.add(this.sun,this.sun.target,this.sky),this.setShadow(n),this.#n=this.#a(),this.group.add(this.#n),this.#o(),this.group.add(this.#s(e.motes,e.moteCount)),this.setReach(t)}addTo(e){return e.add(this.group),e.fog=this.fog,e.background=this.fog.color,c6.uRim.value.set(this.biome.rim),this}setShadow(e){let t=this.sun.shadow;if(this.sun.castShadow=e>0,e===0)return;t.mapSize.x!==e&&(t.mapSize.set(e,e),t.map?.dispose(),t.map=null);let n=t.camera;n.left=-17,n.right=17,n.top=30,n.bottom=-24,n.near=1,n.far=110,t.bias=-6e-4,t.normalBias=.035,t.radius=2.2,n.updateProjectionMatrix()}setReach(e){for(let t of this.#r){let n=0;for(;n<t.xs.length&&t.xs[n]<=e;)n++;t.mesh.geometry.instanceCount=n,t.mesh.visible=n>0}}update(e){this.#e.value=e%112;let t=Math.floor(e/mx)*mx;this.#t.value=t%5264,this.#n.position.z=e-t}dispose(){for(let e of this.#i)e.dispose();this.sun.shadow.map?.dispose(),this.sun.dispose(),this.group.removeFromParent()}#a(){let e=this.biome,t=[];for(let e=0;e<5;e+=1.25)t.push(e);for(let e=5;e<16;e+=.9)t.push(e);for(let e=16;e<=52;e+=3)t.push(e);let n=[...t.slice(1).reverse().map(e=>-e),...t],r=Math.ceil(127/mx),i=new Float32Array(n.length*r*3),a=new Float32Array(n.length*r*3),o=[];for(let e=0;e<r;e++)for(let t=0;t<n.length;t++){let r=(e*n.length+t)*3;if(i[r]=n[t],i[r+2]=px-e*mx,a[r+1]=1,t<n.length-1&&e<79){let r=e*n.length+t,i=r+n.length;o.push(r,r+1,i,r+1,i+1,i)}}let s=new cd;s.setAttribute(`position`,new vu(i,3)),s.setAttribute(`normal`,new vu(a,3)),s.setIndex(o);let c=C6(e.road),l=T6(e.verge),u=new vg;u.onBeforeCompile=t=>{Object.assign(t.uniforms,{uRoad:{value:c},uVerge:{value:l},uNoise:{value:eb()},uHill:{value:[e.hill.rise,e.hill.start,e.hill.width]},uRock:{value:new cl(e.rock)},uHot:{value:+(e.road===`basalt`)},uBase:this.#t,uTime:c6.uTime}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${_x}
uniform float uBase;
varying vec2 vRoad;
varying float vUp;`).replace(`#include <beginnormal_vertex>`,`float sAt = uBase - position.z;
          vRoad = vec2(position.x, sAt);
          float h0 = hill(position.x, sAt);
          vec3 objectNormal = normalize(vec3(h0 - hill(position.x + 0.3, sAt), 0.3, hill(position.x, sAt + 0.3) - h0));
          vUp = objectNormal.y;`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(position.x, h0, position.z);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uRoad, uVerge, uNoise;
uniform vec3 uRock;
uniform float uTime, uHot;
varying vec2 vRoad;
varying float vUp;`).replace(`#include <map_fragment>`,`float big = texture2D(uNoise, vRoad * 0.071).r;
          float small = texture2D(uNoise, vRoad * 0.37).r;
          float edge = abs(vRoad.x) - 4.62 + (big - 0.5) * 1.5 + (small - 0.5) * 0.9;
          float off = smoothstep(-0.1, 0.13, edge);
          vec3 path = texture2D(uRoad, vec2(vRoad.x / 9.8 + 0.5, vRoad.y / 19.6)).rgb;
          vec3 land = texture2D(uVerge, vRoad / 8.0).rgb * (0.78 + 0.5 * texture2D(uNoise, vRoad * 0.023).r);
          vec3 ground = mix(path, land, off);
          ground *= 1.0 - 0.3 * smoothstep(0.24, 0.0, abs(edge - 0.02));
          float bare = smoothstep(0.86, 0.62, vUp + (small - 0.5) * 0.3) * off;
          ground = mix(ground, uRock * (0.62 + 0.75 * small), bare);
          float cloud = texture2D(uNoise, vRoad * 0.0135 + vec2(uTime * 0.0035, uTime * 0.0075)).r;
          float hot = uHot * smoothstep(0.12, 0.42, ground.r - ground.b);
          ground *= mix(1.0, 0.8, smoothstep(0.52, 0.6, cloud));
          diffuseColor.rgb = ground;`).replace(`#include <opaque_fragment>`,`outgoingLight = mix(outgoingLight, ground * (1.9 + 0.5 * sin(uTime * 1.3 + vRoad.y * 0.45 + vRoad.x)), hot);
#include <opaque_fragment>`)};let d=new gf(s,u);return d.receiveShadow=!0,d.frustumCulled=!1,this.#i.push(s,u,c,l),d}#o(){let e=this.biome,t=new E(77),n=[];for(let r of[...e.scatter].reverse()){let i=[],a=r.from>6.4?1.25*r.scale[0]:0;for(let o=0;o<r.n;o++)for(let o=0;o<8;o++){let o=t.sign()*(r.from+(r.to-r.from)*t.next()**1.25),s=t.next()*112;if(a>0&&n.some(([e,t,n])=>Math.hypot(e-o,t-s)<n+a))continue;a>0&&n.push([o,s,a]);let c=r.scale[0]+(r.scale[1]-r.scale[0])*t.next(),l=r.face?r.prop===`fence`?Math.PI/2:-o*.03+(t.next()-.5)*.3:t.next()*Math.PI*2,u=.86+t.next()*.26;i.push([o,gx(e,o,s)-.04,s,c,l,u*(.96+t.next()*.08),u,u*(.95+t.next()*.08)]);break}i.sort((e,t)=>Math.abs(e[0])-Math.abs(t[0]));let o=xx(r.prop,i,this.#e,!0);this.#r.push({mesh:o,xs:new Float32Array(i.map(e=>Math.abs(e[0])))}),this.group.add(o),this.#i.push({dispose:()=>Sx(o)})}}#s(e,t){let n=new E(9),r=new cd,i=new Float32Array(t*4);for(let e=0;e<i.length;e++)i[e]=n.next();r.setAttribute(`position`,new vu(new Float32Array(t*3),3)),r.setAttribute(`aSeed`,new vu(i,4));let a={pollen:{a:`#fff6c9`,b:`#ffffff`,size:5,fall:.12,sway:.9,add:!0,alpha:.5},leaf:{a:`#e8b64c`,b:`#b9cf6b`,size:11,fall:.8,sway:1.4,add:!1,alpha:.95},snow:{a:`#ffffff`,b:`#e9f3ff`,size:8,fall:1.5,sway:.9,add:!1,alpha:.9},ash:{a:`#6b625a`,b:`#a59a8c`,size:7,fall:.5,sway:1.1,add:!1,alpha:.6},ember:{a:`#ffb347`,b:`#ff5a24`,size:7,fall:-1.1,sway:.8,add:!0,alpha:1}}[e],o=new gg({uniforms:{uTime:c6.uTime,uScroll:this.#e,uA:{value:new cl(a.a)},uB:{value:new cl(a.b)},uDpr:yx},transparent:!0,depthWrite:!1,blending:a.add?2:1,vertexShader:`
        attribute vec4 aSeed; uniform float uTime, uScroll, uDpr; varying float vMix; varying float vTurn;
        void main() {
          float t = uTime * (0.7 + aSeed.w * 0.6);
          float up = mod(aSeed.y * 9.0 - t * ${a.fall.toFixed(2)}, 9.0);
          float far = mod(aSeed.z * 60.0 - uScroll * 1.0 - t * 0.2, 60.0) - 8.0;
          vec3 p = vec3((aSeed.x - 0.5) * 34.0 + sin(t * 0.8 + aSeed.w * 30.0) * ${a.sway.toFixed(2)}, up, -far);
          vec4 mv = viewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = ${a.size.toFixed(1)} * (0.6 + aSeed.w * 0.7) * uDpr * 26.0 / -mv.z;
          vMix = aSeed.w;
          vTurn = t * 2.0 + aSeed.x * 20.0;
        }`,fragmentShader:`
        uniform vec3 uA, uB; varying float vMix; varying float vTurn;
        void main() {
          vec2 q = gl_PointCoord - 0.5;
          ${e===`leaf`?`float c = cos(vTurn), s = sin(vTurn); q = mat2(c, -s, s, c) * q; q.y *= 1.6 + abs(sin(vTurn * 0.7)) * 2.0;`:``}
          float a = smoothstep(0.5, ${e===`leaf`?`0.42`:`0.05`}, length(q));
          gl_FragColor = vec4(mix(uA, uB, vMix), a * ${a.alpha.toFixed(2)});
          #include <colorspace_fragment>
        }`}),s=new pp(r,o);return s.frustumCulled=!1,s.renderOrder=6,this.#i.push(r,o),s}},yx={value:1},bx=`
attribute vec4 aLimb;
attribute vec4 iSpot;
attribute vec4 iTurn;
uniform float uScroll;
uniform float uTime;
uniform float uSway;
void settle(inout vec3 p, inout vec3 n) {
  if (aLimb.w == 13.0) {
    float a = uTime * 0.7 + iTurn.x * 9.0;
    vec2 q = p.xy - aLimb.xy;
    p.xy = vec2(q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a)) + aLimb.xy;
  } else if (aLimb.w == 9.0) {
    float d = max(0.0, aLimb.y - p.y);
    p.z += sin(uTime * 4.2 + d * 3.4 + iSpot.z) * 0.16 * d;
  }
  float bend = uSway * p.y * (sin(uTime * 1.5 + iSpot.x * 0.6 + iSpot.z * 0.35) + 0.5 * sin(uTime * 3.7 + iSpot.z)) ;
  p.x += bend;
  p.z += bend * 0.4;
  float c = cos(iTurn.x), s = sin(iTurn.x);
  p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c) * iSpot.w;
  n = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c);
#ifdef LOOPED
  float along = mod(iSpot.z - uScroll + ${px.toFixed(1)}, ${112 .toFixed(1)}) - ${px.toFixed(1)};
#else
  float along = iSpot.z - uScroll;
#endif
  p += vec3(iSpot.x, iSpot.y, -along);
}
`;function xx(e,t,n,r){let i=sx(e),a=new i1;for(let e of[`position`,`normal`,`color`,`aLimb`])a.setAttribute(e,i.getAttribute(e));a.setAttribute(`iSpot`,new bf(new Float32Array(t.flatMap(e=>e.slice(0,4))),4)),a.setAttribute(`iTurn`,new bf(new Float32Array(t.flatMap(e=>e.slice(4))),4)),a.instanceCount=t.length;let o={value:ox[e]??0},s=new gf(a,Cx(o,n,r));return s.customDepthMaterial=function(e,t,n){let r=new yg;return n&&(r.defines={LOOPED:``}),r.onBeforeCompile=n=>{Object.assign(n.uniforms,{uScroll:t,uTime:c6.uTime,uSway:e}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
${bx}`).replace(`#include <begin_vertex>`,`vec3 up = vec3(0.0, 1.0, 0.0); vec3 transformed = position; settle(transformed, up);`)},r.customProgramCacheKey=()=>`prop-shade`,r}(o,n,r),s.castShadow=e!==`tuft`&&e!==`drygrass`&&e!==`mushroom`,s.receiveShadow=!0,s.frustumCulled=!1,s}function Sx(e){e.geometry.dispose(),e.material.dispose(),e.customDepthMaterial?.dispose(),e.removeFromParent()}function Cx(e,t,n){let r=new vg({vertexColors:!0});return n&&(r.defines={LOOPED:``}),r.onBeforeCompile=n=>{Object.assign(n.uniforms,{uScroll:t,uTime:c6.uTime,uSway:e,uRim:c6.uRim}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
${bx}
varying float vGlow;`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = normal; vec3 thing = position; settle(thing, objectNormal);`).replace(`#include <begin_vertex>`,`vec3 transformed = thing;`).replace(`#include <color_vertex>`,`#include <color_vertex>
vColor.rgb *= iTurn.yzw;
vGlow = aLimb.w == 7.0 ? 1.0 : 0.0;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uRim;
varying float vGlow;`).replace(`#include <opaque_fragment>`,`float rim = pow(1.0 - max(dot(normal, normalize(vViewPosition)), 0.0), 3.0);
        outgoingLight += rim * uRim * 0.16 * diffuseColor.rgb;
        outgoingLight = mix(outgoingLight, diffuseColor.rgb * 1.7, vGlow);
        #include <opaque_fragment>`)},r.customProgramCacheKey=()=>`prop`,r}var wx=3.85,Tx=.74,Ex=-13,e5=-34,t5=gn.at(-1).map[1]*Tx+34,n5=12.8,r5=(e,t,n)=>e<t?t:e>n?n:e,i5=(e,t,n)=>e+(t-e)*n,a5=(e,t,n)=>{let r=r5((n-e)/(t-e),0,1);return r*r*(3-2*r)};function o5(e){return{x:e.map[0]*wx,s:e.map[1]*Tx}}var s5=gn.flatMap(e=>{let t=o5(e);return e.after.length===0?[{from:null,to:e.id,a:{x:0,s:Ex},b:t}]:e.after.map(n=>({from:n,to:e.id,a:o5(_n.get(n)),b:t}))});function c5(e,t){let n=(e.b.s-e.a.s)*.5,r=1-t,[i,a,o,s]=[r*r*r,3*r*r*t,3*r*t*t,t*t*t];return{x:e.a.x*(i+a)+e.b.x*(o+s),s:e.a.s*i+(e.a.s+n)*a+(e.b.s-n)*o+e.b.s*s}}var l5=hn.slice(1).map(e=>(Math.min(...gn.filter(t=>t.chapter===e.n).map(e=>e.map[1]))+Math.max(...gn.filter(t=>t.chapter===e.n-1).map(e=>e.map[1])))/2*Tx);function u5(e){let t=0;for(;t<l5.length&&e>l5[t]+5;)t++;let n=l5[t];return{i:t,t:n===void 0?0:a5(-5,5,e-n)}}var d5=[[30.4,1.05,1.3,.4],[62.6,.6,1.8,2.2],[116.4,.85,1.4,4.1],[153.6,.7,1.7,1.1],[186.4,1,1.5,3.3],[216.6,.8,1.6,5.2]],f5=(e,t)=>e[0]+Math.sin(t*.16+e[3])*e[2]+Math.sin(t*.41+e[3]*2)*.35;function p5(e,t){let{i:n,t:r}=u5(t),i=n=>{let r=a5(n.hill.start+1.2,n.hill.start+n.hill.width+3,Math.abs(e)),i=.7+.3*Math.sin(t*.17+(e<0?0:2.3))+Math.sin(t*.39+Math.abs(e)*.32)*.17;return n.hill.rise*r*i},a=i6[hn[n].biome],o=r>0?i5(i(a),i(i6[hn[n+1].biome]),r):i(a);o+=(Math.sin(e*.9+t*.35)+Math.sin(t*.8-e*.4))*.05;for(let n of d5){let r=(t-f5(n,e))/(n[1]+.5);Math.abs(r)<2.5&&(o=i5(o,-.5,Math.exp(-r*r*1.4)*.9))}return o}var m5=s5.flatMap(e=>Array.from({length:16},(t,n)=>c5(e,n/15)));function h5(e,t,n){for(let r of m5)if(Math.abs(r.s-t)<n+1&&Math.hypot(r.x-e,r.s-t)<n+.75)return!1;for(let r of d5)if(Math.abs(t-f5(r,e))<r[1]+n*.6)return!1;return!0}var g5={oak:1.2,poplar:.9,birch:.9,spruce:1,snowpine:.95,windmill:2.6,cottage:2.1,hay:.8,arch:2.6,statue:1.4,column:.8,spire:1.8,mine:2.4,deadtree:.8,stakes:.9,tent:1.6,siegetower:1.9,wreck:.9,rustflag:.5,basalt:1.3,vent:1,chimney:2,anvil:.7,bones:.7},_5=new Set([`fence`,`windmill`,`statue`,`arch`,`chimney`,`siegetower`,`mine`]),v5={dust:[[`cottage`,-4.7,.6,.9,.7],[`cottage`,5,2.4,.8,-.7],[`fence`,-2.4,-1.2,.8,.3]],tithe:[[`cottage`,3.7,.9,1.1,-.7],[`hay`,1.8,-1.2,.8,.4],[`hay`,2.3,.6,.8,1.2]],hedge:[[`fence`,-1.8,.9,.9,.2],[`fence`,1.9,1.2,.9,-.2],[`bush`,2.2,-.2,1.3,0],[`bush`,-2.3,-.6,1.4,1]],ricks:[[`hay`,-1.9,.6,1,.3],[`hay`,-1.5,-1.1,.8,1.4],[`hay`,1.6,1.2,.9,2]],slings:[[`stakes`,1.9,.7,.9,.3],[`windmill`,4,1.4,.85,-.5]],toll:[[`fence`,-.95,3.7,.95,1.57],[`fence`,.95,3.7,.95,1.57],[`cottage`,3.4,.3,.9,-.6]],claims:[[`arch`,0,1.9,.72,0]],abbey:[[`column`,-1.9,.8,1,0],[`column`,-2.4,-.7,.8,1],[`statue`,1.9,.9,.8,-.4],[`column`,1.7,-1,.9,2]],camp:[[`stakes`,-1.6,.9,.9,0],[`stakes`,1.7,.7,.9,.4],[`stump`,1.4,-1,1,0]],crows:[[`deadtree`,-1.8,.7,1.2,.4],[`deadtree`,1.9,1.1,1,2]],doors:[[`column`,1.8,.8,1,.5],[`wreck`,-1.9,.6,.9,.4]],longshot:[[`spire`,2.4,1.2,.5,.2],[`statue`,-2.1,.8,.8,.5]],mill:[[`windmill`,-2.4,1,1,.5]],cart:[[`wreck`,-1.9,.4,1.1,.7],[`wreck`,2,1.1,1,2.4],[`arch`,4.4,.6,.7,-.4]],plate:[[`statue`,-2,.8,.9,.4],[`statue`,2,.8,.9,-.4]],gallery:[[`mine`,-2.7,1.1,.95,.7]],heronry:[[`spire`,2.3,1,.9,.4],[`spire`,3.4,-.4,.7,1.3]],giants:[[`snowrock`,-1.9,.6,1.2,.4],[`snowrock`,2,.9,1.1,2]],bargain:[[`arch`,0,1.9,.66,0]],slide:[[`snowrock`,1.4,.9,1.4,.5],[`snowrock`,2.3,.1,1.1,1.5],[`spire`,3.6,1,.9,.3]],belltower:[[`chimney`,-2.2,.8,.62,.4]],bulwark:[[`stakes`,-2,.6,1,.2],[`stakes`,2,.6,1,-.2],[`spire`,-3.6,1.4,1,.5]],guns:[[`siegetower`,2.7,1,.75,-.3],[`stakes`,-1.7,.7,.9,0]],multiplier:[[`arch`,0,1.9,.62,0],[`tent`,2.7,0,.9,-.4]],cellar:[[`mine`,-2.5,1,.85,.6]],wall:[[`stakes`,1.5,1,1,0],[`stakes`,2.4,.5,1,.3],[`tent`,3,-.8,.8,-.4]],graves:[[`bones`,-1.7,.7,.9,.4],[`deadtree`,1.9,.8,1.1,1]],crowded:[[`tent`,-2.1,.8,.9,.5],[`tent`,-2.7,-.7,.8,1],[`tent`,1.9,1.1,.8,-.5]],judas:[[`wreck`,1.9,.7,1,.7],[`tent`,3.1,-.3,.8,-.6]],noman:[[`stakes`,-1.7,.8,1,.4],[`wreck`,-2.4,-.4,1,2],[`stakes`,1.6,1,1,-.3]],mother:[[`bones`,-2,.8,1.2,.3],[`bones`,2.1,.5,1.2,2],[`siegetower`,4,1.4,.8,-.4]],ember:[[`vent`,-1.8,.7,.9,0],[`vent`,2,.9,1,1]],premature:[[`anvil`,1.8,.7,1,.5],[`vent`,-2,.8,.8,0]],foundry:[[`chimney`,-2.5,.9,.7,.5],[`anvil`,-1.4,-1,.9,.7]],ossuary:[[`bones`,1.8,.8,1.1,.5],[`bones`,2.4,-.3,1,1.6],[`bones`,1.3,-1.2,.9,2.6]],friends:[[`rustflag`,-1.6,.8,1,.3],[`rustflag`,1.7,.8,1,-.3]],everything:[[`siegetower`,-2.6,.9,.8,.4],[`rustflag`,1.6,.9,1,-.2]],headsman:[[`rustflag`,1.4,.9,1.2,0],[`rustflag`,2,.1,1.2,-.2],[`anvil`,-1.6,.7,1,.5]],redgate:[[`chimney`,-2.4,1.2,.72,.4],[`chimney`,2.4,1.2,.72,-.4],[`stakes`,0,1.8,1,0]],king:[[`chimney`,-2.8,2,1.1,.4],[`chimney`,2.8,2,1.1,-.4],[`chimney`,0,4.4,1.5,0]]},y5=-.55,b5=[`#cda873`,`#b4ad98`,`#b7a58f`,`#a89880`,`#82808f`],x5=[[`shield`,-2.7,.7,2.1],[`longbow`,-2.3,1.9,1.5],[`mender`,-1.35,2.5,.6],[`halberd`,2.3,.9,-2.2],[`gonne`,2.2,2.2,-1.4],[`alchemist`,1.3,2.9,-.5],[`storm`,.1,3.3,.1],[`sapper`,-3.3,3.2,1.2],[`militia`,3.4,3.1,-1.5],[`militia`,3.1,.1,-2.4]],S5=[[`crossbow`,-.5,.1],[`shield`,0,.35],[`halberd`,.5,.1],[`longbow`,-.28,-.42],[`crossbow`,.3,-.42]],C5={flame:X(`#ffa02e`),ember:X(`#ff6a24`),gold:X(`#ffd23f`),ours:X(`#6fd0ff`),smoke:X(`#8d8780`),theirs:X(`#ff5a3c`),shadow:X(`#10131c`),cream:X(`#fff3d6`)};function w5(e){return{haze:X(e.haze),sun:X(e.sun.color),power:e.sun.power,from:new G(...e.sun.from),above:X(e.sky.above),below:X(e.sky.below),fill:e.sky.power,rim:X(e.rim),fog:e.fog}}var T5=hn.map(e=>w5(i6[e.biome])),E5={haze:X(`#6d4a58`),sun:X(`#ff9d62`),power:2.5,from:new G(.55,.42,-.62),above:X(`#8a78b0`),below:X(`#7a5a3c`),fill:1.65,rim:X(`#ffb27a`),fog:[9,88]},e7={haze:X(`#e9d3bd`),sun:X(`#ffe2b0`),power:3.1,from:new G(.6,.55,-.45),above:X(`#bcd8f4`),below:X(`#94834f`),fill:1.75,rim:X(`#fff0cc`),fog:[16,104]},t7=class{scene=new dl;still=!1;camera=new e1(40,1,.5,190);#e;#t;#n=new r1;#r=new h_;#i=new ul(0,40,96);#a={value:0};#o;#s=[];#c;#l;#u;#d={won:()=>!1,open:()=>!1,here:null,done:!1};#f=0;#p=0;#m=Ex;#h=Ex;#g=0;#_=0;#v=null;#y=0;#b=0;constructor(e,t){this.#e=e,this.#t=t,this.#n.castShadow=!0,this.scene.add(this.#n,this.#n.target,this.#r),this.scene.fog=this.#i,this.scene.background=this.#i.color,this.#c=document.createElement(`canvas`),this.#c.width=512,this.#c.height=4096,this.#l=new gp(this.#c),this.#l.generateMipmaps=!1,this.#l.minFilter=cr,this.#o=this.#M(),this.scene.add(this.#o),this.#N(),this.#u={night:o7(!1),morning:o7(!0)},this.scene.add(this.#u.night,this.#u.morning)}enter(e,t){let{shadow:n}=this.#n,r=this.#e.look.shadows;this.#n.castShadow=r>0,r>0&&(n.mapSize.set(r,r),Object.assign(n.camera,{left:-26,right:26,top:30,bottom:-20,near:1,far:120}),n.bias=-8e-4,n.normalBias=.05,n.camera.updateProjectionMatrix()),this.#t.clear(),this.scene.add(this.#t.root),this.hold(e),this.#f=this.#p=t===`camp`?0:1,this.#m=this.#h=t===`camp`?Ex:this.#x(),this.#g=0,this.#v=null,this.resize()}leave(){this.#t.root.removeFromParent()}hold(e){this.#d=e,this.#j()}resize(){let{width:e,height:t}=this.#e;this.#t.resize(e,t),this.camera.aspect=e/t}retier(){this.#t.shadows(this.#e.look.shadows>0),this.#n.castShadow=this.#e.look.shadows>0,this.resize()}#x(){let{here:e}=this.#d;return e?o5(_n.get(e)).s+3:4}look(e){this.#p=e===`camp`?0:1,this.#g=0,this.#_=0,this.#h=e===`camp`?Ex:this.#x()}set aside(e){this.#b=e}drag(e){let t=this.#S();this.#h=this.#m=r5(this.#m+e*t,-4,t5-34),this.#g=1,this.#_=0}fling(e){this.#_=r5(e*this.#S(),-90,90)}goTo(e){this.#h=o5(_n.get(e)).s+1.5,this.#_=0}march(e){let t=s5.find(t=>t.to===e&&(t.from===this.#d.here||t.from===null&&this.#d.here===null));t&&(this.#v={edge:t,t:0})}#S(){return 2*Math.tan(this.camera.fov*Math.PI/360)*this.#C()/this.#e.height/.8}#C(){let{aspect:e}=this.camera;return Math.max(27,6.9/(Math.tan(20*Math.PI/180)*Math.max(.42,e)))}frame(e){this.#y+=e,c6.uTime.value+=e,this.#w(e),this.#T();let t=this.#m;this.#a.value=t,this.#o.position.z=t;for(let e of this.#s)e.mesh.visible=e.to>t-24&&e.from<t+(this.#f<.5?80:46);let n=this.#t;n.begin(),this.#f<.9&&this.#O(e),this.#k(),this.#A(e),n.end(this.#e.look.outlines),n.particles.update(e,0),n.debris.update(e,0),this.#e.render(this.scene,this.camera)}#w(e){let t=t=>this.still?1:1-Math.exp(-e*t);if(this.#f+=(this.#p-this.#f)*t(3),this.#g<1){let e=Math.abs(this.#h-this.#m),n=Math.abs(this.#p-this.#f);e<.01&&n<.001&&(this.#g=1),this.#m+=(this.#h-this.#m)*t(n>.02?2.6:3.4)}else Math.abs(this.#_)>.2?(this.#m=this.#h=r5(this.#m+this.#_*e,-4,t5-34),this.#_*=Math.exp(-e*3.4)):Math.abs(this.#h-this.#m)>.01&&(this.#m+=(this.#h-this.#m)*t(5));let{camera:n}=this,r=a5(0,1,this.#f),i=a5(.7,1.5,n.aspect);n.fov=i5(i5(50,38,i),40,r);let a=this.#C(),o=54*Math.PI/180,s=this.still?0:Math.sin(this.#y*.23)*.12*(1-r),c=i5(-2.1*i,0,r),l=Ex-this.#m;n.position.set(c+s,i5(2.25,a*Math.sin(o),r),i5(i5(8.2,7.4,i),a*Math.cos(o),r)-(1-r)*l),n.lookAt(c*.9+s*.4,i5(2.15,0,r),i5(-3,0,r)-(1-r)*l),this.#b>0&&r>.5?n.setViewOffset(this.#e.width,this.#e.height,this.#b/2,0,this.#e.width,this.#e.height):n.clearViewOffset(),n.updateProjectionMatrix();let{night:u,morning:d}=this.#u;u.visible=r<.6&&!this.#d.done,d.visible=r<.6&&this.#d.done,u.position.z=d.position.z=-(1-r)*l-104}#T(){let{i:e,t}=u5(this.#m+4),n=T5[e],r=T5[e+1]??n,i=a5(.15,.85,this.#f),a=this.#d.done?e7:E5,o=(e,o)=>e.copy(a[o]).lerp(n7.copy(n[o]).lerp(r[o],t),i),s=(e,n,r)=>i5(e,i5(n,r,t),i);o(this.#i.color,`haze`);let c=this.#C();this.#i.near=i5(a.fog[0],c*.95+4,i),this.#i.far=i5(a.fog[1],c*2+30,i),o(this.#n.color,`sun`),this.#n.intensity=s(a.power,n.power,r.power),i7.copy(n.from).lerp(r.from,t),this.#n.position.copy(a.from).lerp(i7,i).multiplyScalar(46),this.#n.position.z-=6,this.#n.target.position.set(0,0,-6),o(this.#r.color,`above`),o(this.#r.groundColor,`below`),this.#r.intensity=s(a.fill,n.fill,r.fill),o(c6.uRim.value,`rim`)}#E(e,t,n,r,i,a=1,o=0,s=1){let c=this.#t.figure(e),l=c.next(),u=c.data;u[l]=t,u[l+1]=p5(t,n),u[l+2]=this.#m-n,u[l+3]=r,u[l+4]=this.#y*11+t*5,u[l+5]=o,u[l+6]=a,u[l+8]=i,u[l+11]=Math.abs((t*7.3+n*3.1)%1),u[l+12]=u[l+13]=u[l+14]=s}#D(e,t,n,r,i,a=0){let o=this.#t.items.get(e),s=o.next(),c=o.data;c[s]=t,c[s+1]=p5(t,n)+a,c[s+2]=this.#m-n,c[s+3]=r,c[s+4]=0,c[s+8]=i,c[s+11]=.5}#O(e){let t=this.#t,n=Ex-this.#m;if(this.#E(`crossbow`,-1.42,-13.25,Math.PI-.55,1.12),this.#E(`crossbow`,.42,-13.75,Math.PI+.1,1.12),this.#E(`crossbow`,1.36,-13.2,Math.PI+.5,1.12),this.#D(`banner`,.98,-12.25,.12,1.3),this.#d.done)for(let[e,t,n,r]of x5)this.#E(e,t,Ex+n,r,1.12);this.#D(`embers`,y5,-12.4,.4,.95),t.marks.add(cb.fire,y5,n+.6,.42,.42,0,C5.flame,.9,1);for(let[e,r]of[[3.4,.1],[2,.14]])t.marks.add(cb.shadow,y5,n+.3,e,e,0,C5.flame,r*(1+Math.sin(this.#y*11)*.12),0);if(e===0)return;let r=e=>(Math.random()-.5)*e;t.particles.add(q.flame,!0,y5+r(.34),n+.6+r(.3),.25+Math.random()*.15,r(.2),0,1.5+Math.random(),.42+Math.random()*.3,.3,.05,Math.random()<.5?C5.flame:C5.ember,.85,-.6,.4,0,0),Math.random()<.16&&t.particles.add(q.star,!0,y5+r(.5),n+.6,.6,r(.7),r(.4),1.4+Math.random()*1.3,1.6,.05,.01,C5.gold,1,-.2,.3),Math.random()<.1&&t.particles.add(q.puff,!1,y5+r(.3),n+.7,1.1,.12,0,.8,2.4,.16,.75,C5.smoke,.2,-.1,.2)}#k(){let{won:e,open:t}=this.#d;for(let n of gn){let{x:r,s:i}=o5(n);if(i<this.#m-14||i>this.#m+(this.#f<.5?26:30))continue;if(e(n.id)){this.#D(`banner`,r+.75,i+.55,.12,.8);continue}let a=t(n.id),o=a?1:.72;if(n.boss){let e=.86/Math.max(1,l[n.boss].r);this.#E(n.boss,r,i+1.6,.1*Math.sin(this.#y*.6+i),e,1,0,o)}else{let e=a7.get(n.id),t=l[e].r>.6?.55:1;this.#E(e,r,i+1.25,.15,t,1,0,o),this.#E(`rustling`,r-.62,i+1.05,.35,.95,1,0,o),this.#E(`rustling`,r+.62,i+1.05,-.35,.95,1,0,o)}a&&this.#t.marks.add(cb.ring,r,i-this.#m,1.7,1.7,this.#y*.55%1,C5.gold,.95,1)}}#A(e){if(this.#f<.1)return;let{here:t}=this.#d,n=t?o5(_n.get(t)):{x:0,s:-10},r=t?n.x>-1?-1.55:1.55:0,i=Math.PI,a=this.#v;if(a){a.t=Math.min(1,a.t+e/1.15);let t=a5(0,1,a.t)*.86,o=c5(a.edge,Math.min(1,t+.04));n=c5(a.edge,t),i=Math.PI-Math.atan2(o.x-n.x,o.s-n.s),n.x+=r*(1-a5(0,.35,t))}else n={x:n.x+r,s:n.s+.1};for(let[e,t,r]of S5)this.#E(e,n.x+t,n.s+r,i,1,1,a&&a.t<1?1:0);this.#D(`banner`,n.x+.05,n.s-.1,i-Math.PI,1.05),this.#t.marks.add(cb.banner,n.x,n.s-this.#m,1,1,0,C5.ours,.9,1)}project(e,t){let n=o5(_n.get(e));i7.set(n.x,p5(n.x,n.s),this.#m-n.s),t.k=this.#C()/i7.distanceTo(this.camera.position),i7.project(this.camera),t.x=(i7.x*.5+.5)*this.#e.width,t.y=(.5-i7.y*.5)*this.#e.height}#j(){let e=this.#c.getContext(`2d`),{width:t,height:n}=this.#c;e.globalCompositeOperation=`source-over`,e.fillStyle=`#000`,e.fillRect(0,0,t,n),e.globalCompositeOperation=`lighter`,e.lineCap=`round`,e.lineJoin=`round`;let r=e=>(e+n5)/(2*n5)*t,i=e=>n-(e-e5)/(t5-e5)*n,a=(t,n,a)=>{e.lineWidth=n,e.strokeStyle=a,e.beginPath();for(let n=0;n<=24;n++){let a=c5(t,n/24);n?e.lineTo(r(a.x),i(a.s)):e.moveTo(r(a.x),i(a.s))}e.stroke()};for(let e of s5){let t=this.#d.open(e.to)&&(e.from===null||this.#d.won(e.from)),n=_n.get(e.to).optional?.72:1;for(let[r,i]of[[42,60],[30,75],[18,120]])a(e,r*n,t?`rgb(${i},0,0)`:`rgb(0,${i},0)`)}this.#l.needsUpdate=!0}#M(){let e=[];for(let t=0;t<12;t+=.8)e.push(t);for(let t=12;t<24;t+=1.6)e.push(t);for(let t=24;t<=60;t+=4)e.push(t);let t=[...e.slice(1).reverse().map(e=>-e),...e],n=.85,r=Math.ceil((t5+60-e5)/n),i=new Float32Array(t.length*r*3),a=new Float32Array(t.length*r*3),o=new Float32Array(t.length*r),s=[];for(let e=0;e<r;e++){let c=e5+e*n,{i:l,t:u}=u5(c);for(let n=0;n<t.length;n++){let d=t[n],f=e*t.length+n,p=p5(d,c);if(i.set([d,p,-c],f*3),r7.set(p-p5(d+.4,c),.4,p5(d,c+.4)-p).normalize(),a.set([r7.x,r7.y,r7.z],f*3),o[f]=l+u,n<t.length-1&&e<r-1){let e=f+t.length;s.push(f,f+1,e,f+1,e+1,e)}}}let c=new cd;c.setAttribute(`position`,new vu(i,3)),c.setAttribute(`normal`,new vu(a,3)),c.setAttribute(`aRegion`,new vu(o,1)),c.setIndex(s);let l=new vg,u=hn.map(e=>T6(i6[e.biome].verge));l.onBeforeCompile=e=>{Object.assign(e.uniforms,{uPlan:{value:this.#l},uNoise:{value:eb()},uPath:{value:b5.map(X)},uRock:{value:hn.map(e=>X(i6[e.biome].rock))},uFlow:{value:d5.map(e=>new bs(...e))},uTime:c6.uTime}),u.forEach((t,n)=>e.uniforms[`uVerge${n}`]={value:t}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aRegion;
varying float vRegion;
varying vec2 vLand;
varying float vUp;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRegion = aRegion; vLand = vec2(position.x, -position.z); vUp = normal.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          uniform sampler2D uPlan, uNoise, uVerge0, uVerge1, uVerge2, uVerge3, uVerge4;
          uniform vec3 uPath[5]; uniform vec3 uRock[5]; uniform vec4 uFlow[${d5.length}]; uniform float uTime;
          varying float vRegion; varying vec2 vLand; varying float vUp;
          vec3 verge(float i, vec2 uv) {
            if (i < 0.5) return texture2D(uVerge0, uv).rgb;
            if (i < 1.5) return texture2D(uVerge1, uv).rgb;
            if (i < 2.5) return texture2D(uVerge2, uv).rgb;
            if (i < 3.5) return texture2D(uVerge3, uv).rgb;
            return texture2D(uVerge4, uv).rgb;
          }`).replace(`#include <map_fragment>`,`float small = texture2D(uNoise, vLand * 0.33).r;
          float big = texture2D(uNoise, vLand * 0.061).r;
          float i0 = floor(vRegion);
          float i1 = min(i0 + 1.0, 4.0);
          // Regions meet in tongues and patches, not along a line.
          float over = vRegion - i0;
          float k = over <= 0.0 ? 0.0 : smoothstep(0.38, 0.62, over + (big - 0.5) * 0.9 + (small - 0.5) * 0.35);
          vec2 uv = vLand / 8.0;
          vec3 land = k < 0.01 ? verge(i0, uv) : k > 0.99 ? verge(i1, uv) : mix(verge(i0, uv), verge(i1, uv), k);
          land *= 0.8 + 0.44 * texture2D(uNoise, vLand * 0.021).r;
          int a = int(i0); int b = int(i1);
          vec3 rock = mix(uRock[a], uRock[b], k);
          land = mix(land, rock * (0.62 + 0.75 * small), smoothstep(0.86, 0.62, vUp + (small - 0.5) * 0.3));
          vec2 plan = abs(vLand.x) < ${n5.toFixed(1)} ? texture2D(uPlan, vec2(vLand.x / ${(2*n5).toFixed(1)} + 0.5, (vLand.y - ${e5.toFixed(1)}) / ${(t5-e5).toFixed(3)})).rg : vec2(0.0);
          float rough = (small - 0.5) * 0.5 + (big - 0.5) * 0.2;
          float road = smoothstep(0.42, 0.62, plan.r + rough);
          float trace = smoothstep(0.5, 0.75, plan.g + rough) * 0.5;
          vec3 path = mix(uPath[a], uPath[b], k) * (0.72 + 0.55 * small);
          land = mix(land, mix(path, land, 0.3) * 0.92, trace);
          land *= 1.0 - 0.25 * smoothstep(0.2, 0.42, plan.r + rough) * (1.0 - road);
          land = mix(land, path, road);
          float heat = 0.0;
          for (int q = 0; q < ${d5.length}; q++) {
            vec4 f = uFlow[q];
            float line = f.x + sin(vLand.x * 0.16 + f.w) * f.z + sin(vLand.x * 0.41 + f.w * 2.0) * 0.35;
            float d = abs(vLand.y - line) - f.y + (small - 0.5) * 0.35;
            float wet = smoothstep(0.06, -0.06, d) * (1.0 - road * 0.94);
            float lava = f.x > ${(l5[3]-2).toFixed(1)} ? 1.0 : 0.0;
            float ripple = texture2D(uNoise, vec2(vLand.x * 0.16 - uTime * 0.05 * (1.0 - lava * 0.6), vLand.y * 0.5)).r;
            vec3 water = mix(vec3(0.075, 0.235, 0.33), vec3(0.42, 0.68, 0.76), smoothstep(0.5, 0.66, ripple) * 0.6);
            water = mix(water, vec3(0.85, 0.95, 0.98), smoothstep(-0.26, -0.02, d) * 0.55);
            vec3 melt = mix(vec3(0.55, 0.07, 0.01), vec3(1.0, 0.5, 0.08), smoothstep(0.42, 0.62, ripple));
            land = mix(land, land * 0.7, smoothstep(0.7, 0.0, d) * (1.0 - wet) * (1.0 - road));
            land = mix(land, mix(water, melt, lava), wet);
            heat += wet * lava;
          }
          float cloud = texture2D(uNoise, vLand * 0.0135 + vec2(uTime * 0.0035, uTime * 0.0075)).r;
          land *= mix(1.0, 0.82, smoothstep(0.52, 0.6, cloud));
          diffuseColor.rgb = land;`).replace(`#include <opaque_fragment>`,`outgoingLight = mix(outgoingLight, diffuseColor.rgb * 1.5, clamp(heat, 0.0, 1.0));
#include <opaque_fragment>`)};let d=new gf(c,l);return d.receiveShadow=!0,d.frustumCulled=!1,d}#N(){let e=new E(41),t=[],n=(e,n,r)=>h5(e,n,r)&&!t.some(([t,i,a])=>Math.abs(i-n)<4&&Math.hypot(t-e,i-n)<a+r);hn.forEach((r,i)=>{let a=i===0?-30:l5[i-1],o=l5[i]??t5+40,s=new Map,c=(t,n,r,i,a)=>{let o=.86+e.next()*.26,c=s.get(t)??[];c.push([n,p5(n,r)-.04,r,i,a,o*(.96+e.next()*.08),o,o*(.95+e.next()*.08)]),s.set(t,c)};for(let e of gn.filter(e=>e.chapter===r.n)){let n=o5(e);for(let[r,i,a,o,s]of v5[e.id]??[])c(r,n.x+i,n.s+a,o,s),t.push([n.x+i,n.s+a,(g5[r]??.5)*o])}let l=(o-a)/112;for(let i of[...i6[r.biome].scatter].reverse()){if(_5.has(i.prop))continue;let r=g5[i.prop]??0,s=Math.round(i.n*l*(r>0?2.1:1.5));for(let l=0;l<s;l++)for(let s=0;s<6;s++){let s=e.sign()*(e.next()**1.35*33),l=i5(a,o,e.next()),u=(i.scale[0]+(i.scale[1]-i.scale[0])*e.next())*.8;if(!(l<1&&Math.abs(s)<3.4+(1-l)*.1)&&(r>0?n(s,l,r*u):h5(s,l,.1))){r>0&&t.push([s,l,r*u]),c(i.prop,s,l,u,i.face?-s*.03+(e.next()-.5)*.4:e.next()*Math.PI*2);break}}}for(let[e,t]of s){let n=xx(e,t,this.#a,!1);this.#s.push({mesh:n,from:a-6,to:o+6}),this.scene.add(n)}})}dispose(){for(let e of this.#s)Sx(e.mesh);this.#o.geometry.dispose(),this.#o.material.dispose(),this.#l.dispose()}},n7=new cl,r7=new G,i7=new G,a7=new Map(gn.map(e=>{let t=new Map;for(let n of e.events)n.k===`wave`&&n.type!==`rustling`&&t.set(n.type,(t.get(n.type)??0)+n.n*l[n.type].threat);return[e.id,[...t].sort((e,t)=>t[1]-e[1])[0]?.[0]??`rustling`]}));function o7(e){let t=1024,n=document.createElement(`canvas`);n.width=t*2,n.height=1024;let r=n.getContext(`2d`);r.scale(2,2);let i=440.32,a=r.createLinearGradient(0,0,0,i),[o,s,c,l,u]=e?[`#5f93d6`,`#8fb8e6`,`#c9d9e6`,`#f6dcb4`,`#ffeec4`]:[`#171a3a`,`#3a2f5c`,`#8c4a5e`,`#e07a4c`,`#ffb066`];a.addColorStop(0,o),a.addColorStop(.38,s),a.addColorStop(.7,c),a.addColorStop(.9,l),a.addColorStop(1,u),r.fillStyle=a,r.fillRect(0,0,t,512);let d=new E(12);for(let n=0;n<(e?0:150);n++){r.globalAlpha=.25+d.next()*.6,r.fillStyle=`#fff4dc`;let e=.5+d.next()*1.1;r.beginPath(),r.arc(d.next()*t,d.next()**1.6*512*.5,e,0,7),r.fill()}for(let n=0;n<30;n++){let n=512*(.3+d.next()*.46),i=d.next()*t,a=70+d.next()*190;r.globalAlpha=.1+d.next()*.16,r.fillStyle=e?`#fffaf0`:n>281.6?`#ff9a66`:`#7a5a86`,r.beginPath(),r.ellipse(i,n,a,3+d.next()*8,0,0,7),r.fill()}r.globalAlpha=1;let f=r.createRadialGradient(t/2,434.32,4,t/2,434.32,210);f.addColorStop(0,e?`rgba(255,250,226,0.9)`:`rgba(255,196,110,1)`),f.addColorStop(.25,e?`rgba(255,240,196,0.45)`:`rgba(255,120,54,0.75)`),f.addColorStop(1,`rgba(255,190,120,0)`),r.fillStyle=f,r.fillRect(0,0,t,512);for(let[n,a,o]of[[-46,13,62],[-24,9,44],[0,20,92],[25,10,52],[48,14,70]]){for(let a=0;a<(e?0:26);a++){let e=a/26,s=t/2+n+e*e*190+(d.next()-.5)*16*e,c=i-o-4-e*190,l=6+e*46,u=r.createRadialGradient(s,c,0,s,c,l);u.addColorStop(0,`rgba(52,28,48,${.34*(1-e)})`),u.addColorStop(1,`rgba(52,28,48,0)`),r.fillStyle=u,r.fillRect(s-l,c-l,l*2,l*2)}r.fillStyle=e?`#8f97ac`:`#3a1f33`,r.beginPath(),r.moveTo(t/2+n-a*.8,i),r.lineTo(t/2+n-a*.42,i-o),r.lineTo(t/2+n+a*.42,i-o),r.lineTo(t/2+n+a*.8,i),r.fill()}for(let[n,a,o,s,c]of[[46,34,`#6b3b54`,`#a9b8cc`,1.3],[34,16,`#4a2b46`,`#8fa4b0`,4.2],[22,2,`#2f2038`,`#7f9484`,7.7]]){r.fillStyle=e?s:o,r.beginPath(),r.moveTo(0,512);for(let e=0;e<=t;e+=8){let o=e/t-.5,s=Math.sin(o*17+c)*.5+Math.sin(o*41+c*2)*.28+Math.sin(o*97+c)*.12,l=Math.min(1,(Math.abs(o)*5)**1.5);r.lineTo(e,i-a*l-(s*.5+.5)*n*l)}r.lineTo(t,512),r.fill()}let p=new gp(n);p.colorSpace=wa;let m=new gf(new og(210,105),new wd({map:p,fog:!1,depthWrite:!1}));return m.position.y=52.5-105*.14-1,m.renderOrder=-2,m}var s7=160,c7={hound:{y:.42,r:.62,yaw:.8},door:{y:.72,r:.78},keg:{y:.8,r:.66},mortar:{y:.62,r:1,yaw:.7},hulk:{y:1.35,r:1.2},gorr:{y:2,r:1.35},cart:{y:1.35,r:1.9,yaw:.6},bulwark:{y:1.95,r:1.2},mother:{y:1.5,r:1.9},king:{y:2.45,r:1.55}};function l7(e){let{renderer:t}=e,n=new Map,i=new Ss(s7,s7,{samples:4,type:dr}),a=new dl,o=new r1(`#fff2dc`,3.1);o.position.set(-1.6,2.2,2.4),a.add(o,new h_(`#cfe0ff`,`#7a5a48`,1.7));let s=new e1(24,1,.1,50),u=new Uint8Array(102400),d=new Uint8Array(256);for(let e=0;e<256;e++){let t=e/255;d[e]=Math.round(255*(t<=.0031308?t*12.92:1.055*t**(1/2.4)-.055))}let f=new cl;t.getClearColor(f);let p=t.getClearAlpha(),m=t.shadowMap.enabled;t.shadowMap.enabled=!1,t.setClearColor(0,0);for(let e of[...r,...c]){let r=f8(e),o=new g6(r,1,`shoot`,e in l?`#1c0f0d`:`#131a2b`).addTo(a),c=o.next(),f=c7[e]??{y:.92,r:.52};o.data[c+3]=f.yaw??.42,o.end(!0);let p=f.r/Math.tan(12*Math.PI/180);s.position.set(0,f.y+p*.2,p),s.lookAt(0,f.y,0),t.setRenderTarget(i),t.clear(),t.render(a,s),t.readRenderTargetPixels(i,0,0,s7,s7,u),n.set(e,p7(u,d,e in l?l[e].boss?f7:d7:u7)),o.dispose(),r.dispose()}return t.setRenderTarget(null),t.setClearColor(f,p),t.shadowMap.enabled=m,i.dispose(),n}var u7=[`#8fc0ef`,`#27538f`,`#f3c65a`],d7=[`#d98a5c`,`#6a2219`,`#b9a48f`],f7=[`#ff9a5a`,`#5e1420`,`#ffcf6b`];function p7(e,t,[n,r,i]){let a=document.createElement(`canvas`);a.width=a.height=s7;let o=a.getContext(`2d`),s=o.createImageData(s7,s7);for(let n=0;n<s7;n++)for(let r=0;r<s7;r++){let i=((159-n)*s7+r)*4,a=(n*s7+r)*4,o=e[i+3],c=o>0?255/o:0;s.data[a]=t[Math.min(255,Math.round(e[i]*c))],s.data[a+1]=t[Math.min(255,Math.round(e[i+1]*c))],s.data[a+2]=t[Math.min(255,Math.round(e[i+2]*c))],s.data[a+3]=o}o.putImageData(s,0,0);let c=document.createElement(`canvas`);c.width=c.height=s7;let l=c.getContext(`2d`),u=s7/2,d=l.createLinearGradient(0,0,0,s7);d.addColorStop(0,`#ffffff`),d.addColorStop(.12,i),d.addColorStop(1,`#5a3a18`),l.fillStyle=`rgba(10,12,20,0.55)`,l.beginPath(),l.arc(u,83,u*.955,0,7),l.fill(),l.fillStyle=d,l.beginPath(),l.arc(u,u,u*.93,0,7),l.fill();let f=l.createRadialGradient(u*.8,u*.55,4,u,u,u*.9);return f.addColorStop(0,n),f.addColorStop(1,r),l.fillStyle=f,l.beginPath(),l.arc(u,u,u*.82,0,7),l.fill(),l.save(),l.beginPath(),l.arc(u,u,u*.82,0,7),l.clip(),l.drawImage(a,0,4),l.restore(),c}var m7=[{dpr:1,shadows:0,outlines:!1,particles:.45},{dpr:1.25,shadows:1024,outlines:!1,particles:.7},{dpr:1.6,shadows:1024,outlines:!0,particles:1},{dpr:2,shadows:2048,outlines:!0,particles:1}],h7=class{renderer;canvas;width=1;height=1;tier;quality=`auto`;onresize=null;ontier=null;onlost=null;#e=0;#t=0;constructor(e){this.canvas=e,this.renderer=new r6({canvas:e,antialias:!0,powerPreference:`high-performance`,alpha:!1,stencil:!1}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.info.autoReset=!0;let t=Math.min(screen.width,screen.height)<700;this.tier=t?2:3,addEventListener(`resize`,()=>this.resize()),e.addEventListener(`webglcontextlost`,()=>this.onlost?.()),addEventListener(`orientationchange`,()=>setTimeout(()=>this.resize(),250)),this.resize()}get look(){return m7[this.tier]}setQuality(e){this.quality=e;let t=Math.min(screen.width,screen.height)<700;this.#n(e===`low`?1:e===`high`?3:t?2:3)}#n(e){e!==this.tier&&(this.tier=e,this.resize(),this.ontier?.())}resize(){let e=Math.max(1,innerWidth),t=Math.max(1,innerHeight),n=Math.min(devicePixelRatio||1,this.look.dpr);this.width=e,this.height=t,this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),yx.value=n,c6.uInkScale.value=Math.min(1.5,Math.max(.75,844/t)),this.onresize?.()}watch(e){this.quality!==`auto`||e>250||(this.#t++,this.#e+=+(e>21),this.#t<120||(this.#e>72&&this.tier>0&&this.#n(this.tier-1),this.#t=0,this.#e=0))}render(e,t){this.renderer.render(e,t)}};function Z(e,...t){let[n,...r]=e.split(`.`),i=document.createElement(n);r.length&&(i.className=r.join(` `));for(let e of t)if(e!=null&&e!==!1){if(typeof e==`string`||e instanceof Node)i.append(e);else for(let[t,n]of Object.entries(e))g7(i,t,n)}return i}function g7(e,t,n){if(n!=null&&n!==!1){if(typeof n==`function`)e.addEventListener(t.slice(2),n);else if(typeof n==`object`)for(let[t,r]of Object.entries(n))e.style.setProperty(t,String(r));else t===`html`?e.innerHTML=String(n):e.setAttribute(t,n===!0?``:String(n))}}function _7(e,t){e.textContent!==t&&(e.textContent=t)}function v7(e,t,n){e.classList.contains(t)!==n&&e.classList.toggle(t,n)}var y7=1,b7=(e,t)=>((e.levels[t]?.medals??0)&y7)!==0;function x7(e,t){return t.after.length===0||b7(e,t.id)||t.after.some(t=>b7(e,t))}function S7(e,t){if(t===void 0)return gn.reduce((t,n)=>t+S7(e,n.id),0);let n=e.levels[t]?.medals??0;return(n&1)+(n>>1&1)+(n>>2&1)}var C7=gn.length*3;function w7(e){return gn.filter(t=>t.grants&&b7(e,t.id)).map(e=>e.grants)}function T7(e){let t=S7(e);return g.filter(e=>_[e].medals<=t)}var E7=e=>b7(e,gn.at(-1).id);function e9(e){let t=gn.filter(t=>x7(e,t)&&!b7(e,t.id));return t.filter(t=>!t.optional&&!gn.some(n=>b7(e,n.id)&&n.after.some(e=>t.after.includes(e))&&!n.optional)).at(-1)??t.at(-1)??gn.at(-1)}function t9(e){let t=17;for(let n=0;n<e.length;n++)t=Math.imul(t,31)+e.charCodeAt(n)|0;return(t>>>0)%1e5}function n9(e,t){let n=w7(e),r=e.charter&&n.includes(e.charter)?vn[e.charter]:void 0,i=e.standard&&T7(e).includes(e.standard)?_[e.standard]:void 0;return{start:t.start,events:t.events,seed:t9(t.id),flags:new Set(n),...t.march?{march:t.march}:{},...r?.units?{detachment:r.units}:{},...r?.shells?{shells:r.shells}:{},...i?{mods:i.mods}:{}}}function r9(e,t,n){let r=e.levels[t.id],i=T7(e),a=y7;t.medals.forEach((e,t)=>{e.won(n)&&(a|=2<<t)});let o=a&~(r?.medals??0),s=n.strength;e.levels[t.id]={medals:(r?.medals??0)|a,best:Math.max(r?.best??0,s)},e.last=t.id;let c=t.grants&&(o&y7)!==0?t.grants:null,l=T7(e).filter(e=>!i.includes(e)),u=c!==null&&e.charter===null,d=e.standard===null?l[0]??null:null;return e.charter??=c,e.standard??=d,{earned:a,fresh:o,best:r!==void 0&&s>r.best,charter:c,standards:l,joined:u,raised:d}}var i9=2.5;function a9(e,t,n){let r=[],i,a=-99;for(let o=e.cursor;o<e.events.length;o++){let s=e.events[o],c=s.t-e.clock;if(c>t)break;if(s.k!==`wave`)continue;if(!i||c-a>i9){if(r.length===n)break;r.push(i={secs:Math.max(0,c),foes:[],heavy:!1}),a=c}let u=i.foes.find(e=>e.type===s.type);u?u.n+=s.n:i.foes.push({type:s.type,n:s.n}),(s.horn||l[s.type].boss)&&(i.heavy=!0)}return r}function o9(e,t){let n=new Map,r=e=>{for(let i of e)i.flag&&!t.has(i.flag)||i.unless&&t.has(i.unless)||(i.k===`wave`?n.set(i.type,(n.get(i.type)??0)+i.n):i.k===`box`&&i.ambush?n.set(i.ambush.type,(n.get(i.ambush.type)??0)+i.ambush.n):i.k===`fork`&&(r(i.left.events),r(i.right.events)))};return r(e.events),[...n].map(([e,t])=>({type:e,n:t})).sort((e,t)=>l[t.type].threat-l[e.type].threat)}var s9=(e,t,n)=>e<t?t:e>n?n:e,c9={gorr:[.55],cart:[.5],bulwark:[.55,.2],mother:[.62,.3],king:[.68,.33]},l9={y:-1,d:7.5};function u9(e,t){return e.hp<e.maxHp*c9[e.type][t]}function d9(e,t,n,r){let i=t.boss;if(i.t-=n,t.vx=0,t.vy=0,i.act===`enter`){if(t.y>t.hold){f9(t,0,-Math.max(t.def.speed,2.6),n);return}i.act=`rest`,i.t=1}switch(t.t+=n,t.t>95&&t.hold>3.2&&(t.hold-=.35*n),t.y>t.hold+.05&&f9(t,0,-.35,n),t.type){case`gorr`:g9(e,t,i,n,r);break;case`cart`:_9(e,t,i,n,r);break;case`bulwark`:v9(e,t,i,n,r);break;case`mother`:y9(e,t,i,n);break;default:b9(e,t,i,n)}}function f9(e,t,n,r){e.vx=t,e.vy=n,e.x+=t*r,e.y+=n*r}function p9(e,t,n,r){let i=t-e.x;Math.abs(i)>.05&&f9(e,Math.sign(i)*Math.min(n,Math.abs(i)*3),0,r)}function m9(e,t,n,r){n.phase=r,e.cue(`phase`,t.x,t.y,r,t.type,t)}function h9(e,t,n,r,i,a=`lane`){e.zone(a,n,l9.y,i,{shape:`rect`,w:r,d:l9.d,dmg:t.def.dmg,knock:5,cause:t.type,ground:!1})}function g9(e,t,n,r,i){if(n.phase===0&&u9(t,0)&&(m9(e,t,n,1),n.act=`rest`,n.t=1.4),n.act===`rest`){if(p9(t,s9(e.leaderX,-2.6,2.6),1.5*i,r),n.t>0)return;if(n.n++,n.n%4==3){n.act=`call`,n.t=1.2,t.atkAt=e.time,e.cue(`raise`,t.x,t.y,0,`gorr`,t);return}n.act=`aim`,t.atkAt=e.time;let a=n.phase===0?1.35:1.5;if(n.t=a,n.phase===1&&n.n%2==0){let n=(e.leaderX<-1.5?0:e.leaderX>1.5?2:1)==1?e.rng.next()<.5?0:2:1;for(let r=0;r<3;r++)r!==n&&h9(e,t,(r-1)*3,1.5,a,`sweep`)}else h9(e,t,s9(e.leaderX,-3.2,3.2),1.45,a)}else if(n.act===`aim`){if(n.t>0)return;n.act=`stuck`,n.t=n.phase===0?2.6:2.1,t.openT=n.t}else if(n.act===`stuck`){if(n.t>0)return;n.act=`rest`,n.t=.9}else if(!(n.t>0)){for(let t=0;t<6;t++){let n=e.spawnFoe(`rustling`,(t%2?1:-1)*(4.4-(t>>1)*.3),15+(t>>1)*.8);n.lane=n.x*.5}e.tally.foesTotal+=6,n.act=`rest`,n.t=1.6}}function _9(e,t,n,r,i){if(n.phase===0&&u9(t,0)&&m9(e,t,n,1),n.act===`rest`){if(p9(t,n.a,1.7*i,r),Math.abs(t.x-n.a)<.1&&(n.a=t.x>0?-2.4:2.4),n.t>0)return;if(n.n++,t.atkAt=e.time,n.phase===1&&n.n%3==0){n.act=`aim`,n.t=1.7,n.b=s9(e.leaderX,-2.9,2.9),h9(e,t,n.b,1.65,1.75,`charge`);return}if(n.n%3==2){n.act=`kegs`,n.t=.8;return}n.act=`racks`,n.t=3.6,t.openT=3.6,e.cue(`raise`,t.x,t.y,1,`racks`,t)}else if(n.act===`racks`){if(n.t>0)return;let r=s9(e.leaderX,-3,3);for(let n=-1;n<=1;n++){let i=e.zone(`volley`,r+n*1.7,-.8-Math.abs(n)*.5,1.35,{r:1.05,dmg:t.def.dmg,cause:`cart`,fx:t.x,fy:t.y,ground:!1});e.cue(`loose`,t.x,t.y,1.35,`volley`,i)}n.act=`rest`,n.t=2.4}else if(n.act===`kegs`){if(n.t>0)return;for(let r of n.phase===0?[-1,1]:[-1,0,1])e.spawnFoe(`keg`,s9(t.x+r*1.6,-4,4),t.y-1.6);e.tally.foesTotal+=n.phase===0?2:3,n.act=`rest`,n.t=2.6}else if(n.act===`aim`){if(p9(t,n.b,5,r),n.t>.25)return;n.act=`ram`}else if(n.act===`ram`){if(f9(t,0,-44,r),t.y>2.6)return;t.y=2.6,n.act=`stuck`,n.t=3.2,t.openT=3.2}else if(n.act===`stuck`){if(n.t>0)return;n.act=`back`}else f9(t,0,7,r),t.y>=t.hold&&(t.y=t.hold,n.act=`rest`,n.t=1.2)}function v9(e,t,n,r,i){if(n.phase===0&&(t.cover=n.a=-1,n.phase=1),n.phase===1&&u9(t,0)&&m9(e,t,n,2),n.phase===2&&u9(t,1)&&(m9(e,t,n,3),t.cover=0,e.cue(`doorbreak`,t.x,t.y,0,`bulwark`,t),t.hold=5,n.act=`rest`,n.t=1.5),n.act===`rest`){if(p9(t,s9(e.leaderX*.35,-1.2,1.2),.9*i,r),n.t>0)return;if(n.n++,t.atkAt=e.time,n.phase<3&&n.n%4==0){n.act=`vow`,n.t=1,e.cue(`raise`,t.x,t.y,0,`bulwark`,t);return}if(n.act=`aim`,n.t=n.phase===1?1.5:1.3,n.phase===3){h9(e,t,s9(e.leaderX,-3.2,3.2),1.6,n.t,`sweep`);return}let a=-t.cover,o=t.x+a*.15,s=a*4.9;h9(e,t,(o+s)/2,Math.abs(s-o)/2,n.t,`sweep`);return}if(n.act===`aim`){if(n.t>0)return;if(n.phase===2&&n.b===0){n.b=1,n.t=1.25;let r=t.cover,i=t.x+r*.15,a=r*4.9;h9(e,t,(i+a)/2,Math.abs(a-i)/2,n.t,`sweep`);return}n.b=0,n.act=`stuck`,n.t=2.7,t.openT=2.7,t.cover=0;return}if(n.act===`stuck`){if(n.t>0)return;n.phase<3&&(n.a=-n.a,t.cover=n.a),n.act=`rest`,n.t=1.9;return}if(n.t>0)return;let a=n.phase===1?3:4;for(let t=0;t<a;t++)e.spawnFoe(`ironclad`,(t-(a-1)/2)*1.5,18);e.tally.foesTotal+=a,n.act=`rest`,n.t=1.4}function y9(e,t,n,r){if(n.phase===0&&u9(t,0)&&m9(e,t,n,1),n.phase===1&&u9(t,1)&&(m9(e,t,n,2),t.hold=11),p9(t,Math.sin(e.time*.4)*1.4,.8,r),n.t>0)return;n.n++,t.atkAt=e.time;let i=n.n%3;if(i===1){let r=[[`rustling`,10],[`hound`,5],[`ironclad`,3],[`quiller`,4]],i=n.phase===2?[-3.4,-1.1,1.1,3.4]:[-3,0,3];i.forEach((t,i)=>{let a=r[(n.n+i+n.phase)%r.length];e.cocoon(t,10.5+i%2*1.6,n.phase===0?63:84,a[0],a[1],7)}),e.cue(`raise`,t.x,t.y,i.length,`mother`,t),n.phase>0&&h9(e,t,s9(e.leaderX,-3,3),1.5,1.45),n.t=n.phase===2?3.6:4.2}else if(i===2){let r=n.phase===0?2:3,i=e.leaderX>0||e.leaderX===0&&n.n%2?1:-1;for(let n=0;n<r;n++){let r=s9(e.leaderX+i*n*1.9,-4.4,4.4),a=e.zone(`acid`,r,-.7-n*.3,1.4+n*.35,{r:1.35,dmg:t.def.dmg,cause:`mother`,linger:5.4,dps:21,fx:t.x,fy:t.y,ground:!1});e.cue(`loose`,t.x,t.y,a.delay,`acid`,a)}n.t=3.4}else t.openT=3,e.cue(`raise`,t.x,t.y,2,`scream`,t),n.t=3.2}function b9(e,t,n,r){if(n.phase===0&&u9(t,0)){m9(e,t,n,1);let r=s9(e.tally.lost,4,26);for(let t=0;t<r;t++){let n=(t%9-4)*.95;e.zone(`raise`,n,15+Math.floor(t/9)*1.1,1.8+t%5*.12,{r:.45,cause:`turncoat`,ground:!1})}e.cue(`raise`,t.x,t.y,r,`king`,t),n.act=`rest`,n.t=4}else if(n.phase===1&&u9(t,1)){m9(e,t,n,2),t.hold=8;for(let t of[-1,1])e.zone(`pyre`,t*4.35,-1,2.2,{shape:`rect`,w:.95,d:7.5,dmg:8,linger:999,dps:22,cause:`pyre`,ground:!1});n.act=`rest`,n.t=2.6}else if(n.act===`rest`){if(p9(t,s9(e.leaderX*.5,-1.6,1.6),1,r),n.t>0)return;n.n++,t.atkAt=e.time;let i=n.n%4;if(i===0){n.act=`court`,n.t=1,e.cue(`raise`,t.x,t.y,0,`court`,t);return}if(i===2){let r=e.leaderX>0?-1:1,i=n.phase===2?4:3;for(let n=0;n<i;n++){let i=s9(e.leaderX-r*(n-1)*1.9,-3.7,3.7),a=e.zone(`slag`,i,-.8,1.35+n*.4,{r:1.35,dmg:34,cause:`king`,linger:1.6,dps:14,fx:t.x,fy:t.y,ground:!1});e.cue(`loose`,t.x,t.y,a.delay,`mortar`,a)}n.t=n.phase===2?2.6:3.1;return}n.act=`marks`,n.b=Math.abs(e.leaderX)<1.5?0:1,x9(e,t,n.b,n.phase===2?1.3:1.5),n.t=n.phase===2?1.15:1.4,n.a=n.phase===0?1:2}else if(n.act===`marks`){if(n.t>0)return;if(n.a--,n.a>0){n.b=1-n.b,x9(e,t,n.b,n.phase===2?1.3:1.45),n.t=n.phase===2?1.2:1.45;return}n.act=`stuck`,n.t=2.6,t.openT=2.6}else if(n.act===`stuck`){if(n.t>0)return;n.act=`rest`,n.t=n.phase===2?.8:1.3}else if(!(n.t>0)){if(n.phase===0)for(let t=0;t<9;t++)e.spawnFoe(`rustling`,(t-4)*.8,18+t%2);else if(n.phase===1)for(let t=0;t<4;t++)e.spawnFoe(`ironclad`,(t-1.5)*1.6,18);else for(let t=0;t<4;t++)e.spawnFoe(`hound`,(t%2?1:-1)*4.1,17+t);e.tally.foesTotal+=n.phase===0?9:4,n.act=`rest`,n.t=1.5}}function x9(e,t,n,r){if(n===0)return h9(e,t,0,1.5,r,`forge`);h9(e,t,-3.2,1.7,r,`forge`),h9(e,t,3.2,1.7,r,`forge`)}var S9=[`I`,`II`,`III`],C9=16;function w9(e){let[t,n]=v8[e];return Z(`span.token`,{html:_8(e),style:{"--a":t,"--b":n}})}function T9(e,t,n=`face`){return Z(`img.${n}`,{src:e.get(t)??``,alt:``,draggable:`false`})}var Q=e=>Z(`span.icon`,{html:_8(e)}),E9=class{root;#e;#t;#n;#r;#i=Z(`b`);#a=Z(`span`);#o=Z(`i`);#s=Z(`div.scouts`);#c=Z(`div.roster`,{"aria-hidden":`true`});#l=Z(`div.kit`);#u=Z(`div.boss`,{hidden:!0});#d=Z(`b`);#f=Z(`i`);#p=Z(`em`);#m=Z(`div.note`,{role:`status`});#h=Z(`div.shout`,{"aria-hidden":`true`});#g=Z(`div.hurt`,{"aria-hidden":`true`});#_=Z(`div.steer`,{"aria-hidden":`true`},Z(`i`),Q(`hand`),Z(`span.keys`,Z(`kbd`,`←`),Z(`kbd`,`→`)));#v=new Map;#y=new Map;#b=[];#x=null;#S=0;#C=0;#w=0;#T=0;#E=``;#D=0;#O=null;constructor(e,t,n,r,i,a){this.#e=e,this.#r=r,this.#t=t,this.#n=i,this.root=Z(`div.hud`,this.#g,Z(`header.bar`,Z(`button.plate.round`,{onclick:a,"aria-label":`Pause`},Q(`pause`)),Z(`div.tide.plate`,Z(`div.left`,Q(r?`lantern`:`skull`),this.#i,this.#a),Z(`div.track`,this.#o)),this.#l),this.#u,this.#m,this.#h,this.#s,this.#c),this.#u.append(this.#d,Z(`div.track`,this.#f),this.#p),this.shout(n.name,1.9,`title`),_7(this.#a,`to go`),n.after.length===0&&!r&&!i(`steer`,!1)&&this.root.append(this.#_),this.update(0)}shout(e,t,n=``){this.#h.className=`shout ${n}`,_7(this.#h,e),this.#h.offsetWidth,this.#h.classList.add(`on`),this.#C=t}say(e){this.#k({key:e,pic:null,title:``,text:e,secs:2.6+e.length*.045})}#k(e){this.#x?.key===e.key||this.#b.some(t=>t.key===e.key)||(this.#b.push(e),this.#b.length>3&&this.#b.shift())}#A(e){if(this.#n(`foe-${e}`,!1))return;let t=l[e];this.#k({key:e,pic:T9(this.#t,e),title:t.name,text:t.counter,secs:5,foe:e})}hear(){let e=this.#e;for(let t=0;t<e.cueN;t++){let n=e.cues[t];switch(n.k){case`say`:this.say(n.s);break;case`stand`:this.shout(`Hold here`,1.5);break;case`watch`:n.n>1&&this.shout(`Watch ${n.n}`,1.6);break;case`horn`:this.shout(`${n.n} ${l[n.s].plural}`,2,`bad`);break;case`boss`:this.#O=n.o,this.#j(n.s);break;case`phase`:this.#O&&this.shout(`It is not done`,1.4,`bad`);break;case`boon`:{let t=n.s,r=d[t],i=r.kind===`ammo`?` ${S9[e.ammoLevel]}`:t===`volley`?` ${S9[e.twin-1]??``}`:t===`edge`?` ${S9[e.edge-1]??``}`:``;this.#k({key:`${t}${i}${e.tick}`,pic:w9(t),title:r.name+i,text:r.text,secs:3});break}case`fall`:this.#w=Math.min(1,this.#w+.22);break;case`gate`:n.n<0&&(this.#w=1);break;case`laststand`:this.#k({key:`laststand`,pic:null,title:`Last stand`,text:`The survivors fight like ten. Nine seconds.`,secs:3});break;case`end`:this.#D=-1/0}}}#j(e){this.#u.hidden=!1,_7(this.#d,l[e].name);let t=this.#u.querySelector(`.track`);t.querySelectorAll(`u`).forEach(e=>e.remove());for(let n of c9[e]??[])t.append(Z(`u`,{style:{left:`${n*100}%`}}));this.shout(l[e].name,2.4,`bad`)}update(e){let t=this.#e,n=this.#r;n?(_7(this.#i,`Watch ${Math.max(1,t.watch)}`),_7(this.#a,`${t.tally.kills} down`)):_7(this.#i,String(t.remaining)),this.#o.style.transform=`scaleX(${(n?n.progress(t):t.remaining/Math.max(1,t.tally.foesTotal)).toFixed(3)})`,this.#C-=e,this.#C<=0&&this.#h.classList.remove(`on`),this.#M(e),this.#N(e),this.#_.parentNode&&Math.abs(t.leaderX)>1.1&&(this.#n(`steer`,!0),this.#_.remove()),(t.tick-this.#D>=6||e===0)&&(this.#D=t.tick,this.#P(),this.#I(),this.#L()),this.#O&&this.#z(this.#O)}#M(e){this.#S+=e;let t=this.#x;if(t){let e=this.#b.length>0?Math.min(t.secs,2.2):t.secs;if(this.#S<e)return;this.#x=null,this.#S=0,this.#m.classList.remove(`on`);return}if(this.#b.length===0||this.#S<.18)return;let n=this.#b.shift();if(n.foe){if(!this.#e.foes.some(e=>e.type===n.foe))return;this.#n(`foe-${n.foe}`,!0)}this.#x=n,this.#S=0,this.#m.replaceChildren(...[n.pic,Z(`p`,n.title?Z(`b`,n.title):null,n.text)].filter(e=>e!==null)),v7(this.#m,`pic`,n.pic!==null),this.#m.classList.add(`on`)}#N(e){let t=this.#e;this.#w*=Math.exp(-e*3.2);let n=t.strength<=3&&t.tally.peak>=8&&!t.outcome;this.#T=n?this.#T+e:0;let r=n?.3+.2*Math.sin(this.#T*6.5):0;this.#g.style.opacity=Math.min(1,this.#w+r).toFixed(2)}#P(){let{roll:e,allies:t}=this.#e;for(let n of r){let i=e[n],o=this.#v.get(n);if(i===0){o&&(o.root.hidden=!0);continue}if(!o){let e=Z(`b`),t=Z(`i`),i=Z(`div.rank`,T9(this.#t,n),e,Z(`span.name`,a[n].plural),Z(`span.track`,t));o={root:i,n:e,hp:t},this.#v.set(n,o);let s=r.slice(r.indexOf(n)+1).map(e=>this.#v.get(e)?.root).find(Boolean);this.#c.insertBefore(i,s??null)}o.root.hidden=!1,_7(o.n,String(i));let s=0;for(let e of t)e.type===n&&(s+=1-e.hp/e.maxHp);o.hp.style.transform=`scaleX(${(1-s/i).toFixed(2)})`}}get skirt(){let{left:e,right:t,top:n}=this.#c.getBoundingClientRect();return e<innerWidth/2&&t>innerWidth/2?innerHeight-n+4:0}#F(e,t){let n=this.#y.get(e);if(n)return n;let r=Z(`b`),i=Z(`div.slot`,w9(t),r);return this.#l.append(i),n={root:i,set:(e,t)=>{i.style.setProperty(`--fill`,e.toFixed(3)),_7(r,t)}},this.#y.set(e,n),n}#I(){let e=this.#e,t=new Map;e.ammo&&t.set(e.ammo,[e.ammo,1,S9[e.ammoLevel]]),e.edge>0&&t.set(`edge`,[`edge`,1,`+${e.edge}`]),e.twin>0&&t.set(`volley`,[`volley`,1,S9[e.twin-1]]),e.haste>0&&t.set(`haste`,[`haste`,Math.min(1,e.haste/9),String(Math.ceil(e.haste))]),e.aegis>0&&t.set(`aegis`,[`aegis`,Math.min(1,e.aegis/6),String(Math.ceil(e.aegis))]),e.ward>0&&t.set(`ward`,[`ward`,Math.min(1,e.ward/320),String(Math.ceil(e.ward))]),e.battery>0&&t.set(`battery`,[`battery`,1,String(e.battery)]);for(let[e,n]of this.#y)t.has(e)||(n.root.hidden=!0);for(let[e,[n,r,i]]of t){let t=this.#F(e,n);t.root.hidden=!1,t.set(r,i)}}#L(){let e=this.#e;for(let t of e.foes)t.y<30&&!t.def.boss&&this.#A(t.type);let t=e.waiting||e.outcome?[]:a9(e,C9,3),n=t.map(e=>e.foes.map(e=>e.type+e.n).join()).join(`|`);n!==this.#E&&(this.#E=n,this.#s.replaceChildren(...t.map(e=>this.#R(e)))),t.forEach((e,t)=>_7(this.#s.children[t].querySelector(`.eta`),`${Math.ceil(e.secs)}s`))}#R(e){return Z(e.heavy?`div.sight.heavy`:`div.sight`,Z(`span.eta`),...e.foes.map(e=>Z(`span.foe`,T9(this.#t,e.type),Z(`b`,l[e.type].boss?``:String(e.n)),Z(`span.name`,l[e.type].boss||e.n===1?l[e.type].name:l[e.type].plural))))}#z(e){if(e.dead){this.#u.hidden=!0,this.#O=null;return}this.#f.style.transform=`scaleX(${Math.max(0,e.hp/e.maxHp).toFixed(3)})`;let t=e.openT>0;v7(this.#u,`open`,t),_7(this.#p,t?`Wide open: strike now`:e.cover===0?``:`Shield on ${e.cover<0?`your left`:`your right`}`)}};function eS(e,t,n,...r){return{root:Z(`div.veil.${e}`,{role:`dialog`,"aria-modal":`true`,"aria-label":t},Z(`div.sheet.plate`,{tabindex:-1},...r)),keys:n}}function tS(e,t,...n){return Z(e?`button.plate.${e}`:`button.plate`,{type:`button`,onclick:t},...n)}function nS(e,t,n,r){let i=Z(`input`,{type:`range`,min:0,max:100,step:5,value:Math.round(n*100),"aria-label":e});return i.style.setProperty(`--at`,`${n*100}%`),i.addEventListener(`input`,()=>{i.style.setProperty(`--at`,`${i.value}%`),r(Number(i.value)/100)}),Z(`label.slider`,t,Z(`span`,e),i)}function rS(e,t,n,r){let i=Z(`div.options`,{role:`radiogroup`,"aria-label":e});for(let e of t){let t=Z(`button.option`,{type:`button`,role:`radio`,"aria-checked":String(e.id===n)},e.text);t.addEventListener(`click`,()=>{for(let e of i.children)e.setAttribute(`aria-checked`,String(e===t));r(e.id)}),i.append(t)}return Z(`div.choose`,Z(`span`,e),i)}var iS=8,aS={dawn:`first light`,dusk:`dusk`,night:`night`,fog:`fog`,storm:`storm`};function oS(e){let{level:t,save:n,faces:i}=e,o=Z(`button.plate.round.close`,{type:`button`,onclick:e.onclose,"aria-label":`Back to the map`},Q(`close`)),s=`${hn[t.chapter-1].name}${t.mood?`, ${aS[t.mood]}`:``}${t.optional?`, off the road`:``}`;if(!x7(n,t)){let n=t.after.map(e=>_n.get(e).name);return eS(`brief`,t.name,{Escape:e.onclose,Enter:e.onclose,Space:e.onclose},o,Z(`p.where`,s),Z(`h2`,t.name),Z(`p.quiet`,Q(`lock`),` The way there leads through ${n.join(` or `)}.`))}let c=o9(t,new Set(w7(n))),u=n.levels[t.id]?.medals??0,d=Z(`div.muster`),f=()=>{let e=n9(n,t),o={...e.start};for(let t of r)e.detachment?.[t]&&(o[t]=(o[t]??0)+e.detachment[t]);d.replaceChildren(...r.filter(e=>o[e]).map(e=>Z(`span.head`,{title:a[e].plural},T9(i,e),Z(`b`,String(o[e])))))};f();let p=()=>{f(),e.onchange()};return eS(`brief`,t.name,{Escape:e.onclose,Enter:e.onmarch,Space:e.onmarch},o,Z(`p.where`,s),Z(`h2`,t.name),Z(`p.report`,t.brief),Z(`h3`,`Ahead of you`),Z(`div.muster.theirs`,...c.slice(0,iS).map(e=>Z(`span.head`,{title:l[e.type].plural},T9(i,e.type),Z(`b`,l[e.type].boss?`Boss`:String(e.n))))),Z(`h3`,`Behind you`),d,...sS(n,i,p),Z(`ul.goals`,...[`Hold the road`,...t.medals.map(e=>e.text)].map((e,t)=>Z(`li`,{class:u>>t&1?`lit`:``},Q(`medal`),e))),Z(`div.actions`,tS(`gold.big`,e.onmarch,Q(`swords`),b7(n,t.id)?`March again`:`March`)))}function sS(e,t,n){let r=e=>({id:null,pic:Q(`close`),name:e,text:``}),i=T7(e).map(e=>({id:e,pic:Q(e),name:_[e].name,text:_[e].text})),a=w7(e).map(e=>{let n=vn[e];return{id:e,pic:n.units?T9(t,Object.keys(n.units)[0]):Q(`battery`),name:n.name,text:n.text}}),o=[];return i.length&&o.push(cS(`Standard`,[r(`No standard`),...i],e.standard,t=>{e.standard=t,n()})),a.length&&o.push(cS(`Detachment`,[r(`Nobody extra`),...a],e.charter,t=>{e.charter=t,n()})),o}function cS(e,t,n,r){let i=Z(`p.also`),a=Z(`div.picks`,{role:`radiogroup`,"aria-label":e}),o=(e,t)=>{for(let e of a.children)e.setAttribute(`aria-checked`,String(e===t));i.replaceChildren(Z(`b`,e.name),e.text?`. ${e.text}`:``)};for(let e of t){let t=Z(`button.choice`,{type:`button`,role:`radio`,"aria-label":`${e.name}. ${e.text}`},e.pic);t.addEventListener(`click`,()=>{o(e,t),r(e.id)}),a.append(t),e.id===n&&o(e,t)}return a.querySelector(`[aria-checked=true]`)||o(t[0],a.children[0]),Z(`section.loadout`,Z(`h3`,e),a,i)}var lS=[0,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28],uS=[0,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8];function dS(e){let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}var fS=e=>Math.floor(dS(e)/8)-lS[e]*uS[e];function pS(e,t){let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function mS(e){let t=Array.from({length:e},()=>0);t[e-1]=1;let n=1;for(let r=0;r<e;r++){for(let r=0;r<e;r++)t[r]=pS(t[r],n)^(t[r+1]??0);n=pS(n,2)}return t}function hS(e,t){let n=t.map(()=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=pS(t,e))}return n}function gS(e,t){let n=[],r=(e,t)=>{for(let r=t-1;r>=0;r--)n.push(e>>>r&1)};r(4,4),r(e.length,t<10?8:16);for(let t of e)r(t,8);let i=fS(t)*8;r(0,Math.min(4,i-n.length)),r(0,(8-n.length%8)%8);for(let e=236;n.length<i;e^=253)r(e,8);let a=Array.from({length:n.length/8},(e,t)=>n.slice(t*8,t*8+8).reduce((e,t)=>e<<1|t,0)),o=uS[t],s=lS[t],c=Math.floor(dS(t)/8),l=o-c%o,u=Math.floor(c/o),d=mS(s),f=[];for(let e=0,t=0;e<o;e++){let n=u-s+(e<l?0:1),r=a.slice(t,t+n);t+=n,f.push({data:r,ecc:hS(r,d)})}let p=[];for(let e=0;e<=u-s;e++)for(let t of f)e<t.data.length&&p.push(t.data[e]);for(let e=0;e<s;e++)for(let t of f)p.push(t.ecc[e]);return p}var _S=[(e,t)=>(e+t)%2==0,(e,t)=>t%2==0,e=>e%3==0,(e,t)=>(e+t)%3==0,(e,t)=>(Math.floor(e/3)+Math.floor(t/2))%2==0,(e,t)=>e*t%2+e*t%3==0,(e,t)=>(e*t%2+e*t%3)%2==0,(e,t)=>((e+t)%2+e*t%3)%2==0];function vS(e){let t=new TextEncoder().encode(e),n=1;for(;n<=20&&4+(n<10?8:16)+t.length*8>fS(n)*8;)n++;if(n>20)return null;let r=n*4+17,i=Array.from({length:r},()=>Array.from({length:r},()=>!1)),a=Array.from({length:r},()=>Array.from({length:r},()=>!1)),o=(e,t,n)=>{i[t][e]=n,a[t][e]=!0};for(let e=0;e<r;e++)o(6,e,e%2==0),o(e,6,e%2==0);for(let[e,t]of[[3,3],[r-4,3],[3,r-4]])for(let n=-4;n<=4;n++)for(let i=-4;i<=4;i++){let a=Math.max(Math.abs(i),Math.abs(n)),s=e+i,c=t+n;s>=0&&s<r&&c>=0&&c<r&&o(s,c,a!==2&&a!==4)}let s=n===1?0:Math.floor(n/7)+2,c=Math.ceil((r-13)/(s*2-2))*2,l=s?[6,...Array.from({length:s-1},(e,t)=>r-7-t*c).reverse()]:[];if(l.forEach((e,t)=>l.forEach((n,r)=>{if(!(r===0&&t===0||r===0&&t===s-1||r===s-1&&t===0))for(let t=-2;t<=2;t++)for(let r=-2;r<=2;r++)o(n+r,e+t,Math.max(Math.abs(r),Math.abs(t))!==1)})),n>=7){let e=n;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=n<<12|e;for(let e=0;e<18;e++){let n=r-11+e%3,i=Math.floor(e/3);o(n,i,(t>>>e&1)==1),o(i,n,(t>>>e&1)==1)}}let u=e=>{let t=8|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let i=(t<<10|n)^21522,a=e=>(i>>>e&1)==1;for(let e=0;e<=5;e++)o(8,e,a(e));o(8,7,a(6)),o(8,8,a(7)),o(7,8,a(8));for(let e=9;e<15;e++)o(14-e,8,a(e));for(let e=0;e<8;e++)o(r-1-e,8,a(e));for(let e=8;e<15;e++)o(8,r-15+e,a(e));o(8,r-8,!0)};u(0);let d=gS(t,n),f=0;for(let e=r-1;e>=1;e-=2){e===6&&(e=5);for(let t=0;t<r;t++)for(let n=0;n<2;n++){let o=e-n,s=e+1&2?t:r-1-t;a[s][o]||f>=d.length*8||(i[s][o]=(d[f>>>3]>>>7-(f&7)&1)==1,f++)}}let p=e=>{for(let t=0;t<r;t++)for(let n=0;n<r;n++)!a[t][n]&&_S[e](n,t)&&(i[t][n]=!i[t][n])},m=0,h=1/0;for(let e=0;e<8;e++){p(e),u(e);let t=yS(i);t<h&&(h=t,m=e),p(e)}return p(m),u(m),i}function yS(e){let t=e.length,n=0,r=0,i=[...e.map(e=>e),...e.map((t,n)=>e.map(e=>e[n]))];for(let e of i){let r=1;for(let i=1;i<=t;i++)i<t&&e[i]===e[i-1]?r++:(r>=5&&(n+=r-2),r=1);let i=e.map(e=>e?`1`:`0`).join(``);for(let e of[`10111010000`,`00001011101`])for(let t=i.indexOf(e);t>=0;t=i.indexOf(e,t+1))n+=40}for(let i=0;i<t;i++)for(let a=0;a<t;a++)e[i][a]&&r++,a&&i&&e[i][a]===e[i][a-1]&&e[i][a]===e[i-1][a]&&e[i][a]===e[i-1][a-1]&&(n+=3);return n+Math.floor(Math.abs(r*20/(t*t)-10))*10}function bS(e){let t=vS(e);if(!t)return null;let n=t.length+8,r=``;return t.forEach((e,t)=>e.forEach((e,n)=>r+=e?`M${n+4} ${t+4}h1v1h-1z`:``)),`<svg class="qr" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR code with your campaign"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path fill="#10182c" d="${r}"/></svg>`}function xS(e){let t=Z(`p.also`,{role:`status`}),n=tS(`gold`,e.ontake,Q(`check`),`Take it in`);n.hidden=!0;let r=r=>{let i=r.trim()?e.onread(r):null;n.hidden=i===null,_7(t,i??(r.trim()?`That is not a campaign code, or a piece of it is missing.`:``))},i=Z(`textarea.code`,{rows:3,placeholder:`Paste a code or a link`,"aria-label":`Campaign code`,autocapitalize:`off`,autocomplete:`off`,spellcheck:`false`,oninput:()=>r(i.value)}),a=Z(`input`,{type:`file`,accept:`.txt,.ironmarch,text/plain`,hidden:!0,onchange:()=>void a.files?.[0]?.text().then(e=>{i.value=e.trim(),r(e)})});return eS(`carry`,`Carry your campaign over`,{Escape:e.onclose},Z(`button.plate.round.close`,{type:`button`,onclick:e.onclose,"aria-label":`Close`},Q(`close`)),Z(`h2`,`Carry it over`),...e.code?CS(e.code,e.home,e.summary):[Z(`p.report`,`Win a battle here, and this is where you can take the campaign to another device.`)],Z(`h3`,`Bring one here`),i,t,Z(`div.actions`,n,tS(``,()=>a.click(),`Open a saved file`),a))}function SS(e){return Z(`div.unkept`,{role:`alert`},Z(`p`,`This browser is not saving your progress. Close the page and it is gone, unless you carry it over.`),tS(``,e,Q(`link`),`Carry over`))}function CS(e,t,n){let r=`${t}#save=${e}`,i=Z(`p.also`,{role:`status`},n),a=e=>{let t=Z(`textarea.code`,{rows:3,readonly:!0,"aria-label":`Copy this`});t.value=e,i.replaceChildren(t),t.select()},o=(e,t)=>{if(!(`clipboard`in navigator))return a(e);navigator.clipboard.writeText(e).then(()=>_7(i,`${t} copied.`),()=>a(e))},s=()=>{let t=Z(`a`,{href:URL.createObjectURL(new Blob([e],{type:`text/plain`})),download:`last-stand-iron-march.txt`});t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e4)},c=bS(r);return[Z(`p.report`,`Point a phone at the square, or send yourself the link. Whatever is better there stays better.`),c?Z(`div.square`,{html:c}):Z(`span`),i,Z(`div.trio`,tS(``,()=>o(r,`Link`),`Link`),tS(``,()=>o(e,`Code`),`Code`),tS(``,s,`File`))]}function wS(e,t,n,r){return eS(`arrived`,`A campaign arrives`,{Escape:r,Enter:n},Z(`h2`,`A campaign arrives`),Z(`p.report`,e),t?Z(`p.quiet`,`Here already: ${t} The best of both is kept.`):null,Z(`div.actions`,tS(`gold.big`,n,Q(`check`),`Take it in`),tS(``,r,`Leave it`)))}function TS(e){let{home:t,battles:n,tries:i,medals:o,medalsTotal:s}=e.ending,c=r.filter(e=>t[e]);return eS(`finale`,`The forge is cold`,{Escape:e.onclose,Enter:e.onclose},Z(`h2`,`The forge is cold`),Z(`p.report`,`For the first time in a hundred years there is no glow at the end of the road. The company sits down where it started, and there are not enough seats.`),Z(`h3`,`Home from the last battle`),Z(`div.muster`,...c.map(n=>Z(`span.head`,{title:a[n].plural},T9(e.faces,n),Z(`b`,String(t[n]))))),Z(`dl.sums.three`,Z(`div`,Z(`dd`,String(n)),Z(`dt`,`battles won`)),Z(`div`,Z(`dd`,String(i)),Z(`dt`,`attempts on this device`)),Z(`div`,Z(`dd`,`${o}/${s}`),Z(`dt`,`medals`))),Z(`div.prize`,Z(`span.crest`,Q(`lantern`)),Z(`p`,Z(`b`,`The Long Watch`),`Something is still coming up the road at night. Nobody has ever counted how much. It is on the title from now on.`)),Z(`div.actions`,tS(`gold.big`,e.onclose,`Sit down`),tS(``,e.onwatch,Q(`lantern`),`Take the first watch`)))}var ES=[``,`I`,`II`,`III`,`IV`,`V`],eC=9,tC=class{root;#e;#t=[];#n=Z(`b`);#r=Z(`span`);#i=Z(`div.arrival`,{"aria-hidden":`true`});#a;#o;#s;#c=null;#l=0;#u=0;constructor(e){this.#e=e.country,this.#a=e.save,this.#o=e.kept,this.#s=SS(e.oncarry);let t=Z(`div.nodes`);for(let n of gn){let r=this.#d(n,()=>e.onpick(n));this.#t.push({level:n,root:r}),t.append(r)}this.root=Z(`main.map`,t,this.#i,Z(`header.bar`,Z(`button.plate.round`,{type:`button`,onclick:e.onback,"aria-label":`Back to the title`},Q(`back`)),Z(`div.tide.plate.where`,this.#n,this.#r),Z(`button.plate.round`,{type:`button`,onclick:e.onsettings,"aria-label":`Settings`},Q(`gear`))),Z(`div.foot`,this.#s,tS(`gold.big`,()=>e.onpick(e.next),Q(`swords`),e.next.name))),this.#f(),this.frame(0)}get chapter(){return this.#l}#d(e,t){let n=this.#a,r=b7(n,e.id),i=x7(n,e),a=n.levels[e.id]?.medals??0,o=r?`won`:i?`open`:`locked`,s=`${e.boss?` chief`:``}${e.optional?` extra`:``}`,c=!i&&!r?Q(`lock`):e.boss?Q(`crown`):Z(`b`,String(gn.indexOf(e)+1)),l=r?Z(`span.pips`,...[1,2,4].map(e=>Z(a&e?`i.lit`:`i`,Q(`medal`)))):null,u=r?`won, ${S7(n,e.id)} of 3 medals`:i?`open`:`locked`;return Z(`button.node`,{type:`button`,class:`node ${o}${s}`,"aria-label":`${e.name}, ${u}`,onclick:t,onfocus:()=>this.#e.goTo(e.id)},Z(`span.badge`,c),l,i||r?Z(`span.label`,e.name):null)}#f(){let{root:e}=this,t=this.#e;e.addEventListener(`pointerdown`,e=>{(e.pointerType!==`mouse`||e.button===0)&&(this.#c={id:e.pointerId,y:e.clientY,last:e.clientY,t:e.timeStamp,v:0,far:!1},t.fling(0))}),e.addEventListener(`pointermove`,n=>{let r=this.#c;if(!r||r.id!==n.pointerId)return;if(!r.far){if(Math.abs(n.clientY-r.y)<eC)return;r.far=!0,r.last=n.clientY,e.setPointerCapture(n.pointerId)}let i=n.clientY-r.last,a=Math.max(1,n.timeStamp-r.t)/1e3;r.v+=(i/a-r.v)*.45,r.last=n.clientY,r.t=n.timeStamp,t.drag(i)});let n=e=>{let n=this.#c;n&&n.id===e.pointerId&&(this.#c=null,n.far&&e.timeStamp-n.t<90&&t.fling(n.v))};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`wheel`,e=>t.drag(-e.deltaY*(e.deltaMode===1?24:.8)),{passive:!0})}announce(e){let t=hn[e.chapter-1];this.#i.replaceChildren(Z(`i`,`Chapter ${ES[t.n]}`),Z(`b`,t.name),Z(`p`,t.text)),this.root.classList.add(`announcing`),this.#u=4.2}frame(e){let t=this.#e,n=this.#o();this.#s.hidden!==n&&(this.#s.hidden=n),this.#u>0&&(this.#u-=e)<=0&&this.root.classList.remove(`announcing`);let r={x:0,y:0,k:0},i=0,a=1/0,o=innerHeight*.55;for(let{level:e,root:n}of this.#t){t.project(e.id,r);let s=r.y>-60&&r.y<innerHeight+90&&r.k>0;v7(n,`away`,!s),Math.abs(r.y-o)<a&&(a=Math.abs(r.y-o),i=e.chapter),s&&(n.style.transform=`translate(${r.x.toFixed(1)}px, ${r.y.toFixed(1)}px) translate(-50%, -26px) scale(${Math.min(1.15,r.k).toFixed(3)})`)}if(i!==this.#l){this.#l=i;let e=hn[i-1],t=gn.filter(e=>e.chapter===i),n=t.reduce((e,t)=>e+S7(this.#a,t.id),0);_7(this.#n,`${ES[i]} · ${e.name}`),_7(this.#r,`${n} of ${t.length*3} medals here, ${S7(this.#a)} of ${C7} in all`)}}},nC={gate:{name:`Rust gates`,tip:`A red gate takes its number out of the front rank. Every shot that hits it gives one back.`},spikes:{name:`Spikes`,tip:`Lead the banner through the gap and the ranks bunch up to follow.`},embers:{name:`Burning ground`,tip:`Lead the banner along the cool lane and the ranks bunch up to follow.`},keg:{name:`Powder kegs`,tip:`A keg takes everyone near it. Shoot it while it stands beside them, not beside you.`},kegback:{name:`Kegbacks`,tip:l.keg.counter},pyre:{name:`The burning verges`,tip:`Once the verges burn, the middle of the road is all there is.`}},rC=4;function iC(e){let t=l[e];return nC[e]??{name:t.boss?t.name:t.plural,tip:t.counter}}function aC(e){let{fallen:t}=e.tally,n=new Map;for(let e of t)n.set(e.cause,(n.get(e.cause)??0)+1);let[r,i]=[...n].sort((e,t)=>t[1]-e[1])[0]??[`rustling`,0],a={t:0,n:0,name:``,all:!0};for(let e=0,n=0;e<t.length;e++){for(;n<t.length&&t[n].t<t[e].t+rC;)n++;if(n-e<=a.n)continue;let r=t.slice(e,n),i=new Map;for(let e of r)i.set(e.cause,(i.get(e.cause)??0)+1);let[o,s]=[...i].sort((e,t)=>t[1]-e[1])[0];a={t:t[e].t,n:n-e,name:iC(o).name,all:s===n-e}}let{name:o,tip:s}=iC(r);return{cause:r,name:o,n:i,tip:s,worst:a,abandoned:e.tally.abandoned>=Math.max(6,e.tally.recruited*.5)?e.tally.abandoned:0,lostToGates:n.get(`gate`)??0}}function oC(e){let t=Math.ceil(e);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}function sC(e,t,n=0){return Z(`ul.medals`,...e.map((e,r)=>Z(`li`,{class:`${t>>r&1?`lit`:``} ${n>>r&1?`fresh`:``}`.trim(),style:{"--i":r}},Z(`span.disc`,Q(`medal`)),Z(`span`,e))))}function cC(e){let{battle:t,spoils:n}=e,r=t.strength,i=n.charter?vn[n.charter]:void 0;return eS(`result.won`,`Victory`,{Enter:e.onnext,Space:e.onnext,KeyR:e.onretry,Escape:e.onmap},Z(`h2`,`The road is ours`),Z(`p.quiet`,e.level.name),sC([`Hold the road`,...e.level.medals.map(e=>e.text)],e.medals,n.fresh),Z(`dl.sums`,Z(`div`,Z(`dd`,String(r)),Z(`dt`,n.best?`home, a record`:`home`)),Z(`div`,Z(`dd`,String(t.tally.lost)),Z(`dt`,`fallen`)),Z(`div`,Z(`dd`,String(t.tally.kills)),Z(`dt`,`foes down`)),Z(`div`,Z(`dd`,oC(t.time)),Z(`dt`,`on the road`))),i?Z(`div.prize`,T9(e.faces,Object.keys(i.units??{sapper:1})[0]),Z(`p`,Z(`b`,i.name),`${i.text} ${n.joined?`With you from now on.`:`Yours to pick before any battle.`}`)):null,...n.standards.map(e=>Z(`div.prize`,Z(`span.crest`,Q(e)),Z(`p`,Z(`b`,`Standard of ${_[e].name}`),`${_[e].text} ${n.raised===e?`It flies over you from now on.`:`Yours to pick before any battle.`}`))),e.oncarry&&SS(e.oncarry),Z(`div.actions`,tS(`gold.big`,e.onnext,`March on`,Q(`next`)),Z(`div.pair`,tS(``,e.onretry,Q(`retry`),`Again`),tS(``,e.onmap,Q(`map`),`Map`))))}function lC(e){let{battle:t}=e,n=aC(t),r=[];return n.abandoned&&r.push(`${n.abandoned} soldiers were still in their boxes when you walked past.`),n.lostToGates&&n.cause!==`gate`&&r.push(`Rust gates took ${n.lostToGates} of them.`),eS(`result.lost`,`Defeat`,{Enter:e.onretry,Space:e.onretry,KeyR:e.onretry,Escape:e.onmap},Z(`h2`,`The company is gone`),Z(`p.quiet`,`${t.remaining} of ${t.tally.foesTotal} foes were still standing.`),uC(n,e.faces),dC(t,n),...r.map(e=>Z(`p.also`,e)),Z(`p.lesson`,e.level.lesson),e.oncarry&&SS(e.oncarry),Z(`div.actions`,tS(`gold.big`,e.onretry,Q(`retry`),`Again`),tS(``,e.onmap,Q(`map`),`Map`)))}function uC(e,t){return Z(`div.blame`,e.cause in l||e.cause===`kegback`?T9(t,e.cause===`kegback`?`keg`:e.cause):Z(`span.crest.bad`,Q(`skull`)),Z(`p`,Z(`b`,`${e.name} took ${e.n}`),e.tip))}function dC(e,t){let{t:n,n:r,name:i,all:a}=t.worst,{line:o}=e.tally,s=Math.max(4,e.tally.peak),c=e=>e/Math.max(1,o.length-1)*300,l=e=>70-e/s*58,u=o.map((e,t)=>`${c(t).toFixed(1)} ${l(e).toFixed(1)}`),d=Math.min(o.length-1,n*60/e.tally.pace),f=c(d),p=l(o[Math.floor(d)]??0);return Z(`figure.strength`,{html:`<svg viewBox="0 0 300 74" role="img" aria-label="Company strength over the battle">
    <path class="area" d="M0 74L${u.join(`L`)}L300 74Z"/><path class="line" d="M${u.join(`L`)}"/>
    <path class="mark" d="M${f.toFixed(1)} ${p.toFixed(1)}V74"/><circle class="mark" cx="${f.toFixed(1)}" cy="${p.toFixed(1)}" r="4.5"/></svg>`},Z(`figcaption`,r>1?`Worst moment, ${oC(n)}: ${r} lost in four seconds, ${a?``:`mostly `}to ${i.toLowerCase()}.`:`At most ${s} strong.`))}function fC(e){let{battle:t,held:n}=e,r=aC(t);return eS(`result.night`,`The watch is over`,{Enter:e.onretry,Space:e.onretry,KeyR:e.onretry,Escape:e.onleave},Z(`h2`,e.record?`The longest night yet`:`The watch is over`),Z(`p.quiet`,n===0?`The first watch was not held to the end.`:`${n} ${n===1?`watch`:`watches`} held. ${e.record?`Nobody has stood longer.`:`The record is ${e.best}.`}`),Z(`dl.sums`,Z(`div`,Z(`dd`,String(n)),Z(`dt`,n===1?`watch held`:`watches held`)),Z(`div`,Z(`dd`,String(t.tally.kills)),Z(`dt`,`foes down`)),Z(`div`,Z(`dd`,String(t.tally.peak)),Z(`dt`,`at the most`)),Z(`div`,Z(`dd`,oC(t.time)),Z(`dt`,`on the road`))),uC(r,e.faces),dC(t,r),e.oncarry&&SS(e.oncarry),Z(`div.actions`,tS(`gold.big`,e.onretry,Q(`retry`),`Another night`),tS(``,e.onleave,Q(`lantern`),`Back to the fire`)))}function pC(e){let t=e.battle.remaining,n=e.watch?`Watch ${Math.max(1,e.battle.watch)}, ${e.battle.tally.kills} foes down.`:`${t} ${t===1?`foe`:`foes`} to go.`;return{...eS(`pause`,`Paused`,{Escape:e.onresume,Space:e.onresume,KeyP:e.onresume,Enter:e.onresume,KeyR:e.onretry},Z(`h2`,e.level.name),Z(`p.quiet`,`${n} Nothing moves until you say so.`),e.level.medals.length?Z(`ul.goals`,...e.level.medals.map(e=>Z(`li`,Q(`medal`),e.text))):null,nS(`Sound`,Q(`sound`),e.settings.sound,t=>e.onsettings({sound:t})),nS(`Music`,Q(`music`),e.settings.music,t=>e.onsettings({music:t})),Z(`div.actions`,tS(`gold.big`,e.onresume,Q(`play`),`March on`),Z(`div.pair`,tS(``,e.onretry,Q(`retry`),`Start over`),tS(``,e.onleave,Q(`map`),`Leave`)))),back:e.onleave}}function mC(e){let t=document.documentElement,n=typeof t.requestFullscreen==`function`&&!matchMedia(`(display-mode: standalone)`).matches;return eS(`settings`,`Settings`,{Escape:e.onclose},Z(`h2`,`Settings`),Z(`div.rows`,nS(`Sound`,Q(`sound`),e.settings.sound,t=>e.onsettings({sound:t})),nS(`Music`,Q(`music`),e.settings.music,t=>e.onsettings({music:t})),rS(`Motion`,[{id:`full`,text:`Full`},{id:`less`,text:`Reduced`}],e.reduced?`less`:`full`,t=>e.onsettings({reduced:t===`less`})),rS(`Picture`,[{id:`auto`,text:`Auto`},{id:`low`,text:`Fast`},{id:`high`,text:`Rich`}],e.settings.quality,t=>e.onsettings({quality:t}))),Z(`div.actions`,tS(`gold.big`,e.onclose,`Done`),n?tS(``,()=>{document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(()=>{})},`Full screen on or off`):null,e.begun?Z(`div.pair`,tS(``,e.oncarry,Q(`link`),`Carry over`),tS(`bad`,e.onerase,Q(`retry`),`Start anew`)):tS(``,e.oncarry,Q(`link`),`Carry over`)),Z(`p.fine`,`Version ${e.version}. Arrows or A and D to steer, Space to pause.`))}function hC(e,t,n){return eS(`erase`,`Start anew`,{Escape:n},Z(`h2`,`Forget everything?`),Z(`p.report`,`Every battle won, every standard and all ${e} medals on this device are gone for good. Carry the campaign over first if you may want it back.`),Z(`div.actions`,tS(`gold.big`,n,`Keep it`),tS(`bad`,t,`Forget it all`)))}function gC(e){let t=e=>Z(`small`,e),n=e.done?[tS(`gold.big`,e.onmap,Q(`map`),Z(`span.two`,`The road`,t(`Every battle, any time`))),tS(`big`,e.onwatch,Q(`lantern`),Z(`span.two`,`The Long Watch`,t(e.watch?`Best night: ${e.watch} ${e.watch===1?`watch`:`watches`} held`:`Hold until you cannot`)))]:[e.next?tS(`gold.big`,e.onmap,Q(`play`),Z(`span.two`,`March on`,t(e.next))):tS(`gold.big`,e.onbegin,Q(`swords`),`Take up the banner`)];return Z(`main.front`,Z(`h1.logo`,{"aria-label":`Last Stand: Iron March`},Z(`span`,`Last Stand`),Z(`b`,`Iron March`)),Z(`nav.menu`,...n,Z(`div.pair`,tS(``,e.onsettings,Q(`gear`),`Settings`),tS(``,e.oncarry,Q(`link`),`Carry over`)),e.kept?null:Z(`p.unkept`,`This browser keeps nothing: progress is gone when you close the page, unless you carry it over.`)))}var _C={victory:2.4,defeat:1.1},vC=class{#e;#t;#n;#r=0;#i=null;#a=0;constructor(e,t){this.#e=e,this.#t=t;let{tries:n}=e.save;n[t.id]=(n[t.id]??0)+1,e.keep(),this.#n=e.save.watch.wave}follow(e,t){if(!e.outcome)return e.watch-1>this.#r&&this.#o(e),null;this.#i??=e.watch>0?this.#s(e):e.outcome===`victory`?this.#c(e):{kind:`defeat`};let n=_C[e.outcome],r=this.#a<n;return this.#a+=t,r&&this.#a>=n?this.#i:null}#o(e){let{save:t}=this.#e;this.#r=e.watch-1,t.watch={wave:Math.max(t.watch.wave,this.#r),kills:Math.max(t.watch.kills,e.tally.kills)},this.#e.keep()}#s(e){this.#o(e);let t=this.#e.save.watch.wave;return{kind:`night`,held:this.#r,best:t,record:this.#r>this.#n&&this.#r===t}}#c(e){let{save:t}=this.#e,n=this.#t===gn.at(-1)&&(!E7(t)||yC(t)),i=r9(t,this.#t,e),{medals:a}=t.levels[this.#t.id];if(n){let n={};for(let t of r)e.roll[t]>0&&(n[t]=e.roll[t]);t.ending={told:!1,home:n}}return this.#e.keep(),{kind:`victory`,spoils:i,medals:a}}},yC=e=>e.ending?.told===!1;function bC(e){let{save:t}=e,n=t.ending,r={home:n.home,battles:gn.filter(e=>b7(t,e.id)).length,tries:gn.reduce((e,n)=>e+(t.tries[n.id]??0),0),medals:S7(t),medalsTotal:C7};return n.told=!0,e.keep(),r}var xC=`iron-march.save.bak`,SC=1,CC=()=>({v:SC,born:0,levels:{},tries:{},seen:[],standard:null,charter:null,last:``,watch:{wave:0,kills:0},ending:null,settings:{sound:.8,music:.6,reduced:null,quality:`auto`}}),wC=e=>typeof e==`object`&&!!e&&!Array.isArray(e),TC=(e,t=1e9)=>typeof e==`number`&&Number.isFinite(e)?Math.min(t,Math.max(0,Math.floor(e))):0,EC=(e,t)=>typeof e==`number`&&e>=0&&e<=1?e:t,ew=e=>typeof e==`string`&&/^[\w-]{1,40}$/.test(e)?e:``;function tw(e){if(!wC(e)||e.v!==SC||!wC(e.levels))return null;let t=CC();t.born=TC(e.born);for(let[n,r]of Object.entries(e.levels))ew(n)&&wC(r)&&(t.levels[n]={medals:TC(r.medals,7),best:TC(r.best,999)});if(wC(e.tries))for(let[n,r]of Object.entries(e.tries))ew(n)&&(t.tries[n]=TC(r));Array.isArray(e.seen)&&(t.seen=[...new Set(e.seen.map(ew).filter(Boolean))]),t.standard=g.find(t=>t===e.standard)??null,t.charter=ew(e.charter)||null,t.last=ew(e.last),wC(e.watch)&&(t.watch={wave:TC(e.watch.wave),kills:TC(e.watch.kills)});let n=e.ending;if(wC(n)&&(t.ending={told:n.told===!0,home:{}},wC(n.home)))for(let e of r)TC(n.home[e])&&(t.ending.home[e]=TC(n.home[e],999));let i=e.settings;return wC(i)&&(t.settings={sound:EC(i.sound,t.settings.sound),music:EC(i.music,t.settings.music),reduced:typeof i.reduced==`boolean`?i.reduced:null,quality:i.quality===`low`||i.quality===`high`?i.quality:`auto`}),t}function nw(e){if(!e)return null;try{return tw(JSON.parse(e))}catch{return null}}function rw(e){try{let t=nw(e?.getItem(`iron-march.save`)??null);if(t)return{save:t,from:`main`};let n=nw(e?.getItem(xC)??null);if(n)return{save:n,from:`spare`}}catch{}return{save:CC(),from:`fresh`}}function iw(e,t,n){try{return e.setItem(t,n),!0}catch{return!1}}function aw(e,t,n){if(!e)return!1;let r=ow(e),i=r!==null&&nw(r)!==null;i&&iw(e,xC,r),n?.(ow(e));let a=JSON.stringify(t);return iw(e,`iron-march.save`,a)||iw(e,i?xC:`iron-march.save`,``)&&iw(e,`iron-march.save`,a)}function ow(e){try{return e?.getItem(`iron-march.save`)??null}catch{return null}}var sw=(e,t)=>e.born<t.born||JSON.stringify(lw(e,{...t,last:``}))!==JSON.stringify(e),cw=class{save;#e;#t;kept=!0;constructor(e){this.#e=e,this.#t=ow(e),this.save=nw(this.#t)??rw(e).save}#n(e,t){if(e===this.#t)return!1;this.#t=e;let n=nw(e);if(!n||n.born<this.save.born)return!1;if(n.born>this.save.born)this.#r(n);else{let{last:e}=this.save;Object.assign(this.save,lw(this.save,n)),t&&(this.save.last=e||n.last)}return!0}follow(e=null){let t=e!==null&&this.#n(e,!this.kept),n=ow(this.#e);t=this.#n(n,!this.kept)||t;let r=nw(n);return r&&sw(r,this.save)&&this.keep(),t}#r(e){Object.assign(this.save,e,{settings:this.save.settings})}keep(){return this.kept=aw(this.#e,this.save,e=>this.#n(e,!0)),this.#t=this.kept?JSON.stringify(this.save):ow(this.#e),this.kept}restart(){return this.#n(ow(this.#e),!0),this.#r({...CC(),born:this.save.born+1}),this.keep(),this.keep()}};function lw(e,t){let n=structuredClone(e);for(let[e,r]of Object.entries(t.levels)){let t=n.levels[e];n.levels[e]=t?{medals:t.medals|r.medals,best:Math.max(t.best,r.best)}:{...r}}for(let[e,r]of Object.entries(t.tries))n.tries[e]=Math.max(n.tries[e]??0,r);return n.seen=[...new Set([...e.seen,...t.seen])],n.watch={wave:Math.max(e.watch.wave,t.watch.wave),kills:Math.max(e.watch.kills,t.watch.kills)},n.ending&&t.ending?n.ending.told||=t.ending.told:n.ending??=t.ending,n.last=t.last||e.last,n}var uw=`IM1`;function dw(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}var fw=e=>dw(e).toString(36).padStart(7,`0`),pw=e=>(dw(e)>>>16^dw(e))&65535;function mw(e){let t=Object.entries(e.levels).filter(([,e])=>e.medals>0),n=new DataView(new ArrayBuffer(12+t.length*4));n.setUint16(0,e.standard?pw(e.standard):0),n.setUint16(2,e.charter?pw(e.charter):0),n.setUint16(4,e.last?pw(e.last):0),n.setUint16(6,Math.min(65535,e.watch.wave)),n.setUint32(8,Math.min(0xffffffff,e.watch.kills)),t.forEach(([e,t],r)=>{n.setUint16(12+r*4,pw(e)),n.setUint8(14+r*4,t.medals),n.setUint8(15+r*4,Math.min(255,t.best))});let r=``;for(let e of new Uint8Array(n.buffer))r+=String.fromCharCode(e);let i=btoa(r).replaceAll(`+`,`-`).replaceAll(`/`,`_`).replace(/=+$/,``);return`${uw}.${fw(i)}.${i}`}function hw(e,t){let n=/IM1\.([0-9a-z]{7})\.([\w-]+)/.exec(e.replace(/\s+/g,``)),r;if(!n||fw(n[2])!==n[1])return null;try{r=atob(n[2].replaceAll(`-`,`+`).replaceAll(`_`,`/`))}catch{return null}if(r.length<12||r.length%4!=0)return null;let i=new DataView(Uint8Array.from(r,e=>e.charCodeAt(0)).buffer),a=new Map(t.levels.map(e=>[pw(e),e])),o=CC();o.standard=g.find(e=>pw(e)===i.getUint16(0))??null,o.charter=t.charters.find(e=>pw(e)===i.getUint16(2))??null,o.last=a.get(i.getUint16(4))??``,o.watch={wave:i.getUint16(6),kills:i.getUint32(8)};for(let e=12;e<r.length;e+=4){let t=a.get(i.getUint16(e));t&&(o.levels[t]={medals:i.getUint8(e+2)&7,best:i.getUint8(e+3)})}return o}var gw=Math.PI*2,_w=(e,t,n)=>e<t?t:e>n?n:e,vw=(e,t,n)=>e+(t-e)*n,yw=(e,t,n)=>{let r=_w((n-e)/(t-e),0,1);return r*r*(3-2*r)},$={white:X(`#ffffff`),cream:X(`#fff3d6`),gold:X(`#ffd23f`),good:X(`#8fe06a`),blue:X(`#7cc4ff`),bad:X(`#ff5a3c`),danger:X(`#ff3b1f`),amber:X(`#ff9d2e`),ours:X(`#6fd0ff`),spawn:X(`#c08a5a`),acid:X(`#a6d92c`),rust:X(`#b2452a`),rustDark:X(`#6f2a1c`),flake:X(`#d9683a`),iron:X(`#5a626d`),steel:X(`#cfd9e4`),smoke:X(`#8d8780`),smokeDark:X(`#4b4644`),dust:X(`#d8c4a0`),snow:X(`#f2f7fc`),mud:X(`#8d7b62`),ash:X(`#6f6469`),fire:X(`#ffa02e`),ember:X(`#ff6a24`),frost:X(`#a6ecff`),storm:X(`#b79bff`),oak:X(`#a9713d`),oakDark:X(`#7a4e2a`),shadow:X(`#10131c`),hpGood:X(`#7fd858`),hpMid:X(`#ffc93c`),hpLow:X(`#ff5a3c`),hpFoe:X(`#ff7a4a`),door:X(`#c9a36a`)},bw={pierce:X(`#e4f0ff`),blast:X(`#ffd23f`),fire:X(`#ff8a2e`),frost:X(`#8fe4ff`),chain:X(`#b79bff`),ricochet:X(`#b6f06a`)},xw={ours:X(`#1f7dff`),times:X(`#ffab00`),theirs:X(`#e02a12`)},Sw={fields:$.dust,forest:$.dust,pass:$.snow,siege:$.mud,forge:$.ash},Cw={bolt:{w:.1,l:.7,c:X(`#fff7de`),h:.72,tail:.055,tw:.095,tc:X(`#2f86ff`)},sling:{w:.17,l:.2,c:X(`#fff1cf`),h:.8,tail:.05,tw:.07,tc:X(`#6aa8ff`)},ball:{w:.17,l:.36,c:X(`#fff0b0`),h:.74,tail:.055,tw:.13,tc:X(`#ff9d1e`)},rivet:{w:.1,l:.36,c:X(`#ffd9a0`),h:.7,tail:.05,tw:.09,tc:X(`#ff4a1c`)},ballista:{w:.2,l:1.7,c:X(`#eef5ff`),h:.72,tail:.09,tw:.24,tc:X(`#2f86ff`)},arrow:{w:.09,l:.8,c:X(`#fff7de`),h:.8,tail:.075,tw:.075,tc:X(`#37b48c`)},flask:{w:.22,l:.3,c:X(`#7dffb0`),h:.8,tail:.09,tw:.09,tc:X(`#22c46e`)},shell:{w:.26,l:.34,c:X(`#2b2d35`),h:.8,tail:.06,tw:.09,tc:X(`#3a3d48`)}},ww={hound:1.05,hulk:2.75,gorr:3.9,cart:3,bulwark:3.9,mother:3.4,king:4.4,mortar:1.6,herald:2.3,door:1.75},Tw=class{scene=new dl;camera=new e1(40,1,1,170);stage;kit;battle;settings;freeze=0;tempo=1;skirt=0;#e;#t;#n=[];#r=[];#i=[];#a=[];#o=[];#s=[];#c=[];#l=0;#u=0;#d=0;#f=0;#p=0;#m=0;#h=1;#g=0;#_=0;#v=0;#y=0;#b=0;#x=0;#S=0;constructor(e,t,n,r,i,a){this.stage=e,this.kit=t,this.battle=n,this.settings=a,this.#t=Sw[r],this.#e=new vx(a6(i6[r],i),40,e.look.shadows).addTo(this.scene),t.clear(),this.scene.add(t.root),this.resize()}warm(){this.frame(0,1)}dispose(){this.kit.root.removeFromParent(),this.#e.dispose()}resize(){let{width:e,height:t}=this.stage;this.kit.resize(e,t),this.#h=_w(Math.min(e,t*.62)/390,.9,1.45),this.camera.aspect=e/t;let n=yw(.62,1.5,e/t);this.camera.fov=vw(40,35,n),this.camera.updateProjectionMatrix(),this.#e.setReach(n>.2?60:15),this.#C()}retier(){this.#e.setShadow(this.stage.look.shadows),this.kit.shadows(this.stage.look.shadows>0),this.resize()}#C(){let{aspect:e}=this.camera,t=yw(.62,1.5,e),n=vw(43,39,t)*(Math.PI/180),r=Math.tan(this.camera.fov*Math.PI/360),i=Math.sin(n),a=Math.cos(n),o=5.05/(r*e),s=vw(26,29,t),c=6;for(let e=0;e<4;e++)c=s*r*.47/(i+r*.47*a),s=Math.max(vw(26,29,t),o+(1.5+c)*a);let l=this.#l>.001?Math.sin(this.#d*61)*this.#l:0,u=this.#l>.001?Math.cos(this.#d*53)*this.#l:0,d=this.#u,f=this.#f;this.camera.position.set(f+l+Math.sin(this.#S)*2.5,s*i+u+d*.4,-c+s*a+d),this.camera.lookAt(f*.55+l*.6,0,-c)}project(e,t,n,r){eT.set(e,n,-t).project(this.camera),r.x=(eT.x*.5+.5)*this.stage.width,r.y=(.5-eT.y*.5)*this.stage.height}frame(e,t){let n=this.battle,{kit:r}=this;this.#d+=e,c6.uTime.value+=e;let i=n.scroll-n.scrollV*(1-t)*(1/60),a=i-this.#p;this.#p=i,this.#g=e>0?70*this.stage.look.particles:0,this.#q(),this.#l*=Math.exp(-e*7),this.#u*=Math.exp(-e*5);let o=n.leaderX;this.#_+=(o-this.#_)*Math.min(1,e*20),this.#f+=(this.#_*.16-this.#f)*Math.min(1,e*5),this.#C(),this.#e.update(i),r.begin(),this.#A(a),this.#B(t),this.#M(t),this.#w(t,e),this.#E(t,e),this.#k(e,a),this.#V(t),this.#H(t),this.#G(e),this.#W(e),this.#K(e,a),r.particles.update(e,a),r.debris.update(e,a),r.end(this.stage.look.outlines),this.#m>0&&(this.#m-=e),this.tempo=this.#m>0?.35:1,this.stage.render(this.scene,this.camera)}#w(e,t){let n=this.battle,{kit:r}=this,i=n.time,a=this.stage.look.shadows===0,s=n.aegis>0,c=n.haste>0||n.lastStand>0;for(let o=0;o<n.allies.length;o++){let l=n.allies[o],u=vw(l.px,l.x,e),d=vw(l.py,l.y,e),f=r.figure(l.type),p=f.next(),m=f.data,h=Math.hypot(l.vx,l.vy+n.scrollV);l.gait+=t*(2.2+h*3.1);let g=Math.PI-_w(l.vx*.085,-.75,.75);l.yaw+=(g-l.yaw)*Math.min(1,t*12);let _=this.#x>0;m[p]=u,m[p+1]=_?Math.abs(Math.sin(this.#d*6+l.id))*.22:0,m[p+2]=-d,m[p+3]=_?l.yaw+Math.PI*yw(0,.6,this.#x):l.yaw,m[p+4]=l.gait+l.id,m[p+5]=_w(h/4.2,0,1),m[p+6]=_?(this.#d*1.1+l.id*.37)%1:_w((i-l.atkAt)/(lx[l.type]??.45),0,1);let v=_w(1-(i-l.hitAt)/.2,0,1);m[p+7]=v*.6;let y=_w(1-(i-l.healAt)/.4,0,1);m[p+10]=Math.max(v*.85,l.joining?.25:0),m[p+11]=l.id*.618%1;let b=l.hp/l.maxHp<.45?.78:1,x=.94+l.id*7%9*.015,S=s?0:this.#T(u,d);m[p+12]=x*(s?1.35:c?1.2:1)*(1-y*.2)*(1+S*.7),m[p+13]=x*b*(s?1.25:1)*(1+y*.35)*(1-S*.68),m[p+14]=x*b*(c?.85:1)*(1-y*.1)*(1-S*.72),a&&r.marks.add(cb.shadow,u+.12,d-.05,.4,.3,0,$.shadow,.9);let C=l.hp/l.maxHp;if(C<.995&&n.outcome===null){let e=C>.6?$.hpGood:C>.3?$.hpMid:$.hpLow;r.bars.add(u,d,1.42,17*this.#h,4*this.#h,C,e)}}if(n.allies.length>0){this.#j(`banner`,n.leaderX,-.3,.12,.12-n.leaderV*.02,1);let e=n.lastStand>0?$.amber:$.ours;r.marks.add(cb.banner,n.leaderX,.1,.62,.62,0,e,n.outcome?0:.95,1),this.#N(n.strength,t)}let l=Math.min(3,Math.floor(n.roll.sapper/o.crew));for(let e=0;e<l;e++){let t=r.items.get(`ballista`),a=t.next(),o=t.data;o[a]=_w(this.#_+(e-(l-1)/2)*1.5,-4.6,4.6),o[a+1]=0,o[a+2]=-.85,o[a+3]=Math.PI,o[a+4]=-n.scroll*3.8,o[a+6]=_w((i-n.ballistaAt)/.5,0,1),o[a+8]=1.1}if(n.ward>0){let e=n.ward/Math.max(1,n.wardMax);r.marks.add(cb.ring,this.#_,-(n.rows-1)*.35,n.halfW+1.1,n.halfW+1.1,.06,$.good,.35+.5*e,1)}if(s){let e=this.#d*1.3%1;r.marks.add(cb.ring,this.#_,-(n.rows-1)*.35,n.halfW+1.6,n.halfW+1.6,e,$.gold,.9,1)}}#T(e,t){let n=0;for(let r of this.battle.zones)r.struck||r.dead||r.hits!==`allies`||r.look===`raise`||(r.shape===`circle`?Math.hypot(e-r.x,t-r.y)<r.r+.1:Math.abs(e-r.x)<r.w+.1&&Math.abs(t-r.y)<r.d+.1)&&(n=Math.max(n,.55+.45*(r.t/r.delay)));return n}#E(e,t){let n=this.battle,{kit:r}=this,i=n.time,a=this.stage.look.shadows===0;for(let o of n.foes){let n=vw(o.px,o.x,e),s=vw(o.py,o.y,e),c=r.figure(o.type),l=c.next(),u=c.data,d=Math.hypot(o.vx,o.vy),f=o.boss!==null;o.gait+=t*(f?1.4+d*1.2:o.type===`hound`?3+d*2.6:2+d*2.6);let p=d>.25&&!o.asleep?Math.atan2(o.vx,-o.vy):_w((this.#_-n)*.1,-.5,.5);f&&(p=_w((this.#_-n)*.09,-.35,.35));let m=p-o.yaw;m-=Math.round(m/gw)*gw,o.yaw+=m*Math.min(1,t*9),u[l]=n,u[l+1]=0,u[l+2]=-s,u[l+3]=o.yaw,u[l+4]=o.type===`mortar`||o.type===`cart`?o.gait*1.6:o.gait+o.id,u[l+5]=o.asleep?0:_w(d/(f?2.4:2.6),0,1),u[l+6]=this.#D(o,i);let h=_w(1-(i-o.hitAt)/.14,0,1);u[l+7]=f?0:h*.45;let g=i-o.born,_=o.y<30&&g<.45&&!f?.35+.65*yw(0,.45,g):1;u[l+8]=_,u[l+9]=o.asleep?.42:0,u[l+10]=h*(f?.1:o.def.r>.6?.22:.55),u[l+11]=o.id*.618%1;let v=.92+o.id*5%11*.016,y=o.burnT>0,b=o.buffT>0||f&&o.boss.phase>0&&o.type!==`bulwark`;u[l+12]=v*(y?1.5:b?1.28:1),u[l+13]=v*(y?1.05:b?.88:1),u[l+14]=v*(y?.75:b?.85:1),o.def.door!==void 0&&o.door<=0?u[l+15]=0:o.slowT>0&&(u[l+15]=2.3),a&&r.marks.add(cb.shadow,n+.12,s-.05,o.def.r*1.5,o.def.r*1.1,0,$.shadow,.9),y&&this.#$(.12)&&this.#ee(q.flame,!0,n,s,.8,.5,$.fire,.75,.28,.08,1.6);let x=ww[o.type]??1.45;if(f){if(o.openT>0){let e=this.#d*1.8%1;r.marks.add(cb.ring,n,s,o.def.r*1.9,o.def.r*1.9,e,$.gold,1,1);for(let e=0;e<3;e++){let t=this.#d*3.4+e*gw/3;r.labels.text(`!`,n+Math.cos(t)*.9,s+Math.sin(t)*.4,x+.2,26*this.#h,$.gold)}}o.type===`bulwark`&&this.#O(o,n,s)}else if(o.asleep){let e=(this.#d*.5+o.id*.31)%1;o.id%3==0&&r.labels.text(`z`,n+.2+e*.2,s,.7+e*.9,(12+e*6)*this.#h,$.cream,1-e)}else o.door>0&&o.door<(o.def.door??1)?r.bars.add(n,s,x,24*this.#h,5*this.#h,o.door/o.def.door,$.door):o.hp<o.maxHp&&o.maxHp>2&&r.bars.add(n,s,x,(o.maxHp>15?40:20)*this.#h,(o.maxHp>15?6:4)*this.#h,o.hp/o.maxHp,$.hpFoe),o.type===`herald`&&o.calls>0&&r.marks.add(cb.ring,n,s,3.8,3.8,this.#d*.8%1,$.danger,.55,0),o.type===`keg`&&this.#$(.4)&&this.#ee(q.soft,!0,n,s,1.35,.4,$.gold,.9,.12,.02,1.2)}}#D(e,t){let n=e.boss;if(n){let r=t-e.atkAt;return e.type===`mother`||e.type===`cart`?_w(r/1.1,0,1):n.act===`aim`||n.act===`marks`?.74*_w(r/Math.max(.2,r+n.t),0,1):n.act===`stuck`?.84:n.act===`call`||n.act===`vow`||n.act===`court`?.3:1}return e.def.mind===`slam`?e.state===1?_w((1.25-e.t)/1.25,0,.99):1:_w((t-e.atkAt)/(lx[e.type]??.42),0,1)}#O(e,t,n){if(e.boss.phase>=3)return;let r=this.kit.items.get(`shield-half`),i=r.next(),a=e.cover===0?0:e.cover,o=r.data;o[i]=t+(a===0?-1.6:a*.85),o[i+1]=a===0?-.4:.25,o[i+2]=-(n-(a===0?.2:1.15)),o[i+3]=a*.22,o[i+8]=1.35,o[i+10]=_w(1-(this.battle.time-e.hitAt)/.12,0,1)*.2}#k(e,t){let{kit:n}=this,r=this.#n;for(let i=0;i<r.length;i++){let a=r[i];if(a.t+=e,a.t>=a.span){r[i]=r[r.length-1],r.pop(),i--;continue}a.y-=t,a.x+=a.vx*e,a.y+=a.vy*e,a.vx*=1-3*e,a.vy*=1-3*e;let o=n.cast.get(a.id),s=o.next(),c=o.data;c[s]=a.x,c[s+2]=-a.y,c[s+3]=a.yaw,c[s+6]=1,c[s+8]=a.scale,c[s+9]=Math.max(.001,a.t/a.span),c[s+10]=_w(1-a.t/.15,0,1)*.8,c[s+11]=a.seed;let u=a.ally?.85:.8-.45*(a.t/a.span);c[s+12]=c[s+13]=c[s+14]=u,l[a.id]?.door!==void 0&&(c[s+15]=0)}for(let e=0;e<this.#r.length;e++){let n=this.#r[e];n.y-=t,n.y<-14?this.#r.splice(e--,1):this.#j(`grave`,n.x,n.y,0,n.yaw,1.15)}}#A(e){for(let t=0;t<this.#s.length;t++){let n=this.#s[t];n.y-=e,n.y<-14?this.#s.splice(t--,1):this.kit.marks.add(cb.scorch,n.x,n.y,n.r,n.r,0,$.shadow,.9,0,n.seed)}}#j(e,t,n,r,i,a){let o=this.kit.items.get(e),s=o.next(),c=o.data;return c[s]=t,c[s+1]=r,c[s+2]=-n,c[s+3]=i,c[s+4]=0,c[s+8]=a,c[s+11]=.5,s}#M(e){let t=this.battle;for(let n of t.objs){let r=vw(n.px,n.x,e),i=vw(n.py,n.y,e);if(!(i>46))switch(n.kind){case`box`:this.#F(n,r,i);break;case`gate`:this.#L(n,r,i);break;case`pick`:{let e=Math.sin(this.#d*3+n.id)*.1,a=Math.abs(t.leaderX-r)<1.2&&i<12;this.#j(`pedestal`,r,i,0,0,1);let o=this.#d*.9%1;this.kit.marks.add(cb.ring,r,i,1.25,1.25,o,a?$.gold:$.ours,.95,1),this.kit.streaks.add(r,i,.5,.42,r,i,3.4,.1,a?$.gold:$.ours,.5),this.kit.labels.badge(n.boon,r,i,1.35+e,52*this.#h*this.#P(i)*(a?1.14:1));break}case`keg`:{let e=this.#j(`keg`,r,i,0,0,1.1);e>=0&&(this.kit.items.get(`keg`).data[e+10]=_w(1-(t.time-n.hitAt)/.12,0,1)),this.#$(.3)&&this.#ee(q.soft,!0,r+.11,i,1.1,.4,$.gold,.9,.13,.02,1);break}case`spikes`:this.#R(n,r,i);break;case`fork`:this.#z(n,r,i);break;case`cocoon`:{let e=_w(1-n.hatch/7,0,1),a=this.#j(`cocoon`,r,i,0,n.id,1+Math.sin(this.#d*(4+e*14))*.05*(.4+e));if(a>=0){let r=this.kit.items.get(`cocoon`).data;r[a+10]=_w(1-(t.time-n.hitAt)/.12,0,1)*.8,r[a+12]=1+e*.6}this.kit.marks.add(cb.ring,r,i,1.1,1.1,e*.92,$.danger,1,1),this.kit.labels.text(`${Math.ceil(n.hp)}`,r,i-.5,.6,21*this.#h*this.#P(i),$.white)}}}}#N(e,t){let n=this.battle;e!==this.#v&&(this.#y=e>this.#v?1:-1,this.#v=e),this.#y*=Math.exp(-t*5);let r=0;for(let e of n.allies)e.joining||(r=Math.min(r,e.y));if(this.#b+=(r-this.#b)*Math.min(1,t*7),n.outcome)return;let i=this.#y>.12?$.good:this.#y<-.12?$.bad:$.white,a=(27+Math.abs(this.#y)*9)*this.#h;this.project(this.#_,this.#b-.95,.1,tT);let o=Math.max(0,tT.y+a*.55-(this.stage.height-this.skirt));this.kit.labels.text(`${e}`,this.#_,this.#b-.95,.1,a,i,1,0,o)}#P(e){return vw(.7,1,_w((30-e)/22,0,1))}#F(e,t,n){let i=this.battle,{kit:a}=this,o=this.#h*this.#P(n),s=i.time-e.hitAt,c=_w(1-s/.14,0,1),l=c>0?Math.sin(this.#d*90+e.id)*.04*c:0,u=e.look,d=this.#j(u,t+l,n,0,u===`barrel`?e.id*.4:0,1+c*.035);if(d>=0){let r=a.items.get(u).data;r[d+4]=(n+t)*2.4,r[d+10]=c*.45;let i=.72+.28*(e.hp/e.maxHp),o=e.mimic?.8:1;r[d+12]=i*(e.mimic?1.08:1),r[d+13]=i*o,r[d+14]=i*o*o}let f=n<-1.2,p=0;if(e.units){let[i,o,s,c,d]=u===`barrel`?[1.06,3,.36,.34,6]:u===`cage`?[.26,4,.4,.4,8]:[.74,6,.36,.42,12],m=0;for(let t of Object.values(e.units))p+=t;let h=Math.min(p,d),g=Math.ceil(h/o);for(let u of r)for(let r=e.units[u]??0;r>0&&m<d;r--,m++){let r=a.figure(e.mimic?`turncoat`:u),d=r.next(),p=Math.floor(m/o),_=Math.min(o,h-p*o),v=r.data,y=e.mimic||f?0:Math.abs(Math.sin(this.#d*5.5+m*1.7))*.09;v[d]=t+l+(m%o-(_-1)/2)*s,v[d+1]=i+y,v[d+2]=-(n+(p-(g-1)/2)*c),v[d+3]=Math.sin(this.#d*1.3+m*2.1)*.35,v[d+4]=this.#d*4+m,v[d+6]=e.mimic||f?1:(this.#d*.9+m*.29)%1.6<1?(this.#d*.9+m*.29)%1.6:1,v[d+8]=.82,v[d+11]=m*.618%1}e.mimic&&this.#$(.16)&&this.#ne(t+(Math.random()-.5)*2,n-.8,1.1,.5)}if(e.ambush&&this.#I(e,n),f)return;let m=`${Math.max(1,Math.ceil(e.hp))}`,h=u===`wagon`?.86:u===`cage`?.95:.52,g=u===`wagon`?30:u===`barrel`?27:25;a.labels.text(m,t,n-e.d,h,(g+c*5)*o,s<.12?$.gold:$.white);let _=u===`wagon`||u===`cage`?2.35:u===`barrel`?2.55:1.55;if(e.units){let i=r.find(t=>(e.units[t]??0)>0);i&&(a.labels.badge(i,t,n,_,27*o,1,-13*o,0),a.labels.text(`+${p}`,t,n,_,23*o,e.harm>0?$.amber:$.good,1,15*o,0))}else e.boon&&a.labels.badge(e.boon,t,n,_,(u===`chest`?46:38)*o,1,0,Math.sin(this.#d*2.6+e.id)*2)}#I(e,t){let{side:n}=e.ambush,r=this.kit.items.get(`crow`);for(let e=0;e<5;e++){let i=r.next(),a=r.data,o=e>2,s=this.#d*1.7+e*2.4;a[i]=o?n*4.4+Math.cos(s)*1.1:n*(4.5+e%2*.6),a[i+1]=o?2.6+Math.sin(s*1.6)*.4:Math.max(0,Math.sin(this.#d*6+e*2))*.12,a[i+2]=-(t+(o?Math.sin(s)*1.4:(e-1)*1.1)),a[i+3]=o?-s:e*2,a[i+6]=(this.#d*.8+e*.37)%1,a[i+8]=1.6}this.#$(.06)&&this.kit.labels.text(`…`,n*4.4,t,1,20,$.cream)}#L(e,t,n){let r=this.battle,{kit:i}=this,a=e.w<0,o=a?0:e.w,s=e.op===`mul`?e.v>=1:e.v>=0,c=e.op===`mul`?e.v===1:e.v===0,l=e.live?`tallypost`:s?`post`:`rustpost`;if(a||(this.#j(l,t-o+.16,n,0,0,1),this.#j(l,t+o-.16,n,0,0,1)),a||n<-1)return;let u=r.leaderX>=t-o&&r.leaderX<t+o&&n<17,d=e.live&&n<17,f=c?$.steel:s?e.op===`mul`?xw.times:xw.ours:xw.theirs,p=this.#h*this.#P(n),m=_w(1-(r.time-e.hitAt)/.12,0,1),h=u?.16*(.5+.5*Math.sin(this.#d*9)):0;i.marks.add(cb.glowRect,t,n,o-.2,.36,0,d?$.gold:f,.6+h,1),i.veils.add(t,n,o-.26,1.85,f,(u?.95:.7)+h+m*.2);let g=(e.op===`mul`?`×${Number.isInteger(e.v)?e.v:e.v.toFixed(1)}`:e.v>0?`+${e.v}`:e.v<0?`−${-e.v}`:`0`).replace(`−`,`-`),_=(d?54:u?46:41)*p*(1+m*.09),v=e.op===`mul`?s?null:`skull`:s||e.live?e.unit:`skull`,y=v?33*p:0,b=i.labels.width(g,_);if(i.labels.text(g,t,n,1.02,_,c?$.cream:s?$.white:$.bad,1,y*.56,0),v&&i.labels.badge(v,t,n,1.02,y,1,-b/2-y*.08,0),d){for(let e of[.12,1.92])i.streaks.add(t-o+.3,n,e,.1,t+o-.3,n,e,.1,$.gold,.55+.45*m);s||i.labels.text(`shoot`,t,n,2.35,19*p,$.gold)}e.drain>0&&d&&this.#$(.4)&&this.#ne(t+(Math.random()-.5)*o*1.6,n,2,.4)}#R(e,t,n){if(e.look===`stones`){let r=Math.round(e.d*2);for(let i=0;i<r;i++)this.#j(`stones`,t+i*5%3*.05-.05,n-e.d+i+.5,0,i*2%4<2?0:Math.PI,1);return}let r=e.look===`embers`?`embers`:`spikes`,i=Math.max(1,Math.round(e.w*2)),a=Math.max(1,Math.round(e.d*2)),o=e.w*2/i,s=e.d*2/a;for(let c=0;c<i;c++)for(let i=0;i<a;i++)this.#j(r,t-e.w+(c+.5)*o,n-e.d+(i+.5)*s,0,r===`embers`?(c*7+i*3)%6:0,.98);r===`embers`?(this.kit.marks.add(cb.fire,t,n,e.w+.15,e.d+.15,0,$.fire,.75,0),this.#Q(t,n,e.w,e.d,e.id)):this.kit.marks.add(cb.warnRect,t,n,e.w+.1,e.d+.1,0,$.danger,.55,0)}#z(e,t,n){let r=e.fork;if(this.#j(`sign`,t,n,0,0,1),n<-.3)return;let i=this.battle.leaderX<0,a=this.#h*this.#P(n);for(let[e,t]of[[-1,r.left],[1,r.right]]){let r=e<0===i&&n<20,o=r?$.gold:$.cream;this.kit.marks.add(cb.glowRect,e*2.4,n,2,1.7,0,r?$.gold:$.ours,r?.6:.24,0),this.kit.labels.text(t.sign,e*2.45,n,1.75,(r?21:18)*a,o);let s=t.icons;s.forEach((t,i)=>this.kit.labels.badge(t,e*2.45,n,.95,31*a,r?1:.85,(i-(s.length-1)/2)*33*a))}}#B(e){let{marks:t,alarms:n}=this.kit;for(let r of this.battle.zones){let i=vw(r.px,r.x,e),a=vw(r.py,r.y,e),o=_w(r.t/Math.max(.01,r.delay),0,1);if(!r.struck){if(r.look===`raise`){t.add(cb.scorch,i,a,.75,.75,0,$.rustDark,1,0,r.id%7),t.add(cb.warn,i,a,.55,.55,o,$.spawn,.8,1),this.#$(.25)&&this.#ee(q.flake,!1,i,a,.1,.5,$.rust,1,.09,.05,2.2);continue}let e=r.hits===`foes`?$.ours:r.look===`acid`?$.acid:r.look===`pyre`||r.look===`forge`?$.amber:$.danger,s=r.shape===`circle`,[c,l]=s?[r.r,r.r]:[r.w,r.d];t.add(s?cb.warn:cb.warnRect,i,a,c,l,o,e,1,2),r.hits===`allies`&&n.add(s?cb.warn:cb.warnRect,i,a,c,l,o,e,.62);continue}if(r.linger<=0)continue;let s=_w(r.linger/.6,0,1);r.look===`acid`?(t.add(cb.acid,i,a,r.r,r.r,0,$.acid,s,1,r.id%9),this.#$(.2)&&this.#ee(q.soft,!1,i+(Math.random()-.5)*r.r,a+(Math.random()-.5)*r.r,.1,.6,$.acid,.8,.09,.14,1)):(r.shape===`circle`?t.add(cb.fire,i,a,r.r,r.r,0,$.fire,s,1):t.add(cb.fire,i,a,r.w,r.d,0,$.fire,s,1),r.shape===`circle`?this.#Q(i,a,r.r*.7,r.r*.7,r.id):this.#Q(i,a,r.w,r.d,r.id))}}#V(e){let{darts:t,streaks:n}=this.kit;for(let r of this.battle.shots){let i=Cw[r.look],a=vw(r.px,r.x,e),o=vw(r.py,r.y,e),s=r.ammo&&r.look!==`flask`?bw[r.ammo]:null,c=s??i.c,l=s??i.tc,u=s?i.tw*1.35:i.tw;if(r.arc){let s=_w((r.t+(e-1)/60)/r.dur,0,1),d=.9+Math.abs(r.ty-r.sy)*(r.look===`flask`?.2:.16),f=i.h+4*d*s*(1-s),p=4*d*(1-2*s)/r.dur,m=(r.ty-r.sy)/r.dur;t.add(a,o,f,0,m,p,i.w*1.35,i.l*1.25,c),n.add(a,o-m*i.tail,f-p*i.tail,.01,a,o,f,u,l,-.85);continue}let d=_w((r.far-o)/2,.15,1),f=Math.min(4,r.n),p=Math.min(1.5,Math.sqrt(r.n/f))*d;for(let e=0;e<f;e++){let s=e*.5/Math.hypot(r.vx,r.vy),[f,m]=[a-r.vx*s,o-r.vy*s];if(m<r.sy)break;t.add(f,m,i.h,r.vx,r.vy,0,i.w*p,i.l*d,c),n.add(f-r.vx*i.tail,m-r.vy*i.tail,i.h,.01,f,m,i.h,u*p,l,-.85*d)}}}#H(e){let{darts:t,streaks:n}=this.kit,r=this.#o;for(let i=0;i<r.length;i++){let a=r[i];if(a.zone.struck||a.zone.dead){r[i]=r[r.length-1],r.pop(),i--;continue}let o=a.zone,s=vw(o.px,o.x,e),c=vw(o.py,o.y,e),l=_w(o.t/o.delay,0,1);if(a.kind===`volley`){for(let e=0;e<9;e++){let r=e*2.4,i=Math.sqrt((e+.5)/9)*o.r*.95,a=_w(l*1.12-e%3*.03,0,1),u=vw(o.fx+Math.cos(r)*.4,s+Math.cos(r)*i,a),d=vw(o.fy+Math.sin(r)*.4,c+Math.sin(r)*i,a),f=.8+20.8*a*(1-a),p=20.8*(1-2*a);t.add(u,d,f,s-o.fx,c-o.fy,p,.09,.8,$.flake),n.add(vw(u,o.fx,.05),vw(d,o.fy,.05),f-p*.05,.01,u,d,f,.07,$.ember,.4)}continue}let u=a.kind===`battery`?9:a.kind===`slag`?11:5,d=a.kind===`battery`?s*.4:o.fx,f=a.kind===`battery`?-16:o.fy,p=vw(d,s,l),m=vw(f,c,l),h=1.2+4*u*l*(1-l),g=4*u*(1-2*l),_=a.kind===`acid`?$.acid:a.kind===`battery`?$.steel:$.ember;t.add(p,m,h,s-d,c-f,g,.42,.55,_),n.add(vw(p,d,.09),vw(m,f,.09),h-g*.09,.02,p,m,h,.26,a.kind===`battery`?$.ours:_,.8),a.kind!==`battery`&&this.#$(.7)&&this.#ee(q.soft,!0,p,m,h,.5,_,.7,.24,.03,0),this.kit.marks.add(cb.shadow,p,m,.75-.35*l,.6-.28*l,0,$.shadow,.7,3)}}#U(e,t){this.#c.push({x:e,y:t,t:0,wait:Math.random()*.5,span:.45+Math.random()*.35,high:3+Math.random()*3.5,c:Ew[Math.floor(Math.random()*Ew.length)]})}#W(e){let{darts:t,streaks:n,particles:r}=this.kit,i=this.#c;for(let a=0;a<i.length;a++){let o=i[a];o.t+=e;let s=_w((o.t-o.wait)/o.span,0,1),c=.75+o.high*(1-(1-s)*(1-s));if(s<1){t.add(o.x,o.y,c,0,.01,1,.11,.55,o.c[1]),s>0&&n.add(o.x,o.y,c-1.1*(1-s)-.15,.01,o.x,o.y,c,.12,o.c[0],.9);continue}i[a]=i[i.length-1],i.pop(),a--;let l=Math.round(30*this.stage.look.particles);r.add(q.star,!0,o.x,o.y,c,0,0,0,.16,.5,1.5,o.c[1],1,0,0);for(let e=0;e<l;e++){let t=e/l*gw+Math.random()*.2,n=3.4+e%3*.9,i=e%2==0;r.add(i?q.soft:q.star,!i,o.x,o.y,c,Math.cos(t)*n,Math.sin(t)*n*.35,Math.sin(t)*n+1,.8+Math.random()*.6,i?.17:.24,.03,o.c[e%2],1,3,1.5)}}}#G(e){let t=this.#a;for(let n=0;n<t.length;n++){let r=t[n];if(r.t+=e,r.t>=r.span){t[n]=t[t.length-1],t.pop(),n--;continue}let i=1-r.t/r.span;for(let e=0;e+3<r.pts.length;e+=2){let[t,n,a,o]=[r.pts[e],r.pts[e+1],r.pts[e+2],r.pts[e+3]],s=_w(Math.ceil(Math.hypot(a-t,o-n)/.9),2,9),c=t,l=n,u=e===0?1.35:.8;for(let d=1;d<=s;d++){let f=d/s,p=d===s,m=e=>Math.sin((e+r.pts[0]*7+Math.floor(r.t*30)*3.7)*78.233)*43758.5%1*.32,h=vw(t,a,f)+(p?0:m(d+e)),g=vw(n,o,f)+(p?0:m(d*3+e)),_=vw(e===0?1.35:.8,.8,f)+(p?0:m(d*5+e));this.kit.streaks.add(c,l,u,r.w,h,g,_,r.w,r.c,i),c=h,l=g,u=_}}}}#K(e,t){let n=this.#i;for(let r=0;r<n.length;r++){let i=n[r];if(i.t+=e,i.t>=i.span){n.splice(r--,1);continue}i.y-=t*.6;let a=i.t/i.span,o=i.t<.14?.5+i.t/.14*.7:1.2-Math.min(.2,(i.t-.14)*1.6),s=a>.7?1-(a-.7)/.3:1,c=i.h+a*1.3,l=i.px*this.#h*o;if(i.badge){let e=i.text.length*l*.26;this.kit.labels.badge(i.badge,i.x,i.y,c,l*1.35,s,-e,0),this.kit.labels.text(i.text,i.x,i.y,c,l,i.c,s,l*.55,0)}else this.kit.labels.text(i.text,i.x,i.y,c,l,i.c,s)}}#q(){let e=this.battle;for(let t=0;t<e.cueN;t++)this.#J(e.cues[t])}spent(){this.battle.cueN=0}#J(e){let t=this.battle;switch(e.k){case`shot`:if(e.s===`gonne`&&e.n===0){this.#ee(q.star,!0,e.x,e.y+.95,.85,.09,$.gold,1,.34,.5,0);for(let t=0;t<2;t++)this.#ee(q.puff,!1,e.x,e.y+1+t*.25,.9,.9,$.smoke,.55,.2,.55,.7)}else e.s===`storm`?this.#ee(q.soft,!0,e.x+.25,e.y+.2,1.5,.2,$.storm,1,.32,.1,0):e.s===`ballista`?(this.#ee(q.puff,!1,e.x,e.y+.6,.6,.5,this.#t,.6,.25,.7,.4),this.#u=Math.max(this.#u,this.settings.reduced?0:.06)):e.n===1&&this.#$(.5)&&this.#ee(q.streak,!0,e.x,e.y+.8,.8,.12,$.cream,.9,.42,.55,0);break;case`clink`:for(let t=0;t<2;t++)this.#te(e.x,e.y,.8,$.steel,3.4);break;case`hit`:this.#$(.55)&&this.#ne(e.x,e.y-.2,.8,.5);break;case`kill`:{let t=e.o,n=t.def.r>.6;this.#n.push({id:t.type,x:t.x,y:t.y,yaw:t.yaw,t:0,span:n?1.7:.95,seed:t.id*.618%1,vx:t.vx*.3+t.kx*.4,vy:.9+t.ky*.4,scale:1,ally:!1});for(let t=0;t<(n?16:5);t++)this.#ne(e.x,e.y,.6+Math.random()*(n?1.6:.4),n?1.6:1);if(this.#ee(q.puff,!1,e.x,e.y,.3,.6,this.#t,.5,.22,n?1.4:.55,.5),n){this.#Z(.16);for(let t=0;t<9;t++)this.#ae(e.x,e.y,1.4,$.iron)}break}case`fall`:{let t=e.o;this.#n.length<120&&this.#n.push({id:t.type,x:e.x,y:e.y,yaw:t.yaw,t:0,span:1.5,seed:t.id*.618%1,vx:0,vy:-.7,scale:1,ally:!0}),this.#r.length<60&&this.#r.push({x:e.x,y:e.y-.2,yaw:Math.PI+(Math.random()-.5)}),this.#ee(q.ring,!0,e.x,e.y,.7,.35,$.bad,.9,.2,.75,0);for(let t=0;t<3;t++)this.#ee(q.puff,!1,e.x,e.y,.3,.7,this.#t,.6,.2,.5,.5);break}case`join`:this.#se(`+${e.n}`,e.x,e.y,1.7,40,$.good,1.25,e.s);for(let t=0;t<Math.min(18,6+e.n);t++)this.#re(e.x,e.y,$.gold);break;case`boxhit`:this.#$(.4)&&this.kit.debris.add(e.x,e.y,.6,(Math.random()-.5)*3,-1.5-Math.random()*2,2+Math.random()*2,.07,.2,$.oak,.6),this.#te(e.x,e.y,.6,$.cream,2.2);break;case`open`:{let t=e.o,n=t.look===`wagon`?24:15,r=t.look===`cage`?$.iron:e.s===`hatch`||e.s===`cocoon`?$.rust:$.oak;for(let i=0;i<n*this.stage.look.particles;i++)this.#ie(e.x+(Math.random()-.5)*t.w*2,e.y,i%3?r:$.oakDark);if(e.s===`keg`)break;this.#ee(q.star,!0,e.x,e.y,.9,.22,$.cream,.95,.5,1.5,0);for(let t=0;t<4;t++)this.#ee(q.puff,!1,e.x,e.y,.4,.7,this.#t,.6,.3,.95,.7);this.#Z(.06);break}case`harm`:this.#se(`-1`,e.x,e.y,2.3,26,$.bad,.9,`skull`);break;case`gatehit`:this.#$(.6)&&this.#te(e.x,e.y,.9+Math.random(),$.gold,2.6);break;case`gateturn`:for(let t=0;t<18;t++)this.#re(e.x+(Math.random()-.5)*e.o.w*1.8,e.y,e.n>0?$.ours:$.bad);e.n>0&&this.#Z(.08);break;case`spare`:e.s!==`victory`||this.settings.reduced?this.#ee(q.soft,!0,e.x,e.y,.75,.2,$.cream,.6,.2,.05,0):this.#c.length<36&&this.#U(e.x,e.y);break;case`gate`:{let t=e.n>=0;for(let n=0;n<26*this.stage.look.particles;n++){let r=e.x+(Math.random()-.5)*3.4;t?this.#re(r,0,n%3?$.ours:$.gold):this.#ne(r,0,.5+Math.random()*1.6,1.4)}t||(this.#se(`${e.n}`,e.x,.5,2,48,$.bad,1.4,`skull`),this.#Z(.3));break}case`boon`:{let n=e.s===`battery`&&e.y<-2?0:1;this.#se(d[e.s].name,_w(e.x,-2.2,2.2),Math.max(e.y,1),2.2,25,$.cream,1.5*n+.01,null);for(let e=0;e<16;e++)this.#re(this.battle.leaderX+(Math.random()-.5)*2*(t.halfW+.5),-Math.random()*t.rows*.7,$.gold);this.#ee(q.ring,!0,t.leaderX,-t.rows*.35,.6,.5,$.gold,.9,.6,t.halfW+2,0);break}case`boom`:this.#X(e.x,e.y,e.n,e.s);break;case`warn`:e.s===`battery`&&this.#o.push({zone:e.o,kind:`battery`});break;case`loose`:if(this.#o.push({zone:e.o,kind:e.s===`mortar`?`slag`:e.s}),e.s===`mortar`){this.#ee(q.star,!0,e.x,e.y,1.3,.14,$.fire,1,.5,.95,0);for(let t=0;t<4;t++)this.#ee(q.puff,!1,e.x,e.y,1.3,1.1,$.smokeDark,.7,.3,1,1.4)}break;case`chain`:this.#a.push({pts:e.pts,t:0,span:e.s===`storm`?.17:.11,w:e.s===`storm`?.13:.075,c:$.storm});for(let t=2;t<e.pts.length;t+=2)this.#ee(q.soft,!0,e.pts[t],e.pts[t+1],.8,.16,$.storm,.9,.4,.1,0);break;case`heal`:if(e.s===`chanter`){this.#a.push({pts:e.pts,t:0,span:.25,w:.07,c:$.ember});for(let t=0;t<3;t++)this.#ee(q.cross,!0,e.x+(Math.random()-.5)*.6,e.y,.9,.7,$.ember,.9,.16,.1,1.4,0)}else for(let t=0;t<2;t++)this.#ee(q.cross,!0,e.x+(Math.random()-.5)*.5,e.y,.9,.7,$.good,.95,.15,.09,1.4,0);break;case`raise`:if(e.s===`scream`){for(let t=0;t<3;t++)this.#ee(q.ring,!0,e.x,e.y-.4,2,.5+t*.14,$.bad,.7,.5,3.4+t,0);this.#Z(.2)}else this.#ee(q.ring,!0,e.x,e.y,1.2,.5,$.ember,.8,.4,2.2,0);break;case`laststand`:this.#se(`Last stand!`,_w(e.x,-1.6,1.6),1.2,2.2,38,$.gold,2);for(let t=0;t<26;t++)this.#re(e.x+(Math.random()-.5)*2,-Math.random(),$.amber);this.freeze=Math.max(this.freeze,.1),this.#m=this.settings.reduced?0:.5;break;case`doorbreak`:for(let t=0;t<12;t++)this.#ie(e.x,e.y-.4,e.s===`bulwark`?$.steel:$.oakDark);e.s===`bulwark`&&this.#Z(.4);break;case`boss`:this.#u=this.settings.reduced?0:.5;break;case`phase`:for(let t=0;t<3;t++)this.#ee(q.ring,!0,e.x,e.y,1.4,.55+t*.12,$.ember,.9,.6,4+t*1.2,0);for(let t=0;t<14;t++)this.#ne(e.x,e.y,1+Math.random()*2,2.2);this.#Z(.35),this.freeze=Math.max(this.freeze,.07);break;case`bossdown`:this.#X(e.x,e.y,3.4,`keg`);for(let t=0;t<40;t++)this.#ae(e.x,e.y,1.8,t%2?$.iron:$.rust);this.#Z(.7),this.freeze=Math.max(this.freeze,.16),this.#m=this.settings.reduced?0:1.2;break;case`end`:e.s===`victory`&&(this.#x=.001,this.#m=this.settings.reduced?0:.7);break;case`wake`:this.#$(.5)&&this.#se(`!`,e.x,e.y,1.4,28,$.bad,.7);break;case`ambush`:this.#se(`Ambush!`,_w(e.x,-2.4,2.4),e.y,2,32,$.bad,1.5);for(let t=0;t<10;t++)this.#ee(q.puff,!1,e.x,e.y+(Math.random()-.5)*4,.4,.8,this.#t,.7,.3,.9,.8);break;case`wardbreak`:for(let t=0;t<14;t++)this.#ie(e.x+(Math.random()-.5)*3,.4,$.good);break;case`strike`:this.#Y(e)}}#Y(e){let t=e.o;switch(e.s){case`melee`:this.#$(.6)&&this.#ee(q.streak,!0,e.x,e.y+.2,.9,.13,$.bad,.9,.36,.5,0);break;case`slam`:this.#oe(e.x,e.y,e.n,12),this.#s.push({x:e.x,y:e.y,r:e.n*.9,seed:Math.random()}),this.#Z(.28);break;case`lane`:case`sweep`:case`charge`:case`forge`:{let n=e.s===`forge`;for(let e=0;e<18*this.stage.look.particles;e++){let e=t.x+(Math.random()-.5)*2*t.w,r=t.y+(Math.random()-.5)*2*t.d;this.#ee(q.puff,!1,e,r,.2,.8,n?$.smokeDark:this.#t,.75,.35,1.05,1.3),n&&this.#ee(q.flame,!0,e,r,.4,.5,$.fire,1,.6,.15,3)}this.#s.push({x:t.x,y:Math.min(1.5,t.y+t.d*.5),r:Math.min(1.6,t.w),seed:Math.random()}),this.#Z(e.s===`charge`?.6:.42),this.freeze=Math.max(this.freeze,.05);break}case`volley`:for(let t=0;t<5;t++)this.#ee(q.puff,!1,e.x+(Math.random()-.5)*e.n*1.6,e.y+(Math.random()-.5)*e.n*1.6,.1,.5,this.#t,.6,.15,.45,.7);break;case`slag`:this.#X(e.x,e.y,e.n,`keg`);break;case`acid`:for(let t=0;t<14;t++)this.#ee(q.soft,!1,e.x,e.y,.3,.6,$.acid,.95,.16,.05,3.4);break;case`battery`:this.#X(e.x,e.y,e.n,`battery`);break;case`pyre`:this.#Z(.3);break;case`raise`:for(let t=0;t<4;t++)this.#ie(e.x,e.y,$.mud);this.#ee(q.puff,!1,e.x,e.y,.2,.6,this.#t,.7,.2,.7,.8)}}#X(e,t,n,r){let i=this.stage.look.particles;if(r===`tip`){this.#ee(q.star,!0,e,t,.8,.12,$.gold,.9,.3,n*.95,0),this.#$(.7)&&this.#ee(q.puff,!1,e,t,.6,.45,$.smoke,.4,.25,n*.6,.6);return}if(r===`flask`){this.#ee(q.soft,!0,e,t,.5,.18,$.cream,1,.4,n*1.2,0);for(let r=0;r<6*i;r++)this.#ee(q.flame,!0,e+(Math.random()-.5)*n*1.4,t+(Math.random()-.5)*n*1.4,.3,.45,$.fire,.95,.42,.1,1.6);return}let a=r===`battery`;this.#ee(q.soft,!0,e,t,.9,.16,$.cream,1,n*.8,n*1.9,0),this.#ee(q.star,!0,e,t,1,.13,$.gold,1,n*.5,n*1.3,0),this.#ee(q.ring,!0,e,t,.3,.36,a?$.ours:$.fire,.9,n*.4,n*1.55,0);for(let r=0;r<9*i;r++){let i=Math.random()*gw,a=Math.random()*n*.75;this.#ee(q.flame,!0,e+Math.cos(i)*a,t+Math.sin(i)*a,.5,.45,r%2?$.fire:$.ember,1,n*.42,.1,2.4)}for(let r=0;r<8*i;r++){let r=Math.random()*gw,i=Math.random()*n*.6;this.#ee(q.puff,!1,e+Math.cos(r)*i,t+Math.sin(r)*i,.8,1.1,$.smokeDark,.6,n*.3,n*.75,1.5)}for(let n=0;n<10*i;n++)this.#te(e,t,.5,$.gold,7);for(let n=0;n<7*i;n++)this.#ae(e,t,.8,n%2?$.iron:$.oakDark);this.#s.length<24&&this.#s.push({x:e,y:t,r:n*.95,seed:Math.random()}),this.#Z(a?.16:.34),a||(this.freeze=Math.max(this.freeze,.035))}#Z(e){this.settings.reduced||(this.#l=Math.min(.62,Math.max(this.#l,e)))}#Q(e,t,n,r,i){let a=Math.max(3,Math.round(n*r*1.5));for(let o=a*.17;o>0;o--){if(!this.#$(o))continue;let s=Math.floor(Math.random()*a)+i*7,c=e=>Math.abs(Math.sin(s*e)*43758.5)%1*2-1,l=.7+.5*Math.abs(c(3.7));this.#ee(q.flame,!0,e+c(12.9)*(n-.15)+(Math.random()-.5)*.3,t+c(78.2)*(r-.15)+(Math.random()-.5)*.2,.22*l,.42*l,$.fire,.8,.44*l,.1,1.9*l),Math.random()<.12&&this.#ee(q.soft,!0,e+c(12.9)*n,t+c(78.2)*r,.5,.9,$.ember,1,.05,.02,2.6)}}#$(e){return Math.random()<e*this.stage.look.particles&&this.#g>0}#ee(e,t,n,r,i,a,o,s,c,l,u,d){if(this.#g--<=0)return;let f=u>0?.7:0,p=e===q.ring||e===q.star||e===q.cross;this.kit.particles.add(e,t,n,r,i,(Math.random()-.5)*f*1.6,(Math.random()-.5)*f,u*(.7+Math.random()*.6),a*(.8+Math.random()*.4),c,l,o,s,0,e===q.puff?1.6:0,d??(e===q.flame?0:Math.random()*gw),p?0:(Math.random()-.5)*2)}#te(e,t,n,r,i){if(this.#g--<=0)return;let a=Math.random()*gw,o=1+Math.random()*i*.8;this.kit.particles.add(q.streak,!0,e,t,n,Math.cos(a)*i*.7,Math.sin(a)*i*.5,o,.2+Math.random()*.22,.17,.04,r,1,9,0,Math.atan2(o,Math.cos(a)*i),0)}#ne(e,t,n,r){if(this.#g--<=0)return;let i=Math.random()*gw;this.kit.particles.add(q.flake,!1,e,t,n,Math.cos(i)*r*1.6,Math.sin(i)*r,1.2+Math.random()*2.2*r,.55+Math.random()*.5,.075+Math.random()*.05,.03,Math.random()<.5?$.flake:$.rust,1,8,.8,Math.random()*gw,(Math.random()-.5)*16)}#re(e,t,n){this.#g--<=0||this.kit.particles.add(q.star,!0,e+(Math.random()-.5)*.9,t+(Math.random()-.5)*.7,.4+Math.random()*.8,(Math.random()-.5)*1.4,(Math.random()-.5)*1.4,1.2+Math.random()*2,.5+Math.random()*.5,.17,.03,n,1,1.4,.6,Math.random()*gw,3)}#ie(e,t,n){this.kit.debris.add(e,t,.4+Math.random()*.6,(Math.random()-.5)*6,(Math.random()-.35)*5,3+Math.random()*4.5,.1+Math.random()*.1,.3+Math.random()*.4,n)}#ae(e,t,n,r){let i=Math.random()*gw,a=2+Math.random()*5;this.kit.debris.add(e,t,n,Math.cos(i)*a,Math.sin(i)*a,3+Math.random()*6,.12+Math.random()*.14,.14+Math.random()*.22,r,1.4)}#oe(e,t,n,r){for(let i=0;i<r;i++){let a=i/r*gw;this.kit.particles.add(q.puff,!1,e+Math.cos(a)*n*.4,t+Math.sin(a)*n*.4,.2,Math.cos(a)*n*2.6,Math.sin(a)*n*2.6,.7,.7,.3,.9,this.#t,.75,0,3.2)}}#se(e,t,n,r,i,a,o,s=null){this.#i.length>14&&this.#i.shift(),this.#i.push({text:e,x:t,y:n,h:r,t:0,span:o,px:i,c:a,badge:s})}celebrate(e){if(!(this.#x<=0)&&(this.#x+=e,!this.settings.reduced&&this.#x>.9&&Math.random()<e*2.2&&this.#U((Math.random()-.5)*8,1+Math.random()*9),Math.random()<.3)){let e=(Math.random()-.5)*8,t=[$.gold,$.ours,$.cream,$.good][Math.floor(Math.random()*4)];this.kit.particles.add(q.flake,!1,e,4+Math.random()*6,7,(Math.random()-.5)*2,-2,-.5,3,.1,.1,t,1,1.2,.6,0,9)}}},Ew=[[$.gold,$.cream],[$.ours,$.white],[$.good,$.gold],[$.bad,$.amber],[$.storm,$.frost]],eT=new G,tT={x:0,y:0},nT=class{id=0;type=`crossbow`;def=a.crossbow;x=0;y=0;px=0;py=0;vx=0;vy=0;hp=0;maxHp=0;n=1;placed=!0;row=0;sx=0;sy=0;joining=!0;stun=0;kx=0;ky=0;atkAt=-9;hitAt=-9;healAt=-9;dead=!1;gait=0;yaw=Math.PI},rT=class{id=0;type=`rustling`;def=l.rustling;x=0;y=0;px=0;py=0;vx=0;vy=0;hp=0;maxHp=0;door=0;cd=0;lane=0;hold=0;state=0;t=0;target=null;burnT=0;burnDps=0;slowT=0;slowF=1;stunT=0;buffT=0;kx=0;ky=0;asleep=!1;openT=0;cover=0;calls=0;atkAt=-9;hitAt=-9;born=0;dead=!1;boss=null;gait=0;yaw=0},iT=class{id=0;kind=`box`;look=``;x=0;y=0;px=0;py=0;w=.6;d=.5;vx=0;vy=0;hp=0;maxHp=0;units=null;boon=null;op=`add`;v=0;unit=`crossbow`;live=!1;drain=0;acc=0;hatch=0;harm=0;ambush=null;mimic=null;fork=null;hitAt=-9;born=0;dead=!1},aT=class{id=0;look=`bolt`;x=0;y=0;px=0;py=0;vx=0;vy=0;n=1;dmg=0;pen=0;wood=0;through=0;bounces=0;splash=0;ammo=null;level=0;far=0;arc=!1;sy=0;ty=0;t=0;dur=0;radius=0;a=0;b=0;c=0;dead=!1},oT=class{id=0;look=`volley`;shape=`circle`;x=0;y=0;px=0;py=0;r=1;w=0;d=0;delay=0;t=0;linger=0;dps=0;dmg=0;knock=0;hits=`allies`;cause=``;ground=!0;struck=!1;fx=0;fy=0;dead=!1},sT=class{k=`shot`;x=0;y=0;n=0;s=``;o=null;pts=null},cT=.64,lT=.7,uT=()=>Object.fromEntries(r.map(e=>[e,0]));function dT(e,t,n){let i=uT();for(let a of r)e[a]!==0&&(i[a]=n,t-=n);for(;t>0;t--){let t=null,n=0;for(let a of r){let r=e[a]/(2*i[a]+1);r<=n||(n=r,t=a)}if(!t)break;i[t]++}return i}function fT(e){let t=e.strength>20?dT(e.roll,20,1):e.roll,n=!1;for(let i of r){if(e.roll[i]===0)continue;let r=e.allies.filter(e=>e.type===i&&!e.joining),a=e.allies.filter(e=>e.type===i&&e.joining),o=0;for(let e of r)o+=e.n;for(;r.length>t[i];){let e=r.pop(),t=r[r.length-1],i=e.maxHp-e.hp+t.maxHp-t.hp;t.hp=i<t.maxHp?t.maxHp-i:Math.min(e.hp,t.hp),e.dead=n=!0}a.forEach((e,n)=>e.placed=r.length+n<t[i]);for(let n=t[i]-r.length-a.length;n>0&&o>r.length;n--)r.push(e.stepUp(r[n*7%r.length]));r.forEach((e,t)=>e.n=Math.floor(o/r.length)+ +(t<o%r.length))}n&&(e.allies=e.allies.filter(e=>!e.dead))}function pT(e){e.dirty=!1,fT(e);let t=e.allies.filter(e=>e.placed),n=t.length;if(n===0)return;let r=Math.max(Math.min(n,3),Math.round(Math.sqrt(n*1.5))),i=(r-1)*cT,a=t.sort((e,t)=>e.def.rank-t.def.rank||t.y-e.y||e.id-t.id),o=0;for(;o<n&&a[o].def.front;)o++;let s=0,c=0,l=(e,t)=>{for(let a=0;a<e.length;a+=r,s++){let o=e.slice(a,a+r).sort((e,t)=>e.x-t.x),l=o.length,u=l===1?0:t?Math.min(1.2,Math.max(cT,i/(l-1))):cT,d=n>r?(s%2?.25:-.25)*cT:0;for(let e=0;e<l;e++){let t=o[e];t.row=s,t.sx=(e-(l-1)/2)*u+d,t.sy=-s*lT+(t.id*53%11-5)*.01,c=Math.max(c,Math.abs(t.sx))}}};l(a.slice(0,o),!0),l(a.slice(o),!1),e.halfW=c+.2,e.rows=s}var mT=16,hT={barrel:[.72,.5],cage:[.95,.6],wagon:[1.25,.85],crate:[.72,.5],chest:[.72,.5]};function gT(e,t,n,r){let i=new iT;return i.id=e.nextId++,i.kind=t,i.x=i.px=n,i.y=i.py=r,i.born=e.time,e.objs.push(i),i}function _T(e,t){let n=t.y??39;switch(t.k){case`box`:{let r=gT(e,`box`,t.x,n);return r.look=t.look,[r.w,r.d]=hT[t.look],r.hp=r.maxHp=Math.ceil(t.hp*e.mods.container),r.units=t.units?{...t.units}:null,r.boon=t.boon??null,r.vx=t.vx??0,r.vy=t.vy??0,r.ambush=t.ambush??null,r.mimic=t.mimic??null,!0}case`gate`:{let r=gT(e,`gate`,t.x,n);return r.w=t.w/2,r.d=.2,r.op=t.op,r.live=t.live,r.drain=t.drain,r.v=t.live&&t.v<0?Math.ceil(t.v*e.mods.container):t.v,r.unit=t.unit,!0}case`pick`:{let r=gT(e,`pick`,t.x,n);return r.boon=t.boon,!0}case`keg`:{let r=gT(e,`keg`,t.x,n);return r.hp=r.maxHp=3,r.w=.42,r.d=.4,!0}case`spikes`:{let r=gT(e,`spikes`,t.x,n);return r.look=t.look,r.w=t.w/2,r.d=t.len/2,!0}case`fork`:{let r=gT(e,`fork`,0,n);return r.fork=t,r.w=.5,r.d=3,!0}default:return!1}}function vT(e){return e.kind===`gate`?e.live&&e.w>0:e.kind===`box`||e.kind===`keg`||e.kind===`cocoon`}function yT(e,t){return t.kind===`box`?t.y>mT&&t.vy<=0&&t.y-mT<(e.marchSpeed+t.vy)*60:t.kind===`gate`||t.kind===`fork`?t.y>-.5:t.kind===`spikes`&&t.y-t.d<2.5&&t.y+t.d>-e.rows*.7-.5}var bT=e=>e.kind===`box`||e.kind===`keg`||e.kind===`fork`||e.kind===`cocoon`;function xT(e,n){let{objs:r}=e;for(let i=0;i<r.length;i++){let a=r[i];if(a.dead)continue;a.px=a.x,a.py=a.y;let o=a.y;if(a.y-=(a.kind===`pick`?Math.max(e.scrollV,2):e.scrollV+a.vy)*n,a.vx!==0){a.x+=a.vx*n;let e=t-a.w*.8;Math.abs(a.x)>e&&Math.sign(a.x)===Math.sign(a.vx)&&(a.vx=-a.vx)}switch(a.y<(a.kind===`fork`?-14:-9)-a.d&&(a.dead=!0),a.kind){case`gate`:if(a.drain>0&&a.y<17&&vT(a))for(a.acc+=a.drain*n;a.acc>=1;a.acc--)CT(e,a,-1);o>0&&a.y<=0&&(e.leaderX>=a.x-a.w&&e.leaderX<a.x+a.w?wT(e,a):e.cue(`pass`,a.x,a.y,0,`gate`,a));break;case`pick`:o>.2&&a.y<=.2&&Math.abs(e.leaderX-a.x)<1.2&&(e.grant(a.boon,a.x,a.y),a.dead=!0);break;case`box`:a.ambush&&a.y<11&&tE(e,a),o>-1.2&&a.y<=-1.2&&e.cue(`pass`,a.x,a.y,0,`box`,a),a.dead&&ST(e,a);break;case`spikes`:if(a.look!==`stones`&&a.y-a.d<.4&&a.y+a.d>-8&&e.tick%12==0)for(let t of e.allies)!t.joining&&Math.abs(t.x-a.x)<a.w&&Math.abs(t.y-a.y)<a.d+.15&&e.wound(t,4.4,a.look);break;case`fork`:o>0&&a.y<=0&&e.takeFork(a);break;case`cocoon`:a.hatch-=n,a.hatch<=0&&nE(e,a)}}}function ST(e,t){if(e.tally.missed++,t.units&&!t.mimic)for(let n of Object.values(t.units))e.tally.abandoned+=n}function CT(e,t,n){let r=t.v;t.v+=n,r<0!=t.v<0&&e.cue(`gateturn`,t.x,t.y,n,``,t)}function wT(e,t){let n=e.strength,r=t.op===`add`?t.v:Math.round(n*t.v)-n;if(r>0){if(e.tally.goodGates++,t.op===`add`)e.recruit(t.unit,r,t.x,1.2,1.2);else for(let[t,n]of Object.entries(dT(e.roll,r,0)))n>0&&e.recruit(t,n,e.leaderX,1.2,1.6)}else if(r<0){e.tally.badGates++;let t=e.allies.slice().sort((e,t)=>t.sy-e.sy||Math.abs(e.sx)-Math.abs(t.sx));for(let i=Math.min(-r,n);i>0;)for(let n of t){if(i===0)break;n.dead||(e.fell(n,`gate`),i--)}}e.cue(`gate`,t.x,0,r,t.op,t),t.w=-1}function TT(e,t,n,r,i,a,o){if(t.dead)return 0;if(t.hitAt=e.time,t.kind===`gate`)return CT(e,t,r),e.cue(`gatehit`,a,o,t.v,``,t),r;let s=Math.min(r,Math.max(1,Math.ceil(t.hp/n-1e-6)));return t.units&&(i===`blast`||i===`fire`)&&ET(e,t,n*s),t.hp-=n*s,t.hp>0?e.cue(`boxhit`,a,o,n*s,t.kind,t):eE(e,t),s}function ET(e,t,n){let r=0;for(let e of Object.values(t.units))r+=e;if(r<=1)return;t.harm+=n;let i=t.maxHp*1.7/r;for(;t.harm>=i&&r>1;){t.harm-=i,r--;for(let e of Object.keys(t.units))if(t.units[e]>0){t.units[e]--;break}e.cue(`harm`,t.x,t.y,1,``,t)}}function eE(e,t){if(t.dead=!0,e.cue(`open`,t.x,t.y,0,t.kind,t),t.kind===`keg`)e.boom(t.x,t.y,s.r,s.foes,s.allies,`keg`,0);else if(t.kind===`box`){if(t.ambush&&tE(e,t),e.tally.opened++,t.mimic){let{type:n,n:r}=t.mimic;e.tally.foesTotal+=r;for(let i=0;i<r;i++)e.spawnFoe(n,t.x+(e.rng.next()-.5)*1.4,t.y+(e.rng.next()-.5));e.cue(`ambush`,t.x,t.y,r,n)}else{if(t.units)for(let[n,r]of Object.entries(t.units))e.recruit(n,r,t.x,t.y,.7);t.boon&&e.grant(t.boon,t.x,t.y)}}}function tE(e,t){let{type:n,n:r,side:i}=t.ambush;t.ambush=null,e.pending-=r,e.cue(`ambush`,i*4.8,t.y,r,n);for(let a=0;a<r;a++){let o=e.spawnFoe(n,i*(4.6+e.rng.next()*.5),t.y+(a/r-.4)*5);o.lane=t.x+(e.rng.next()-.5)*2}}function nE(e,t){let{type:n,n:r}=t.mimic;t.dead=!0,e.cue(`open`,t.x,t.y,0,`hatch`,t);for(let i=0;i<r;i++)e.spawnFoe(n,t.x+(e.rng.next()-.5),t.y+(e.rng.next()-.5));e.tally.foesTotal+=r;for(let t of e.foes)t.type===`mother`&&(t.hp=Math.min(t.maxHp,t.hp+22))}var rE=.2,iE=3,aE={x:9,y:22},oE=.7;function sE(e){return(e.haste>0?p:1)*(e.lastStand>0?1.6:1)*e.mods.rate}function cE(e){for(let t of e.allies)t.dead||t.joining||t.stun>0||e.beat%t.def.every!==0||lE(e,t)&&(t.atkAt=e.time);e.beat%o.every===0&&bE(e)}function lE(e,t){let{def:n}=t;if(n.attack===`heal`)return yE(e,t);if(n.attack===`melee`)return vE(e,t);let r=n.range+e.mods.range;return n.attack===`arc`?mE(e,t,r):n.attack===`lob`?hE(e,t,r):n.attack===`chain`?gE(e,t,r):pE(e,t,r),e.cue(`shot`,t.x,t.y,0,t.type,t),!0}function uE(e,t,n,r,i){let a=new aT;return a.id=e.nextId++,a.look=t,a.x=a.px=n,a.y=a.py=a.sy=r,a.n=i,e.shots.push(a),a}function dE(e,t,n){t.dmg=n.def.dmg+e.edge,t.pen=n.def.pen,t.through=n.def.pierce,t.wood=n.def.dmg*n.def.siege+e.edge,e.ammo&&(t.ammo=e.ammo,t.level=e.ammoLevel,e.ammo===`pierce`?(t.through+=f.pierce.through[t.level],t.pen+=f.pierce.pen[t.level]):e.ammo===`ricochet`&&(t.bounces=f.ricochet.bounces[t.level]))}function fE(e,t){let n=Math.min(iE,e);for(let r=0;r<n;r++)t(Math.floor(e/n)+ +(r<e%n),(r-(n-1)/2)*rE,r)}function pE(e,t,n){let r=t.type===`militia`?`sling`:t.type===`gonne`?`ball`:t.type===`sapper`?`rivet`:`bolt`;fE(t.n*(t.type===`gonne`?1:1+e.twin),(i,a)=>{let o=uE(e,r,t.x+a,t.y+.35,i);o.vy=t.def.speed,o.far=n,o.radius=.08,dE(e,o,t)})}function mE(e,t,n){let{def:r}=t,i=e.ground.foeIn(e.ground.backline,t.x,r.reach,n)??e.ground.foeIn(e.foes,t.x,r.reach,n),a=i?null:e.ground.ahead(t.x,.2,r.reach,n)?.obj??null,o=i?.y??a?.y??n,s=i?i.vy:-e.scrollV;fE(t.n*(1+e.twin),(n,i)=>{let a=uE(e,`arrow`,t.x+i,t.y+.3,n);a.arc=!0,a.dur=.3+Math.max(0,o-t.y)*r.speed,a.ty=o+s*a.dur,a.radius=r.reach,dE(e,a,t)})}function hE(e,t,n){let r=t.def.splash*oE,i=e.ground.foeIn(e.foes,t.x,r,n),a=i?null:e.ground.ahead(t.x,.2,r,n)?.obj??null,o=i?.y??a?.y??n;fE(t.n,(n,r,s)=>{let c=uE(e,`flask`,t.x,t.y,n);c.arc=!0,c.dur=.35+(o-t.y)*t.def.speed,c.ty=o+(i?i.vy:-e.scrollV)*c.dur+(a?0:s*t.def.splash),c.dmg=t.def.dmg+e.edge,c.splash=t.def.splash})}function gE(e,t,n){let{def:r}=t,i=r.dmg+e.edge,a=e.ground.ahead(t.x,.2,r.reach,n),o=[t.x,t.y];if(a?.obj){let{obj:n}=a;TT(e,n,i,t.n,null,t.x,n.y-n.d),o.push(t.x,n.y-n.d)}else a?_E(e,a.foe,i,r.pen,t.n,r.pierce,2.6,.82,t.x,o):o.push(t.x,n);e.cue(`chain`,t.x,t.y,0,`storm`,null,o)}function _E(e,t,n,r,i,a,o,s,c,l,u=0){let d=[u,0,0,0],f=i*(a+1);for(let a=t;a&&f>0;){l.push(a.x,a.y),d=[a.id,d[0],d[1],d[2]];let{x:t,y:u}=a,p=tD(e,a,n,r,n,!1,c,Math.min(i,f));f-=p,n*=s**(p/i),a=f>0?e.ground.nearestFoe(t,u,o,d[0],d[1],d[2],d[3]):null}}function vE(e,t){let{def:n}=t,r=t.n;for(;r>0;){let i=e.ground.nearestFoe(t.x,t.y,n.range);if(!i)break;let{x:a,y:o,id:s}=i,c=tD(e,i,n.dmg,n.pen,n.dmg,!1,t.x,r);r-=c,n.splash>0&&e.ground.foesWithin(a,o,n.splash,r=>{r.id!==s&&tD(e,r,n.dmg*.6,n.pen,n.dmg*.6,!1,t.x,c)})}if(r<t.n)return e.cue(`shot`,t.x,t.y,1,t.type,t),!0;for(let r of e.objs)if(!r.dead&&vT(r)&&r.kind!==`keg`&&r.kind!==`gate`&&Math.abs(r.x-t.x)<r.w+n.range*.7&&Math.abs(r.y-t.y)<r.d+n.range*.7)return TT(e,r,n.dmg,t.n,null,r.x,r.y),e.cue(`shot`,t.x,t.y,1,t.type,t),!0;return!1}function yE(e,t){let n=!1;for(let r=0;r<t.n;r++){let r=null,i=.985;for(let t of e.allies){if(t.dead||t.joining)continue;let e=t.hp/t.maxHp;e<i&&(i=e,r=t)}if(!r)break;r.hp=Math.min(r.maxHp,r.hp+t.def.dmg*e.mods.heal),r.healAt=e.time,e.cue(`heal`,r.x,r.y,0,`mender`,r),n=!0}if(n)return!0;let r=e.ground.nearestFoe(t.x,t.y,1.4);return r?(tD(e,r,.5,0,.5,!1,t.x,t.n),!0):!1}function bE(e){let t=Math.floor(e.roll.sapper/o.crew);if(t===0)return;e.ballistaAt=e.time;let n=uE(e,`ballista`,e.leaderX,.6,t);n.vy=o.speed,n.dmg=o.dmg+e.edge,n.pen=o.pen,n.through=o.pierce,n.wood=o.dmg*o.siege+e.edge,n.radius=o.radius,n.far=o.range,e.cue(`shot`,e.leaderX,.6,0,`ballista`)}function xE(e,t){let{shots:n}=e;for(let r=0,i=n.length;r<i;r++){let i=n[r];if(!i.dead){if(i.px=i.x,i.py=i.y,i.arc){i.t+=t;let n=Math.min(1,i.t/i.dur);i.y=i.sy+(i.ty-i.sy)*n,n>=1&&wE(e,i)}else i.x+=i.vx*t,i.y+=i.vy*t,SE(e,i),i.y>=i.far&&(i.dead=!0)}}}function SE(e,t){for(let n=0;n<8&&t.n>0;n++){let n=e.ground.onPath(t.x,t.py,t.y,t.radius,t.a,t.b,t.c),r=n?n.y-n.def.r:1e9,i=null;for(let a of e.objs)a.dead||!vT(a)||a.y<-.5||a.id===t.a||Math.abs(a.x-t.x)<a.w+t.radius&&a.y-a.d<=t.y&&a.y+a.d>=t.py&&a.y-a.d<r&&(r=a.y-a.d,i=a,n=null);if(i){let n=TT(e,i,t.wood,t.n,t.ammo,t.x,r);t.n-=n,t.ammo===`blast`&&EE(e,t.x,r+.2,t.dmg*n,t.level,0),t.look===`ballista`&&i.dead&&t.through>0&&CE(e,t,n,i.id,r);continue}if(!n)return;let a=n.door>0||n.cover!==0&&Math.sign(t.x-n.x)===n.cover,{y:o,id:s}=n,c=tD(e,n,t.dmg,t.pen,t.wood,!0,t.x,t.n);t.n-=c,a?t.ammo===`blast`&&EE(e,t.x,r,t.dmg*c,t.level,s):(TE(e,n,t.dmg,c,t.x,o,t.ammo,t.level),(t.through>0||t.bounces>0)&&CE(e,t,c,s,o))}t.n<=0&&(t.dead=!0)}function CE(e,t,n,r,i){let a=uE(e,t.look,t.x,Math.min(t.y,i),n);Object.assign(a,{vx:t.vx,vy:t.vy,dmg:t.dmg,pen:t.pen,wood:t.wood,ammo:t.ammo,level:t.level,far:t.far,radius:t.arc?.08:t.radius,a:r,b:t.a,c:t.b}),t.through>0?(a.through=t.through-1,a.bounces=t.bounces):(a.bounces=t.bounces-1,a.vx=(a.id%2?1:-1)*aE.x,a.vy=aE.y)}function wE(e,t){if(t.dead=!0,t.splash>0){e.cue(`boom`,t.x,t.ty,t.splash,`flask`),e.ground.foesWithin(t.x,t.ty,t.splash,n=>{tD(e,n,t.dmg,0,t.dmg,!1,t.x,t.n),eD(n,.9,2.2)});for(let n of e.objs){let r=n.kind===`gate`?0:t.splash*oE;!n.dead&&vT(n)&&Math.abs(n.x-t.x)<n.w+r&&Math.abs(n.y-t.ty)<n.d+t.splash*oE&&TT(e,n,t.dmg,t.n,`fire`,n.x,n.y-n.d)}}else{for(;t.n>0;){let n=e.ground.nearestFoe(t.x,t.ty,t.radius);if(!n)break;let{x:r,y:i,id:a}=n,o=tD(e,n,t.dmg,t.pen,t.wood,!1,t.x,t.n);if(t.n-=o,TE(e,n,t.dmg,o,r,i,t.ammo,t.level),t.ammo===`pierce`){let n=e.ground.nearestFoe(t.x,i+.6,t.radius,a);n&&tD(e,n,t.dmg,t.pen,t.wood,!1,t.x,o)}else t.bounces>0&&CE(e,t,o,a,i)}if(!(t.n<=0)){for(let n of e.objs)if(!n.dead&&vT(n)&&Math.abs(n.x-t.x)<n.w+t.radius&&Math.abs(n.y-t.ty)<n.d+.6){TT(e,n,t.wood,t.n,t.ammo,t.x,n.y-n.d);return}e.cue(`hit`,t.x,t.ty,0,`ground`)}}}function TE(e,t,n,r,i,a,o,s){if(o){if(o===`fire`)eD(t,f.fire.dps[s],f.fire.secs);else if(o===`frost`)t.slowT=f.frost.secs,t.slowF=1-f.frost.slow[s]*(t.def.boss?.35:1);else if(o===`blast`)EE(e,i,a,n*r,s,t.id);else if(o===`chain`){let i=[t.x,t.y],{jumps:a,share:o}=f.chain;_E(e,e.ground.nearestFoe(t.x,t.y,2.2,t.id),n*o,99,r,a[s]-1,2.2,.85,t.x,i,t.id),i.length>2&&e.cue(`chain`,t.x,t.y,0,`tips`,null,i)}}}function EE(e,t,n,r,i,a){let o=f.blast.radius[i],s=r*f.blast.share[i];e.cue(`boom`,t,n,o,`tip`),e.ground.foesWithin(t,n,o,n=>{n.id!==a&&tD(e,n,s,0,s,!1,t)});for(let r of e.objs)!r.dead&&(r.kind===`cocoon`||r.kind===`keg`)&&Math.abs(r.x-t)<r.w+o*.6&&Math.abs(r.y-n)<r.d+o*.6&&TT(e,r,s,1,`blast`,r.x,r.y-r.d)}function eD(e,t,n){e.burnDps=Math.max(e.burnT>0?e.burnDps:0,t),e.burnT=n}function tD(e,t,n,r,i,a,o,s=1){if(t.dead)return 0;if(t.asleep&&e.wake(t),a&&t.door>0){let n=Math.min(s,Math.ceil(t.door/i));return t.door-=i*n,t.hitAt=e.time,t.door<=0?(t.door=0,e.cue(`doorbreak`,t.x,t.y,0,``,t)):e.cue(`clink`,t.x,t.y-t.def.r,0,`door`),n}if(a&&t.cover!==0&&Math.sign(o-t.x)===t.cover)return e.cue(`clink`,o,t.y-t.def.r,0,`shield`),s;let c=t.openT>0,l=c&&t.def.boss?0:t.def.armor,u=Math.max(n*.15,n-Math.max(0,l-r)),d=u<n*.55;t.def.engine&&(u*=i/n),t.buffT>0&&(u*=.75),c&&(u*=1.6);let f=Math.min(s,Math.max(1,Math.ceil(t.hp/u-1e-6)));return t.hp-=u*f,t.hitAt=e.time,e.cue(d?`clink`:`hit`,t.x,t.y,u*f,d?`armor`:t.type,t),t.hp<=1e-6&&e.killFoe(t),f}var nD=.95,rD=(e,t,n)=>e<t?t:e>n?n:e;function iD(e,t,n){if(t.burnT>0&&(t.burnT-=n,e.scorch(t,t.burnDps*n),t.dead))return;if(t.asleep){t.y-=e.scrollV*n,t.vx=0,t.vy=-e.scrollV,(t.y<7||e.ground.awake===0&&e.scrollV===0)&&e.wake(t);return}let r=1;if(t.slowT>0&&(t.slowT-=n,r=t.slowF),t.buffT>0&&(t.buffT-=n,r*=1.35),t.openT>0&&(t.openT-=n),t.kx!==0||t.ky!==0){t.x+=t.kx*n,t.y+=t.ky*n;let e=1-5*n;t.kx=Math.abs(t.kx)<.1?0:t.kx*e,t.ky=Math.abs(t.ky)<.1?0:t.ky*e}if(t.cd-=n*Math.min(1.2,r),t.def.mind===`boss`){d9(e,t,n,r);return}let i=t.def.speed*r;switch(t.def.mind){case`charge`:lD(e,t,i,n);break;case`flank`:dD(e,t,i,n);break;case`bomb`:fD(e,t,i,n);break;case`slam`:pD(e,t,i,n);break;case`lead`:mD(e,t,i,n);break;default:hD(e,t,i,n)&&gD(e,t,n)}}function aD(e,t,n,r){e.vx=t,e.vy=n,e.x+=t*r,e.y+=n*r}function oD(e,t){let n=null,r=1e9;for(let i of e.allies){if(i.dead||i.joining)continue;let e=Math.hypot(i.x-t.x,i.y-t.y);i.def.front&&(e-=.7),e<r&&(r=e,n=i)}return n}function sD(e,t){return(!t.target||t.target.dead||(e.tick+t.id)%8==0)&&(t.target=oD(e,t)),t.target}function cD(e,t,n){t.cd=t.def.cd,t.atkAt=e.time,e.hurtAlly(n,t.def.dmg*(t.buffT>0?1.25:1),t.type,!1),e.cue(`strike`,n.x,n.y,0,`melee`,t)}function lD(e,t,n,r){t.y>9?aD(t,(rD((e.leaderX-t.x)*.3,-1,1)*rD((18-t.y)/9,0,1)*.55+rD((t.lane-t.x)*1.4,-1,1)*.5)*n,-n,r):uD(e,t,n,r)}function uD(e,t,n,r){let i=sD(e,t);if(!i){aD(t,0,0,r);return}let a=i.x-t.x,o=i.y-t.y,s=Math.hypot(a,o)||.01;s<t.def.r+nD?(t.vx=0,t.vy=0,t.cd<=0&&cD(e,t,i)):aD(t,a/s*n,o/s*n,r)}function dD(e,t,n,r){t.state===0?(aD(t,rD(((t.lane>=0?1:-1)*4.25-t.x)*4,-n*.6,n*.6),-n,r),t.y<2.6&&(t.state=1)):uD(e,t,n,r)}function fD(e,t,n,r){let i=sD(e,t);if(t.y>15||!i){aD(t,rD((t.lane-t.x)*1.4,-1,1)*.4*n,-n,r);return}let a=i.x-t.x,o=i.y-t.y,s=Math.hypot(a,o)||.01;s<t.def.r+nD?e.killFoe(t):aD(t,rD(a/s,-.55,.55)*n,-Math.max(.5,Math.abs(o/s))*n*Math.sign(-o||1),r)}function pD(e,t,n,r){if(t.state===1){t.vx=t.vy=0,t.t-=r,t.t<=0&&(t.state=0,t.cd=t.def.cd);return}if(t.y>8){lD(e,t,n,r);return}let i=sD(e,t);if(!i)return aD(t,0,0,r);let a=i.x-t.x,o=i.y-t.y,s=Math.hypot(a,o)||.01;s<2.1?(t.vx=t.vy=0,t.cd<=0&&(t.state=1,t.t=1.25,t.atkAt=e.time,e.zone(`slam`,t.x+a/s*1.3,t.y+o/s*1.3,.95,{r:t.def.blast,dmg:t.def.dmg,knock:5,cause:t.type,ground:!1}))):aD(t,a/s*n,o/s*n,r)}function mD(e,t,n,r){if((e.tick+t.id)%10==0){let n=0;e.ground.foesWithin(t.x,t.y,3.8,e=>{e===t||e.def.boss||(e.buffT=.45,e.def.mind!==`lead`&&!e.asleep&&n++)}),t.calls=n}t.calls>0&&t.y<=t.hold?aD(t,rD(e.leaderX-t.x,-1,1)*n*.3,0,r):lD(e,t,n,r)}function hD(e,t,n,r){if(t.hold<=3)return uD(e,t,n,r),!1;if(t.y>t.hold)return aD(t,rD((t.lane-t.x)*1.2,-1,1)*n*.4,-n,r),t.y<=t.hold+2;if(t.t+=e.ground.escorts===0?r*10:r,t.t>26){let n=e.ground.escorts===0?t.def.speed:.7;t.hold-=n*r,aD(t,0,-n,r)}else aD(t,0,0,r);return!0}function gD(e,t,n){if(t.def.mind===`volley`){if(t.x+=rD(e.leaderX-t.x,-1,1)*.35*n,t.cd>0||e.allies.length===0)return;t.cd=t.def.cd+e.rng.next()*.2,t.atkAt=e.time;let r=e.allies[e.rng.int(e.allies.length)],i=1.3,a=e.zone(`volley`,rD(e.leaderX+r.sx*.9,-4.6,4.6),r.sy+e.scrollV*i,i,{r:t.def.blast,dmg:t.def.dmg,cause:t.type,fx:t.x,fy:t.y});e.cue(`loose`,t.x,t.y,i,`volley`,a)}else if(t.def.mind===`shell`){if(t.cd>0)return;t.cd=t.def.cd,t.atkAt=e.time;let n=2.1,r=e.zone(`slag`,rD(e.leaderX+(e.rng.next()-.5)*1.2,-4,4),-Math.min(2,e.rows*.35)+e.scrollV*n,n,{r:t.def.blast,dmg:t.def.dmg,cause:t.type,linger:2,dps:9,fx:t.x,fy:t.y});e.cue(`loose`,t.x,t.y,n,`mortar`,r)}else if(t.def.mind===`chant`){if(t.cd>0)return;t.cd=t.def.cd;let n=null,r=.97;for(let i of e.foes){if(i===t||i.dead)continue;let e=i.hp/i.maxHp;e<r&&Math.hypot(i.x-t.x,i.y-t.y)<6.5&&(r=e,n=i)}if(!n)return;n.hp=Math.min(n.maxHp,n.hp+t.def.dmg),t.atkAt=e.time,e.cue(`heal`,n.x,n.y,1,`chanter`,n,[t.x,t.y,n.x,n.y])}else if(!(t.cd>0||t.calls>=5)){t.cd=t.def.cd,t.calls++,t.atkAt=e.time;for(let n=0;n<t.def.dmg;n++)e.zone(`raise`,rD(t.x+(n-1.5)*.9,-4.2,4.2),t.y-2-n%2*.7,1.3,{r:.45,cause:`rustling`,ground:!1});e.cue(`raise`,t.x,t.y,t.def.dmg,`caller`,t)}}var _D=14,vD=7,yD=9,bD=.6,xD=.3,SD=-6,CD=(e,t,n)=>e<t?t:e>n?n:e,wD=e=>.5+e,TD=class{backline=[];escorts=0;awake=0;#e=[];#t=new Int32Array(756);#n=new Int32Array(512);#r=[];#i=new Float32Array(40);#a=Array.from({length:40},()=>null);#o=Array.from({length:40},()=>null);#s={y:0,foe:null,obj:null};survey(e,t,n){let r=e.length;this.#e=e,this.#n.length<r&&(this.#n=new Int32Array(r*2)),this.#t.fill(-1),this.#r.length=0,this.backline.length=0,this.#i.fill(1e9),this.#a.fill(null),this.#o.fill(null),this.escorts=0,this.awake=0;for(let t=0;t<r;t++){let n=e[t],r=CD(Math.floor(n.y)+yD,0,53)*_D+CD(Math.floor(n.x)+vD,0,13);this.#n[t]=this.#t[r],this.#t[r]=t,n.def.r>bD&&this.#r.push(n),n.asleep||this.awake++,n.def.hold?n.def.boss||this.backline.push(n):n.asleep||this.escorts++,this.#c(n.x,n.y-n.def.r,n.def.r,n,null)}for(let e of t)e.y>-.2&&n(e)&&this.#c(e.x,e.y-e.d,e.w,null,e)}#c(e,t,n,r,i){let a=Math.max(0,Math.ceil((e-n-SD)/xD-.5)),o=Math.min(39,Math.floor((e+n-SD)/xD-.5));for(let e=a;e<=o;e++)t>=this.#i[e]||(this.#i[e]=t,this.#a[e]=r,this.#o[e]=i)}ahead(e,t,n,r){let i=Math.max(0,Math.floor((e-n-SD)/xD)),a=Math.min(39,Math.floor((e+n-SD)/xD)),o=-1,s=r;for(let e=i;e<=a;e++){let n=this.#i[e];n<=t||n>s||(s=n,o=e)}if(o<0)return null;let c=this.#s;return c.foe=this.#a[o],c.obj=this.#o[o],c.y=(c.foe??c.obj).y,c}foeIn(e,t,n,r){let i=null;for(let a of e)a.dead||a.y>r||Math.abs(a.x-t)>n+a.def.r||(!i||a.y<i.y)&&(i=a);return i}onPath(e,t,n,r,i,a,o){let s=null,c=1e9,l=l=>{let{r:u}=l.def;l.dead||l.id===i||l.id===a||l.id===o||Math.abs(l.x-e)<u+r&&l.y-u<=n&&l.y+u>=t&&l.y-u<c&&(c=l.y-u,s=l)},u=Math.floor(e)+vD,d=CD(Math.floor(t-.6)+yD,0,53),f=CD(Math.floor(n+.6)+yD,0,53);for(let e=d;e<=f;e++)for(let t=Math.max(0,u-1);t<=Math.min(13,u+1);t++)for(let n=this.#t[e*_D+t];n>=0;n=this.#n[n]){let e=this.#e[n];e.def.r<=bD&&l(e)}for(let e of this.#r)l(e);return s}nearestFoe(e,t,n,r=0,i=0,a=0,o=0){let s=null,c=n;return this.foesWithin(e,t,n,n=>{if(n.id===r||n.id===i||n.id===a||n.id===o)return;let l=Math.hypot(n.x-e,n.y-t)-n.def.r;l<c&&(c=l,s=n)}),s}foesWithin(e,t,n,r){let i=CD(Math.floor(e-n-bD)+vD,0,13),a=CD(Math.floor(e+n+bD)+vD,0,13),o=CD(Math.floor(t-n-bD)+yD,0,53),s=CD(Math.floor(t+n+bD)+yD,0,53);for(let c=o;c<=s;c++)for(let o=i;o<=a;o++)for(let i=this.#t[c*_D+o];i>=0;i=this.#n[i]){let a=this.#e[i];!a.dead&&a.def.r<=bD&&Math.hypot(a.x-e,a.y-t)<n+a.def.r&&r(a)}for(let i of this.#r)!i.dead&&Math.hypot(i.x-e,i.y-t)<n+i.def.r&&r(i)}jostle(e){let n=this.#e,r=Math.min(n.length,this.#n.length);for(let i=0;i<r;i++){let r=n[i];if(r.dead||r.asleep)continue;let{r:a}=r.def,o=a>bD;!o&&!((i^e)&1)&&this.#l(r,i);for(let e of this.#r){if(e===r||e.dead)continue;let t=a+e.def.r,n=r.x-e.x,i=r.y-e.y,s=Math.hypot(n,i)||.01;if(s>=t)continue;let c=(t-s)/s*(o?.25:.5);r.x+=n*c+(Math.abs(n)<.05?.03:0),r.y+=i*c}r.x=CD(r.x,-t-.9,t+.9),r.y=Math.max(r.y,wD(a))}}#l(e,t){let n=CD(Math.floor(e.x)+vD,1,12),r=CD(Math.floor(e.y)+yD,1,52);for(let i=r-1;i<=r+1;i++)for(let r=n-1;r<=n+1;r++)for(let n=this.#t[i*_D+r];n>=0;n=this.#n[n]){if(n===t)continue;let r=this.#e[n];if(r.dead||r.def.r>bD)continue;let i=(e.def.r+r.def.r)*.92,a=e.x-r.x,o=e.y-r.y,s=a*a+o*o;if(s>=i*i)continue;let c=Math.sqrt(s)||.01,l=(i-c)/c*.32,u=s===0?(e.id%3-1)*.02:0;e.x+=a*l+u,e.y+=o*l,r.x-=a*l+u,r.y-=o*l}}},ED=t-.5,eO=t-.2,tO=.52,nO=6,rO=(e,t,n)=>e<t?t:e>n?n:e,iO=class r{setup;mods;marchSpeed;flags;rng;time=0;tick=0;clock=0;scroll=0;scrollV;standing=!1;wantStand=!1;outcome=null;watch=0;foeHp=1;bossHp=1;leaderX=0;leaderV=0;targetX=0;laneL=-eO;laneR=eO;halfW=0;rows=1;dirty=!0;allies=[];strength=0;roll=uT();foes=[];objs=[];shots=[];zones=[];booms=[];ammo=null;ammoLevel=0;twin=0;edge=0;haste=0;aegis=0;ward=0;wardMax=0;battery=0;batteryT=0;beat=0;beatT=n;ballistaAt=-9;lastStand=0;lastStandUsed=!1;ground=new TD;events;cursor=0;waiting=!1;pending=0;path=``;nextId=1;cues=[];cueN=0;quiet=!1;tally={kills:0,recruited:0,lost:0,peak:0,opened:0,missed:0,abandoned:0,badGates:0,goodGates:0,boons:[],fallen:[],line:[],pace:30,foesTotal:0};#e=!1;constructor(e){this.setup=e,this.mods={...h,...e.mods},this.marchSpeed=e.march??2,this.scrollV=this.marchSpeed,this.flags=e.flags??new Set,this.rng=new E(e.seed??1),this.events=e.events.filter(e=>this.#t(e)),this.pending=Tt(this.events,this.flags),this.tally.foesTotal=this.pending;for(let t of[e.start,e.detachment??{}])for(let[e,n]of Object.entries(t)){this.roll[e]+=n,this.strength+=n;for(let t=0;t<Math.min(n,20);t++)this.#o(e,0,0,Math.floor(n/20)+ +(t<n%20)||1).joining=!1}pT(this);for(let e of this.allies)e.x=e.px=e.sx,e.y=e.py=e.sy;this.tally.peak=this.strength,this.battery=e.shells??0}#t(e){return!(e.flag&&!this.flags.has(e.flag)||e.unless&&this.flags.has(e.unless))}extend(e){let t=Math.max(this.clock,this.events.at(-1)?.t??0),n=e.filter(e=>this.#t(e)).map(e=>({...e,t:e.t+t}));this.events=[...this.events.slice(this.cursor),...n],this.cursor=0;let r=Tt(n,this.flags);this.pending+=r,this.tally.foesTotal+=r}get remaining(){let e=this.foes.length+this.pending;for(let t of this.zones)t.look===`raise`&&e++;return e}cue(e,t,n,r=0,i=``,a=null,o=null){if(this.quiet)return;let s=this.cues[this.cueN];s||this.cues.push(s=new sT),this.cueN++,s.k=e,s.x=t,s.y=n,s.n=r,s.s=i,s.o=a,s.pts=o}step(){if(this.outcome)return;let t=e;this.time+=t,this.tick++;for(let e of this.allies)e.px=e.x,e.py=e.y;for(let e of this.foes)e.px=e.x,e.py=e.y;for(this.#n(t),this.#a(t),this.dirty&&pT(this),xT(this,t),this.ground.survey(this.foes,this.objs,vT),this.#c(t),this.beatT-=t*sE(this);this.beatT<=0;this.beatT+=n)this.beat++,cE(this);xE(this,t);let r=this.foes;for(let e=0,n=r.length;e<n;e++){let n=r[e];n.dead||iD(this,n,t)}this.ground.jostle(this.tick),this.#f(t),this.#u(t),this.#p(t),this.#h(),this.#_()}#n(e){this.wantStand&&!this.standing&&!this.objs.some(e=>yT(this,e))&&(this.standing=!0,this.wantStand=!1,this.cue(`stand`,0,0));let t=this.standing?0:this.marchSpeed;if(this.scrollV+=rO(t-this.scrollV,-2.2*e,2.2*e),this.scroll+=this.scrollV*e,this.cursor>=this.events.length)return;if(this.waiting){if(this.foes.length>0||this.zones.some(e=>e.look===`raise`))return;this.waiting=!1}this.clock+=e;let n=this.events[this.cursor];for(this.foes.length===0&&n.t-this.clock>.8&&!this.objs.some(e=>e.y>0&&e.kind!==`spikes`)&&(this.clock=n.t-.8);this.cursor<this.events.length&&!this.waiting;){let e=this.events[this.cursor];if(e.t>this.clock)break;this.cursor++,this.#r(e)}}#r(e){if(!_T(this,e))switch(e.k){case`wave`:this.pending-=e.n,this.#i(e),e.horn&&this.cue(`horn`,e.x,e.y??39,e.n,e.type);break;case`stand`:this.wantStand=!0;break;case`march`:this.standing=!1,this.wantStand=!1,this.cue(`march`,0,0);break;case`clear`:this.waiting=!0;break;case`say`:this.cue(`say`,0,0,0,e.text);break;case`guns`:this.battery+=e.shells,this.cue(`boon`,0,-3,e.shells,`battery`);break;case`watch`:this.watch=e.n,this.foeHp=e.foeHp,this.bossHp=e.bossHp,this.cue(`watch`,0,0,e.n)}}cocoon(e,t,n,r,i,a){let o=gT(this,`cocoon`,e,t);return o.hp=o.maxHp=n,o.w=.6,o.d=.5,o.mimic={type:r,n:i},o.hatch=a,o}#i(e){let n=e.gap??(e.type===`door`?1.02:e.type===`ironclad`?.82:.66),r=(e.y??39)+(e.back??0),i=e.form===`line`?e.n:e.form===`file`?e.cols??1:e.form===`edges`?2:e.cols??Math.max(1,Math.round(Math.sqrt(e.n*1.7))),a=Math.max(n,e.secs?e.secs*l[e.type].speed/Math.ceil(e.n/i):0);for(let o=0;o<e.n;o++){let s=e.x,c=r;if(e.form===`mob`){let t=this.rng.next()*Math.PI*2,n=Math.sqrt(this.rng.next())*Math.sqrt(e.n)*.46;s+=Math.cos(t)*n,c+=Math.sin(t)*n*1.3+Math.sqrt(e.n)*.4}else if(e.form===`wedge`){let e=0,t=o;for(;t>e;)t-=++e;s+=(t-e/2)*n,c+=e*n}else if(e.form===`edges`)s=(o%2?1:-1)*4.1,c+=Math.floor(o/2)*Math.max(a,n*1.5);else{let t=Math.floor(o/i),r=Math.min(i,e.n-t*i);s+=(o%i-(r-1)/2)*n,c+=t*a+(a>n?(this.rng.next()-.5)*a*.7:0)}let l=this.spawnFoe(e.type,rO(s,-t+.1,t-.1),c);l.asleep=e.asleep??!1,l.def.mind===`volley`&&(l.cd=.6+this.rng.next()*.2)}}spawnFoe(e,t,n){let r=new rT,i=l[e];return r.id=this.nextId++,r.type=e,r.def=i,r.x=r.px=r.lane=t,r.y=r.py=Math.max(n,wD(i.r)),r.hp=r.maxHp=i.hp*(i.boss?this.bossHp:this.foeHp),r.door=i.door??0,r.cd=i.cd*(.3+.5*this.rng.next()),r.hold=i.hold?i.hold+(this.rng.next()-.5)*1.6:0,r.born=this.time,i.boss&&(r.hold=i.hold??8,r.boss={phase:0,act:`enter`,t:0,n:0,a:0,b:0},this.cue(`boss`,t,n,0,e,r)),this.foes.push(r),r}get pace(){return(10.5-1.5*this.allies.length/20)*this.mods.speed}#a(e){let t=this.pace,n=rO(this.targetX,-ED,ED)-this.leaderX,r=Math.abs(n),i=Math.sign(n)*Math.min(t,r*16,Math.sqrt(150*r));this.leaderV+=rO(i-this.leaderV,-95*e,95*e);let a=this.leaderX;this.leaderX=rO(a+this.leaderV*e,-ED,ED);for(let e of this.objs){if(e.look!==`stones`||e.y-e.d>.8||e.y+e.d<-1)continue;let t=e.w+.55;Math.abs(this.leaderX-e.x)>=t||(this.leaderX=e.x+(a>=e.x?t:-t),this.leaderV=0)}}takeFork(e){let t=e.fork,n=this.leaderX<0,r=n?t.left:t.right,i=r.events.filter(e=>this.#t(e)).map(e=>({...e,t:e.t+this.clock})),a=Tt(i,this.flags);this.pending+=a,this.tally.foesTotal+=a;let o=this.events.slice(this.cursor),s=i.length?i[i.length-1].t-this.clock:0;this.events=[...i,...o.map(e=>({...e,t:e.t+s}))].map((e,t)=>({e,i:t})).sort((e,t)=>e.e.t-t.e.t||e.i-t.i).map(({e})=>e),this.cursor=0,this.path+=n?`L`:`R`,this.cue(`fork`,n?-2:2,0,n?-1:1,r.sign,e)}#o(e,t,n,r){let i=new nT,o=a[e];return i.id=this.nextId++,i.type=e,i.def=o,i.x=i.px=t,i.y=i.py=n,i.hp=i.maxHp=o.hp*this.mods.hp,i.n=r,this.allies.push(i),i}stepUp(e){let t=this.#o(e.type,e.x,e.y,0);return t.joining=!1,t}recruit(e,t,n,r,i){let a=Math.min(t,Math.max(nO,20-this.allies.length));for(let o=0;o<a;o++){let s=this.rng.next()*Math.PI*2,c=Math.sqrt(this.rng.next())*i;this.#o(e,n+Math.cos(s)*c,r+Math.sin(s)*c,Math.floor(t/a)+ +(o<t%a))}this.roll[e]+=t,this.strength+=t,this.dirty=!0,this.tally.recruited+=t,this.tally.peak=Math.max(this.tally.peak,this.strength),this.cue(`join`,n,r,t,e)}grant(e,t,n){let r=d[e];if(this.tally.boons.push(e),r.kind===`ammo`)this.ammo===e?this.ammoLevel=Math.min(2,this.ammoLevel+1):(this.ammo=e,this.ammoLevel=0);else if(e===`volley`)this.twin=Math.min(2,this.twin+1);else if(e===`edge`)this.edge=Math.min(3,this.edge+1);else if(e===`haste`)this.haste=Math.min(this.haste,r.secs*.8)+r.secs*this.mods.boon;else if(e===`aegis`)this.aegis=Math.min(this.aegis,3)+r.secs*this.mods.boon;else if(e===`ward`)this.wardMax=this.ward=Math.min(this.ward+320*this.mods.boon,640);else if(e===`heal`)for(let e of this.allies)e.hp=e.maxHp,e.healAt=this.time;else e===`battery`&&(this.battery+=Math.round(m.shells*this.mods.boon));this.cue(`boon`,t,n,e===`battery`?this.battery:this.ammoLevel,e)}hurtAlly(e,t,n,r){e.dead||this.aegis>0||(r&&this.roll.shield>0&&this.#s(e)&&(t*=.5),this.wound(e,Math.max(t*.2,t-e.def.armor),n)&&(e.hitAt=this.time))}wound(e,t,n){if(e.dead||this.aegis>0)return!1;if(this.lastStand>0&&(t*=.5),t*=Math.max(1,e.n/4),this.ward>0){let e=Math.min(this.ward,t);if(this.ward-=e,t-=e,this.ward<=0&&this.cue(`wardbreak`,this.leaderX,0),t<=0)return!1}for(e.hp-=t;e.hp<=0&&!e.dead;){let t=e.hp;this.fell(e,n),e.dead||(e.hp+=t)}return!0}fell(e,t){e.dead||(e.n--,e.hp=e.n>0?e.maxHp:0,e.dead=e.n===0,e.dead&&(this.#e=!0),this.dirty=!0,this.strength--,this.roll[e.type]--,this.tally.lost++,this.tally.fallen.push({t:this.time,cause:t}),this.cue(`fall`,e.x,e.y,0,t,e))}#s(e){for(let t of this.allies)if(t.type===`shield`&&t!==e&&!t.dead&&!t.joining&&Math.abs(t.x-e.x)<1&&t.y>e.y-.2&&t.y-e.y<3.8)return!0;return!1}#c(e){let{allies:t,leaderX:n}=this,r=t.length,i=this.pace*1.25+1.5;this.#l();let a=Math.min(1,(this.laneR-n)/Math.max(.01,this.halfW)),o=Math.min(1,(n-this.laneL)/Math.max(.01,this.halfW)),s=0;for(let e of this.objs)bT(e)&&e.y<2&&e.y>-8&&s++;for(let c=0;c<r;c++){let r=t[c];if(r.dead)continue;if(this.mods.regen>0&&r.hp<r.maxHp&&(r.hp=Math.min(r.maxHp,r.hp+this.mods.regen*e)),r.stun>0){r.stun-=e,r.x=rO(r.x+r.kx*e,-eO,eO),r.y+=r.ky*e,r.kx*=1-4*e,r.ky*=1-4*e;continue}let l=r.placed?n+r.sx*(r.sx>0?a:o):n,u=r.placed?r.sy:(1-this.rows)*.5*lT;if(s>0){for(let e of this.objs)bT(e)&&Math.abs(u-e.y)<e.d+.45&&Math.abs(l-e.x)<e.w+.35&&(l=e.x+(l>=e.x?1:-1)*(e.w+.36));l=rO(l,-eO-.3,eO+.3)}let d=l-r.x,f=u-r.y,p=Math.hypot(d,f);if(r.joining){let t=Math.min(10.5,7+p*3);p<.25&&(r.joining=!1,this.dirty||=!r.placed);let n=p>.001?Math.min(1,t*e/p):0;r.vx=d*n/e,r.vy=f*n/e,r.x+=d*n,r.y+=f*n;continue}let m=d*Math.max(7,15-r.row*.8),h=f*7,g=Math.hypot(m,h);g>i&&(m*=i/g,h*=i/g),r.vx=m,r.vy=h,r.x+=m*e,r.y+=h*e}}#l(){let e=this.leaderX,t=-this.rows*lT-.4,n=-eO,r=eO;for(let i of this.objs)i.dead||i.kind!==`spikes`||i.y-i.d>2.6||i.y+i.d<t||(i.x-i.w>=e?r=Math.min(r,i.x-i.w-.22):i.x+i.w<=e&&(n=Math.max(n,i.x+i.w+.22)));for(let i of this.zones){if(i.dead||i.hits!==`allies`||i.look===`raise`||!i.struck&&i.delay-i.t>1.2)continue;let a=i.shape===`circle`?i.r:i.w,o=i.shape===`circle`?i.r:i.d;i.y-o>.4||i.y+o<t||(i.x-a>=e?r=Math.min(r,i.x-a-.16):i.x+a<=e&&(n=Math.max(n,i.x+a+.16)))}let i=this.halfW*tO;this.laneR=Math.min(eO,Math.max(r,e+i)),this.laneL=Math.max(-eO,Math.min(n,e-i))}scorch(e,t){e.dead||(e.hp-=e.openT>0?t*1.6:t,e.hp<=0&&this.killFoe(e))}killFoe(e){if(!e.dead&&(e.dead=!0,e.hp=0,this.tally.kills++,this.cue(`kill`,e.x,e.y,0,e.type,e),e.type===`keg`&&this.boom(e.x,e.y,e.def.blast,s.back,e.def.dmg,`kegback`,.06),e.def.boss)){this.cue(`bossdown`,e.x,e.y,0,e.type,e);for(let e of this.zones)e.hits===`allies`&&e.look!==`raise`&&(e.dead=!0)}}wake(e){if(e.asleep){e.asleep=!1,this.cue(`wake`,e.x,e.y,0,e.type);for(let t of this.foes)t.asleep&&Math.hypot(t.x-e.x,t.y-e.y)<2.6&&this.wake(t)}}boom(e,t,n,r,i,a,o){this.booms.push({x:e,y:t,r:n,foe:r,ally:i,t:o,cause:a})}#u(e){for(let t=0;t<this.booms.length;t++){let n=this.booms[t];if(!(n.t<0)&&(n.t-=e,!(n.t>0))){n.t=-1,this.cue(`boom`,n.x,n.y,n.r,`keg`),this.ground.foesWithin(n.x,n.y,n.r,e=>{if(tD(this,e,n.foe,.6,n.foe*2,!1,n.x),!e.dead&&!e.def.boss){let t=Math.max(.3,Math.hypot(e.x-n.x,e.y-n.y));e.kx+=(e.x-n.x)/t*6,e.ky+=(e.y-n.y)/t*6}});for(let e of this.allies)!e.joining&&Math.hypot(e.x-n.x,e.y-n.y)<n.r+.2&&this.hurtAlly(e,n.ally,n.cause,!1);for(let e of this.objs)!e.dead&&e.kind!==`gate`&&vT(e)&&Math.hypot(e.x-n.x,e.y-n.y)<n.r+e.w*.7&&(e.kind===`keg`?(e.dead=!0,this.cue(`open`,e.x,e.y,0,`keg`,e),this.boom(e.x,e.y,s.r,s.foes,s.allies,`keg`,.12)):TT(this,e,n.foe,1,`blast`,e.x,e.y))}}this.booms.length>0&&this.booms.every(e=>e.t<0)&&(this.booms.length=0)}zone(e,t,n,r,i){let a=new oT;return a.id=this.nextId++,a.look=e,a.x=a.px=t,a.y=a.py=n,a.delay=r,Object.assign(a,i),this.zones.push(a),e===`raise`&&this.tally.foesTotal++,this.cue(`warn`,t,n,r,e,a),a}#d(e,t,n,r){return e.shape===`circle`?Math.hypot(t-e.x,n-e.y)<e.r+r:Math.abs(t-e.x)<e.w+r&&Math.abs(n-e.y)<e.d+r}#f(e){let t=this.zones;for(let n=0;n<t.length;n++){let r=t[n];if(!r.dead){if(r.px=r.x,r.py=r.y,r.ground&&(r.y-=this.scrollV*e),r.t+=e,!r.struck){if(r.t<r.delay)continue;if(r.struck=!0,this.cue(`strike`,r.x,r.y,r.shape===`circle`?r.r:r.w,r.look,r),r.look===`raise`){let e=this.spawnFoe(r.cause,r.x,r.y);e.lane=r.x,r.dead=!0;continue}if(r.hits===`foes`)this.ground.foesWithin(r.x,r.y,r.r,e=>tD(this,e,r.dmg,.8,r.dmg*2,!1,r.x));else if(r.dmg>0){for(let e of this.allies)if(!(e.dead||e.joining||!this.#d(r,e.x,e.y,.1))&&(this.hurtAlly(e,r.dmg,r.cause,r.look===`volley`||r.look===`slag`),r.knock>0&&!e.dead)){let t=e.x-r.x;e.kx=(Math.abs(t)<.2?e.id%2?1:-1:Math.sign(t))*r.knock,e.ky=-r.knock*.4,e.stun=e.def.front?.35:.7}}r.linger<=0&&(r.dead=!0)}else if(r.linger-=e,r.linger<=0)r.dead=!0;else if(this.tick%15==0){if(r.hits===`foes`)this.ground.foesWithin(r.x,r.y,r.r,e=>this.scorch(e,r.dps*.25));else for(let e of this.allies)!e.dead&&!e.joining&&this.#d(r,e.x,e.y,0)&&this.wound(e,r.dps*.25,r.cause)}}}}#p(e){if(this.haste>0&&(this.haste=Math.max(0,this.haste-e)),this.aegis>0&&(this.aegis=Math.max(0,this.aegis-e)),this.lastStand>0&&(this.lastStand=Math.max(0,this.lastStand-e)),this.battery>0&&(this.batteryT-=e,this.batteryT<=0&&this.#m()),!this.lastStandUsed&&this.tally.peak>=8&&this.strength>0&&this.strength<=3&&this.foes.length>0){this.lastStandUsed=!0,this.lastStand=9;for(let e of this.allies)e.hp=Math.max(e.hp,e.maxHp*.6),e.healAt=this.time;this.cue(`laststand`,this.leaderX,0)}}#m(){let e=null,t=0;for(let n of this.foes){if(n.dead||n.asleep||n.y<3.5||n.y>32)continue;let r=0;this.ground.foesWithin(n.x,n.y,m.r*.8,e=>{r+=Math.min(e.hp,m.dmg)*(e.def.threat>3?1.5:1)}),r>t&&(t=r,e=n)}e?(this.battery--,this.batteryT=m.gap,this.zone(`battery`,e.x+e.vx*m.flight,e.y+e.vy*m.flight,m.flight,{r:m.r,dmg:m.dmg,hits:`foes`,ground:!1})):this.batteryT=.3}#h(){aO(this.foes),aO(this.shots),aO(this.objs),aO(this.zones),this.#e&&(this.#e=!1,aO(this.allies));let e=this.tally;this.tick%e.pace===0&&(e.line.push(this.strength),e.line.length<600||(e.line=e.line.filter((e,t)=>t%2==1),e.pace*=2))}#g(){let e=!1;for(let t=this.cursor;t<this.events.length;t++){let{k:n}=this.events[t];if(n===`fork`)return!0;n===`wave`&&(e=!0)}if(this.objs.some(e=>e.kind===`fork`&&e.y>0))return!0;if(this.remaining===0)return!1;if(this.standing&&!e)for(let e of this.objs)e.ambush&&tE(this,e);return!0}#_(){if(this.strength===0)this.outcome=`defeat`;else if(this.foes.length===0&&this.booms.length===0&&!this.#g())this.outcome=`victory`;else return;this.tally.line.push(this.strength),this.#v(),this.cue(`end`,this.leaderX,0,0,this.outcome)}#v(){for(let e of this.shots)this.cue(`spare`,e.x,e.y,0,this.outcome);for(let e of this.zones)e.dead=!0,e.look===`raise`&&this.pending++;for(let e of this.objs)e.kind===`box`&&!e.dead&&e.y<=-1.2&&ST(this,e);this.shots.length=this.zones.length=0,this.scrollV=0;for(let e of[...this.allies,...this.foes,...this.objs])e.px=e.x,e.py=e.y,e.vx=e.vy=0}clone(){let e=new r({start:{},events:[],march:this.marchSpeed});Object.assign(e,{outcome:this.outcome,watch:this.watch,foeHp:this.foeHp,bossHp:this.bossHp,setup:this.setup,mods:this.mods,flags:this.flags,rng:new E(this.rng.s),time:this.time,tick:this.tick,clock:this.clock,scroll:this.scroll,scrollV:this.scrollV,standing:this.standing,wantStand:this.wantStand,leaderX:this.leaderX,leaderV:this.leaderV,targetX:this.targetX,halfW:this.halfW,rows:this.rows,dirty:this.dirty,ammo:this.ammo,ammoLevel:this.ammoLevel,twin:this.twin,edge:this.edge,haste:this.haste,aegis:this.aegis,ward:this.ward,wardMax:this.wardMax,battery:this.battery,batteryT:this.batteryT,beat:this.beat,beatT:this.beatT,strength:this.strength,roll:{...this.roll},lastStand:this.lastStand,lastStandUsed:this.lastStandUsed,events:this.events,cursor:this.cursor,waiting:this.waiting,pending:this.pending,path:this.path,nextId:this.nextId,quiet:!0}),e.allies=this.allies.map(e=>Object.assign(new nT,e));let t=new Map(this.allies.map((t,n)=>[t,e.allies[n]]));return e.foes=this.foes.map(e=>Object.assign(new rT,e,{target:(e.target&&t.get(e.target))??null,boss:e.boss?{...e.boss}:null})),e.objs=this.objs.map(e=>Object.assign(new iT,e,{units:e.units?{...e.units}:null})),e.shots=this.shots.map(e=>Object.assign(new aT,e)),e.zones=this.zones.map(e=>Object.assign(new oT,e)),e.booms=this.booms.map(e=>({...e})),e.tally={...this.tally,boons:[...this.tally.boons],fallen:[...this.tally.fallen],line:[...this.tally.line]},e}};function aO(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n];r.dead||(t!==n&&(e[t]=r),t++)}e.length=t}var oO=.7,sO=8,cO=class{paused=!1;#e=0;#t=1;pause(){this.paused=!0}resume(){this.paused=!1,this.#t=0,this.#e=0}pass(e,t=1){if(this.paused)return 0;this.#t=Math.min(1,this.#t+e/oO);let n=e*t*(.12+.88*this.#t);return this.#e+=n,n}steps(){let t=Math.floor(this.#e/e+1e-6);return t>sO?(this.#e=0,sO):(this.#e=Math.max(0,this.#e-t*e),t)}get alpha(){return this.paused?1:Math.min(1,this.#e/e)}},lO=1.25,uO=11,dO=new Set([`ArrowLeft`,`KeyA`]),fO=new Set([`ArrowRight`,`KeyD`]),pO=(e,t,n)=>e<t?t:e>n?n:e,mO=class{level;battle;view;hud;root;#e;#t=new AbortController;#n=new Set;#r=null;#i=new cO;#a=!1;constructor(e){this.#e=e,this.level=e.level,this.battle=new iO(e.battle),e.watch?.tend(this.battle),this.view=new Tw(e.stage,e.kit,this.battle,e.level.biome,e.level.mood,{reduced:e.reduced}),this.hud=new E9(this.battle,e.faces,e.level,e.watch,e.met,()=>this.pause());let t=Z(`div.field`);this.root=Z(`div.battle`,t,this.hud.root),this.#o(t)}#o(e){let{signal:t}=this.#t;e.addEventListener(`pointerdown`,t=>this.#s(e,t),{signal:t}),e.addEventListener(`pointermove`,e=>this.#c(e),{signal:t});let n=e=>{this.#r?.id===e.pointerId&&(this.#r=null)};e.addEventListener(`pointerup`,n,{signal:t}),e.addEventListener(`pointercancel`,n,{signal:t}),e.addEventListener(`touchstart`,e=>e.preventDefault(),{signal:t,passive:!1}),e.addEventListener(`touchmove`,e=>e.preventDefault(),{signal:t,passive:!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:t}),addEventListener(`keydown`,e=>this.#l(e,!0),{signal:t}),addEventListener(`keyup`,e=>this.#l(e,!1),{signal:t}),addEventListener(`blur`,()=>{this.#n.clear(),this.pause()},{signal:t}),addEventListener(`pagehide`,()=>this.pause(),{signal:t}),document.addEventListener(`visibilitychange`,()=>document.hidden&&this.pause(),{signal:t})}#s(e,t){this.paused||t.pointerType===`mouse`&&t.button!==0||(e.setPointerCapture(t.pointerId),this.#r={id:t.pointerId,x:t.clientX,from:this.battle.targetX,per:1/this.travel})}get travel(){let e={x:0,y:0},t={x:0,y:0};return this.view.project(-2,-1,0,e),this.view.project(2,-1,0,t),Math.max(1,t.x-e.x)/4/lO}#c(e){let t=this.#r;if(!t||t.id!==e.pointerId)return;let n=t.from+(e.clientX-t.x)*t.per,r=pO(n,-ED,ED);r!==n&&(t.x=e.clientX,t.from=r),this.battle.targetX=r}#l(e,t){if(!t)this.#n.delete(e.code);else if(!(e.defaultPrevented||this.paused||this.battle.outcome||e.metaKey||e.ctrlKey||e.altKey)){if(dO.has(e.code)||fO.has(e.code))this.#n.add(e.code);else if(e.repeat)return;else if(e.code===`Escape`||e.code===`Space`||e.code===`KeyP`)this.pause();else return;e.preventDefault()}}get paused(){return this.#i.paused}pause(){this.paused||this.battle.outcome||(this.#i.pause(),this.#r=null,this.#n.clear(),this.#e.onpause())}resume(){this.#i.resume()}frame(e){let{battle:t,view:n}=this,r=this.#i;if(r.paused){n.frame(0,1);return}if(n.freeze>0)n.freeze-=e;else{let i=r.pass(e,n.tempo);for(let e of this.#n)t.targetX=pO(t.targetX+(dO.has(e)?-1:1)*uO*i,-ED,ED);for(let e=r.steps();e>0;e--)this.#e.watch?.tend(t),t.step()}let i=this.#e.reckoning.follow(t,e);n.frame(e,r.alpha),this.hud.hear(),this.#e.ears.hear(t,e),n.spent(),this.hud.update(e),this.#a||(this.#a=!0,n.skirt=this.hud.skirt),t.outcome===`victory`&&n.celebrate(e),i&&this.#e.onend(i)}resize(){this.view.resize(),this.#a=!1}retier(){this.view.retier()}dispose(){this.#t.abort(),this.view.dispose(),this.root.remove()}};function hO(e,t){return{time:e.time,outcome:e.outcome,remaining:e.remaining,leaderX:e.leaderX,targetX:e.targetX,halfW:e.halfW,scrollV:e.scrollV,pxPerUnit:t,ammo:e.ammo,ammoLevel:e.ammoLevel,twin:e.twin,edge:e.edge,haste:e.haste,lastStand:e.lastStand,strength:e.strength,roll:{...e.roll},allies:e.allies.map(({type:e,n:t,sx:n,sy:r,hp:i,maxHp:a})=>({type:e,n:t,sx:n,sy:r,hp:i,maxHp:a})),foes:e.foes.map(({type:e,x:t,y:n,hp:r,maxHp:i,door:a,asleep:o,openT:s,cover:c})=>({type:e,x:t,y:n,hp:r,maxHp:i,door:a,asleep:o,openT:s,cover:c})),objs:e.objs.map(({kind:e,x:t,y:n,w:r,d:i,hp:a,units:o,boon:s,mimic:c,op:l,v:u,unit:d,live:f,drain:p})=>({kind:e,x:t,y:n,w:r,d:i,hp:a,units:o,boon:s,mimic:c!==null,op:l,v:u,unit:d,live:f,drain:p})),zones:e.zones.map(({look:e,shape:t,hits:n,x:r,y:i,r:a,w:o,d:s,delay:c,t:l,struck:u,dmg:d,dps:f,ground:p})=>({look:e,shape:t,hits:n,x:r,y:i,r:a,w:o,d:s,delay:c,t:l,struck:u,dmg:d,dps:f,ground:p}))}}var gO=24,_O=class{#e;#t=[];#n=[0];constructor(e){this.#e=new E(e)}tend(e){for(;this.#n.at(-1)-e.clock<gO;)e.extend(Tn(this.#n.length,this.#e,this.#t)),this.#n.push(e.events.at(-1).t)}progress(e){if(e.watch===0)return 0;let t=this.#n[e.watch-1];return(e.clock-t)/(this.#n[e.watch]-t)}};function vO(){try{return localStorage}catch{return null}}var yO={levels:gn.map(e=>e.id),charters:Object.keys(vn)},bO=200,xO=`(min-aspect-ratio: 11/10) and (min-width: 860px)`,SO=matchMedia(`(prefers-reduced-motion: reduce)`),CO=class{stage;ui;faces;kit;sound=new gt;#e=new cw(vO());#t;#n=`title`;#r=null;#i=null;#a=null;#o=[];#s=!1;#c=0;#l=Z(`div.curtain`,{"aria-hidden":`true`});#u=!1;#d=``;#f=!1;#p=0;constructor(e,t){this.ui=t,this.stage=new h7(e),this.keep(),this.stage.setQuality(this.save.settings.quality);let n=l7(this.stage);this.faces=new Map([...n].map(([e,t])=>[e,t.toDataURL()])),this.kit=new fx(n),this.#t=new t7(this.stage,this.kit),t.append(this.#l),this.sound.setVolume(this.save.settings.sound,this.save.settings.music),this.#h(),SO.addEventListener(`change`,()=>this.#h()),t.addEventListener(`click`,e=>e.target.closest(`button`)&&this.sound.play(`tap`)),this.stage.onresize=()=>{(this.#a??this.#t).resize(),this.#t.aside=this.#T},this.stage.ontier=()=>(this.#a??this.#t).retier(),this.stage.onlost=()=>this.#a?.pause();for(let e of[`pointerdown`,`wheel`])addEventListener(e,()=>clearTimeout(this.#c),{capture:!0,passive:!0});addEventListener(`keydown`,e=>this.#D(e)),addEventListener(`popstate`,()=>this.#k()),addEventListener(`hashchange`,()=>this.#F()),addEventListener(`storage`,e=>(e.key===`iron-march.save`||e.key===null)&&this.#g(e.newValue)),document.addEventListener(`visibilitychange`,()=>document.hidden||this.#g())}get save(){return this.#e.save}open(){this.#t.enter(this.#y(),`camp`),this.title(),yC(this.save)&&this.#V(),this.#F(),requestAnimationFrame(e=>{this.#p=e,this.#m(e)})}#m(e){requestAnimationFrame(e=>this.#m(e));let t=e-this.#p;this.#p=e,this.stage.watch(t);let n=Math.min(.1,t/1e3);if(this.#a)this.#a.frame(n);else{this.#t.frame(n);let e=this.#i;if(e){e.frame(n);let t=hn[e.chapter-1].biome;this.sound.hush([t]),this.sound.hum(t,.7)}}this.sound.update()}snapshot(){let e=this.#a;return{screen:this.#o.at(-1)?.panel.root.getAttribute(`aria-label`)??this.#n,level:e?.level.id??``,paused:e?.paused??!1,tier:this.stage.tier,battle:e?hO(e.battle,e.travel):null}}get reduced(){return this.save.settings.reduced??SO.matches}#h(){v7(document.documentElement,`still`,this.reduced),this.#t.still=this.reduced}keep(){let{born:e}=this.save;this.#e.keep(),this.save.born!==e&&queueMicrotask(()=>this.#_(`anew`))}#g(e){let{born:t}=this.save,n=this.#e.follow(e);this.save.born===t?n&&this.#_(`more`):this.#_(`anew`)}#_(e){this.#d!==`anew`&&(this.#d=e),this.#v()}#v(){if(!this.#d||this.#u||this.#d===`more`&&(this.#a||this.#o.length>0||this.#r?.inert))return;let e=this.#d===`anew`;this.#d=``,this.#a&&this.#C(`camp`),this.#t.hold(this.#y()),this.#n===`map`&&!e?this.#w():this.title()}settle(e){Object.assign(this.save.settings,e),e.quality&&this.stage.setQuality(e.quality),this.#h(),this.sound.setVolume(this.save.settings.sound,this.save.settings.music),this.keep()}#y(){let{save:e}=this;return{won:t=>b7(e,t),open:t=>x7(e,_n.get(t)),here:_n.has(e.last)&&b7(e,e.last)?e.last:null,done:E7(e)}}#b(e,t){for(this.#d===`more`&&(this.#d=``),clearTimeout(this.#c),this.sound.recall(),this.#n=t;this.#o.length;)this.close();this.#s=!1,this.#t.aside=0,this.#r?.remove(),this.#i=null,this.#r=e,e&&this.ui.prepend(e),this.#x()}#x(){if(this.#f)return;let e=this.#n===`title`?this.#o.length>0?`dialog`:null:`road`;e!==history.state&&(e===null?(this.#f=!0,history.back()):history.state===null?history.pushState(e,``):history.replaceState(e,``))}async#S(e){this.#u||(this.#u=!0,this.sound.recall(),v7(this.#l,`down`,!0),await new Promise(e=>setTimeout(e,bO)),e(),requestAnimationFrame(()=>requestAnimationFrame(()=>{v7(this.#l,`down`,!1),this.#u=!1,this.#v()})))}#C(e){this.#a?.dispose(),this.#a=null,this.#t.enter(this.#y(),e)}title(){let{save:e}=this,t=b7(e,gn[0].id);this.#a||this.#t.look(`camp`),this.sound.hold(1),this.sound.music(`road`,0),this.sound.hush([`hearth`]),this.sound.hum(`hearth`,1),this.#b(gC({next:t?e9(e).name:null,done:E7(e),watch:e.watch.wave,kept:this.#e.kept,onbegin:()=>this.battle(gn[0]),onmap:()=>this.map(),onwatch:()=>this.watch(),onsettings:()=>this.#A(),oncarry:()=>this.#N()}),`title`)}map(){if(this.#a&&yC(this.save))return this.#z();this.#a?this.#S(()=>{this.#C(`map`),this.#w()}):(this.#t.look(`map`),this.#w())}#w(){let e=new tC({save:this.save,country:this.#t,next:e9(this.save),onpick:e=>this.brief(e),onback:()=>this.title(),onsettings:()=>this.#A(),kept:()=>this.#e.kept,oncarry:()=>this.#N()});return this.#b(e.root,`map`),this.#i=e,this.sound.hold(1),this.sound.music(`road`,1),e}onward(){if(yC(this.save))return this.#z();let e=e9(this.save),t=!gn.some(t=>t.chapter===e.chapter&&b7(this.save,t.id));this.#S(()=>{this.#C(`map`);let n=this.#w();t&&n.announce(e),this.#c=window.setTimeout(()=>this.brief(e),t?3400:900)})}brief(e){this.#t.goTo(e.id),this.#s=!0,this.#t.aside=this.#T;let t=()=>{this.#s=!1,this.#t.aside=0,this.close()};this.show(oS({level:e,save:this.save,faces:this.faces,onchange:()=>this.keep(),onmarch:()=>{t(),this.#t.march(e.id),this.battle(e)},onclose:t}))}get#T(){return this.#s&&matchMedia(xO).matches?480:0}show(e){clearTimeout(this.#c),this.#o.push({panel:e,from:document.activeElement}),this.ui.insertBefore(e.root,this.#l),this.sound.play(`sheet`),this.#E(),this.#x()}close(){let e=this.#o.pop();e?.panel.root.remove(),this.#E(),e?.from instanceof HTMLElement&&e.from.isConnected&&e.from.focus({preventScroll:!0}),this.#x(),this.#v()}#E(){let e=this.#o.at(-1)?.panel.root;for(let t of this.ui.children)t instanceof HTMLElement&&(t.inert=e!==void 0&&t!==e);e?.querySelector(`.sheet`)?.focus({preventScroll:!0})}#D(e){if(e.repeat||this.#u||(clearTimeout(this.#c),e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)||(e.code===`Enter`||e.code===`Space`)&&document.activeElement instanceof HTMLButtonElement)return;let t=this.#o.at(-1)?.panel,n=t?.keys?.[e.code];!t&&!this.#r?.inert&&(this.#n===`map`?n=this.#O(e.code):this.#n===`title`&&(e.code===`Enter`||e.code===`Space`)&&(n=()=>this.#r?.querySelector(`button.gold`)?.click())),n&&(e.preventDefault(),n())}#O(e){let t=this.stage.height*.35;if(e===`ArrowUp`||e===`KeyW`)return()=>this.#t.fling(t*3.4);if(e===`ArrowDown`||e===`KeyS`)return()=>this.#t.fling(-t*3.4);if(e===`Enter`||e===`Space`)return()=>this.brief(e9(this.save));if(e===`Escape`)return()=>this.title()}#k(){if(!location.hash.startsWith(`#save=`)){if(this.#f)this.#f=!1;else{let e=this.#o.at(-1)?.panel;e?(e.back??e.keys?.Escape)?.():this.#n===`battle`?this.#a?.pause():this.#n===`map`?this.title():history.state===`road`&&this.map()}this.#x()}}#A(){let{save:e}=this;this.show(mC({settings:e.settings,reduced:this.reduced,begun:S7(e)>0,version:`1.1.0 (a0470bc)`,onsettings:e=>this.settle(e),onerase:()=>this.show(hC(S7(e),()=>this.#j(),()=>this.close())),oncarry:()=>{this.close(),this.#N()},onclose:()=>this.close()}))}#j(){this.#e.restart(),this.#t.hold(this.#y()),this.title()}#M(e){return`${gn.filter(t=>b7(e,t.id)).length} of ${gn.length} battles won, ${S7(e)} medals${e.watch.wave?`, ${e.watch.wave} watches held`:``}.`}#N(){let{save:e}=this,t=null;this.show(xS({code:S7(e)>0?mw(e):null,home:location.origin+location.pathname,summary:this.#M(e),onread:e=>(t=hw(e,yO))&&this.#M(t),ontake:()=>t&&this.#P(t),onclose:()=>this.close()}))}#P(e){let t=S7(this.save)===0;Object.assign(this.save,lw(this.save,e)),t&&(this.save.standard=e.standard,this.save.charter=e.charter),this.keep(),this.#a&&this.#C(`camp`),this.#t.hold(this.#y()),this.title()}#F(){if(!location.hash.startsWith(`#save=`)||this.#n===`battle`)return;let e=hw(location.hash,yO);history.replaceState(history.state,``,location.pathname+location.search),e&&this.show(wS(this.#M(e),S7(this.save)>0?this.#M(this.save):null,()=>this.#P(e),()=>this.close()))}battle(e){this.#S(()=>this.#L(e))}watch(){this.#S(()=>this.#I())}#I(){let e=this.save.tries.watch??0;this.#L(tr(e),new _O(e+1))}#L(e,t=null){this.#a?this.#a.dispose():this.#t.leave();let n=new vC(this,e),r=new mO({stage:this.stage,kit:this.kit,faces:this.faces,level:e,battle:n9(this.save,e),watch:t,reduced:this.reduced,ears:new w(this.sound,e.biome,t?null:e),met:(e,t)=>{let{seen:n}=this.save;return n.includes(e)?!0:(t&&(n.push(e),this.keep()),!1)},reckoning:n,onpause:()=>this.#R(e,t),onend:t=>this.#B(e,t)});this.#a=r,this.sound.hold(1),this.sound.hush([e.biome]),this.#b(r.root,`battle`),(document.hidden||!document.hasFocus())&&r.pause()}#R(e,t){let n=this.#a;this.sound.hush(),this.sound.hold(.45),this.show(pC({level:e,battle:n.battle,watch:t,settings:this.save.settings,onsettings:e=>this.settle(e),onresume:()=>{this.close(),this.sound.hold(1),n.resume()},onretry:()=>t?this.#I():this.#L(e),onleave:()=>t?this.#z():this.map()}))}#z(){this.#S(()=>{this.#C(`camp`),this.title(),yC(this.save)&&this.#V()})}#B(e,t){let{battle:n}=this.#a,{faces:r}=this,i=()=>t.kind===`night`?this.#I():this.#L(e),a=()=>this.map(),o=this.#e.kept||S7(this.save)===0?null:()=>this.#N();if(t.kind===`night`)return this.show(fC({...t,battle:n,faces:r,oncarry:o,onretry:i,onleave:()=>this.#z()}));if(t.kind===`defeat`)return this.show(lC({level:e,battle:n,faces:r,oncarry:o,onretry:i,onmap:a}));let{spoils:s}=t;[1,2,4].forEach((e,t)=>s.fresh&e&&this.sound.play(`stamp`,{after:.4+t*.24,rate:1+t*.13})),(s.charter||s.standards.length)&&this.sound.play(`boon`,{after:1.2,gain:.8}),this.show(cC({...t,level:e,battle:n,faces:r,oncarry:o,onnext:()=>this.onward(),onretry:i,onmap:a}))}#V(){let e=this.#r;e.inert=!0,setTimeout(()=>{this.#r===e&&this.show(TS({faces:this.faces,ending:bC(this),onwatch:()=>{this.close(),this.watch()},onclose:()=>this.close()}))},2600)}},wO=document.getElementById(`boot`);(async function(){await Promise.race([Promise.all([`900 60px "Alegreya Sans"`,`500 17px "Alegreya Sans"`,`700 20px "Alegreya Sans SC"`,`700 40px "Grenze Gotisch"`].map(e=>document.fonts.load(e))),new Promise(e=>setTimeout(e,4e3))]);let e=new CO(document.getElementById(`stage`),document.getElementById(`ui`));e.open(),wO.remove(),Object.assign(window,{__IRON_MARCH__:{version:`1.1.0`,commit:`a0470bc7faf7158cb2f90593104bd3779bf68ac8`,snapshot:()=>e.snapshot()}})})().catch(e=>{console.error(e),function(e){wO.replaceChildren(Object.assign(document.createElement(`span`),{textContent:e}))}(document.createElement(`canvas`).getContext(`webgl2`)===null?`This game draws with WebGL 2, and this browser has it switched off.`:`Something broke while loading. Reload to try again.`)});