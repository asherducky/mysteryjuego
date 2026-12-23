// ======================= CORE DATA =======================
const WEATHER={
 clear:{n:'Calm Night',d:''},
 rain:{n:'Rain',d:'Firearms −20% hit · Blades & blunt +20% dmg'},
 fog:{n:'Thick Fog',d:'All attacks −15% hit (firearms −25%) · Mind dmg +30%'},
 storm:{n:'Sea Storm',d:'Firearms −25% hit · Everyone +15% dmg'},
 crimson:{n:'Crimson Moon',d:'Enemies +25% dmg · Double money and materials'}
};
const EL={phys:'#e6e6ea',mind:'#c8a0ff',spirit:'#f0d070',heal:'#8ff0a0'};
const STATUS={
 revealed:{g:'◉',c:'#c9a24a',n:'Revealed',d:'Next moves visible. Party +15% hit on it.',u:'rounds'},
 exposed:{g:'✜',c:'#ff7050',n:'Exposed',d:'Takes +25% damage.',u:'rounds'},
 trap:{g:'⚠',c:'#d8b070',n:'Trapped',d:'Its next attack triggers the trap and is cancelled.',u:'damage'},
 sense:{g:'◇',c:'#f0d070',n:'Evasion',d:'Dodges the next attack.'},
 guard:{g:'⛨',c:'#8ab8e8',n:'Guarding',d:'Next physical hit −50%.'},
 ward:{g:'◈',c:'#c4ecff',n:'Ward',d:'Absorbs damage before HP.',u:'damage left'},
 panic:{g:'✺',c:'#c8a0ff',n:'Dazed',d:'Loses its turns (asleep, bound, charmed...).',u:'rounds'},
 blind:{g:'◌',c:'#9ab8d8',n:'Blinded',d:'−20% hit.',u:'rounds'},
 taunt:{g:'⚑',c:'#ff9a3c',n:'Provoking',d:'Enemies must attack this unit.',u:'rounds'},
 rage:{g:'▲',c:'#ff5040',n:'Rage',d:'+30% damage dealt.',u:'rounds'},
 enraged:{g:'☠',c:'#ff3040',n:'Lost Control',d:'+30% damage, new attacks.'}
};
const STATS={phy:'Physical',end:'Endurance',mnd:'Mind',spi:'Spirit',spd:'Speed'};
const STATD={phy:'Physical damage, up close or with a gun',end:'HP and physical defence',mnd:'Mind bar and mental defence',spi:'Spirit and Mind damage, and how much Spirit you hold',spd:'Hit chance, dodging and turn order'};
const HUMAN={phy:5,end:5,mnd:5,spi:0,spd:5};
