// ======================= tarot cards and line icons, all SVG =======================
// one sign per pathway, drawn in a 100 x 100 box with the current colour
const GLYPH={
 fool:'<path d="M12 50Q50 16 88 50Q50 84 12 50Z"/><circle cx="50" cy="50" r="13"/><path d="M50 10V37M50 63V90M30 22L38 34M70 22L62 34M30 78L38 66M70 78L62 66"/>',
 red:'<path d="M50 10C56 30 78 40 74 64C72 80 60 88 50 88C38 88 27 79 27 64C27 52 36 48 38 36C46 42 50 28 50 10Z"/><path d="M50 52C54 62 62 64 60 74C58 81 42 81 40 73C39 65 48 62 50 52Z"/>',
 vis:'<path d="M10 54Q50 22 90 54Q50 86 10 54Z"/><circle cx="50" cy="54" r="14"/><circle cx="50" cy="54" r="5" fill="currentColor"/><path d="M50 14V28M26 20L33 33M74 20L67 33M8 34L18 43M92 34L82 43"/>',
 tyrant:'<path d="M56 8L32 48H50L42 70L70 34H52Z"/><path d="M8 78Q19 66 30 78T52 78T74 78T94 78M14 90Q25 80 36 90T58 90T80 90"/>',
 dark:'<path d="M62 14A38 38 0 1 0 86 68A31 31 0 1 1 62 14Z"/><path d="M76 24V38M69 31H83M88 46V54M84 50H92"/>',
 door:'<path d="M24 90V42Q24 12 50 12T76 42V90Z"/><path d="M34 90V46Q34 22 50 22T66 46V90M16 90H84"/><circle cx="50" cy="56" r="5"/><path d="M50 61V72"/>',
 error:'<circle cx="50" cy="50" r="38"/><path d="M50 50V22M50 50L68 62M50 12V18M50 82V88M12 50H18M82 50H88M78 14L62 34L74 38L60 56"/>',
 sun:'<circle cx="50" cy="50" r="19"/><path d="M50 6V24M50 76V94M6 50H24M76 50H94M19 19L32 32M68 68L81 81M81 19L68 32M32 68L19 81M33 10L38 24M67 10L62 24M33 90L38 76M67 90L62 76M10 33L24 38M10 67L24 62M90 33L76 38M90 67L76 62"/>',
 dem:'<ellipse cx="50" cy="38" rx="24" ry="29"/><ellipse cx="50" cy="38" rx="17" ry="22"/><path d="M50 67V92M42 92H58M42 76H58M41 34L52 22M44 46L60 27"/>',
 hermit:'<path d="M34 34H66L72 78H28ZM30 78H70V86H30ZM38 34Q38 20 50 20T62 34M50 20V10M42 10H58"/><path d="M50 44C57 54 59 58 56 65C53 70 47 70 44 65C41 58 46 55 50 44Z"/>',
 para:'<circle cx="50" cy="50" r="26"/><circle cx="50" cy="50" r="10"/><path d="M44 25L46 11H54L56 25M44 75L46 89H54L56 75M25 44L11 46V54L25 56M75 44L89 46V54L75 56M28 37L20 25L25 20L37 28M72 63L80 75L75 80L63 72M63 28L75 20L80 25L72 37M37 72L25 80L20 75L28 63"/>',
 hang:'<path d="M14 12H86M24 12V92M50 12V30M50 30V56M50 44L68 34L56 28M50 56L34 68M50 56L66 68M34 68L50 74L66 68"/><circle cx="50" cy="82" r="8"/>',
 emp:'<path d="M16 76L10 32L32 50L50 20L68 50L90 32L84 76ZM16 86H84"/><circle cx="50" cy="15" r="4"/><circle cx="9" cy="27" r="4"/><circle cx="91" cy="27" r="4"/><path d="M50 56L57 65L50 74L43 65Z"/>',
 giant:'<path d="M50 6L57 18V62H43V18ZM28 62H72V69H28ZM46 69H54V84H46Z"/><circle cx="50" cy="89" r="5"/><path d="M50 16V58M14 40Q22 22 34 16M86 40Q78 22 66 16"/>',
 death:'<path d="M20 44Q20 12 50 12T80 44Q80 58 68 64V78H32V64Q20 58 20 44Z"/><circle cx="38" cy="44" r="8"/><circle cx="62" cy="44" r="8"/><path d="M50 54L45 63H55ZM42 68V78M50 68V78M58 68V78M26 90H74"/>',
 just:'<path d="M50 10V84M34 90H66M40 84H60M18 26H82M18 26L6 56H30ZM82 26L70 56H94ZM6 56Q18 68 30 56M70 56Q82 68 94 56"/><circle cx="50" cy="14" r="5"/>',
 moon:'<circle cx="50" cy="50" r="36"/><path d="M50 14A36 36 0 0 1 50 86A46 46 0 0 0 50 14Z" fill="currentColor"/><circle cx="34" cy="40" r="5"/><circle cx="40" cy="62" r="7"/>',
 mother:'<path d="M50 90V40M50 58Q22 58 18 30Q46 30 50 58ZM50 46Q76 46 82 16Q52 18 50 46ZM26 90Q50 76 74 90"/>',
 chain:'<rect x="36" y="4" width="28" height="36" rx="14"/><rect x="36" y="60" width="28" height="36" rx="14"/><path d="M50 28V72M44 28V72M56 28V72M12 34L26 44M88 34L74 44M12 66L26 56M88 66L74 56"/>',
 abyss:'<path d="M28 40C6 34 8 14 18 6C18 22 32 24 40 32M72 40C94 34 92 14 82 6C82 22 68 24 60 32M28 40Q50 26 72 40L62 76L50 92L38 76Z"/><path d="M36 50L46 56M64 50L54 56M46 78H54"/>',
 tower:'<path d="M34 90V34H66V90ZM28 34V20H36V26H46V20H54V26H64V20H72V34ZM22 90H78"/><path d="M50 42Q56 42 56 50V56H44V50Q44 42 50 42ZM44 90V76Q44 70 50 70T56 76V90"/>',
 wheel:'<circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="28"/><circle cx="50" cy="50" r="7"/><path d="M50 10V43M50 57V90M10 50H43M57 50H90M22 22L45 45M55 55L78 78M78 22L55 45M45 55L22 78"/>'};
