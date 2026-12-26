(function(){
var L="pa:ਪੰਜਾਬੀ,en:English,hi:हिन्दी,as:অসমীয়া,bn:বাংলা,brx:बड़ो,doi:डोगरी,gu:ગુજરાતી,kn:ಕನ್ನಡ,ks:کٲشُر,gom:कोंकणी,mai:मैथिली,ml:മലയാളം,mni-Mtei:ꯃꯅꯤꯄꯨꯔꯤ,mr:मराठी,ne:नेपाली,or:ଓଡ଼ିଆ,sa:संस्कृतम्,sat:ᱥᱟᱱᱛᱟᱲᱤ,sd:سنڌي,ta:தமிழ்,te:తెలుగు,ur:اردو";
var s=document.getElementById("lang");
L.split(",").forEach(function(x){var p=x.split(":");s.add(new Option(p[1],p[0]))});
s.value=new URLSearchParams(location.search).get("_x_tr_tl")||"pa";
s.onchange=function(){
 var host="bikramjeetsinghdhillon.vercel.app",path=location.pathname,v=s.value;
 location.href=v=="pa"?"https://"+host+path:"https://"+host.replace(/\./g,"-")+".translate.goog"+path+"?_x_tr_sl=pa&_x_tr_tl="+v+"&_x_tr_hl="+v;
};
})();
