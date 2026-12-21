(function(){
var L="pa:ਪੰਜਾਬੀ,en:English,hi:हिन्दी,as:অসমীয়া,bn:বাংলা,brx:बड़ो,doi:डोगरी,gu:ગુજરાતી,kn:ಕನ್ನಡ,ks:کٲشُر,gom:कोंकणी,mai:मैथिली,ml:മലയാളം,mni-Mtei:ꯃꯅꯤꯄꯨꯔꯤ,mr:मराठी,ne:नेपाली,or:ଓଡ଼ିଆ,sa:संस्कृतम्,sat:ᱥᱟᱱᱛᱟᱲᱤ,sd:سنڌي,ta:தமிழ்,te:తెలుగు,ur:اردو";
var s=document.getElementById("lang"),c="pa";
try{c=localStorage.getItem("lang")||"pa"}catch(e){}
L.split(",").forEach(function(x){var p=x.split(":");s.add(new Option(p[1],p[0]))});
s.value=c;
function cookie(v){var a=";path=/"+(v?"":";max-age=0");document.cookie="googtrans="+v+a;document.cookie="googtrans="+v+a+";domain=."+location.hostname.replace(/^www\./,"")}
s.onchange=function(){try{localStorage.setItem("lang",s.value)}catch(e){}cookie(s.value=="pa"?"":"/pa/"+s.value);location.reload()};
if(c!="pa"){cookie("/pa/"+c);window.gt=function(){new google.translate.TranslateElement({pageLanguage:"pa",autoDisplay:false},"gt")};
var j=document.createElement("script");j.src="https://translate.google.com/translate_a/element.js?cb=gt";document.body.appendChild(j)}
})();
