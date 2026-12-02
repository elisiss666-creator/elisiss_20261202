/* Coordinates refer to the labelled county areas on the supplied 960 × 1356 map.
   The numbered markers identify regions, not individual farms. */
const countyPoints = {
 臺中:[550,416],南投:[585,549],高雄:[469,874],彰化:[409,520],苗栗:[552,322],
 雲林:[389,608],花蓮:[743,554],屏東:[453,1061],臺南:[360,805],臺東:[636,939],
 宜蘭:[816,301],新竹:[653,248],桃園:[671,185],嘉義:[483,720]
};
// Order follows the 36 numbered fruit cards. Keep district names and overseas sources as printed.
const fruitOrigins = [
 '臺中（高山）|南投（高山）','高雄旗山|南投中寮','彰化大村|苗栗卓蘭','苗栗大湖','雲林|花蓮','屏東|臺南',
 '臺南玉井|屏東枋山','屏東|高雄','高雄燕巢|彰化社頭','屏東林邊、佳冬','彰化|南投','南投埔里|臺東',
 '臺中東勢|南投','雲林古坑|嘉義','臺南麻豆|花蓮鶴岡','屏東九如|高雄','宜蘭|花蓮','高雄|臺南',
 '高雄大樹|屏東','臺南東山|南投中寮','高雄燕巢|屏東','臺東|屏東','新竹新埔|臺中東勢','臺中和平|苗栗',
 '桃園復興|臺中和平','南投信義|臺中和平','雲林|嘉義','美國|加拿大','美國|加拿大','紐西蘭|智利',
 '花蓮|臺南','臺中|新竹','屏東|臺東','泰國|馬來西亞','泰國|馬來西亞','臺南|嘉義'
];
function renderOrigins(n){
 const places=fruitOrigins[n-1].split('|');
 const pins=document.getElementById('originPins');
 const list=document.getElementById('originList');
 pins.replaceChildren();
 list.replaceChildren();
 document.getElementById('originTitle').textContent=countyPoints[places[0].slice(0,2)]?'圖鑑產地・縣市位置':'圖鑑列出的進口來源';
 places.forEach((place,index)=>{
  const point=countyPoints[place.slice(0,2)];
  const entry=document.createElement('span');
  entry.textContent=(point?(index+1)+'　':'')+place;
  list.append(entry);
  if(!point)return;
  const pin=document.createElement('b');
  pin.textContent=index+1;
  pin.style.left=100*point[0]/960+'%';
  pin.style.top=100*point[1]/1356+'%';
  pins.append(pin);
 });
}