const glyph=(k,sz)=>`<svg class="gly" width="${sz}" height="${sz}" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${GLYPH[k]||GLYPH.moon}</svg>`;
const ROMAN=['0','I','II','III','IV','V','VI','VII','VIII','IX'];
// a card for a pathway; the numeral is the Sequence. No pathway: the back of a card
function tarot(k,o={}){const back=!k||!PATHS[k]||!GLYPH[k],c='#d8b468',fr=`<rect x="1.5" y="1.5" width="117" height="197" rx="7" fill="#131417" stroke="#8a6a3c" stroke-width="1.5"/><rect x="6" y="6" width="108" height="188" rx="4" fill="${back?'#23262d':'#1d1e24'}" stroke="${c}"/>`;
 if(back){let l='';for(let i=0;i<15;i++)l+=`M10 ${10+i*14-20}L110 ${10+i*14+80-20}M110 ${10+i*14-20}L10 ${10+i*14+80-20}`;
  return `<svg class="tarot back" viewBox="0 0 120 200" aria-hidden="true">${fr}<svg x="10" y="10" width="100" height="180" viewBox="10 10 100 180"><path d="${l}" stroke="#474c57" fill="none"/></svg><rect x="10" y="10" width="100" height="180" fill="none" stroke="#a8824a"/><circle cx="60" cy="100" r="34" fill="#1a0c12" stroke="${c}"/><g fill="none" stroke="#d8b468"><circle cx="60" cy="100" r="27" stroke-width="4" stroke-dasharray="4.24 4.24"/><circle cx="60" cy="100" r="23" fill="#24252b"/><path d="M60 80V84M60 116V120M40 100H44M76 100H80"/><path d="M60 100V86M60 100L70 106" stroke-width="2.2" stroke-linecap="round"/></g><path d="M60 54V62M60 138V146M14 100H22M98 100H106" stroke="${c}"/></svg>`;}
 let ray='';for(let i=0;i<24;i++){const a=i*Math.PI/12,r0=i%2?41:39,r1=i%2?47:53;ray+=`M${(60+Math.cos(a)*r0).toFixed(1)} ${(92+Math.sin(a)*r0).toFixed(1)}L${(60+Math.cos(a)*r1).toFixed(1)} ${(92+Math.sin(a)*r1).toFixed(1)}`;}
 const n=PATHS[k].n.toUpperCase(),fs=n.length>13?8.2:n.length>9?9.6:12;
 return `<svg class="tarot" viewBox="0 0 120 200" role="img" aria-label="${PATHS[k].n} card">${fr}<path d="M13 160V54Q13 34 34 30Q60 16 86 30Q107 34 107 54V160Z" fill="#121317" stroke="#8a6a3c"/><circle cx="60" cy="92" r="36" fill="#3a414e"/><circle cx="60" cy="92" r="36" fill="none" stroke="#b4bfd0" stroke-opacity=".5"/><path d="${ray}" stroke="${c}" stroke-opacity=".75"/><g transform="translate(33 65) scale(.54)" fill="none" stroke="#fbeecb" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" color="#fbeecb">${GLYPH[k]}</g>
 <path d="M12 12L20 12L12 20ZM108 12L100 12L108 20Z" fill="${c}"/>${o.seq!=null?`<text x="60" y="23" text-anchor="middle" font-size="13" fill="${c}">${ROMAN[o.seq]||o.seq}</text>`:`<path d="M60 11L64 17L60 23L56 17Z" fill="${c}"/>`}<path d="M12 166H108V188H12Z" fill="#e6d4aa" stroke="#8a6a3c"/><text x="60" y="${177+fs*.36}" text-anchor="middle" font-size="${fs}" letter-spacing=".6" fill="#2a2010">${n}</text></svg>`;}
