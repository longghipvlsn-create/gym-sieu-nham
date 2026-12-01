{
const P=(t,a)=>a.map(r=>({t,r}));
const F={
 row1:['Kéo bên nào thì chân bên đó duỗi thẳng chống vào chỗ để chân, chân kia gập gối, gót ngang thân người.','Kéo bên nào thì nghiêng người sang bên đó khoảng 10° ngay từ đầu.','Nắm suicide grip, không khoá ngón cái.','Lúc kéo về xoay dần cổ tay cho lòng bàn tay ngửa lên.'],
 legs:['Giữ form suốt bài: hông hơi cuộn về trước, chân giữ hình chữ L.','Di chuyển cả cụm hông và chân theo vòng cung đến thanh ngang đã đánh dấu rồi cuộn lại.'],
 incl:['Giảm ROM đẩy lên 1 nấc.','Giữ góc tay như vạch xanh trong ảnh.','Gót chân đẩy lùi về sau cho người chắc nhất.'],
 lat:['Đứng dịch gót về sau, người nghiêng chéo 20–25° thay vì 10–15°.','ROM lên 8/10 (ngang ngực là 10/10). Vai khoẻ và linh hoạt hơn thì tăng dần.','Mục tiêu là VAI, không để cầu vai gánh.']};
const EX={
'BABE 1':[
 {n:'Barbell Bench Press',vn:'Nằm đẩy ngực thanh đòn',k:'bar',plan:'3 set Pre × 10/10/8 · 3 set Hardcore × 5',sets:P('Pre',[10,10,8]).concat(P('Hardcore',[5,5,5])),img:['2'],fix:['Đẩy lên 9/10 ROM thay vì 10/10, để áp lực dồn lên ngực nhiều hơn.','Dịch gót chân về sau một chút: chân miết chặt sàn, người như cái lẫy, chắc và ổn định để đẩy.']},
 {n:'Incline Dumbbell Bench Press',vn:'Đẩy tạ đơn ghế dốc (kg mỗi tay)',k:'db',plan:'3 set Hardcore × 5/5/5',sets:P('Hardcore',[5,5,5]),img:['3'],fix:['Giảm ROM đẩy lên 1 nấc.','Giữ góc tay như vạch xanh trong ảnh.','Gót chân đẩy lùi về sau cho người chắc nhất.']},
 {n:'Machine Fly / Cable Crossover',vn:'Máy ép ngực',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['4'],fix:['Nắm kiểu suicide grip, không khoá ngón cái.','Lúc ra tạ vai còn bị rướn: hạ ghế 1 nấc, hoặc để chốt tay cầm ở nấc 2. Để nấc 3–5 là sai, lực dồn vào cầu vai và tay sau.']},
 {n:'Seated Barbell Shoulder Press',vn:'Ngồi đẩy vai thanh đòn',k:'bar',plan:'3 set Hardcore × 5',sets:P('Hardcore',[5,5,5]),img:[],fix:[]},
 {n:'Lateral Raise',vn:'Máy đỏ tập vai giữa',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['6'],fix:['Đứng dịch gót về sau, người nghiêng chéo 20–25° thay vì 10–15°.','ROM lên 8/10 (ngang ngực là 10/10). Vai khoẻ và linh hoạt hơn thì tăng dần.','Mục tiêu là VAI, không để cầu vai gánh.']},
 {n:'Rear Delt Machine Fly',vn:'Vai sau trên máy (ngồi ôm máy, đưa tay ra sau)',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['7','35'],fix:['Buổi ngực–vai: chỉ đưa đến điểm vai sau co tối đa (ảnh có dấu ✓). Ra sau nữa là sai, lực dồn vào cầu vai và tay sau.','Kéo sâu như cũ chỉ đúng ở buổi lưng.']},
 {n:'Straight Bar Tricep Extension',vn:'Tay sau dây cáp, thanh thẳng',k:'mc',plan:'5 set Pyramid × 10 (tăng dần tạ)',sets:P('Pyramid',[10,10,10,10,10]),img:[],fix:[]},
 {n:'Machine Crunch',vn:'Gập bụng ngồi trên máy',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:[],fix:[]}
],
'BABE 2':[
 {n:'Machine Lat Pull Down',vn:'Kéo xô máy tay cầm độc lập (máy trong ảnh anh tập)',k:'mc',plan:'3 set Pre × 10/10/8 · 5 set Hardcore × 5',sets:P('Pre',[10,10,8]).concat(P('Hardcore',[5,5,5,5,5])),img:['lpd','8'],fix:[]},
 {n:'Machine Seated Row (từng tay)',vn:'Ngồi chèo máy tì ngực, kéo từng tay (máy Hoist lắp đĩa)',k:'bar',plan:'3 set Pre × 10/10/8 · 3 set Hardcore × 5',sets:P('Pre',[10,10,8]).concat(P('Hardcore',[5,5,5])),img:['mrow'],fix:['Nắm suicide grip, không khoá ngón cái.']},
 {n:'Rear Delt Machine Fly',vn:'Vai sau trên máy (ngồi ôm máy, đưa tay ra sau)',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['7','35'],fix:['Buổi lưng được kéo sâu ra sau, khác với buổi ngực–vai.']},
 {n:'Seated Cable (Dumbbell) Curl',vn:'Cuốn tay trước ngồi',k:'mc',plan:'3 set Pre × 10/10/8 · 3 set Hardcore × 5',sets:P('Pre',[10,10,8]).concat(P('Hardcore',[5,5,5])),img:['9'],fix:[]},
 {n:'Hammer Dumbbell Curl',vn:'Cuốn búa tạ đơn (kg mỗi tay)',k:'db',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['10','41'],fix:[]},
 {n:'Machine Crunch',vn:'Gập bụng ngồi trên máy',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:[],fix:[]},
 {n:'Standing Oblique Crunches',vn:'Nghiêng liên sườn với tạ đơn',k:'db',plan:'3 set Pre × 10',sets:P('Pre',[10,10,10]),img:['43'],fix:[]}
],
'BABE 3':[
 {n:'Sumo Leg Press',vn:'Đạp đùi chân rộng: mở chân tối đa, bàn chân 45°, gối thẳng mũi chân',k:'mc',plan:'5 set Pre × 10/10/10/10/8',sets:P('Pre',[10,10,10,10,8]),img:['11'],fix:[]},
 {n:'Leg Press',vn:'Đạp đùi: chân rộng hơn vai, bàn chân 15°, gối thẳng mũi chân',k:'mc',plan:'5 set Pre × 10/10/10/10/8',sets:P('Pre',[10,10,10,10,8]),img:['11'],fix:[]},
 {n:'Lying Leg Curl',vn:'Nằm cuốn đùi sau',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['12','37'],fix:[]},
 {n:'Leg Extension',vn:'Đá đùi trước',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['13','36'],fix:[]},
 {n:'Machine Crunch',vn:'Gập bụng ngồi trên máy',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:[],fix:[]},
 {n:'Russian Twist',vn:'Xoay liên sườn',k:'db',plan:'3 set Pre × 10',sets:P('Pre',[10,10,10]),img:[],fix:[]},
 {n:'Legs Raise',vn:'Nâng chân tập bụng dưới',k:'db',plan:'3 set Pre × 10',sets:P('Pre',[10,10,10]),img:['14','32'],fix:F.legs}
],
'BABE 5':[
 {n:'Dumbbell Bench Press',vn:'Nằm đẩy tạ đơn (kg mỗi tay)',k:'db',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:[],fix:[]},
 {n:'Incline Bench Press',vn:'Đẩy ngực ghế dốc',k:'bar',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['3'],fix:F.incl},
 {n:'Seated Dumbbell Press',vn:'Ngồi đẩy vai tạ đơn (kg mỗi tay)',k:'db',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['15'],fix:[]},
 {n:'Lateral Raise (từng bên)',vn:'Máy đỏ vai giữa, từng tay',k:'mc',plan:'3 set Pre × 10/10/8 · 3 set Hardcore × 5',sets:P('Pre',[10,10,8]).concat(P('Hardcore',[5,5,5])),img:['6'],fix:F.lat},
 {n:'Front Dumbbell Raise',vn:'Nâng tạ đơn trước mặt (kg mỗi tay)',k:'db',plan:'3 set Pre × 10',sets:P('Pre',[10,10,10]),img:['16'],fix:[]},
 {n:'Rear Delt Machine Fly',vn:'Vai sau trên máy (ngồi ôm máy, đưa tay ra sau)',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['7','35'],fix:['Buổi ngực–vai: chỉ đưa đến điểm vai sau co tối đa (ảnh có dấu ✓). Ra sau nữa là sai, lực dồn vào cầu vai và tay sau.','Kéo sâu như cũ chỉ đúng ở buổi lưng.']},
 {n:'Single Arm Extension',vn:'Duỗi tay sau từng tay',k:'db',plan:'3 set Pre × 10',sets:P('Pre',[10,10,10]),img:['18'],fix:[]},
 {n:'Machine Crunch',vn:'Gập bụng ngồi trên máy',k:'mc',plan:'3 set Pre × 10',sets:P('Pre',[10,10,10]),img:[],fix:[]}
],
'BABE 6':[
 {n:'Chest-Supported T-Bar Row',vn:'Chèo T-bar tì ngực (máy Hoist lắp đĩa)',k:'bar',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['tbar'],fix:['Kéo về phía hông.','Luôn ưỡn ngực, cố định vai.']},
 {n:'Machine Seated Row',vn:'Ngồi chèo máy tì ngực (máy Hoist lắp đĩa)',k:'bar',plan:'5 set Pre × 10 (70–80% 1RM)',sets:P('Pre',[10,10,10,10,10]),img:['mrow'],fix:['Nắm suicide grip, không khoá ngón cái.']},
 {n:'Machine Lat Pull Down',vn:'Kéo xô máy tay cầm độc lập (máy trong ảnh anh tập)',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['lpd','8'],fix:[]},
 {n:'Rear Delt Machine Fly',vn:'Vai sau trên máy (ngồi ôm máy, đưa tay ra sau)',k:'mc',plan:'3 set Pre × 10',sets:P('Pre',[10,10,10]),img:['7','35'],fix:['Buổi lưng được kéo sâu ra sau, khác với buổi ngực–vai.']},
 {n:'Dumbbell Deadlift / Rack Pulls',vn:'Lưng dưới (kg mỗi tay nếu dùng tạ đơn)',k:'db',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['25','34'],fix:['Chỉ cần xuống qua gối, miễn mông căng nhất. Không cố xuống sâu đến mức cong lưng.','Tạ bám sát theo đùi. ROM ngắn lại cũng không sao, xuống được đến đâu chuẩn đến đó.']},
 {n:'Seated Cable Curls',vn:'Ngồi cuốn tay trước dây cáp',k:'mc',plan:'5 set Pre × 10 (70–80% 1RM)',sets:P('Pre',[10,10,10,10,10]),img:['26'],fix:[]},
 {n:'Machine Crunch',vn:'Gập bụng ngồi trên máy',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:[],fix:[]},
 {n:'Legs Raise (with Dumbbell)',vn:'Nâng chân kẹp tạ đơn',k:'db',plan:'3 set Pre × 10',sets:P('Pre',[10,10,10]),img:['14','32'],fix:F.legs}
],
'BABE 7':[
 {n:'Chest-Supported T-Bar Row',vn:'Chèo T-bar tì ngực (máy Hoist lắp đĩa)',k:'bar',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['tbar'],fix:[]},
 {n:'Seated Dumbbell Triceps Extension',vn:'Ngồi duỗi tay sau tạ đơn',k:'db',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['28'],fix:['Ngồi ghế có tựa lưng, ngồi không tựa dễ nguy hiểm.','Tempo: xuống chậm 2 nhịp, lên nhanh 1 nhịp. Không để tạ rơi tự do.']},
 {n:'Close Grip Barbell Bench Press',vn:'Đẩy ngực tay hẹp (tay sau)',k:'bar',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['29'],fix:[]},
 {n:'Preacher Curl',vn:'Cuốn tay trước ghế dốc',k:'bar',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['30'],fix:[]},
 {n:'Hammer Curl',vn:'Cuốn búa tạ đơn (kg mỗi tay)',k:'db',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:['31'],fix:[]},
 {n:'Machine Crunch',vn:'Gập bụng ngồi trên máy',k:'mc',plan:'5 set Pre × 10',sets:P('Pre',[10,10,10,10,10]),img:[],fix:[]},
 {n:'Legs Raise (with Dumbbell)',vn:'Nâng chân kẹp tạ đơn',k:'db',plan:'3 set Pre × 10/10/8',sets:P('Pre',[10,10,8]),img:['14','32'],fix:F.legs}
]};
const MN={chest:'ngực',fdelt:'vai trước',sdelt:'vai giữa',rdelt:'vai sau',traps:'cầu vai',biceps:'tay trước',triceps:'tay sau',forearm:'cẳng tay',abs:'bụng',obliques:'liên sườn',lats:'xô',midback:'lưng giữa',lowback:'lưng dưới',glutes:'mông',quads:'đùi trước',hams:'đùi sau',calves:'bắp chân'};
const MUS={
'Barbell Bench Press':['chest','fdelt triceps','ngực giữa'],
'Incline Dumbbell Bench Press':['chest','fdelt triceps','ngực trên'],
'Machine Fly / Cable Crossover':['chest','fdelt','ngực giữa và khe ngực'],
'Seated Barbell Shoulder Press':['fdelt sdelt','triceps traps','vai trước và vai giữa'],
'Lateral Raise':['sdelt','fdelt','vai giữa, làm vai rộng'],
'Lateral Raise (từng bên)':['sdelt','fdelt','vai giữa, làm vai rộng'],
'Rear Delt Machine Fly':['rdelt','midback traps','vai sau'],
'Straight Bar Tricep Extension':['triceps','forearm','tay sau'],
'Machine Crunch':['abs','obliques','cơ bụng'],
'Machine Lat Pull Down':['lats','biceps rdelt midback','xô, làm lưng rộng'],
'Machine Seated Row (từng tay)':['lats midback','biceps rdelt','xô và lưng giữa, dày lưng'],
'Seated Cable (Dumbbell) Curl':['biceps','forearm','tay trước'],
'Hammer Dumbbell Curl':['biceps forearm','','tay trước và cẳng tay, dày tay'],
'Hammer Curl':['biceps forearm','','tay trước và cẳng tay, dày tay'],
'Standing Oblique Crunches':['obliques','abs','liên sườn, eo'],
'Sumo Leg Press':['quads glutes','hams','đùi trong, đùi trước và mông'],
'Leg Press':['quads','glutes hams','đùi trước'],
'Lying Leg Curl':['hams','calves','đùi sau'],
'Leg Extension':['quads','','đùi trước'],
'Russian Twist':['obliques','abs','liên sườn, eo'],
'Legs Raise':['abs','obliques','bụng dưới'],
'Legs Raise (with Dumbbell)':['abs','obliques','bụng dưới'],
'Dumbbell Bench Press':['chest','fdelt triceps','ngực giữa'],
'Incline Bench Press':['chest','fdelt triceps','ngực trên'],
'Seated Dumbbell Press':['fdelt sdelt','triceps traps','vai trước và vai giữa'],
'Front Dumbbell Raise':['fdelt','sdelt chest','vai trước'],
'Single Arm Extension':['triceps','','tay sau'],
'Chest-Supported T-Bar Row':['midback lats','rdelt biceps traps','lưng giữa và xô, dày lưng'],
'Machine Seated Row':['midback lats','biceps rdelt','lưng giữa, dày lưng'],
'Dumbbell Deadlift / Rack Pulls':['lowback hams glutes','traps forearm','lưng dưới, đùi sau, mông'],
'Seated Cable Curls':['biceps','forearm','tay trước'],
'Seated Dumbbell Triceps Extension':['triceps','','tay sau, phần đầu dài'],
'Close Grip Barbell Bench Press':['triceps','chest fdelt','tay sau'],
'Preacher Curl':['biceps','forearm','tay trước, phần đỉnh'],
};
const SH={ // [view, shapes as ellipse cx cy rx ry]
chest:[[34,34,6,5],[46,34,6,5]],fdelt:[[27,29,4,4.5],[53,29,4,4.5]],sdelt:[[23.5,32,2.6,5],[56.5,32,2.6,5],[103.5,32,2.6,5],[136.5,32,2.6,5]],
biceps:[[24,44,3,7],[56,44,3,7]],forearm:[[22,59,2.6,8],[58,59,2.6,8],[102,59,2.6,8],[138,59,2.6,8]],abs:[[40,51,5,11]],obliques:[[32,52,2.4,8],[48,52,2.4,8]],
quads:[[35,81,5,13],[45,81,5,13]],traps:[[34,24,4,2],[46,24,4,2],[120,30,8,7]],rdelt:[[107,29,4,4.5],[133,29,4,4.5]],triceps:[[104,44,3,7],[136,44,3,7]],
lats:[[111,47,5,10],[129,47,5,10]],midback:[[120,42,4,7]],lowback:[[120,59,5,5]],glutes:[[115,70,5.5,6],[125,70,5.5,6]],hams:[[115,87,4.5,12],[125,87,4.5,12]],
calves:[[35,105,3,8],[45,105,3,8],[115,105,3.5,8],[125,105,3.5,8]]};
function muscleSVG(n){const m=MUS[n];if(!m)return '';const p=m[0].split(' '),s=m[1]?m[1].split(' '):[];
  const body=c=>`<circle cx="${c}" cy="12" r="7"/><rect x="${c-3}" y="18" width="6" height="5"/><path d="M${c-15} 25 Q${c} 21 ${c+15} 25 L${c+13} 64 Q${c} 68 ${c-13} 64Z"/><rect x="${c-21}" y="26" width="7" height="28" rx="3.5"/><rect x="${c+14}" y="26" width="7" height="28" rx="3.5"/><rect x="${c-22}" y="52" width="6" height="16" rx="3"/><rect x="${c+16}" y="52" width="6" height="16" rx="3"/><rect x="${c-11}" y="64" width="10" height="50" rx="5"/><rect x="${c+1}" y="64" width="10" height="50" rx="5"/>`;
  let g=`<g fill="#e4dccd" stroke="#cfc6b4" stroke-width=".8">${body(40)}${body(120)}</g>`;
  for(const k in SH){const col=p.includes(k)?'#f26a21':s.includes(k)?'#ffc8a3':'#ddd6c8';g+=SH[k].map(e=>`<ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" fill="${col}"/>`).join('')}
  g+=`<text x="40" y="126" text-anchor="middle" font-size="9" fill="#6a6f7a">Trước</text><text x="120" y="126" text-anchor="middle" font-size="9" fill="#6a6f7a">Sau</text>`;
  return `<svg viewBox="0 0 160 130" class="mus" role="img" aria-label="Nhóm cơ: ${p.map(x=>MN[x]).join(', ')}">${g}</svg>`}
const musText=n=>{const m=MUS[n];if(!m)return '';return `<b>Tập trung:</b> ${m[2]}<br><span class="dot o"></span>Chính: ${m[0].split(' ').map(x=>MN[x]).join(', ')}${m[1]?`<br><span class="dot l"></span>Hỗ trợ: ${m[1].split(' ').map(x=>MN[x]).join(', ')}`:''}`};
const musShort=n=>{const m=MUS[n];return m?m[0].split(' ').map(x=>MN[x]).join(', '):''};
// Hình minh hoạ tự vẽ cho bài chưa có ảnh
const ST='stroke="#15171c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const PLATE=(x,y)=>`<rect x="${x-5}" y="${y-16}" width="10" height="32" rx="3" fill="#f26a21"/>`;
const ILL={
'Machine Crunch':`<rect x="70" y="118" width="56" height="10" rx="4" fill="#c9c2b4"/><rect x="60" y="56" width="12" height="72" rx="4" fill="#c9c2b4"/><rect x="40" y="128" width="12" height="28" fill="#c9c2b4"/><path stroke="#c9c2b4" stroke-width="8" stroke-linecap="round" fill="none" d="M60 44 L122 54"/><circle cx="112" cy="74" r="11" fill="#15171c"/><path ${ST} d="M100 72 Q82 80 80 112 L120 114 L124 150 M98 74 L108 58 L118 56"/><path stroke="#0e9f98" stroke-width="3" fill="none" d="M150 50 q14 22 0 44 m-7 -5 l7 5 l3 -8"/>`,
'Seated Barbell Shoulder Press':`<rect x="70" y="120" width="60" height="10" rx="4" fill="#c9c2b4"/><rect x="62" y="60" width="10" height="70" rx="4" fill="#c9c2b4"/><circle cx="100" cy="44" r="11" fill="#15171c"/><path ${ST} d="M100 56 L100 110 M100 110 L126 112 L128 150 M100 70 L80 62 L78 30 M100 70 L120 62 L122 30"/><path stroke="#6a6f7a" stroke-width="4" d="M40 30 H160"/>${PLATE(48,30)}${PLATE(152,30)}<path stroke="#0e9f98" stroke-width="3" fill="none" d="M172 70 v-30 m-6 6 l6 -6 l6 6"/>`,
'Straight Bar Tricep Extension':`<rect x="140" y="10" width="14" height="150" rx="4" fill="#c9c2b4"/><path stroke="#6a6f7a" stroke-width="2" d="M140 18 L104 92"/><circle cx="100" cy="30" r="11" fill="#15171c"/><path ${ST} d="M100 42 L100 104 M100 104 L92 152 M100 104 L108 152 M100 56 L92 80 L102 100 M100 56 L110 80 L110 100"/><path stroke="#6a6f7a" stroke-width="5" stroke-linecap="round" d="M88 98 H124"/><path stroke="#0e9f98" stroke-width="3" fill="none" d="M60 72 v30 m-6 -6 l6 6 l6 -6"/>`,
'Dumbbell Bench Press':`<rect x="40" y="110" width="120" height="10" rx="4" fill="#c9c2b4"/><rect x="60" y="120" width="8" height="30" fill="#c9c2b4"/><rect x="132" y="120" width="8" height="30" fill="#c9c2b4"/><circle cx="50" cy="98" r="11" fill="#15171c"/><path ${ST} d="M62 102 L128 102 L150 128 L150 150 M84 100 L84 50 M104 100 L104 50"/><rect x="72" y="40" width="24" height="10" rx="3" fill="#f26a21"/><rect x="92" y="40" width="24" height="10" rx="3" fill="#f26a21"/><path stroke="#0e9f98" stroke-width="3" fill="none" d="M176 70 v-30 m-6 6 l6 -6 l6 6"/>`,
'Russian Twist':`<path stroke="#c9c2b4" stroke-width="6" d="M20 150 H180"/><circle cx="74" cy="54" r="11" fill="#15171c"/><path ${ST} d="M80 66 L100 128 L134 100 L160 108 M88 84 L110 86 M88 84 L114 76"/><circle cx="118" cy="80" r="9" fill="#f26a21"/><path stroke="#0e9f98" stroke-width="3" fill="none" d="M96 52 q24 -20 48 0 m-6 -8 l6 8 l-9 2 M144 40 q-24 -20 -48 0"/>`};
const illSVG=n=>ILL[n]?`<svg viewBox="0 0 200 165" class="ill" role="img" aria-label="Hình minh hoạ ${n}"><rect width="200" height="165" rx="12" fill="#f3efe7"/>${ILL[n]}</svg>`:'';

const STEP={bar:2.5,db:2,mc:2.5};
const LIB={};Object.values(EX).forEach(L=>L.forEach(e=>{if(!LIB[e.n])LIB[e.n]=e}));
let PLAN=null,CEX=null;const X=()=>CEX||EX;
function applyPlan(){
  if(PLAN&&PLAN.mode==='custom'&&(PLAN.sessions||[]).length){CEX={};PLAN.sessions.forEach(ss=>{if(!ss.name)return;CEX[ss.name]=(ss.items||[]).filter(it=>it.n).map(it=>{const b=LIB[it.n]||{n:it.n,vn:'Bài tự thêm',k:'mc',img:[],fix:[]};const sN=Math.max(1,Math.min(10,+it.s||3)),r=Math.max(1,+it.r||10);return{...b,plan:`${sN} set × ${r}`,sets:P('Set',Array(sN).fill(r))}})})}
  else CEX=null;
  if(window.GYM&&GYM.setSessions)GYM.setSessions(Object.keys(X()));
  const pb=document.querySelector('#planBtn');if(pb)pb.textContent='Lịch tập của tôi: '+(CEX?'tự chọn bài':'theo giáo án BABE')+' · đổi';
}
const LOG='NHẬT KÝ TẬP';
const UNIT={side:'mỗi bên',total:'tổng'};
const unitOf=e=>{try{const u=localStorage.getItem('unit:'+e.n);if(u)return u}catch(x){}return e.k==='db'?'side':'total'};
const fac=u=>u==='side'?2:1;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{if(v==null||v==='')return null;const n=parseFloat(String(v).replace(',','.'));return isNaN(n)?null:n};
const pd=s=>{const m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s||'');return m?new Date(+m[3],m[2]-1,+m[1]):null};
let T={babe:'BABE 1',date:'',log:[],draft:[],open:-1},sample=null;

