// ===== v25: weapon damage shown as numbers + 5-pip bar =====
function wpnPips(i){const hits=+((i.tag||'').match(/×(\d+)/)||[0,1])[1];const tot=i.dmg*hits*(i.acc||100)/100;const n=Math.max(1,Math.min(5,Math.round(tot/2.2)));return '■'.repeat(n)+'□'.repeat(5-n);}
function wpnFix(){for(const k in ITEMS){const i=ITEMS[k];if(i.slot==='weapon'&&i.dmg&&i.tag)i.tag=i.tag.replace(/^(Light|Medium|Heavy) Physical/,`${i.dmg} dmg`);}}
wpnFix();
const _itemDesc25=itemDesc;itemDesc=function(id){const i=ITEMS[id];if(i&&i.slot==='weapon'&&i.dmg){wpnFix();return _itemDesc25(id);}return _itemDesc25(id);};