// which sign belongs on an ability card: its pathway's, or a plain one for weapons and styles
let SKPATH=null;const skPathOf=id=>{if(!SKPATH){SKPATH={};for(const k of PK)for(const s of PATHS[k].sk||[])for(const x of s||[])SKPATH[x]=SKPATH[x]||k;}return SKPATH[id];};
const skGlyph=id=>glyph(skPathOf(id)||(SKILLS[id]&&SKILLS[id].art?'moon':'giant'),30);
// the top bar
const NAVMOON='<svg class="nmoon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d0a955" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10.3" stroke-width="2.4" stroke-dasharray="2.7 2.7"/><circle cx="12" cy="12" r="8.6" fill="#1b1a1e"/><path d="M12 12V6.5M12 12L15.6 14"/></svg>';
const NAVI={explore:'<circle cx="8" cy="8" r="6.5"/><path d="M10.8 5.2L9 9L5.2 10.8L7 7Z"/>',map:'<path d="M1.5 3.5L6 2L10 3.5L14.5 2V12.5L10 14L6 12.5L1.5 14ZM6 2V12.5M10 3.5V14"/>',party:'<circle cx="6" cy="5" r="2.6"/><path d="M1.5 14Q1.5 9 6 9T10.5 14M10 2.8A2.4 2.4 0 0 1 10.6 7.4M12 9.4Q14.5 10.4 14.5 14"/>',
 equip:'<path d="M2 6H14V14H2ZM5.5 6V4Q5.5 2 8 2T10.5 4V6M2 9.5H14M8 8.5V11"/>',craft:'<path d="M6 1.5H10M6.7 1.5V6L2.5 13Q2 14.5 3.5 14.5H12.5Q14 14.5 13.5 13L9.3 6V1.5M4.5 10H11.5"/>',people:'<path d="M1.5 3.5H14.5V12.5H1.5ZM1.5 3.5L8 9L14.5 3.5"/>',
 quests:'<path d="M4 2H13V11.5M4 2Q2 2 2 4T4 5M4 2V12.5Q4 14.5 6 14.5H13Q14.5 14.5 14.5 12H6Q6 14.5 4.5 14.5M6.5 5H11M6.5 8H11"/>',raid:'<path d="M2 2L11 11M14 2L5 11M9.5 12.5L12.5 9.5M3.5 9.5L6.5 12.5M12 12L14 14M4 12L2 14"/>',index:'<path d="M8 4Q5 2 1.5 3V13Q5 12 8 14Q11 12 14.5 13V3Q11 2 8 4ZM8 4V14"/>'};
const navIcon=k=>NAVI[k]?`<svg class="nico" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${NAVI[k]}</svg>`:'';