const lsKey=()=>`tap:${T.date}:${T.babe}`;
const saveLS=()=>{try{localStorage.setItem(lsKey(),JSON.stringify(T.draft))}catch(e){}};
const prevRows=n=>T.log.filter(r=>r.ex===n&&r.date!==T.date).sort((a,b)=>pd(a.date)-pd(b.date)||a.set-b.set);
const sessions=n=>{const m=new Map();prevRows(n).forEach(r=>{if(!m.has(r.date))m.set(r.date,[]);m.get(r.date).push(r)});return [...m.entries()]};

async function loadLog(){
  const v=await GYM.get(`${LOG}!A2:J3000`);
  T.log=v.map((r,i)=>({row:i+2,date:r[0]||'',babe:r[1]||'',ex:r[3]||'',set:+r[4]||0,t:r[5]||'',kg:num(r[6]),r:num(r[7]),u:/mỗi/.test(r[9]||'')?'side':'total'})).filter(r=>r.date&&r.ex);
}
function initDraft(){
  let d=null;try{d=JSON.parse(localStorage.getItem(lsKey())||'null')}catch(e){}
  const L=X()[T.babe]||[];
  T.draft=L.map((e,i)=>{
    const today=T.log.filter(r=>r.date===T.date&&r.ex===e.n).sort((a,b)=>a.set-b.set);
    if(today.length)return{saved:true,sets:today.map(r=>({t:r.t,kg:r.kg??'',r:r.r??'',done:true}))};
    if(d&&d[i]&&d[i].sets)return d[i];
    const s=sessions(e.n),last=s.length?s[s.length-1][1]:[];
    return{saved:false,sets:e.sets.map((x,k)=>{const p=last.find(r=>r.set===k+1&&r.t===x.t)||last.filter(r=>r.t===x.t).pop();return{t:x.t,kg:p&&p.kg!=null?p.kg:'',r:x.r,done:false}})};
  });
}
function suggest(e){
  const s=sessions(e.n).slice(-2);if(!s.length)return '';
  const out=[];
  [...new Set(e.sets.map(x=>x.t))].forEach(t=>{
    const tgt=Math.min(...e.sets.filter(x=>x.t===t).map(x=>x.r));
    const ok=s.map(([,rows])=>{const rs=rows.filter(r=>r.t===t);return rs.length&&rs.every(r=>(r.r||0)>=tgt)?Math.max(...rs.map(r=>r.kg||0)):null});
    const lastMax=ok[ok.length-1];
    if(s.length===2&&ok[0]!=null&&ok[0]===ok[1]&&lastMax>0)out.push(`${t}: lên <b>${+(lastMax+STEP[e.k]).toFixed(1)} kg</b> (2 buổi liền đủ rep ở ${lastMax} kg)`);
    else if(lastMax>0)out.push(`${t}: giữ ${lastMax} kg, đủ rep thêm 1 buổi nữa thì tăng`);
  });
  return out.join('<br>');
}
const best=n=>Math.max(0,...prevRows(n).map(r=>r.kg||0));
const todayMax=i=>Math.max(0,...T.draft[i].sets.filter(s=>s.done).map(s=>num(s.kg)||0));
const isPR=(e,i)=>{const b=best(e.n),t=todayMax(i);return b>0&&t>b};
function spark(n){
  const s=sessions(n).slice(-8).map(([d,rows])=>({d,v:Math.max(...rows.map(r=>r.kg||0))}));
  if(s.length<2)return '';
  const lo=Math.min(...s.map(x=>x.v)),hi=Math.max(...s.map(x=>x.v)),W=280,H=56,X=k=>8+(W-16)*k/(s.length-1),Y=v=>hi===lo?H/2:6+(H-16)*(hi-v)/(hi-lo);
  return `<svg viewBox="0 0 ${W} ${H}" class="spark" role="img" aria-label="Tạ nặng nhất các buổi"><polyline fill="none" stroke="var(--red)" stroke-width="2.5" points="${s.map((x,k)=>X(k)+','+Y(x.v)).join(' ')}"/>${s.map((x,k)=>`<circle cx="${X(k)}" cy="${Y(x.v)}" r="3" fill="var(--red)"/>`).join('')}<text x="${W-6}" y="${H-2}" text-anchor="end" font-size="11" fill="var(--mut)">${esc(s[s.length-1].v)} kg</text><text x="6" y="${H-2}" font-size="11" fill="var(--mut)">${esc(s[0].d.slice(0,5))}</text></svg>`;
}

