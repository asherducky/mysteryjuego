// ===== v45: tidier Loen on the map =====
Object.assign(REGIONS.hornacis,{x:WX(468),y:WY(642)});
{const drop=['Constant','Enmat Harbor','Stoen','Winter County','Desi County','Awwa County','Conant City'];for(let i=MAPTOWNS.length-1;i>=0;i--)if(drop.includes(MAPTOWNS[i][0]))MAPTOWNS.splice(i,1);}