function render(){
  if(T.edit){renderEditor();return}
  const L=X()[T.babe];
  $('#pick').innerHTML=Object.keys(X()).map(b=>`<button class="chip r${b===T.babe?' sel':''}" data-tb="${esc(b)}">${esc(b.replace(/^BABE /,'B'))}</button>`).join('');
  $('#tapDate').textContent=T.date;
  if(!L){$('#tapList').innerHTML=`<div class="card mut">Chưa có giáo án cho ${esc(T.babe)}.</div>`;$('#tapSum').innerHTML='';return}
  $('#tapList').innerHTML=L.map((e,i)=>{
    const d=T.draft[i],done=d.sets.filter(s=>s.done).length,op=T.open===i,pr=isPR(e,i);
    const thumb=e.img[0]?`<img src="ex/${e.img[0]}.jpg" alt="" class="thumb">`:ILL[e.n]?`<span class="thumb ill-t">${illSVG(e.n)}</span>`:`<div class="thumb ph">${i+1}</div>`;
    let h=`<div class="card ex${op?' op':''}${done===d.sets.length&&done?' fin':''}" data-x="${i}">
      <button class="exhead" data-o="${i}" aria-expanded="${op}">${thumb}<span class="exn"><b>${i+1}. ${esc(e.n)}</b><small>${esc(e.vn)}</small><small class="muz">${esc(musShort(e.n))}</small><small class="plan">${esc(e.plan)}</small></span>
      <span class="exs">${pr?'<span class="pr">KỶ LỤC</span>':''}<span class="cnt">${done}/${d.sets.length}</span>${d.saved?'<small class="ok">đã lưu</small>':''}</span></button>`;
    if(op){
      const sg=suggest(e),ss=sessions(e.n),last=ss.length?ss[ss.length-1]:null;
      h+=`${e.img.length?`<div class="gal">${e.img.map(g=>`<img src="ex/${g}.jpg" alt="Ảnh bài ${esc(e.n)}" data-big="${g}">`).join('')}</div>`:ILL[e.n]?`<div class="gal">${illSVG(e.n)}</div><div class="mut" style="margin:4px 12px 0;font-size:12px">Hình minh hoạ em vẽ, sẽ thay bằng ảnh anh chụp ở phòng tập.</div>`:''}
      ${MUS[e.n]?`<div class="musbox">${muscleSVG(e.n)}<div>${musText(e.n)}</div></div>`:''}
      ${e.fix.length?`<div class="fix"><b>Lỗi đã sửa, nhớ tránh</b><ul>${e.fix.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></div>`:''}
      ${last?`<div class="mut lastt">Lần trước ${esc(last[0].slice(0,5))}: ${last[1].map(r=>`${r.kg??'–'}kg×${r.r??'–'}`).join(' · ')+(last[1][0]&&last[1][0].u==='side'?' (mỗi bên)':'')}</div>`:'<div class="mut lastt">Chưa có lần tập trước được ghi.</div>'}
      ${sg?`<div class="sug">${sg}</div>`:''}${spark(e.n)}
      <div class="sethead"><span>Set</span><span>Cân nặng <button class="unit" data-a="unit">${e.k==='db'&&unitOf(e)==='side'?'kg mỗi tay':'kg '+UNIT[unitOf(e)]} ⇄</button></span><span>Số rep</span><span>Xong</span></div>
      <div class="sets">${d.sets.map((s,k)=>`<div class="set${s.done?' done':''}">
        <span class="sn">${k+1}<small>${esc(s.t)}</small></span>
        <span class="sv"><button class="mini" data-a="kg-" data-k="${k}" aria-label="Giảm tạ">−</button><input inputmode="decimal" data-f="kg" data-k="${k}" value="${esc(s.kg)}" placeholder="kg" aria-label="Kg set ${k+1}"><button class="mini" data-a="kg+" data-k="${k}" aria-label="Tăng tạ">+</button></span>
        <span class="sv r"><button class="mini" data-a="r-" data-k="${k}" aria-label="Giảm rep">−</button><input inputmode="numeric" data-f="r" data-k="${k}" value="${esc(s.r)}" placeholder="rep" aria-label="Rep set ${k+1}"><button class="mini" data-a="r+" data-k="${k}" aria-label="Tăng rep">+</button></span>
        <button class="tick" data-a="done" data-k="${k}" aria-label="Xong set ${k+1}">✓</button></div>`).join('')}</div>
      <div class="row" style="margin-top:8px"><button class="chip" data-a="add">+ Thêm set</button><button class="chip" data-a="copy">Lặp tạ set trước</button>
      <label class="chip cam" ${sample?'':'hidden'}><input type="file" accept="image/*" capture="environment" data-a="photo" hidden>Chụp ảnh để điền</label></div>
      <div class="msg" id="exMsg"></div>
      <button class="save" data-a="save">LƯU BÀI NÀY</button>`;
    }
    return h+'</div>';
  }).join('');
  renderSum();
}
function renderEditor(){
  const E=T.ed;$('#pick').innerHTML='';$('#tapSum').innerHTML='';
  const opts=()=>{const g={};Object.values(LIB).forEach(e=>{const m=(MUS[e.n]?MUS[e.n][0].split(' ')[0]:'khac');(g[m]=g[m]||[]).push(e.n)});return Object.entries(g).map(([m,ns])=>`<optgroup label="${esc(MN[m]||'Khác')}">${[...new Set(ns)].map(n=>`<option>${esc(n)}</option>`).join('')}</optgroup>`).join('')+'<option value="__new">+ Bài khác (tự gõ tên)</option>'};
  $('#tapList').innerHTML=`<div class="card"><div class="lbl">Lịch tập của tôi</div>
   <div class="row"><button class="chip r${E.mode!=='custom'?' sel':''}" data-ed="babe">Theo giáo án BABE</button><button class="chip r${E.mode==='custom'?' sel':''}" data-ed="custom">Tự chọn bài</button></div>
   ${E.mode==='custom'?`<div class="mut" style="margin-top:8px">Tạo các buổi tập, mỗi buổi chọn bài, số set và số rep mục tiêu.</div>
   ${E.sessions.map((ss,k)=>`<div class="ed-s"><div class="row"><input data-en="${k}" value="${esc(ss.name)}" placeholder="Tên buổi, VD: Ngực – Tay sau" style="flex:1"><button class="mini" data-ed="delS" data-k="${k}" aria-label="Xoá buổi">✕</button></div>
     <div class="ed-row mut" style="font-size:12px"><span>Bài</span><span>Số set</span><span>Rep</span><span></span></div>
     ${ss.items.map((it,j)=>`<div class="ed-row"><span>${esc(it.n)}</span><input inputmode="numeric" data-ei="${k}:${j}:s" value="${esc(it.s)}" aria-label="Số set"><input inputmode="numeric" data-ei="${k}:${j}:r" value="${esc(it.r)}" aria-label="Số rep"><button class="mini" data-ed="delI" data-k="${k}:${j}" aria-label="Xoá bài">✕</button></div>`).join('')}
     <div class="row" style="margin-top:8px"><select data-pick="${k}" aria-label="Chọn bài" style="flex:1">${opts()}</select><button class="chip" data-ed="addI" data-k="${k}">Thêm bài</button></div>
     <input data-newn="${k}" placeholder="Tên bài mới" hidden style="margin-top:6px"></div>`).join('')}
   <div class="row" style="margin-top:10px"><button class="chip" data-ed="addS">+ Thêm buổi</button><button class="chip" data-ed="copy">Chép từ giáo án BABE</button></div>`:'<div class="mut" style="margin-top:8px">Tập theo 6 buổi BABE có sẵn ảnh, nhóm cơ và lỗi cần tránh.</div>'}
   <button class="save" data-ed="save">LƯU LỊCH TẬP</button><button class="chip" data-ed="cancel" style="width:100%">Huỷ</button><div class="msg" id="edMsg"></div></div>`;
}
document.addEventListener('click',async ev=>{
  if(ev.target.id==='planBtn'){T.edit=true;T.ed=JSON.parse(JSON.stringify(PLAN||{mode:'babe',sessions:[]}));if(!T.ed.sessions||!T.ed.sessions.length)T.ed.sessions=[{name:'Buổi 1',items:[]}];render();return}
  const b=ev.target.closest('[data-ed]');if(!b)return;const E=T.ed,a=b.dataset.ed;
  if(a==='babe'||a==='custom')E.mode=a;
  else if(a==='addS')E.sessions.push({name:'Buổi '+(E.sessions.length+1),items:[]});
  else if(a==='delS')E.sessions.splice(+b.dataset.k,1);
  else if(a==='delI'){const [k,j]=b.dataset.k.split(':').map(Number);E.sessions[k].items.splice(j,1)}
  else if(a==='addI'){const k=+b.dataset.k,sel=document.querySelector(`[data-pick="${k}"]`);let n=sel.value;if(n==='__new'){const inp=document.querySelector(`[data-newn="${k}"]`);if(inp.hidden){inp.hidden=false;inp.focus();return}n=inp.value.trim();if(!n)return}
    const base=LIB[n];E.sessions[k].items.push({n,s:base?base.sets.length:3,r:base?base.sets[0].r:10})}
  else if(a==='copy')E.sessions=Object.entries(EX).map(([nm,L])=>({name:nm,items:L.map(e=>({n:e.n,s:e.sets.length,r:e.sets[0].r}))}));
  else if(a==='cancel'){T.edit=false;render();return}
  else if(a==='save'){const m=document.querySelector('#edMsg');E.sessions=E.sessions.filter(s=>s.name.trim());
    const names=E.sessions.map(s=>s.name.trim());if(E.mode==='custom'&&(!names.length||new Set(names).size!==names.length||E.sessions.some(s=>!s.items.length))){m.textContent='Mỗi buổi cần tên riêng và ít nhất 1 bài.';return}
    m.textContent='Đang lưu…';try{await GYM.savePlan({mode:E.mode,sessions:E.sessions});PLAN=E;applyPlan();T.edit=false;if(!X()[T.babe])T.babe=Object.keys(X())[0];T.open=-1;initDraft();render()}catch(err){m.textContent='Chưa lưu được: '+(err.message||err)}return}
  render();
});
document.addEventListener('input',ev=>{const d=ev.target.dataset;if(!T.edit||!T.ed)return;
  if(d.en!=null)T.ed.sessions[+d.en].name=ev.target.value;
  if(d.ei){const [k,j,f]=d.ei.split(':');T.ed.sessions[+k].items[+j][f]=ev.target.value}});
function renderSum(){
  const L=X()[T.babe];if(!L)return;
  let ex=0,st=0,rp=0,vol=0;const prs=[];
  L.forEach((e,i)=>{const ds=T.draft[i].sets.filter(s=>s.done);if(ds.length)ex++;st+=ds.length;const f=fac(unitOf(e));ds.forEach(s=>{rp+=num(s.r)||0;vol+=(num(s.kg)||0)*(num(s.r)||0)*f});if(isPR(e,i))prs.push(`${e.n}: ${todayMax(i)} kg (cũ ${best(e.n)} kg)`)});
  const prevS=[...new Set(T.log.filter(r=>r.babe===T.babe&&r.date!==T.date).map(r=>r.date))].sort((a,b)=>pd(a)-pd(b)).pop();
  const pv=prevS?T.log.filter(r=>r.babe===T.babe&&r.date===prevS).reduce((a,r)=>a+(r.kg||0)*(r.r||0)*fac(r.u),0):0;
  const dv=pv?Math.round((vol-pv)/pv*100):null;
  $('#tapSum').innerHTML=`<div class="lbl">Tổng kết buổi ${esc(T.babe)}</div>
   <div class="sumg"><div><b>${ex}/${L.length}</b><small>bài</small></div><div><b>${st}</b><small>set</small></div><div><b>${rp}</b><small>rep</small></div><div><b>${Math.round(vol).toLocaleString('vi-VN')}</b><small>kg tổng nâng</small></div></div>
   ${pv?`<div class="mut" style="margin-top:8px">So với buổi ${esc(T.babe)} trước (${esc(prevS.slice(0,5))}): ${dv>=0?'+':''}${dv}% khối lượng</div>`:''}
   ${prs.length?`<div class="prbox"><b>Kỷ lục mới hôm nay</b>${prs.map(p=>`<div>${esc(p)}</div>`).join('')}</div>`:''}`;
}

document.addEventListener('click',async ev=>{
  const sec=$('#tap');if(!sec||!sec.contains(ev.target)){if(ev.target.id==='lb')ev.target.hidden=true;return}
  const tb=ev.target.closest('[data-tb]');if(tb){T.babe=tb.dataset.tb;T.picked=true;T.open=-1;initDraft();render();return}
  const o=ev.target.closest('[data-o]');if(o){const i=+o.dataset.o;T.open=T.open===i?-1:i;render();if(T.open>=0)document.querySelector(`[data-x="${i}"]`).scrollIntoView({block:'start',behavior:'smooth'});return}
  const big=ev.target.closest('[data-big]');if(big){$('#lbImg').src=`ex/${big.dataset.big}.jpg`;$('#lb').hidden=false;return}
  const a=ev.target.closest('[data-a]');if(!a||a.dataset.a==='photo')return;
  const i=T.open,e=X()[T.babe][i],d=T.draft[i],k=+a.dataset.k,act=a.dataset.a;
  if(act==='kg+'||act==='kg-'){const v=num(d.sets[k].kg)??0;d.sets[k].kg=Math.max(0,+(v+(act==='kg+'?1:-1)*STEP[e.k]).toFixed(1))}
  else if(act==='r+'||act==='r-'){d.sets[k].r=Math.max(0,(num(d.sets[k].r)||0)+(act==='r+'?1:-1))}
  else if(act==='done'){d.sets[k].done=!d.sets[k].done;if(d.sets[k].done&&k+1<d.sets.length&&d.sets[k+1].kg===''&&d.sets[k].kg!=='')d.sets[k+1].kg=d.sets[k].kg}
  else if(act==='add'){const l=d.sets[d.sets.length-1]||{t:'Pre',kg:'',r:10};d.sets.push({t:l.t,kg:l.kg,r:l.r,done:false})}
  else if(act==='copy'){for(let j=1;j<d.sets.length;j++)if(!d.sets[j].done)d.sets[j].kg=d.sets[j-1].kg}
  else if(act==='save'){await saveEx(i);return}
  else if(act==='unit'){try{localStorage.setItem('unit:'+e.n,unitOf(e)==='side'?'total':'side')}catch(x){}render();return}
  d.saved=false;saveLS();render();
});
document.addEventListener('input',ev=>{const f=ev.target.dataset&&ev.target.dataset.f;if(!f||T.open<0)return;const d=T.draft[T.open];d.sets[+ev.target.dataset.k][f]=ev.target.value;d.saved=false;saveLS()});
document.addEventListener('change',async ev=>{
  if(ev.target.dataset.a!=='photo'||!ev.target.files[0]||!sample)return;
  const i=T.open,e=X()[T.babe][i],d=T.draft[i],m=$('#exMsg');m.textContent='Đang đọc ảnh…';
  try{
    const res=await sample.json(`Đây là ảnh liên quan bài tập gym "${e.n}" (${e.vn}). Kế hoạch: ${e.plan}. Ảnh có thể là cục tạ/màn hình máy, sổ ghi tay, tin nhắn hoặc ảnh chụp app. Hãy đọc số kg và số rep của từng set nếu thấy. Chỉ trả về JSON dạng {"sets":[{"kg":number|null,"reps":number|null}],"note":"ghi chú ngắn tiếng Việt về điều đọc được hoặc không chắc"}. Nếu ảnh chỉ có 1 mức tạ thì trả 1 set.`,{images:[ev.target.files[0]],modelTier:'default'});
    const ss=(res&&res.sets)||[];
    if(ss.length===1&&ss[0].kg!=null&&ss[0].reps==null){d.sets.forEach(s=>{if(!s.done)s.kg=ss[0].kg})}
    else ss.forEach((s,k)=>{if(!d.sets[k])d.sets.push({t:d.sets[d.sets.length-1].t,kg:'',r:'',done:false});if(s.kg!=null)d.sets[k].kg=s.kg;if(s.reps!=null)d.sets[k].r=s.reps});
    d.saved=false;saveLS();render();$('#exMsg').textContent='Đã điền từ ảnh. '+(res&&res.note?res.note+' ':'')+'Anh kiểm tra rồi bấm Lưu.';
  }catch(err){m.textContent='Không đọc được ảnh: '+(err.code||err.message||err)}
  ev.target.value='';
});

async function saveEx(i){
  const e=X()[T.babe][i],d=T.draft[i],m=$('#exMsg');
  const sets=d.sets.filter(s=>s.done);
  if(!sets.length){m.textContent='Bấm ✓ các set đã tập trước khi lưu.';return}
  m.textContent='Đang lưu…';
  try{
    const old=T.log.filter(r=>r.date===T.date&&r.ex===e.n);
    await Promise.all(old.map(r=>GYM.put(`${LOG}!A${r.row}:J${r.row}`,[['','','','','','','','','','']])));
    const u=unitOf(e),f=fac(u);const rows=sets.map((s,k)=>{const kg=num(s.kg),rp=num(s.r);return[T.date,T.babe,i+1,e.n,k+1,s.t,kg??'',rp??'',kg!=null&&rp!=null?+(kg*rp*f).toFixed(1):'','kg '+UNIT[u]]});
    await GYM.append(`${LOG}!A1`,rows);
    d.sets=sets.map(s=>({...s,done:true}));d.saved=true;saveLS();
    await loadLog();GYM.badges&&GYM.badges();GYM.markTrained&&GYM.markTrained(T.date,T.babe);
    render();if(window.GYM&&GYM.toast)GYM.toast('Đã lưu bài, làm tốt lắm!');const mm=$('#exMsg');if(mm)mm.textContent=isPR(e,i)?'Đã lưu. KỶ LỤC MỚI!':(GYM.mode&&GYM.mode()==='db'?'Đã lưu ✓':'Đã lưu vào Sheet ✓');
    if(isPR(e,i)&&GYM.boom)GYM.boom(120);
  }catch(err){m.textContent='Chưa lưu được: '+(err.code||err.message||err)}
}

async function start(){
  T.date=GYM.dateKey();
  try{await loadLog();GYM.badges&&GYM.badges()}catch(e){T.log=[]}
  if(GYM.getPlan){try{PLAN=await GYM.getPlan()}catch(e){}applyPlan();const pb=document.querySelector('#planBtn');if(pb)pb.hidden=false}
  if(!X()[T.babe])T.babe=Object.keys(X())[0];
  const r=GYM.dayBabe();if(r&&X()[r])T.babe=r;
  initDraft();render();
  try{sample=await claude.use('sample');if(sample&&sample.limits){const l=await sample.limits();if(!l.images)sample=null}}catch(e){sample=null}
  if(sample)render();
}
if(window._ready)start();else window.addEventListener('gym-ready',start,{once:true});
window.addEventListener('gym-day',()=>{if(!window.GYM||!T.date)return;const nd=GYM.dateKey(),r=GYM.dayBabe();
  if(nd!==T.date){T.date=nd;T.picked=false;if(r&&X()[r])T.babe=r;T.open=-1;initDraft();render()}
  else if(r&&X()[r]&&r!==T.babe&&!T.picked&&!T.draft.some(d=>d.saved)){T.babe=r;T.open=-1;initDraft();render()}});
window.TAP={prs:()=>{const out=[];const by={};T.log.slice().sort((a,b)=>pd(a.date)-pd(b.date)).forEach(r=>{const b=by[r.ex]||0;if(b>0&&(r.kg||0)>b)out.push({ex:r.ex,kg:r.kg,date:r.date});if((r.kg||0)>b)by[r.ex]=r.kg});return out}};
}
