(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1280,t={tx:46,tz:0},n=2.35,r=159.5,i=(e,t)=>({x:(e-r)*8,z:(t-r)*8}),a=(e,t)=>({gx:Math.round(e/8+r),gz:Math.round(t/8+r)}),o=(e,t)=>e>=0&&t>=0&&e<320&&t<320,c=e=>167.15+1.35*Math.sin((e-136-24)*.155)+.45*Math.sin((e-136)*.41+.7),l=1.32,u=[{id:`roads`,label:`Дороги`,hint:`Прокладывайте, расширяйте и соединяйте районы`},{id:`homes`,label:`Жильё`,hint:`Дома приводят жителей, налоги и автомобили`},{id:`services`,label:`Сервис`,hint:`Магазины, работа, еда и общественный транспорт`},{id:`signs`,label:`Знаки`,hint:`Организуйте движение на перекрёстках`}],d={cottage:{id:`cottage`,cat:`homes`,name:`Деревянный дом`,sub:`1 этаж · 4 жителя`,cost:14e3,w:1,d:1,unlockPop:0,capacity:4,cars:1,slots:1,dwell:[7200,11e3],tax:95,job:0,traffic:1,desc:`Уютный деревянный домик с садом и одним парковочным местом. Первый шаг к большому городу.`},townhouse:{id:`townhouse`,cat:`homes`,name:`Двухэтажный дом`,sub:`2 этажа · 10 жителей`,cost:3e4,w:1,d:1,unlockPop:20,capacity:10,cars:2,slots:2,dwell:[7800,12500],tax:220,job:0,traffic:2,desc:`Двухэтажный особняк с балконом, черепичной крышей и двумя машиноместами.`},three:{id:`three`,cat:`homes`,name:`Трёхэтажный дом`,sub:`3 этажа · 24 жителя`,cost:62e3,w:2,d:1,unlockPop:56,capacity:24,cars:3,slots:3,dwell:[8200,13e3],tax:520,job:0,traffic:3,desc:`Городской трёхэтажный дом с эркером, мансардой и собственным палисадником.`},panel:{id:`panel`,cat:`homes`,name:`Панельная хрущёвка`,sub:`5 этажей · 70 жителей`,cost:132e3,w:2,d:2,unlockPop:130,capacity:70,cars:7,slots:7,dwell:[8600,13500],tax:1500,job:0,traffic:7,desc:`Пятиэтажная панельная хрущёвка с балконами, двором и парковкой на 7 машин.`},dorm:{id:`dorm`,cat:`homes`,name:`Общежитие`,sub:`5 этажей · 120 жителей`,cost:168e3,w:2,d:2,unlockPop:190,capacity:120,cars:4,slots:4,dwell:[8e3,12400],tax:950,job:0,traffic:4,desc:`Кирпичная пятиэтажная общага с общими балконами, сушилками и небольшим двором. Жильё для рабочих кварталов.`},stalin:{id:`stalin`,cat:`homes`,name:`Сталинка`,sub:`7 этажей · 160 жителей`,cost:295e3,w:3,d:2,unlockPop:280,capacity:160,cars:10,slots:10,dwell:[9e3,14e3],tax:3400,job:0,traffic:10,desc:`Монументальный сталинский дом с колоннами, шпилем и просторным сквером.`},brezhnevka:{id:`brezhnevka`,cat:`homes`,name:`Брежневка`,sub:`9 этажей · 240 жителей`,cost:43e4,w:2,d:2,unlockPop:340,capacity:240,cars:9,slots:9,dwell:[8800,13800],tax:2600,job:0,traffic:9,desc:`Девятиэтажная панелька с лифтом, лоджиями и продуктовым магазином на первом этаже.`},metropolis:{id:`metropolis`,cat:`homes`,name:`Мегаполис`,sub:`18 этажей · 420 жителей`,cost:68e4,w:3,d:3,unlockPop:520,capacity:420,cars:12,slots:12,dwell:[9500,15e3],tax:7800,job:0,traffic:12,desc:`Стеклянная башня делового центра с подиумом, вертолётной площадкой и подземным паркингом.`},shop:{id:`shop`,cat:`services`,name:`Магазин`,sub:`Продукты · 6 мест`,cost:58e3,w:2,d:2,unlockPop:0,capacity:0,cars:0,slots:6,dwell:[9e3,15e3],income:1100,interval:21e3,job:0,desc:`Супермаркет у дома: жители ездят за покупками, машины мирно паркуются на время шопинга.`},kiosk:{id:`kiosk`,cat:`services`,name:`Ларёк`,sub:`Продукты · 2 места`,cost:22e3,w:1,d:1,unlockPop:0,capacity:0,cars:0,slots:2,dwell:[4800,8200],income:430,interval:18e3,job:2,desc:`Небольшой продуктовый ларёк у остановки: быстрые поездки за хлебом и дешёвый старт для района.`},farm:{id:`farm`,cat:`services`,name:`Ферма`,sub:`Продукты · 2 машины`,cost:76e3,w:3,d:2,unlockPop:0,capacity:0,cars:0,slots:3,dwell:[18e3,26e3],income:2600,interval:24e3,job:16,desc:`Амбар, силосная башня и пшеничные поля. Стабильный доход и рабочие места для пригорода.`},bath:{id:`bath`,cat:`services`,name:`Баня`,sub:`Сервис · 4 места`,cost:74e3,w:2,d:2,unlockPop:90,capacity:0,cars:0,slots:4,dwell:[11e3,19e3],income:1250,interval:22e3,job:7,desc:`Городская баня с парной, кирпичной трубой и очередью из машин по субботам.`},factory:{id:`factory`,cat:`services`,name:`Завод`,sub:`Производство · 4 места`,cost:128e3,w:3,d:2,unlockPop:0,capacity:0,cars:0,slots:4,dwell:[24e3,34e3],income:5200,interval:26e3,job:42,desc:`Промышленный корпус с трубой, резервуарами и грузовой площадкой. Локомотив экономики города.`},busstop:{id:`busstop`,cat:`services`,name:`Автобусная остановка`,sub:`Маршрут · до 16 мест`,cost:16e3,w:1,d:1,unlockPop:0,capacity:0,cars:0,slots:0,desc:`Постройте две остановки — между ними выйдет автобус. Жители поблизости оставят машины дома и поедут на автобусе.`},school:{id:`school`,cat:`services`,name:`Школа`,sub:`Образование · 10 мест`,cost:185e3,w:3,d:2,unlockPop:80,capacity:0,cars:0,slots:10,dwell:[1e4,16e3],income:900,interval:22e3,job:18,desc:`Трёхэтажная кирпичная школа с флагштоком, спортплощадкой и парковкой для учителей и родителей.`},kindergarten:{id:`kindergarten`,cat:`services`,name:`Детский сад`,sub:`Дошкольное · 6 мест`,cost:12e4,w:2,d:2,unlockPop:40,capacity:0,cars:0,slots:6,dwell:[8500,14e3],income:650,interval:21e3,job:12,desc:`Уютный двухэтажный детский сад с верандами, песочницами, качелями и ограждённой площадкой.`},hospital:{id:`hospital`,cat:`services`,name:`Больница`,sub:`Медицина · 14 мест`,cost:36e4,w:4,d:2,unlockPop:180,capacity:0,cars:0,slots:14,dwell:[12e3,2e4],income:2600,interval:24e3,job:34,desc:`Городская больница с приёмным покоем, стеклянным переходом, скорой помощью и парковкой на 14 машин.`},polyclinic:{id:`polyclinic`,cat:`services`,name:`Поликлиника`,sub:`Медицина · 8 мест`,cost:15e4,w:2,d:2,unlockPop:100,capacity:0,cars:0,slots:8,dwell:[9e3,15e3],income:1100,interval:22e3,job:16,desc:`Районная поликлиника с панорамными окнами, красной вывеской и пандусом у входа.`},market:{id:`market`,cat:`services`,name:`Рынок`,sub:`Торговля · 10 мест`,cost:14e4,w:3,d:2,unlockPop:70,capacity:0,cars:0,slots:10,dwell:[7e3,13e3],income:1600,interval:2e4,job:20,desc:`Крытый колхозный рынок с башней-часами, полосатыми навесами и рядом торговых палаток.`},station:{id:`station`,cat:`services`,name:`Вокзал`,sub:`Ж/Д узел · 28 мест`,cost:52e4,w:4,d:3,unlockPop:220,capacity:0,cars:0,slots:28,dwell:[9e3,16e3],income:3200,interval:22e3,job:36,desc:`Гигантский железнодорожный вокзал с часовой башней, залами ожидания, перронами и огромной парковкой на 28 машин. Постройте депо, чтобы пустить поезд.`},depot:{id:`depot`,cat:`services`,name:`Локомотивное депо`,sub:`Депо · 4 места`,cost:24e4,w:3,d:2,unlockPop:160,capacity:0,cars:0,slots:4,dwell:[15e3,25e3],income:0,interval:6e4,job:22,desc:`Депо с ремонтными цехами, поворотным кругом и путями. Вместе с вокзалом запускает поезд: докупайте вагоны в депо.`}},f=[`cottage`,`townhouse`,`three`,`panel`,`dorm`,`stalin`,`brezhnevka`,`metropolis`],p=[`shop`,`kiosk`,`farm`,`bath`,`factory`,`busstop`,`kindergarten`,`school`,`polyclinic`,`hospital`,`market`,`station`,`depot`],m=[`shop`,`kiosk`,`farm`,`bath`,`factory`,`school`,`kindergarten`,`hospital`,`polyclinic`,`market`,`station`],h={inspect:{id:`inspect`,name:`Обзор`,kind:`inspect`,icon:`cursor`},road:{id:`road`,name:`Дорога`,kind:`road`,cost:600,icon:`road`,tileCost:!0,hint:`Коснитесь начала и конца или ведите по карте — дорога сама сделает плавный поворот`},bridge:{id:`bridge`,name:`Мост`,kind:`bridge`,cost:3200,icon:`bridge`,tileCost:!0,hint:`Ведите от дороги через реку: вода станет мостом, а съезды сами примкнут к дороге под уклон`},interchange:{id:`interchange`,name:`Развязка`,kind:`interchange`,cost:48e3,icon:`interchange`,hint:`Кольцевая развязка 3×3. Подключите к ней дороги со всех сторон`},rail:{id:`rail`,name:`Ж/Д путь`,kind:`rail`,cost:900,icon:`rail`,tileCost:!0,hint:`Железная дорога: ведите путь от депо к вокзалу. Поезд повезёт пассажиров, а вагоны докупаются в депо`},upgrade:{id:`upgrade`,name:`+ Полоса`,kind:`upgrade`,cost:1800,icon:`lanes`,tileCost:!0,hint:`Тяните по существующей дороге: 2 → 3 → 4 полосы`},bulldoze:{id:`bulldoze`,name:`Снести`,kind:`bulldoze`,cost:0,icon:`bulldoze`,hint:`Сносите здания, дороги и знаки. Часть стоимости возвращается`},signal:{id:`signal`,name:`Светофор`,kind:`sign`,sign:`signal`,cost:3200,icon:`signal`,hint:`Поставьте на плитку дороги — перекрёсток начнёт работать по светофору`},speed20:{id:`speed20`,name:`Зона 20`,kind:`sign`,sign:`speed20`,cost:700,icon:`speed20`,hint:`Жилая зона: скорость до 20 км/ч`},speed40:{id:`speed40`,name:`Знак 40`,kind:`sign`,sign:`speed40`,cost:900,icon:`speed40`,hint:`Ограничивает скорость на этом участке до 40 км/ч`},speed60:{id:`speed60`,name:`Знак 60`,kind:`sign`,sign:`speed60`,cost:900,icon:`speed60`,hint:`Ограничивает скорость на этом участке до 60 км/ч`},speedend:{id:`speedend`,name:`Конец 60`,kind:`sign`,sign:`speedend`,cost:700,icon:`speedend`,hint:`Снимает ограничение — машины снова едут с обычной скоростью`},main:{id:`main`,name:`Главная дорога`,kind:`sign`,sign:`main`,cost:1200,icon:`main`,hint:`Даёт приоритет поперечным полосам на перекрёстке`},yield:{id:`yield`,name:`Уступи дорогу`,kind:`sign`,sign:`yield`,cost:900,icon:`yield`,hint:`Машины снижают скорость перед перекрёстком и уступают помехе справа`},stop:{id:`stop`,name:`СТОП`,kind:`sign`,sign:`stop`,cost:1100,icon:`stop`,hint:`Полная остановка перед перекрёстком, затем проезд`},crosswalk:{id:`crosswalk`,name:`Переход`,kind:`sign`,sign:`crosswalk`,cost:850,icon:`crosswalk`,hint:`Пешеходный переход: зебра на дороге и снижение скорости`},children:{id:`children`,name:`Дети`,kind:`sign`,sign:`children`,cost:850,icon:`children`,hint:`Школа и детская площадка рядом — машины едут осторожно`},roadworks:{id:`roadworks`,name:`Ремонт`,kind:`sign`,sign:`roadworks`,cost:850,icon:`roadworks`,hint:`Дорожные работы: узкий участок и низкая скорость`},noparking:{id:`noparking`,name:`Стоянка запрещена`,kind:`sign`,sign:`noparking`,cost:700,icon:`noparking`,hint:`Запрещает парковку у обочины — двор разгружается`},noentry:{id:`noentry`,name:`Въезд запрещён`,kind:`sign`,sign:`noentry`,cost:1e3,icon:`noentry`,hint:`«Кирпич»: водители сбрасывают скорость и осторожно проезжают участок`},noleft:{id:`noleft`,name:`Поворот налево запрещён`,kind:`sign`,sign:`noleft`,cost:900,icon:`noleft`,hint:`Запрещает левый поворот — машины проходят перекрёсток медленнее`},noright:{id:`noright`,name:`Поворот направо запрещён`,kind:`sign`,sign:`noright`,cost:900,icon:`noright`,hint:`Запрещает правый поворот — машины проезжают перекрёсток осторожно`},noturn:{id:`noturn`,name:`Разворот запрещён`,kind:`sign`,sign:`noturn`,cost:850,icon:`noturn`,hint:`Запрещает разворот на участке и успокаивает поток`},oneway:{id:`oneway`,name:`Одностороннее движение`,kind:`sign`,sign:`oneway`,cost:950,icon:`oneway`,hint:`Указывает направление одностороннего движения`},parking:{id:`parking`,name:`Парковка`,kind:`sign`,sign:`parking`,cost:800,icon:`parking`,hint:`Обозначает разрешённую парковку у дороги`},speedbump:{id:`speedbump`,name:`Лежачий полицейский`,kind:`sign`,sign:`speedbump`,cost:1100,icon:`speedbump`,hint:`Искусственная неровность: машины сбрасывают скорость до 15 км/ч`},hospitalSign:{id:`hospitalSign`,name:`Больница`,kind:`sign`,sign:`hospitalSign`,cost:800,icon:`hospitalSign`,hint:`Предупреждает о больнице рядом — тихий ход и осторожность`},bussign:{id:`bussign`,name:`Остановка автобуса`,kind:`sign`,sign:`bussign`,cost:700,icon:`bussign`,hint:`Знак автобусной остановки для ориентира водителей`},tramsign:{id:`tramsign`,name:`Трамвайная остановка`,kind:`sign`,sign:`tramsign`,cost:700,icon:`tramsign`,hint:`Знак трамвайной остановки`},disabled:{id:`disabled`,name:`Парковка для инвалидов`,kind:`sign`,sign:`disabled`,cost:700,icon:`disabled`,hint:`Выделяет место для автомобилей с инвалидами`},notrucks:{id:`notrucks`,name:`Грузовым запрещено`,kind:`sign`,sign:`notrucks`,cost:900,icon:`notrucks`,hint:`Ограничивает проезд грузовикам и успокаивает поток`},gasSign:{id:`gasSign`,name:`АЗС`,kind:`sign`,sign:`gasSign`,cost:900,icon:`gasSign`,hint:`Указывает автозаправку рядом с дорогой`},nostopping:{id:`nostopping`,name:`Остановка запрещена`,kind:`sign`,sign:`nostopping`,cost:750,icon:`nostopping`,hint:`Запрещает остановку и стоянку у обочины`},novehicles:{id:`novehicles`,name:`Движение запрещено`,kind:`sign`,sign:`novehicles`,cost:950,icon:`novehicles`,hint:`«Кирпич» для всех ТС: машины проезжают участок на минимальной скорости`},roundtraffic:{id:`roundtraffic`,name:`Круговое движение`,kind:`sign`,sign:`roundtraffic`,cost:850,icon:`roundtraffic`,hint:`Предупреждает о круговом движении впереди — водители сбрасывают скорость`},goStraight:{id:`goStraight`,name:`Движение прямо`,kind:`sign`,sign:`goStraight`,cost:800,icon:`goStraight`,hint:`Разрешает движение только прямо — поворачивающие сбрасывают скорость`},turnright:{id:`turnright`,name:`Поворот направо`,kind:`sign`,sign:`turnright`,cost:800,icon:`turnright`,hint:`Направление движения направо`},yard:{id:`yard`,name:`Жилая зона`,kind:`sign`,sign:`yard`,cost:800,icon:`yard`,hint:`Жилая зона: скорость до 20 км/ч во дворах`},underground:{id:`underground`,name:`Подземный переход`,kind:`sign`,sign:`underground`,cost:800,icon:`underground`,hint:`Предупреждает о пешеходном переходе — снизьте скорость`}},g={roads:[`road`,`upgrade`,`bridge`,`rail`],homes:f,services:p,signs:`signal.speed20.speed40.speed60.speedend.main.yield.stop.crosswalk.children.roadworks.noparking.noentry.noleft.noright.noturn.oneway.parking.speedbump.hospitalSign.bussign.tramsign.disabled.notrucks.gasSign.nostopping.novehicles.roundtraffic.goStraight.turnright.yard.underground`.split(`.`)},_=[{name:`sedan`,len:4.5,wid:1.8,hgt:1.44,weight:6},{name:`hatch`,len:4.05,wid:1.76,hgt:1.5,weight:5},{name:`wagon`,len:4.68,wid:1.8,hgt:1.52,weight:4},{name:`crossover`,len:4.4,wid:1.84,hgt:1.63,weight:4},{name:`suv`,len:4.75,wid:1.88,hgt:1.76,weight:3},{name:`pickup`,len:5.15,wid:1.9,hgt:1.78,weight:2},{name:`van`,len:5,wid:1.9,hgt:2.05,weight:3},{name:`coupe`,len:4.4,wid:1.82,hgt:1.34,weight:2},{name:`classic`,len:4.15,wid:1.64,hgt:1.42,weight:3},{name:`compact`,len:3.82,wid:1.68,hgt:1.52,weight:3},{name:`taxi`,len:4.5,wid:1.8,hgt:1.46,weight:2},{name:`lada`,region:`cis`,len:4.15,wid:1.62,hgt:1.43,weight:4},{name:`niva`,region:`cis`,len:3.72,wid:1.68,hgt:1.64,weight:3},{name:`volga`,region:`cis`,len:4.73,wid:1.8,hgt:1.49,weight:3},{name:`moskvich`,region:`cis`,len:4.08,wid:1.55,hgt:1.4,weight:2},{name:`gazelle`,region:`cis`,len:5.5,wid:1.98,hgt:2.15,weight:2},{name:`uaz`,region:`cis`,len:4.1,wid:1.78,hgt:1.95,weight:2},{name:`chery`,region:`cn`,len:4.55,wid:1.86,hgt:1.66,weight:4},{name:`geely`,region:`cn`,len:4.72,wid:1.86,hgt:1.47,weight:3},{name:`haval`,region:`cn`,len:4.65,wid:1.88,hgt:1.73,weight:3},{name:`byd`,region:`cn`,len:4.78,wid:1.88,hgt:1.49,weight:3},{name:`changan`,region:`cn`,len:4.42,wid:1.84,hgt:1.6,weight:2}],v=[0xf4f5f7,0xe8e9ea,0xc9ccd0,0xa7adb4,8357518,5660005,3356734,1447963,0x9d2a26,0xbb3f2e,7282468,2573934,3237275,5083076,2055e3,3112282,0xc9a23a,9071164,5979436,7031418,4016698,0xb9b0a0,0xd8cfc0,5925746],y=[0xf2b632,0xe2572f,2849435,0xe9e5dc],b={hard:{id:`hard`,name:`Испытание`,tag:`5 минут до коллапса`,desc:`Если движение полностью встанет и продержится 5 минут — город остановится, а партия завершится.`},endless:{id:`endless`,name:`Бесконечный город`,tag:`Без проигрыша`,desc:`Стройте в своё удовольствие: пробки не закроют игру, а город сохраняется в любой момент.`}},x=[],S=[],C={speed20:5,speed40:7.2,speed60:9.4,speedend:11.2,yield:7.4,stop:5.8,crosswalk:7,children:6.2,roadworks:5.6,noentry:4.6,noleft:6,noright:6,noturn:6.2,speedbump:4.2,hospitalSign:6,notrucks:6.4,nostopping:8.4,novehicles:4.8,roundtraffic:7.6,goStraight:7.4,turnright:7.8,yard:5,underground:6.4},w=e=>C[e]??11.2,T=e=>{let t=Math.round(e);return`${t<0?`−`:``}${Math.abs(t).toLocaleString(`ru-RU`)} ₽`},E=e=>Math.round(e).toLocaleString(`ru-RU`),D=e=>{let t=Math.max(0,Math.ceil(e));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`},O={cottage:1.55,townhouse:2.3,three:1.95,panel:5.25,dorm:5.15,stalin:5.35,brezhnevka:5.2,metropolis:5.25,shop:4.95,kiosk:3.4,farm:4.9,bath:4.9,factory:4.9,school:4.7,kindergarten:4.5,hospital:5.2,polyclinic:4.7,market:4.8,station:2.3,depot:4.7},k={cottage:2.2,townhouse:3.8,three:2.3,panel:2.16,dorm:2.35,stalin:2.22,brezhnevka:1.98,metropolis:1.94,shop:2.3,kiosk:2.1,farm:3,bath:2.4,factory:3,school:2.25,kindergarten:2.25,hospital:2.15,polyclinic:2.25,market:2.3,station:2.35,depot:2.6},ee={station:3},A={station:4.15};function j(e){let t=d[e].slots||0,n=[];if(t>0){let r=k[e]||2.3,i=O[e]??2,a=ee[e]||1,o=A[e]||4.5,c=Math.ceil(t/a),l=t;for(let e=0;e<a&&l>0;e++){let t=Math.min(c,l);l-=t;let a=i+e*o;for(let i=0;i<t;i++)n.push({lx:(i-(t-1)/2)*r,lz:a,lyaw:-Math.PI/2,row:e})}}return{slots:n,bay:e===`busstop`?{lx:0,lz:2.5,lyaw:Math.PI}:null}}var te={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]},M=[{id:`N`,dx:0,dz:-1,opposite:`S`,axis:`z`},{id:`E`,dx:1,dz:0,opposite:`W`,axis:`x`},{id:`S`,dx:0,dz:1,opposite:`N`,axis:`z`},{id:`W`,dx:-1,dz:0,opposite:`E`,axis:`x`}];Object.fromEntries(M.map(e=>[e.id,e]));function ne(e){return e===`S`?0:e===`N`?Math.PI:e===`E`?Math.PI/2:-Math.PI/2}function re(e,t,n){let r=Math.cos(n),i=Math.sin(n);return{x:e*r+t*i,z:-e*i+t*r}}var N=7.05,ie=e=>e<=2?4.8:e===3?6.3:7.4,ae=[`lanes`,`bridge`,`sign`,`ix`,`iz`,`role`,`side`];function oe(e){if((e.k===`grass`||e.k===`water`)&&!ae.some(t=>e[t]!==void 0&&e[t]!==null&&e[t]!==!1))return e.k===`grass`?0:1;let t={k:e.k};for(let n of ae)e[n]!==void 0&&e[n]!==null&&e[n]!==!1&&(t[n]=e[n]);return t}function se(e){return e===0?{k:`grass`}:e===1?{k:`water`}:{...e}}function ce(e){let t=[],n=null,r=null,i=0;for(let a of e){let e=oe(a),o=typeof e==`number`?`n${e}`:JSON.stringify(e);i&&o===r?i++:(i&&t.push([n,i]),n=e,r=o,i=1)}return i&&t.push([n,i]),t}function le(e){let t=[];for(let n of e){if(!Array.isArray(n)||n.length!==2)continue;let[e,r]=n;for(let n=0;n<r;n++)t.push(se(e))}return t}var ue=.85,de=4.4,fe=Math.PI/2*N,pe=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},me=class{constructor(){this.a=[]}push(e){let t=this.a;t.push(e);let n=t.length-1;for(;n>0;){let e=n-1>>1;if(t[e].d<=t[n].d)break;[t[e],t[n]]=[t[n],t[e]],n=e}}pop(){let e=this.a,t=e[0],n=e.pop();if(e.length){e[0]=n;let t=0;for(;;){let n=t*2+1,r=n+1,i=t;if(n<e.length&&e[n].d<e[i].d&&(i=n),r<e.length&&e[r].d<e[i].d&&(i=r),i===t)break;[e[i],e[t]]=[e[t],e[i]],t=i}}return t}get size(){return this.a.length}},he=class{constructor({slotId:e,name:t,mode:n,seed:r,load:i=null}){this.slotId=e,this.name=t,this.mode=n,this.seed=r??(Date.now()^Math.random()*0x7fffffff)>>>0,this.rng=pe(this.seed),this.events=[],this.vers=0,this.vehicles=new Map,this.roadDirty=!0,this.buildingDirty=!0,this.centerUse=new Map,this.nodeLocks=new Map,this.lanes=new Map,this.edges=new Map,this.nodes=new Map,this.out=new Map,this.inEdges=new Map,this._clearT=0,i?this.loadState(i):this.initNew()}emit(e,t={}){this.events.push({type:e,...t})}drainEvents(){let e=this.events;return this.events=[],e}genId(e){return`${e}${this.nextId++}`}initNew(){this.status=`active`,this.time=0,this.budget=3e5,this.nextId=1,this.createdAt=Date.now(),this.savedAt=Date.now(),this.tiles=[];for(let e=0;e<320;e++){let t=[];for(let n=0;n<320;n++){let r=Math.abs(n-c(e))<=l;t.push(r?{k:`water`}:{k:`grass`})}this.tiles.push(t)}this.buildings=new Map,this.buildingOrder=[],this.interchanges=[],this.stats={incomeTotal:0,moneyEarned:0,trips:0,busRides:0,busTripsAvoided:0,buildingsBuilt:0,roadsBuilt:0,jamCount:0,busLaunched:0,peakPop:0},this.incomeWindow=[],this.busStops=[],this.busRouteValid=!1,this.busSystemActive=!1,this._busKey=``,this.jamSec=0,this.jamActive=!1,this.flow=1,this.avgSpeed=0,this.activeDrivers=0,this.passengersInTransit=0;for(let e of x){let t=this.tiles[e.gz]?.[e.gx];t&&(t.k!==`water`||e.bridge)&&(t.k=`road`,t.lanes=e.lanes||2,t.bridge=!!e.bridge,t.sign=null)}for(let e of S){let t=this.findPlacement(e.type,e.gx,e.gz);t.ok?this._placeBuildingRaw(e.type,e.gx,e.gz,t.side,t.idx,t.localX,t.accessNodeId,null,!0):console.warn(`Start building not placed`,e,t.reason)}this.rebuildGraph();for(let e of this.buildingOrder)d[e.type].cat===`homes`&&this.spawnCarsForHome(e,!0);this.syncBusSystem(!0),this.recalcPopulation(),this.budget=3e5,this.stats.incomeTotal=0,this.incomeWindow=[],this.time=0,this.roadDirty=!0,this.buildingDirty=!0}loadState(e){this.status=e.status||`active`,this.time=e.time||0,this.budget=e.budget??24e4,this.nextId=e.nextId||1,this.seed=e.seed??this.seed,this.rng=pe(this.seed),this.createdAt=e.createdAt||Date.now(),this.savedAt=e.savedAt||Date.now();let t=Array.isArray(e.tiles)?e.tiles:[],n=t.length>0&&Array.isArray(t[0]?.[0])?t.map(le):t,r=n.length,i=n[0]?.length||0,a=Math.round((320-r)/2);if(r!==320||i!==320){this.tiles=[];for(let e=0;e<320;e++){let t=[];for(let r=0;r<320;r++){let i=n[e-a]?.[r-a];i?t.push({...i}):t.push(Math.abs(r-c(e))<=1.32?{k:`water`}:{k:`grass`})}this.tiles.push(t)}}else this.tiles=n.map(e=>e.map(e=>({...e})));this.buildings=new Map,this.buildingOrder=[],this.interchanges=(e.interchanges||[]).map(e=>({...e,ix:e.ix+a,iz:e.iz+a})),this.stats={incomeTotal:0,moneyEarned:0,trips:0,busRides:0,busTripsAvoided:0,buildingsBuilt:0,roadsBuilt:0,jamCount:0,busLaunched:0,peakPop:0,...e.stats||{}},this.incomeWindow=[],this.busStops=[],this.busRouteValid=!1,this.busSystemActive=!1,this._busKey=``,this.jamSec=e.jamSec||0,this.jamActive=!1,this.flow=1,this.avgSpeed=0,this.activeDrivers=0,this.passengersInTransit=0,this.centerUse=new Map,this.nodeLocks=new Map,this.lanes=new Map,this.edges=new Map,this.nodes=new Map,this.out=new Map,this.inEdges=new Map;for(let t of e.buildings||[]){if(!d[t.type])continue;let e=this._makeBuildingRecord(t.id,t.type,t.gx+a,t.gz+a,t.side,t.accessIdx,t.seq);this.buildings.set(e.id,e),this.buildingOrder.push(e)}for(let e=0;e<320;e++)for(let t=0;t<320;t++){let n=this.tiles[e][t];n.bId&&delete n.bId}for(let e of this.buildingOrder)for(let[t,n]of this._cellsForFootprint(e.gx,e.gz,e.w,e.d)||[])this.tiles[n][t].bId=e.id;this.rebuildGraph();for(let e of this.buildingOrder)d[e.type].cat===`homes`&&this.spawnCarsForHome(e,!0);this.syncBusSystem(!0,!0),this.recalcPopulation(!0),this.roadDirty=!0,this.buildingDirty=!0}serialize(){return{v:3,slotId:this.slotId,name:this.name,mode:this.mode,status:this.status,seed:this.seed,createdAt:this.createdAt,savedAt:Date.now(),time:this.time,budget:this.budget,nextId:this.nextId,pop:this.pop||0,stats:{...this.stats},jamSec:this.jamSec,interchanges:this.interchanges.map(e=>({...e})),tiles:this.tiles.map(e=>ce(e)),buildings:this.buildingOrder.map(e=>({id:e.id,type:e.type,gx:e.gx,gz:e.gz,side:e.side,accessIdx:e.accessIdx,seq:e.seq}))}}recalcPopulation(e=!1){let t=0;for(let e of this.buildingOrder)t+=d[e.type].capacity||0;let n=this.pop||0;if(this.pop=t,this.stats.peakPop=Math.max(this.stats.peakPop||0,t),!e&&t>n)for(let e of f){let r=d[e].unlockPop;n<r&&t>=r&&this.emit(`unlock`,{type:e,name:d[e].name})}return t}getIncomePerMin(){let e=0,t=this.time-60;for(let n of this.incomeWindow)n.t>=t&&(e+=n.amount);return e}addBudget(e,t=`income`){this.budget+=e,t===`income`&&(this.stats.incomeTotal+=e,this.stats.moneyEarned+=e,this.incomeWindow.push({t:this.time,amount:e}),this.incomeWindow.length>300&&this.incomeWindow.splice(0,this.incomeWindow.length-300))}_tickEconomy(e){for(let t of this.buildingOrder){let n=d[t.type];n.cat===`homes`?(t.taxT-=e,t.taxT<=0&&(t.taxT+=20,this.addBudget(n.tax,`income`))):n.income&&(t.incomeT-=e,t.incomeT<=0&&(t.incomeT+=(n.interval||24e3)/1e3,this.addBudget(n.income,`income`)))}let t=this.time-65;for(;this.incomeWindow.length&&this.incomeWindow[0].t<t;)this.incomeWindow.shift()}tileAt(e,t){return o(e,t)?this.tiles[t][e]:null}isRiverWater(e,t){return Math.abs(e-c(t))<=l}nodeIdAt(e,t){let n=this.tileAt(e,t);return n?n.k===`road`?`t:${e},${t}`:n.k===`interchange`&&n.role===`port`?`p:${n.ix},${n.iz}:${n.side}`:null:null}isUnlocked(e){let t=d[e]||h[e];return!t||!t.unlockPop||Math.max(this.pop||0,this.stats?.peakPop||0)>=t.unlockPop}_cellsForFootprint(e,t,n,r){let i=[];for(let a=t;a<t+r;a++)for(let t=e;t<e+n;t++){if(!o(t,a))return null;i.push([t,a])}return i}_sideRoadCells(e,t,n,r,i){let a=[],o=i===`S`||i===`N`?n:r;for(let c=0;c<o;c++){let o,l;i===`S`?(o=e+c,l=t+r):i===`N`?(o=e+n-1-c,l=t-1):i===`E`?(o=e+n,l=t+r-1-c):(o=e-1,l=t+c);let u=this.nodeIdAt(o,l);u&&a.push({i:c,cx:o,cz:l,nid:u})}return a}findAccess(e,t,n,r){let i=n===r?[`S`,`N`,`E`,`W`]:[`S`,`N`],a=null;for(let o of i){let i=this._sideRoadCells(e,t,n,r,o);if(!i.length)continue;let c=o===`S`||o===`N`?n:r,l=i[0];for(let e of i){let t=Math.abs(e.i-(c-1)/2),n=Math.abs(l.i-(c-1)/2);(t<n-1e-6||Math.abs(t-n)<1e-6&&e.i>l.i)&&(l=e)}(!a||i.length>a.count)&&(a={side:o,count:i.length,idx:l.i,localX:(l.i-(c-1)/2)*8,accessNodeId:l.nid})}return a}tileBlock(e,t){if(!o(e,t))return{kind:`outside`,label:`край карты`};let n=this.tiles[t][e];if(n.bId){let e=this.buildings.get(n.bId);if(e)return{kind:`building`,label:d[e.type]?.name||`здание`,bId:n.bId};delete n.bId}return n.k===`road`?{kind:`road`,label:n.bridge?`мост`:`дорога`}:n.k===`interchange`?{kind:`interchange`,label:`развязка`}:n.k===`water`?{kind:`water`,label:`вода`}:n.k===`grass`?null:{kind:`terrain`,label:`рельеф`}}_placementError(e){let t=e[0];return t?t.kind===`building`?`Здесь уже стоит «${t.label}» — подвиньте объект`:t.kind===`road`?`Участок задевает дорогу — отступите от проезжей части`:t.kind===`interchange`?`Участок задевает развязку — выберите другое место`:t.kind===`water`?`Участок уходит в воду — выберите берег`:t.kind===`outside`?`Участок выходит за край карты`:`Участок занят`:`Участок занят`}findPlacement(e,t,n){let r=d[e]||h[e];if(!r)return{ok:!1,reason:`Неизвестный объект`};let i=r.w||1,a=r.d||1,o=this._cellsForFootprint(t,n,i,a);if(!o)return{ok:!1,reason:`За границей города`};let c=[];for(let[e,t]of o){let n=this.tileBlock(e,t);n&&c.push({x:e,z:t,...n})}if(c.length)return{ok:!1,reason:this._placementError(c),w:i,d:a,cells:o,blocked:c.map(e=>({gx:e.x,gz:e.z,kind:e.kind,label:e.label}))};let l=this.findAccess(t,n,i,a);return l?{ok:!0,...l,w:i,d:a,cells:o,gx:t,gz:n}:{ok:!1,reason:i===a?`Нужна дорога рядом с участком`:`Нужна дорога с севера или юга участка`,w:i,d:a,cells:o}}findPlacementNear(e,t,n){let r=d[e];if(!r)return this.findPlacement(e,t,n);let i=r.w||1,a=r.d||1,o=t-Math.floor((i-1)/2),c=n-Math.floor((a-1)/2),l=[];for(let e=n-(a-1);e<=n;e++)for(let n=t-(i-1);n<=t;n++)l.push({ox:n,oz:e,score:Math.abs(n-o)+Math.abs(e-c)});l.sort((e,t)=>e.score-t.score||e.oz-t.oz||e.ox-t.ox);let u=null;for(let t of l){let n=this.findPlacement(e,t.ox,t.oz);if(t.ox===o&&t.oz===c&&(u=n),n.ok)return{...n,gx:t.ox,gz:t.oz,snapped:t.ox!==o||t.oz!==c}}return u||this.findPlacement(e,t,n)}placeBuildingNear(e,t,n){let r=this.findPlacementNear(e,t,n);return r.ok?this.placeBuilding(e,r.gx,r.gz):r}_makeBuildingRecord(e,t,n,i,a,o,c){let l=d[t],u=l.w,f=l.d,p=(n+(u-1)/2-r)*8,m=(i+(f-1)/2-r)*8,h=ne(a),g=j(t),_=g.slots.map((e,t)=>{let n=re(e.lx,e.lz,h),r=re(0,1,h);return{index:t,lx:e.lx,lz:e.lz,x:p+n.x,z:m+n.z,yaw:e.lyaw-h,out:r,by:null}}),v=null;if(g.bay){let e=re(g.bay.lx,g.bay.lz,h);v={x:p+e.x,z:m+e.z,yaw:g.bay.lyaw-h}}let y=this._sideRoadCells(n,i,u,f,a).find(e=>e.i===o);return{id:e,type:t,gx:n,gz:i,w:u,d:f,cx:p,cz:m,side:a,rotY:h,accessIdx:o,accessNodeId:y?y.nid:null,seq:c,slots:_,bay:v,waiting:0,taxT:5+this.rng()*14,incomeT:5+this.rng()*9,builtAt:this.time,name:l.name}}_placeBuildingRaw(e,t,n,r,i,a,o,c=null,l=!1){let u=this.genId(`b`),d=this._makeBuildingRecord(u,e,t,n,r,i,c??this.nextId++);for(let[e,t]of this._cellsForFootprint(d.gx,d.gz,d.w,d.d))this.tiles[t][e].bId=u;return this.buildings.set(u,d),this.buildingOrder.push(d),this.stats.buildingsBuilt=(this.stats.buildingsBuilt||0)+1,this.buildingDirty=!0,l||this.recalcPopulation(),d}placeBuilding(e,t,n){let r=d[e];if(!r)return{ok:!1,reason:`Неизвестный объект`};if(!this.isUnlocked(e))return{ok:!1,reason:`Откроется при ${r.unlockPop} жителях`};if(this.budget<r.cost)return{ok:!1,reason:`Недостаточно средств`};let i=this.findPlacement(e,t,n);if(!i.ok)return i;let a=this.pop||0;this.budget-=r.cost;let o=this.nextId++,c=this._placeBuildingRaw(e,t,n,i.side,i.idx,i.localX,i.accessNodeId,o,!0);this.rebuildGraph(),r.cat===`homes`&&this.spawnCarsForHome(c),e===`busstop`&&this.syncBusSystem(!0),this.recalcPopulation();for(let e of f){let t=d[e].unlockPop;a<t&&this.pop>=t&&this.emit(`unlock`,{type:e,name:d[e].name})}return this.emit(`built`,{btype:e,name:r.name,id:c.id}),{ok:!0,building:c}}upgradeCost(e){return!e||e.k!==`road`||e.lanes>=4?0:e.lanes===2?1800:2600}placeRoad(e,t,n=!1){let r=this.tileAt(e,t);if(!r)return{ok:!1,reason:`За границей города`};if(r.bId)return{ok:!1,reason:`Здесь стоит здание`};let i=r.k===`water`,a=!!n&&i;if(!(n&&i||r.k===`grass`))return{ok:!1,reason:i?`Через воду нужен мост`:`Здесь нельзя проложить дорогу`};let o=a?h.bridge.cost:h.road.cost;return this.budget<o?{ok:!1,reason:`Недостаточно средств`}:(this.budget-=o,r.k=`road`,r.lanes=2,r.bridge=a,r.sign=null,this.stats.roadsBuilt++,this.rebuildGraph(),this.emit(`roadChanged`),{ok:!0,cost:o,bridge:a})}upgradeRoad(e,t){let n=this.tileAt(e,t);if(!n||n.k!==`road`)return{ok:!1,reason:`Выберите дорогу для расширения`};if(n.lanes>=4)return{ok:!1,reason:`Уже 4 полосы — максимум`};let r=this.upgradeCost(n);return this.budget<r?{ok:!1,reason:`Недостаточно средств`}:(this.budget-=r,n.lanes+=1,this.rebuildGraph(),this.emit(`roadChanged`),this.emit(`upgraded`,{lanes:n.lanes,gx:e,gz:t}),{ok:!0,cost:r,lanes:n.lanes})}placeSign(e,t,n){let r=this.tileAt(e,t),i=h[n];return!r||r.k!==`road`?{ok:!1,reason:`Знак ставится на дорогу`}:r.sign===n?{ok:!1,reason:`Такой знак уже установлен`}:this.budget<i.cost?{ok:!1,reason:`Недостаточно средств`}:(this.budget-=i.cost,r.sign=n,this.rebuildGraph(),this.emit(`roadChanged`),this.emit(`signPlaced`,{name:i.name,gx:e,gz:t}),{ok:!0,cost:i.cost})}placeInterchange(e,t){if(this.budget<h.interchange.cost)return{ok:!1,reason:`Недостаточно средств`};for(let n=t-1;n<=t+1;n++)for(let t=e-1;t<=e+1;t++){let e=this.tileAt(t,n);if(!e)return{ok:!1,reason:`Развязка не помещается`};if(e.k!==`grass`||e.bId)return{ok:!1,reason:`Нужна свободная площадка 3×3`}}this.budget-=h.interchange.cost;for(let n=t-1;n<=t+1;n++)for(let r=e-1;r<=e+1;r++){let i=r-e,a=n-t,o=`corner`,c=null;i===0&&a===0?o=`center`:i===0&&a===-1?(o=`port`,c=`N`):i===0&&a===1?(o=`port`,c=`S`):i===1&&a===0?(o=`port`,c=`E`):i===-1&&a===0&&(o=`port`,c=`W`),this.tiles[n][r]={k:`interchange`,ix:e,iz:t,role:o,side:c}}return this.interchanges.push({ix:e,iz:t}),this.rebuildGraph(),this.emit(`interchangePlaced`,{ix:e,iz:t}),{ok:!0}}_edgesTouchingNodes(e){let t=new Set;for(let[n,r]of this.edges)(e.has(r.from)||e.has(r.to))&&t.add(n);return t}_buildingsOnNodes(e){let t=[];for(let n of this.buildingOrder)e.has(n.accessNodeId)&&t.push(n);return t}_trafficBlocksRemoval(e){let t=this._edgesTouchingNodes(e);for(let[t,n]of this.nodeLocks)if(e.has(t)&&this.vehicles?.has(n))return!0;if(!this.vehicles)return!1;for(let e of this.vehicles.values())if(e.edgeId&&t.has(e.edgeId)||e.cleared&&e.nextEdgeId&&t.has(e.nextEdgeId)||e.transition&&e.transition.nextEdgeId&&t.has(e.transition.nextEdgeId))return!0;return!1}_refund(e){this.budget+=Math.round(e)}removeRoadTile(e,t,n=!1){let r=this.tileAt(e,t);if(!r||r.k!==`road`)return{ok:!1,reason:`Здесь нет дороги`};let i=`t:${e},${t}`,a=new Set([i]),o=this._buildingsOnNodes(a);if(o.length&&!o.every(e=>this._sideRoadCells(e.gx,e.gz,e.w,e.d,e.side).some(e=>e.nid!==i)))return{ok:!1,reason:`Это единственный въезд к зданию. Сначала снесите здание`};if(this._trafficBlocksRemoval(a))return{ok:!1,reason:`По дороге едет транспорт — подождите секунду`};let c=r.bridge?1100:300+(r.lanes-2)*500,l=!!r.bridge;return delete r.bridge,delete r.lanes,delete r.sign,l&&this.isRiverWater(e,t)?(r.k=`water`,r.sign=null):r.k=`grass`,n||(this._refund(c),this.rebuildGraph(),this.syncBusSystem(!1),this.emit(`roadChanged`)),{ok:!0,refund:c}}removeInterchange(e,t,n=!1){let r=this.interchanges.findIndex(n=>n.ix===e&&n.iz===t);if(r<0)return{ok:!1,reason:`Здесь нет развязки`};let i=new Set([`N`,`E`,`S`,`W`].map(n=>`p:${e},${t}:${n}`));if(this._buildingsOnNodes(i).length)return{ok:!1,reason:`К развязке примыкает здание. Сначала снесите его`};if(this._trafficBlocksRemoval(i))return{ok:!1,reason:`По развязке едет транспорт — подождите секунду`};for(let n=t-1;n<=t+1;n++)for(let r=e-1;r<=e+1;r++){let i=this.tiles[n][r];i.k===`interchange`&&i.ix===e&&i.iz===t&&(this.tiles[n][r]={k:`grass`})}return this.interchanges.splice(r,1),n||(this._refund(h.interchange.cost*.35),this.rebuildGraph(),this.syncBusSystem(!0),this.emit(`roadChanged`)),{ok:!0}}bulldozeBuilding(e,t=!1){let n=this.buildings.get(e);if(!n)return{ok:!1,reason:`Здание не найдено`};let r=d[n.type],i=n.accessNodeId,a=n.cx,o=n.cz;if(n.type===`busstop`&&this.vehicles)for(let e of[...this.vehicles.values()])e.kind===`bus`&&this.despawnVehicle(e,!0);if(this.vehicles){for(let t of[...this.vehicles.values()])if(t.kind!==`bus`){if(t.homeId===e)this.despawnVehicle(t,!0);else if(t.destId===e||t.goal&&t.goal.buildingId===e||t.parkedBuildingId===e&&(t.parkedAt===`dest`||t.parkedAt===`curb`)){if(t.slotRef&&this._slotOf(t.slotRef)?.by===t.id&&(this._slotOf(t.slotRef).by=null),t.slotRef=null,t.parkedAt===`stop`)continue;this.redirectVehicleHome(t,i,a,o)}}}for(let[t,r]of this._cellsForFootprint(n.gx,n.gz,n.w,n.d)){let n=this.tiles[r][t];n.bId===e&&(n.bId=null,delete n.bId)}for(let e of n.slots)e.by&&!this.vehicles?.has(e.by)&&(e.by=null);return this.buildings.delete(e),this.buildingOrder=this.buildingOrder.filter(t=>t.id!==e),this.buildingDirty=!0,t||(this._refund(r.cost*.4),this.recalcPopulation(),n.type===`busstop`&&this.syncBusSystem(!0),this.syncBusSystem(!1),this.emit(`demolished`,{name:r.name})),{ok:!0,refund:r.cost*.4}}bulldoze(e,t){let n=this.tileAt(e,t);if(!n)return{ok:!1,reason:`За границей города`};let r;return n.bId?this.buildings.has(n.bId)?r=this.bulldozeBuilding(n.bId):(delete n.bId,this.roadDirty=!0,r={ok:!0,refund:0}):r=n.k===`interchange`?this.removeInterchange(n.ix,n.iz):n.k===`road`?this.removeRoadTile(e,t):{ok:!1,reason:`Здесь нечего сносить`},r.ok&&this.emit(`roadChanged`),r}rebuildGraph(){this.vers++;let e=this.lanes||new Map,t=this.centerUse||new Map;this.nodes=new Map,this.edges=new Map,this.out=new Map,this.inEdges=new Map;for(let e=0;e<320;e++)for(let t=0;t<320;t++){let r=this.tiles[e][t];if(r.k!==`road`)continue;let a=`t:${t},${e}`,o=i(t,e),c={id:a,kind:`tile`,gx:t,gz:e,x:o.x,z:o.z,lanes:r.lanes||2,bridge:!!r.bridge,elev:r.bridge?n:0,signal:r.sign===`signal`,sign:r.sign||null,mainAxis:null,tile:r};this.nodes.set(a,c)}for(let e of this.interchanges){let t=i(e.ix,e.iz);for(let n of[`N`,`W`,`S`,`E`]){let r=te[n],i=`p:${e.ix},${e.iz}:${n}`;this.nodes.set(i,{id:i,kind:`port`,ix:e.ix,iz:e.iz,side:n,x:t.x+r[0]*8,z:t.z+r[1]*8,lanes:null,bridge:!1,elev:0,signal:!1,sign:null,mainAxis:null,center:t,tile:null})}}for(let e of this.nodes.keys())this.out.set(e,[]),this.inEdges.set(e,[]);for(let e of[...this.nodes.values()])if(e.kind===`tile`)for(let t of M){let n=e.gx+t.dx,r=e.gz+t.dz,i=this.nodeIdAt(n,r);i&&i!==e.id&&(this._addRoadEdge(e.id,i),this._addRoadEdge(i,e.id))}for(let e of this.interchanges){let t=i(e.ix,e.iz),n=[`N`,`W`,`S`,`E`];for(let r=0;r<4;r++){let i=this.nodes.get(`p:${e.ix},${e.iz}:${n[r]}`),a=this.nodes.get(`p:${e.ix},${e.iz}:${n[(r+1)%4]}`),o={id:`${i.id}>${a.id}`,from:i.id,to:a.id,type:`ring`,lanes:1,lanesPerDir:1,width:3,length:fe,axis:`ring`,elevFrom:0,elevTo:0,dx:0,dz:0,ringStartAngle:-Math.PI/2-Math.PI/2*r,cx:t.x,cz:t.z};this._registerEdge(o)}}for(let e of this.nodes.values()){if(e.kind!==`tile`||e.sign!==`main`)continue;let t=0,n=0;for(let r of this.out.get(e.id)||[]){let e=this.edges.get(r);e.type!==`ring`&&(e.axis===`x`?t+=e.lanes:n+=e.lanes)}e.mainAxis=t>=n?`x`:`z`}let r=new Map;for(let[t,n]of e){let e=t.slice(0,t.lastIndexOf(`#`));if(!this.edges.has(e))continue;let i=n.filter(e=>!this.vehicles||this.vehicles.has(e.id));i.length&&r.set(t,i)}this.lanes=r;let a=new Map;for(let[e,n]of t){let t=this.edges.get(n.dir);t&&n.count>0&&this.edges.get(`${t.to}>${t.from}`)&&a.set(e,n)}this.centerUse=a,this.roadDirty=!0}_addRoadEdge(e,t){let n=`${e}>${t}`;if(this.edges.has(n))return;let r=this.nodes.get(e),i=this.nodes.get(t);if(!r||!i)return;let a=i.x-r.x,o=i.z-r.z,c=Math.hypot(a,o),l=Math.min(r.lanes??i.lanes??2,i.lanes??r.lanes??2);l=Math.max(2,Math.min(4,l));let u={id:n,from:e,to:t,type:`road`,lanes:l,lanesPerDir:l===4?2:1,width:ie(l),length:c,axis:Math.abs(a)>Math.abs(o)?`x`:`z`,elevFrom:r.elev||0,elevTo:i.elev||0,dx:a,dz:o};this._registerEdge(u)}_registerEdge(e){this.edges.set(e.id,e),this.out.get(e.from)?.push(e.id),this.inEdges.get(e.to)?.push(e.id)}findPath(e,t){if(!this.nodes.has(e)||!this.nodes.has(t))return null;if(e===t)return[];let n=new Map([[e,0]]),r=new Map,i=new me;for(i.push({id:e,d:0});i.size;){let e=i.pop();if(!(e.d>(n.get(e.id)??1/0)+1e-9)){if(e.id===t)break;for(let t of this.out.get(e.id)||[]){let a=this.edges.get(t),o=a.type===`ring`?a.length*.9:(a.length+3)*(a.lanes===2?1:a.lanes===3?.9:.82),c=e.d+o;c<(n.get(a.to)??1/0)-1e-9&&(n.set(a.to,c),r.set(a.to,{node:e.id,edgeId:t}),i.push({id:a.to,d:c}))}}}if(!n.has(t))return null;let a=[],o=t,c=0;for(;o!==e&&c++<1e4;){let e=r.get(o);if(!e)return null;a.push(e.edgeId),o=e.node}if(o!==e)return null;a.reverse();for(let e=0;e<a.length;e++){let t=this.edges.get(a[e]);if(!t||e>0&&this.edges.get(a[e-1]).to!==t.from)return null}return a}laneOffset(e,t){if(e.type===`ring`||t===`C`)return 0;let n=e.width;if(e.lanes===3)return n/3;let r=n/e.lanes;return(Number(t)+.5)*r}_turnToward(e,t,n){if(e==null||!Number.isFinite(e))return t;let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return Math.abs(r)<=n?t:e+Math.sign(r)*n}edgeSample(e,t,n=`0`){if(e.type===`ring`){let n=e.ringStartAngle-Math.max(0,Math.min(e.length,t))/e.length*(Math.PI/2);return{x:e.cx+Math.cos(n)*N,y:.14,z:e.cz+Math.sin(n)*N,yaw:Math.atan2(-Math.cos(n),Math.sin(n)),pitch:0}}let r=e.length,i=Math.max(0,Math.min(1,t/r)),a=e.dx/r,o=-(e.dz/r),c=a,l=this.laneOffset(e,n),u=this.nodes.get(e.from),d=this.nodes.get(e.to),f=u?.elev||0,p=d?.elev||0,m=i,h=(p-f)/r;return{x:u.x+e.dx*i+o*l,y:.14+f+(p-f)*m,z:u.z+e.dz*i+c*l,yaw:Math.atan2(e.dz,e.dx),pitch:Math.atan(h)}}stopPosFor(e,t){return Math.max(.05,e.length-ue-t.len/2)}edgeTravelDir(e,t,n=`0`){if(e.type!==`ring`){let t=e.length||1;return{x:e.dx/t,z:e.dz/t}}let r=this.edgeSample(e,Math.max(0,t-.6),n),i=this.edgeSample(e,Math.min(e.length,t+.6),n),a=i.x-r.x,o=i.z-r.z,c=Math.hypot(a,o)||1;return{x:a/c,z:o/c}}laneKey(e,t){return`${e}#${t}`}laneCandidates(e){return e.type===`ring`||e.lanesPerDir===1?[`0`]:Array.from({length:e.lanesPerDir},(e,t)=>String(t))}undirectedKey(e){return e.from<e.to?`${e.from}|${e.to}`:`${e.to}|${e.from}`}_centerLaneKey(e){return`${e.id}#C`}axisForApproach(e,t){return t.type===`ring`?`ring`:t.axis}isGreen(e,t,n=this.time){if(!e.signal||t.type===`ring`||t.axis===`ring`)return!0;let r=(n%16+16)%16;return t.axis===`x`?r<7:r>=8&&r<15}signalPhase(e=this.time){let t=(e%16+16)%16;return t<7?{axis:`x`,color:`green`}:t<8?{axis:`x`,color:`yellow`}:t<15?{axis:`z`,color:`green`}:{axis:`z`,color:`yellow`}}hasMainApproach(e,t){for(let n of this.inEdges.get(e.id)||[]){let e=this.edges.get(n);if(e.type!==`ring`&&e.axis===t)for(let e of[`0`,`1`,`C`]){let t=this.lanes.get(this.laneKey(n,e));if(t&&t.some(e=>e.s>1))return!0}}return!1}_ringCarNear(e){for(let t of this.inEdges.get(e.id)||[]){if(this.edges.get(t).type!==`ring`)continue;let e=this.lanes.get(this.laneKey(t,`0`));if(e&&e.length)return!0}return!1}_slotOf(e){return e&&this.buildings.get(e.buildingId)?.slots?.[e.index]||null}releaseSlotRef(e){if(!e.slotRef)return;let t=this._slotOf(e.slotRef);t&&t.by===e.id&&(t.by=null),e.slotRef=null}findFreeHomeSlot(e,t){if(!e)return-1;let n=e.slots[t.homeSlotIndex];if(n&&(!n.by||n.by===t.id))return n.index;let r=e.slots.find(e=>!e.by||e.by===t.id);return r?r.index:-1}ensureGoalReservation(e){let t=e.goal;if(!t)return!1;if(t.kind===`stop`)return!!this.buildings.get(t.buildingId);if(t.kind===`dest`)return!!this._slotOf({buildingId:t.buildingId,index:t.slotIndex});if(t.kind===`home`){let n=this.buildings.get(t.buildingId);if(!n)return!1;if(e.slotRef&&e.slotRef.buildingId===t.buildingId&&e.slotRef.index===t.slotIndex)return!0;let r=n.slots[t.slotIndex];if(!r)return!1;if(r.by&&r.by!==e.id){let r=this.findFreeHomeSlot(n,e);if(r<0)return!1;t.slotIndex=r}let i=n.slots[t.slotIndex];return this.releaseSlotRef(e),i.by=e.id,e.slotRef={buildingId:n.id,index:t.slotIndex},!0}return!1}_newVehicle(e,t){let n={id:this.genId(`v`),kind:e,model:t.model||null,color:t.color??0xf2f3f5,len:t.len,wid:t.wid,hgt:t.hgt??null,homeId:t.homeId??null,homeSlotIndex:t.homeSlotIndex??0,state:`parked`,parkedAt:null,parkedBuildingId:null,parkOut:null,edgeId:null,laneKey:null,laneCode:null,s:0,speed:0,cleared:!1,nodeId:null,nextLaneCode:null,nextEdgeId:null,nextEdges:[],goal:null,destId:null,timer:0,transition:null,centerNextKey:null,centerCurrentKey:null,slotRef:null,anchorNode:null,needReroute:!1,x:0,y:.14,z:0,yaw:0,pitch:0,stopIndex:-1,passengers:0};return this.vehicles.set(n.id,n),n}spawnCarsForHome(e,t=!1){let n=d[e.type];if(!n||!n.cars)return;let r=[];for(let e of _)for(let t=0;t<e.weight;t++)r.push(e);let i=Math.min(n.cars,e.slots.length);for(let n=0;n<i;n++){let i=e.slots[n];if(!i)break;let a=r[Math.floor(this.rng()*r.length)],o=this._newVehicle(`car`,{model:a.name,color:a.name===`taxi`?0xf0c419:v[Math.floor(this.rng()*v.length)],len:a.len,wid:a.wid,hgt:a.hgt,homeId:e.id,homeSlotIndex:n});i.by=o.id,o.slotRef={buildingId:e.id,index:n},o.state=`parked`,o.parkedAt=`home`,o.parkedBuildingId=e.id,o.anchorNode=e.accessNodeId,o.x=i.x,o.z=i.z,o.y=.14,o.yaw=i.yaw,o.parkOut=i.out,o.timer=t?2.5+this.rng()*11:1.5+this.rng()*4}}despawnVehicle(e,t=!1){if(e){if(e.laneKey){let t=this.lanes.get(e.laneKey);if(t){let n=t.indexOf(e);n>=0&&t.splice(n,1)}}this.nodeLocks.get(e.nodeId)===e.id&&this.nodeLocks.delete(e.nodeId),e.transition?.lockedNodeId&&this.nodeLocks.get(e.transition.lockedNodeId)===e.id&&this.nodeLocks.delete(e.transition.lockedNodeId),this.releaseCenterNext(e),this._releaseCenterCurrent(e),e.slotRef&&this._slotOf(e.slotRef)?.by===e.id&&(this._slotOf(e.slotRef).by=null),e.slotRef=null,this.vehicles.delete(e.id),t||(this.buildingDirty=!1)}}releaseCenterNext(e){if(!e.centerNextKey)return;let t=this.centerUse.get(e.centerNextKey);t&&(--t.count,t.count<=0&&this.centerUse.delete(e.centerNextKey)),e.centerNextKey=null}_releaseCenterCurrent(e){if(!e.centerCurrentKey)return;let t=this.centerUse.get(e.centerCurrentKey);t&&(--t.count,t.count<=0&&this.centerUse.delete(e.centerCurrentKey)),e.centerCurrentKey=null}_entryGap(e,t){let n=this.lanes.get(this.laneKey(e.id,t));return!n||!n.length?1e5:n[n.length-1].s}laneHasSpace(e,t,n){let r=this.lanes.get(this.laneKey(e.id,t));if(!r||!r.length)return!0;let i=r[r.length-1];return i.edgeId!==e.id||+i.s-(i.len+n)/2>=.44999900000000004}chooseLane(e,t){if(!e)return null;let n=[];for(let r of this.laneCandidates(e))if(this.laneHasSpace(e,r,t.len)){let t=this._entryGap(e,r);n.push({code:r,gap:t,centerKey:null})}if(e.type===`road`&&e.lanes===3){let r=this.undirectedKey(e),i=this.centerUse.get(r);(!i||i.dir===e.id)&&this.laneHasSpace(e,`C`,t.len)&&n.push({code:`C`,gap:this._entryGap(e,`C`)+.35,centerKey:r})}if(!n.length)return null;n.sort((e,t)=>t.gap-e.gap);let r=n[0];if(r.code===`C`){this.releaseCenterNext(t);let n=this.centerUse.get(r.centerKey);n||(n={dir:e.id,count:0},this.centerUse.set(r.centerKey,n)),n.count+=1,t.centerNextKey=r.centerKey}return r.code}_addToLane(e,t,n){let r=this.laneKey(t.id,n),i=this.lanes.get(r);i||(i=[],this.lanes.set(r,i)),i.push(e),e.laneKey=r}chooseDestination(e){let t={shop:5,kiosk:2.4,farm:3,bath:1.6,factory:2.8},n=0;for(let e of this.buildingOrder)m.includes(e.type)&&e.accessNodeId&&e.slots.some(e=>!e.by)&&(n+=t[e.type]||1);if(n<=0)return null;for(let r=0;r<8;r++){let r=this.rng()*n,i=null;for(let e of this.buildingOrder)if(m.includes(e.type)&&e.accessNodeId&&e.slots.filter(e=>!e.by).length&&(r-=t[e.type]||1,r<=0)){i=e;break}if(!i||this.findPath(e.accessNodeId,i.accessNodeId)===null)continue;let a=i.slots.filter(e=>!e.by),o=a[Math.floor(this.rng()*a.length)];return{b:i,slotIndex:o.index}}return null}nearestBusStop(e){if(!this.busSystemActive)return null;let t=null,n=1/0;for(let r of this.busStops){if(!r.accessNodeId||r.waiting>=14)continue;let i=Math.hypot(r.cx-e.cx,r.cz-e.cz);i<=34&&i<n&&(t=r,n=i)}return t}goalWorldPos(e){if(!e)return null;let t=this.buildings.get(e.buildingId);if(!t)return null;if(e.kind===`stop`)return t.bay?{x:t.bay.x,y:.14,z:t.bay.z,yaw:t.bay.yaw}:null;let n=t.slots[e.slotIndex];return n?{x:n.x,y:.14,z:n.z,yaw:n.yaw,out:n.out}:null}tryBeginDeparture(e,t){if(e.state!==`parked`)return!1;let n=e.goal,r=this.nodes.get(t);if(!n||!r||this.nodeLocks.has(t))return!1;let i=e._plannedEdges||null;e._plannedEdges=null;let a=i||this.findPath(t,n.nodeId);if(a===null)return!1;let o=null,c=null,l=null,u=0;if(a.length){if(o=this.edges.get(a[0]),!o||o.from!==t)return!1;let n=o.dx/o.length,i=o.dz/o.length,d=(e.x-r.x)*n+(e.z-r.z)*i,f=0;for(;d>o.length+.25&&f+1<a.length;){let e=this.edges.get(a[f+1]);if(!e||e.from!==o.to||e.type!==`road`)break;d-=o.length,f++,o=e,n=o.dx/o.length,i=o.dz/o.length}f>0&&(a=a.slice(f));let p=this.nodes.get(o.from);if(d=(e.x-p.x)*n+(e.z-p.z)*i,u=Math.max(0,Math.min(o.length*.8,d)),u<.5&&(u=0),c=this.chooseLane(o,e),c===null)return!1;let m=this.edgeSample(o,u,c);l={x:m.x,y:m.y,z:m.z}}else{if(n.nodeId!==t)return!1;let e=this.goalWorldPos(n);if(!e)return!1;l={x:e.x,y:e.y,z:e.z}}if(n.kind===`home`&&!this.ensureGoalReservation(e))return this.releaseCenterNext(e),!1;n.kind===`dest`&&e.slotRef&&(e.slotRef.buildingId!==n.buildingId||e.slotRef.index!==n.slotIndex)&&(this.releaseSlotRef(e),e.slotRef={buildingId:n.buildingId,index:n.slotIndex}),this.nodeLocks.set(t,e.id);let d={x:e.x,y:e.y??.14,z:e.z},f=(e.parkedAt===`home`||e.parkedAt===`dest`)&&e.parkOut,p=!!(e.kind===`car`&&f),m=o?this.edgeTravelDir(o,u,c):null,h=l.x-d.x,g=l.z-d.z,_=Math.hypot(h,g),v;if(m&&_>.4){let r=h/_,i=g/_;f?(r=e.parkOut.x,i=e.parkOut.z):e.yaw!=null&&(r=Math.cos(e.yaw),i=Math.sin(e.yaw)),r*h+i*g<-.05&&(r=h/_,i=g/_);let a=Math.hypot(r,i)||1;r/=a,i/=a;let y=Math.max(.6,Math.min(p?2.9:2.2,_*.48)),b=h*m.x+g*m.z,x=Math.max(.12,Math.min(2.6,Math.max(0,b)*.55)),S={x:d.x+r*y,y:d.y,z:d.z+i*y},C={x:l.x-m.x*x,y:l.y,z:l.z-m.z*x},w={x:l.x,y:l.y,z:l.z},T=Math.hypot(S.x-d.x,S.z-d.z)+Math.hypot(C.x-S.x,C.z-S.z)+Math.hypot(w.x-C.x,w.z-C.z),E=Math.max(p?1.25:.6,Math.min(2.6,T/(e.kind===`bus`?4.6:5.6)+(p?.6:.22)));v={p0:d,p1:S,p2:C,p3:w,t:0,dur:E,speed:Math.min(9.5,T/Math.max(.2,E)),nextEdgeId:o.id,nextLaneCode:c,enterS:u,reverseStart:p,fromNodeId:t,toNodeId:n.nodeId,isDeparture:!0,lockedNodeId:t,forcedCurb:!1}}else{let r={x:d.x+h*.35,y:.2,z:d.z+g*.35},i={x:l.x,y:l.y,z:l.z},u=Math.hypot(r.x-d.x,r.z-d.z)+Math.hypot(i.x-r.x,i.z-r.z),f=Math.max(p?1.1:.55,Math.min(2.4,_/(e.kind===`bus`?4.6:5.4)+(p?.55:.22))+(a.length===0?.25:0));v={p0:d,p1:r,p2:i,t:0,dur:f,speed:Math.min(9.5,u/Math.max(.2,f)),nextEdgeId:o?o.id:null,nextLaneCode:c,reverseStart:p,fromNodeId:t,toNodeId:n.nodeId,isDeparture:!0,lockedNodeId:t,forcedCurb:!1}}return e.state=`transition`,e.transition=v,e.edgeId=null,e.laneKey=null,e.laneCode=null,e.s=0,e.speed=0,e.cleared=!1,e.nodeId=t,e.nextEdgeId=null,e.nextLaneCode=null,e.nextEdges=o?a.slice(1):[],e.destId=n.kind===`dest`?n.buildingId:null,e.parkedAt=null,e.parkedBuildingId=null,e.parkOut=null,e.timer=0,e.anchorNode=t,e.needReroute=!1,e.slotCode=c,e.cruise=!1,!0}tryPlanCruise(e,t){let n={shop:5,farm:3,factory:2.4},r=this.buildingOrder.filter(e=>m.includes(e.type)&&e.accessNodeId&&e.id!==t.id);if(!r.length)return!1;for(let i=0;i<5;i++){let i=0;for(let e of r)i+=n[e.type]||1;let a=this.rng()*i,o=null;for(let e of r)if(a-=n[e.type]||1,a<=0){o=e;break}if(!o)continue;let c=this.findPath(t.accessNodeId,o.accessNodeId),l=this.findPath(o.accessNodeId,t.accessNodeId);if(!c||!l||c.length+l.length<2)continue;let u=this.findFreeHomeSlot(t,e);return u<0?!1:(e.goal={buildingId:t.id,slotIndex:u,nodeId:t.accessNodeId,kind:`home`},e.destId=o.id,e._plannedEdges=[...c,...l],this.tryBeginDeparture(e,t.accessNodeId)?(e.destId=o.id,e.cruise=!0,!0):(e.goal=null,e.destId=null,!1))}return!1}tryStartHomeTrip(e){let t=this.buildings.get(e.homeId);if(!t||!t.accessNodeId){e.timer=1.5;return}if(this.busSystemActive&&this.rng()<.42){let n=this.nearestBusStop(t);if(n){n.waiting+=1,this.stats.busTripsAvoided+=1,e.timer=8+this.rng()*9;return}}let n=this.chooseDestination(t);if(!n){e.timer=2.2+this.rng()*2.4;return}let r=n.b.slots[n.slotIndex];!r||r.by?e.timer=.5:(r.by=e.id,e.goal={buildingId:n.b.id,slotIndex:n.slotIndex,nodeId:n.b.accessNodeId,kind:`dest`},e.destId=n.b.id,this.tryBeginDeparture(e,t.accessNodeId)?this.stats.trips+=1:(r.by===e.id&&(r.by=null),e.goal=null,e.destId=null,e.timer=.45))}tryReturnHome(e){let t=this.buildings.get(e.homeId);if(!t||!t.accessNodeId){e.timer=1.5;return}let n=this.findFreeHomeSlot(t,e);if(n<0){e.timer=1.2;return}let r=e.anchorNode||e.parkedBuildingId&&this.buildings.get(e.parkedBuildingId)?.accessNodeId;r?(e.goal={buildingId:t.id,slotIndex:n,nodeId:t.accessNodeId,kind:`home`},e.destId=null,this.tryBeginDeparture(e,r)?this.stats.trips+=1:(e.goal=null,e.timer=.45)):e.timer=1.2}tryReturnFromCurb(e){let t=this.buildings.get(e.homeId);if(!t||!t.accessNodeId||!e.anchorNode){e.timer=1;return}let n=this.findFreeHomeSlot(t,e);n<0?e.timer=1.2:(e.goal={buildingId:t.id,slotIndex:n,nodeId:t.accessNodeId,kind:`home`},e.destId=null,this.tryBeginDeparture(e,e.anchorNode)?this.stats.trips+=1:e.timer=.45)}redirectVehicleHome(e,t){if(!e||e.kind===`bus`)return;let n=this.buildings.get(e.homeId);!n||!n.accessNodeId?this.despawnVehicle(e,!0):(e.parkedAt!==`home`||e.parkedBuildingId!==n.id)&&(e.state===`parked`?(this.releaseSlotRef(e),e.goal={buildingId:n.id,slotIndex:e.homeSlotIndex,nodeId:n.accessNodeId,kind:`home`},e.destId=null,e.parkedAt=`curb`,e.parkedBuildingId=null,e.parkOut=null,e.anchorNode=t,e.timer=0,e.nextEdges=[],e.needReroute=!1):e.state===`drive`?(e.cleared&&e.nodeId&&this.nodeLocks.get(e.nodeId)===e.id&&this.nodeLocks.delete(e.nodeId),e.cleared=!1,e.nodeId=null,e.nextEdgeId=null,e.nextLaneCode=null,this.releaseCenterNext(e),this.releaseSlotRef(e),e.goal={buildingId:n.id,slotIndex:e.homeSlotIndex,nodeId:n.accessNodeId,kind:`home`},e.destId=null,e.nextEdges=[],e.needReroute=!0):e.state===`transition`&&(this.releaseSlotRef(e),e.goal={buildingId:n.id,slotIndex:e.homeSlotIndex,nodeId:n.accessNodeId,kind:`home`},e.destId=null,e.nextEdges=[],e.needReroute=!0,e.transition.nextEdgeId||(e.transition.forcedCurb=!0)))}_fallbackGoal(e){if(!e.goal)return!1;if(e.goal.kind!==`home`&&e.homeId){let t=this.buildings.get(e.homeId);if(t&&t.accessNodeId&&t.id!==e.goal.buildingId)return this.releaseSlotRef(e),e.goal={buildingId:t.id,slotIndex:e.homeSlotIndex,nodeId:t.accessNodeId,kind:`home`},e.destId=null,!0}return!1}recalcNext(e,t){if(!e.goal)return!1;let n=this.findPath(t,e.goal.nodeId);return n===null&&e._fallbackGoal(e)&&(n=this.findPath(t,e.goal.nodeId)),n!==null&&(e.nextEdges=n,!0)}tryAcquire(e,t){if(e.cleared)return;let n=this.nodes.get(t.to);if(n&&!this.nodeLocks.has(n.id)&&this.isGreen(n,t,this.time)&&!(n.sign===`main`&&n.mainAxis&&t.type!==`ring`&&t.axis!==n.mainAxis&&this.hasMainApproach(n,n.mainAxis))&&!(n.kind===`port`&&t.type!==`ring`&&this._ringCarNear(n))){if(e.nextEdges.length){let n=this.edges.get(e.nextEdges[0]);if((!n||n.from!==t.to)&&!this.recalcNext(e,t.to))return}if(e.nextEdges.length||t.to===e.goal?.nodeId||this.recalcNext(e,t.to)){if(e.nextEdges.length){let r=this.edges.get(e.nextEdges[0]);if(!r||r.from!==t.to){if(!this.recalcNext(e,t.to))return;r=this.edges.get(e.nextEdges[0])}if(r){let t=this.chooseLane(r,e);if(t===null)return;this.nodeLocks.set(n.id,e.id),e.nodeId=n.id,e.cleared=!0,e.nextEdgeId=r.id,e.nextLaneCode=t;return}}(this.ensureGoalReservation(e)||this._fallbackGoal(e)&&e.nextEdges.length&&this.ensureGoalReservation(e))&&(this.nodeLocks.set(n.id,e.id),e.nodeId=n.id,e.cleared=!0,e.nextEdgeId=null,e.nextLaneCode=null)}}}update(e){if(this.status!==`active`)return;let t=Math.max(0,Math.min(e,.6));for(;t>1e-6&&this.status===`active`;){let e=Math.min(1/30,t);this._step(e),t-=e}}_step(e){this.time+=e,this._tickEconomy(e);for(let t of this.vehicles.values())t.state===`parked`&&this._parkedTick(t,e);for(let t of this.vehicles.values())t.state===`transition`&&this._advanceTransition(t,e);for(let t of Array.from(this.lanes.values())){if(!t.length)continue;let n=t.slice(),r=n[0];if(r&&r.state===`drive`&&!r.cleared){let e=this.edges.get(r.edgeId);if(e){let t=this.stopPosFor(e,r);r.s>=t-de&&this.tryAcquire(r,e)}}for(let t=0;t<n.length;t++){let r=n[t];if(r.state!==`drive`)continue;let i=this.edges.get(r.edgeId);if(!i){this._recoverMissingEdge(r);continue}let a=this.stopPosFor(i,r),o=t>0?n[t-1]:null,c=1/0,l=0;if(o&&(c=o.s-r.s-(o.len+r.len)/2,l=o.speed||0),!r.cleared){let e=a-r.s;e<c&&(c=e,l=0)}let u=this._desiredSpeed(i,r),d=u,f=a-r.s;if(f<26){let e=this._turnTargetSpeed(i,r);if(e<d){let t=Math.max(0,Math.min(1,f/26));d=e+(d-e)*t}}let p=this._idm(r.speed,d,Math.max(0,c),l),m=Math.max(0,r.speed+p*e);c<=.08&&m*e>Math.max(0,c)&&(m=0),!r.cleared&&c>1.2&&r.speed<.25&&(m=Math.max(m,1.2)),r.speed=Math.max(0,Math.min(u,m)),r.s=Math.min(a,r.s+r.speed*e),!r.cleared&&r.s>=a-1e-4&&(r.s=a,r.speed=0);let h=this.edgeSample(i,r.s,r.laneCode);r.x=h.x,r.y=h.y,r.z=h.z,r.yaw=this._turnToward(r.yaw,h.yaw,e*7.5);let g=h.pitch||0;if(r.pitch=(r.pitch||0)+(g-(r.pitch||0))*Math.min(1,e*7),r.cleared&&r.s>=a-1e-4){let e=this.lanes.get(r.laneKey);e&&e[0]===r&&this._startJunctionTransition(r,i,a)}}}this._updateMetrics(e)}_idm(e,t,n,r){if(n<=.03)return-9;let i=3.7,a=e-r,o=1.35+Math.max(0,e*.85+e*a/(2*Math.sqrt(i*5.2))),c=i*(1-(e/t)**4-(o/n)**2);return Math.max(-9,Math.min(i,c))}_desiredSpeed(e,t){let n;if(e.type===`ring`)n=7.4;else{let t=this.nodes.get(e.from),r=this.nodes.get(e.to),i=99;for(let e of[t,r])e&&e.sign!==`speedend`&&e.sign&&(i=Math.min(i,w(e.sign)));n=Math.min(10.6,i)}return t.kind===`bus`&&(n*=.88),n}_turnTargetSpeed(e,t){if(!t.nextEdges||!t.nextEdges.length)return e.to===t.goal?.nodeId?3.6:1/0;let n=this.edges.get(t.nextEdges[0]);if(!n)return 3.6;let r=this.edgeTravelDir(e,Math.max(0,e.length-1.5),t.laneCode||`0`),i=this.edgeTravelDir(n,.4,this.laneCandidates(n)[0]),a=r.x*i.x+r.z*i.z;return a>.995?1/0:7.8-5*Math.max(0,Math.min(1,(1-a)/2))}_parkedTick(e,t){e.timer-=t,e.timer>0||(e.kind===`bus`?e.parkedAt===`stop`?this._tryBusDepart(e):e.timer=1:e.parkedAt===`home`?this.tryStartHomeTrip(e):e.parkedAt===`dest`?this.tryReturnHome(e):e.parkedAt===`curb`?this.tryReturnFromCurb(e):e.timer=1)}_startJunctionTransition(e,t,n){let r=this.lanes.get(e.laneKey);if(r){let t=r.indexOf(e);t===0?r.shift():t>0&&r.splice(t,1)}this._releaseCenterCurrent(e);let i=this.edgeSample(t,n,e.laneCode),a=this.nodes.get(t.to),o=e.nextEdgeId,c=e.nextLaneCode,l=this.edgeTravelDir(t,n,e.laneCode),u,d,f=0,p=!1,m=.15;if(o){let n=this.edges.get(o);if(!n){this._recoverMissingEdge(e,t.to,i);return}let r=this.edgeTravelDir(n,0,c);u=this.edgeSample(n,0,c);let a=(u.x-i.x)*r.x+(u.z-i.z)*r.z;a<.75&&(f=Math.min(n.length*.45,.75-a),u=this.edgeSample(n,f,c),r=this.edgeTravelDir(n,f,c)),m=l.x*r.x+l.z*r.z,d={x:-r.x,z:-r.z}}else{let t=this.goalWorldPos(e.goal);if(!t)u={x:a.x,y:.14,z:a.z},d={x:-l.x,z:-l.z},p=!0;else{u={x:t.x,y:t.y,z:t.z};let e=t.yaw||0;d={x:-Math.cos(e),z:-Math.sin(e)}}}let h=u.x-i.x,g=u.z-i.z,_=Math.hypot(h,g),v=h*l.x+g*l.z,y=-(h*d.x+g*d.z),b=Math.min(2.9,Math.max(.45,_*.43)),x=Math.max(.12,o?Math.min(b,Math.max(0,v)*.88):b),S=Math.max(.12,Math.min(b,Math.max(0,y)*.88)),C={x:i.x+l.x*x,y:i.y,z:i.z+l.z*x},w={x:u.x+d.x*S,y:u.y,z:u.z+d.z*S},T=Math.hypot(C.x-i.x,C.z-i.z)+Math.hypot(w.x-C.x,w.z-C.z)+Math.hypot(u.x-w.x,u.z-w.z),E=o?.45+.55*Math.max(0,m):.4,D=Math.max(2.4,Math.min(9.6,(e.speed||0)*E)),O=Math.max(.3,Math.min(1.35,T/D));e.transition={p0:i,p1:C,p2:w,p3:u,t:0,dur:O,speed:Math.max(2,T/O),nextEdgeId:o,nextLaneCode:c,enterS:f,reverseStart:!1,fromNodeId:t.from,toNodeId:t.to,lockedNodeId:t.to,isDeparture:!1,forcedCurb:p},e.state=`transition`,e.edgeId=null,e.laneKey=null,e.laneCode=null,e.s=0,e.speed=Math.max(e.speed||0,2.2),e.cleared=!1,e.nodeId=null,e.nextEdgeId=null,e.nextLaneCode=null,e.anchorNode=t.to,e.needReroute=!1}_advanceTransition(e,t){let n=e.transition;if(!n)e.state=`parked`,e.timer=.5;else if(n.t+=t/n.dur,n.t<1){let r=n.t,i=1-r,a=n.p0,o=n.p1,c=n.p2,l=n.p3||n.p2;if(n.p3){let u=i*i,d=r*r;e.x=u*i*a.x+3*u*r*o.x+3*i*d*c.x+d*r*l.x,e.y=Math.max(.14,u*i*a.y+3*u*r*o.y+3*i*d*c.y+d*r*l.y),e.z=u*i*a.z+3*u*r*o.z+3*i*d*c.z+d*r*l.z;let f=3*u*(o.x-a.x)+6*i*r*(c.x-o.x)+3*d*(l.x-c.x),p=3*u*(o.y-a.y)+6*i*r*(c.y-o.y)+3*d*(l.y-c.y),m=3*u*(o.z-a.z)+6*i*r*(c.z-o.z)+3*d*(l.z-c.z),h=Math.hypot(f,m);if(h>1e-5){let i=Math.atan2(m,f),a=i;if(n.reverseStart){let e=Math.max(0,Math.min(1,(r-.14)/.68)),t=e*e*(3-2*e);a=i+Math.PI*(1-t)}e.yaw=this._turnToward(e.yaw,a,t*6.5);let o=Math.max(-.5,Math.min(.5,Math.atan2(p,h)));e.pitch=(e.pitch||0)+(o-(e.pitch||0))*Math.min(1,t*9)}}else{e.x=i*i*a.x+2*i*r*o.x+r*r*c.x,e.y=Math.max(.14,i*i*a.y+2*i*r*o.y+r*r*c.y),e.z=i*i*a.z+2*i*r*o.z+r*r*c.z;let l=2*i*(o.x-a.x)+2*r*(c.x-o.x),u=2*i*(o.z-a.z)+2*r*(c.z-o.z);if(l*l+u*u>1e-6){let i=Math.atan2(u,l),a=i;if(n.reverseStart){let e=Math.max(0,Math.min(1,(r-.14)/.68)),t=e*e*(3-2*e);a=i+Math.PI*(1-t)}e.yaw=this._turnToward(e.yaw,a,t*6.5)}e.pitch=0}e.speed=n.speed||4}else this.completeTransition(e)}completeTransition(e){let t=e.transition;if(t){if(e.transition=null,t.lockedNodeId&&this.nodeLocks.get(t.lockedNodeId)===e.id&&this.nodeLocks.delete(t.lockedNodeId),e.nodeId=null,e.cleared=!1,e.nextEdgeId=null,e.nextLaneCode=null,e.s=0,e.speed=0,t.nextEdgeId&&this.edges.has(t.nextEdgeId)){let n=this.edges.get(t.nextEdgeId);e.nextEdges[0]===t.nextEdgeId&&e.nextEdges.shift(),e.needReroute&&=(e.nextEdges=[],!1),e.centerCurrentKey=e.centerNextKey,e.centerNextKey=null,this.enterEdge(e,n,t.nextLaneCode,Math.max(2.4,(t.speed||4)*.92),t.enterS||0)}else this.releaseCenterNext(e),this._releaseCenterCurrent(e),this.arriveAtGoal(e,t.toNodeId,t)}}enterEdge(e,t,n,r=0,i=0){e.state=`drive`,e.edgeId=t.id,e.laneCode=n,e.s=i,e.speed=r,e.cleared=!1,e.nodeId=null,e.nextEdgeId=null,e.nextLaneCode=null,e.needReroute=!1,e.anchorNode=t.to,e.edgeId=t.id,this._addToLane(e,t,n);let a=this.edgeSample(t,i,n);e.x=a.x,e.y=a.y,e.z=a.z,e.yaw??=a.yaw,e.pitch??=0}arriveAtGoal(e,t,n=null){let r=!!n?.forcedCurb,i=e.goal,a=i?this.buildings.get(i.buildingId):null;if(r||!i||!a){if(e.edgeId=null,e.laneKey=null,e.laneCode=null,e.cleared=!1,e.nodeId=null,e.s=0,e.speed=0,e.nextEdges=[],e.nextEdgeId=null,e.nextLaneCode=null,e.needReroute=!1,e.state=`parked`,e.parkedAt=`curb`,e.parkedBuildingId=null,e.parkOut=null,e.anchorNode=t,e.timer=0,e.y=.14,e.pitch=0,!i||i.kind!==`home`){let t=this.buildings.get(e.homeId);e.goal=t&&t.accessNodeId?{buildingId:t.id,slotIndex:e.homeSlotIndex,nodeId:t.accessNodeId,kind:`home`}:null,e.destId=null,this.releaseSlotRef(e)}return}let o=this.goalWorldPos(i);if(!o)e.state=`parked`,e.parkedAt=`curb`,e.timer=0,e.anchorNode=t,e.y=.14,e.pitch=0;else if(e.edgeId=null,e.laneKey=null,e.laneCode=null,e.cleared=!1,e.nodeId=null,e.s=0,e.speed=0,e.nextEdges=[],e.nextEdgeId=null,e.nextLaneCode=null,e.needReroute=!1,e.anchorNode=t,e.x=o.x,e.y=o.y,e.z=o.z,e.yaw=o.yaw,e.pitch=0,e.kind===`bus`)this._busArrive(e,a,t);else if(e.state=`parked`,e.timer=0,i.kind===`home`){e.parkedAt=`home`,e.parkedBuildingId=a.id,e.parkOut=o.out||null;let t=d[a.type].dwell||[8e3,12e3];e.timer=t[0]/1e3+this.rng()*((t[1]-t[0])/1e3),e.goal=null,e.destId=null,e.cruise=!1}else{e.parkedAt=`dest`,e.parkedBuildingId=a.id,e.parkOut=o.out||null;let t=d[a.type].dwell||[1e4,15e3];e.timer=t[0]/1e3+this.rng()*((t[1]-t[0])/1e3)}}_recoverMissingEdge(e,t=null,n=null){if(e.laneKey){let t=this.lanes.get(e.laneKey);if(t){let n=t.indexOf(e);n>=0&&t.splice(n,1)}}e.nodeId&&this.nodeLocks.get(e.nodeId)===e.id&&this.nodeLocks.delete(e.nodeId),this.releaseCenterNext(e),this._releaseCenterCurrent(e);let r=t||e.anchorNode||this.buildings.get(e.homeId)?.accessNodeId;e.edgeId=null,e.laneKey=null,e.laneCode=null,e.nextEdges=[],e.nextEdgeId=null,e.nextLaneCode=null,e.cleared=!1,e.nodeId=null,e.speed=0,e.s=0,e.needReroute=!1,n&&(e.x=n.x,e.y=n.y,e.z=n.z),e.state=`parked`,e.parkedAt=`curb`,e.parkedBuildingId=null,e.parkOut=null,e.anchorNode=r,e.timer=0;let i=this.buildings.get(e.homeId);this.releaseSlotRef(e),e.goal=i&&i.accessNodeId&&r?{buildingId:i.id,slotIndex:e.homeSlotIndex,nodeId:i.accessNodeId,kind:`home`}:null,e.destId=null}_updateMetrics(e){let t=0,n=0,r=0;for(let e of this.vehicles.values())e.state===`drive`?(t+=1,r+=e.speed,e.speed>.75&&(n+=1)):e.state===`transition`&&(t+=1,n+=1,r+=e.transition?.speed||5.5);this.activeDrivers=t,this.flow=t>0?n/t:1,this.avgSpeed=t>0?r/t:0,this.mode===`hard`&&this.status===`active`?t>=5&&this.flow<.16?(this._clearT=0,this.jamSec+=e,!this.jamActive&&this.jamSec>=1.2&&(this.jamActive=!0,this.stats.jamCount=(this.stats.jamCount||0)+1,this.emit(`jamStart`,{seconds:300})),this.jamActive&&this.jamSec>=300&&this._triggerGameOver()):(this._clearT=(this._clearT||0)+e,this.jamActive&&this._clearT>=1.5?(this.jamActive=!1,this.jamSec=0,this.emit(`jamEnd`)):!this.jamActive&&this._clearT>=1.5&&(this.jamSec=0)):(this.jamActive=!1,this.jamSec=0)}_triggerGameOver(){this.status===`active`&&(this.status=`failed`,this.jamSec=300,this.emit(`gameover`,{mode:this.mode,name:this.name,pop:this.pop,budget:this.budget,time:this.time,stats:{...this.stats,cars:this.vehicles?.size||0}}))}syncBusSystem(e=!1,t=!1){let n=this.buildingOrder.filter(e=>e.type===`busstop`&&e.accessNodeId),r=n.map(e=>e.id).join(`,`),i=!1;if(n.length>=2){i=!0;for(let e=0;e<n.length;e++)if(this.findPath(n[e].accessNodeId,n[(e+1)%n.length].accessNodeId)===null){i=!1;break}}let a=i?Math.min(4,Math.max(1,Math.floor(n.length/2))):0,o=t||r!==this._busKey,c=[...this.vehicles?.values()||[]].filter(e=>e.kind===`bus`);if(this.busSystemActive,!e&&!t&&!o&&c.length===a&&(i||a===0))this.busStops=n,this.busRouteValid=i,this.busSystemActive=i&&a>0;else if(!e&&!t&&!o&&!i&&c.length===0)this.busStops=n,this.busRouteValid=!1,this.busSystemActive=!1;else{for(let e of c)this.despawnVehicle(e,!0);if(this.busStops=n,this.busRouteValid=i,this._busKey=r,this.busSystemActive=i&&a>0,this.busCount=a,!this.busSystemActive)!t&&n.length>=2&&!i&&this.emit(`busUnavailable`,{stops:n.length});else{for(let e=0;e<a;e++){let t=Math.floor(e*n.length/a),r=n[t],i=this._newVehicle(`bus`,{model:`bus`,color:y[e%y.length],len:9.4,wid:2.5,hgt:3.05,homeId:null,homeSlotIndex:0});i.state=`parked`,i.parkedAt=`stop`,i.parkedBuildingId=r.id,i.goal=null,i.stopIndex=t,i.passengers=0,i.x=r.bay.x,i.y=.14,i.z=r.bay.z,i.yaw=r.bay.yaw,i.anchorNode=r.accessNodeId,i.timer=3.4+e*2.1}this.stats.busLaunched=Math.max(this.stats.busLaunched||0,a),t||this.emit(`busLaunched`,{count:a,stops:n.length})}}}_tryBusDepart(e){let t=this.busStops;if(t.length<2){e.timer=2;return}let n=t.findIndex(t=>t.id===e.parkedBuildingId);n<0&&(n=Math.max(0,Math.min(t.length-1,e.stopIndex)));let r=t[(n+1)%t.length],i=t[n]?.accessNodeId||e.anchorNode;!r||!r.accessNodeId||!i?e.timer=1.5:(e.goal={buildingId:r.id,slotIndex:0,nodeId:r.accessNodeId,kind:`stop`},e.destId=null,this.tryBeginDeparture(e,i)?e.stopIndex=n:(e.goal=null,e.timer=.5))}_busArrive(e,t,n){e.state=`parked`,e.parkedAt=`stop`,e.parkedBuildingId=t.id,e.parkOut=null,e.anchorNode=n,e.goal=null,e.destId=null,e.passengers=0;let r=this.busStops.findIndex(e=>e.id===t.id);e.stopIndex=r>=0?r:e.stopIndex,t.bay&&(e.x=t.bay.x,e.y=.14,e.z=t.bay.z,e.yaw=t.bay.yaw);let i=Math.min(16,t.waiting||0);i>0&&(t.waiting-=i,this.stats.busRides=(this.stats.busRides||0)+i),e.passengers=i,e.timer=3.4+this.rng()*1.3+i*.07}getStats(){let e=0,t=0,n=0;for(let r of this.vehicles.values())r.kind===`bus`?t+=1:e+=1,r.state===`drive`&&r.speed>.75&&(n+=1);return{cars:e,buses:t,moving:n,activeDrivers:this.activeDrivers,flow:this.flow,avgSpeed:this.avgSpeed,jamSec:this.jamSec,jamActive:this.jamActive,budget:this.budget,pop:this.pop,incomePerMin:this.getIncomePerMin(),time:this.time,status:this.status,busRides:this.stats.busRides,busTripsAvoided:this.stats.busTripsAvoided,busSystemActive:this.busSystemActive,waiting:this.busStops.reduce((e,t)=>e+(t.waiting||0),0)}}},ge=1e3,_e=1001,ve=1002,ye=1003,be=1004,xe=1005,Se=1006,Ce=1007,we=1008,Te=1009,Ee=1010,De=1011,Oe=1012,P=1013,ke=1014,Ae=1015,je=1016,Me=1017,Ne=1018,Pe=1020,Fe=35902,Ie=35899,F=1021,Le=1022,I=1023,Re=1026,ze=1027,Be=1028,Ve=1029,He=1030,Ue=1031,We=1033,Ge=33776,Ke=33777,qe=33778,Je=33779,Ye=35840,Xe=35841,Ze=35842,Qe=35843,$e=36196,et=37492,tt=37496,nt=37488,rt=37489,it=37490,at=37491,ot=37808,st=37809,ct=37810,lt=37811,ut=37812,dt=37813,ft=37814,pt=37815,mt=37816,ht=37817,gt=37818,_t=37819,vt=37820,yt=37821,bt=36492,xt=36494,St=36495,Ct=36283,wt=36284,Tt=36285,Et=36286,Dt=2300,Ot=2301,kt=2302,At=2303,jt=2400,Mt=2401,Nt=2402,Pt=3200,Ft=`srgb`,It=`srgb-linear`,Lt=`linear`,Rt=`srgb`,zt=7680,Bt=35044,Vt=2e3;function Ht(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ut(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Wt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Gt(){let e=Wt(`canvas`);return e.style.display=`block`,e}var Kt={};function qt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Jt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Jt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Yt(...e){e=Jt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Xt(...e){let t=e.join(` `);t in Kt||(Kt[t]=!0,L(...e))}function Zt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Qt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},$t=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=1234567,nn=Math.PI/180,rn=180/Math.PI;function an(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function on(e,t,n){return Math.max(t,Math.min(n,e))}function sn(e,t){return(e%t+t)%t}function cn(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ln(e,t,n){return e===t?0:(n-e)/(t-e)}function un(e,t,n){return(1-n)*e+n*t}function dn(e,t,n,r){return un(e,t,1-Math.exp(-n*r))}function fn(e,t=1){return t-Math.abs(sn(e,t*2)-t)}function pn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function mn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function hn(e,t){return e+Math.floor(Math.random()*(t-e+1))}function gn(e,t){return e+Math.random()*(t-e)}function _n(e){return e*(.5-Math.random())}function vn(e){e!==void 0&&(tn=e);let t=tn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yn(e){return e*nn}function bn(e){return e*rn}function xn(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Sn(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Cn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function wn(e,t,n,r,i){let a=Math.cos,o=Math.sin,c=a(n/2),l=o(n/2),u=a((t+r)/2),d=o((t+r)/2),f=a((t-r)/2),p=o((t-r)/2),m=a((r-t)/2),h=o((r-t)/2);switch(i){case`XYX`:e.set(c*d,l*f,l*p,c*u);break;case`YZY`:e.set(l*p,c*d,l*f,c*u);break;case`ZXZ`:e.set(l*f,l*p,c*d,c*u);break;case`XZX`:e.set(c*d,l*h,l*m,c*u);break;case`YXY`:e.set(l*m,c*d,l*h,c*u);break;case`ZYZ`:e.set(l*h,l*m,c*d,c*u);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Tn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function En(e,t){if(t.constructor===Float32Array)return e;let n=Tn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Dn(e,t){if(t.constructor===Float32Array)return e;let n=Tn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var On={DEG2RAD:nn,RAD2DEG:rn,generateUUID:an,clamp:on,euclideanModulo:sn,mapLinear:cn,inverseLerp:ln,lerp:un,damp:dn,pingpong:fn,smoothstep:pn,smootherstep:mn,randInt:hn,randFloat:gn,randFloatSpread:_n,seededRandom:vn,degToRad:yn,radToDeg:bn,isPowerOfTwo:xn,ceilPowerOfTwo:Sn,floorPowerOfTwo:Cn,setQuaternionFromProperEuler:wn,normalize:Dn,denormalize:En},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],f=i[a+0],p=i[a+1],m=i[a+2],h=i[a+3];if(d!==h||c!==f||l!==p||u!==m){let e=c*f+l*p+u*m+d*h;e<0&&(f=-f,p=-p,m=-m,h=-h,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o,d=d*t+h*o}else{c=c*t+f*o,l=l*t+p*o,u=u*t+m*o,d=d*t+h*o;let e=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=e,l*=e,u*=e,d*=e}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a],f=i[a+1],p=i[a+2],m=i[a+3];return e[t]=o*m+u*d+c*p-l*f,e[t+1]=c*m+u*f+l*d-o*p,e[t+2]=l*m+u*p+o*f-c*d,e[t+3]=u*m-o*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),d=o(i/2),f=c(n/2),p=c(r/2),m=c(i/2);switch(a){case`XYZ`:this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case`YXZ`:this._x=f*u*d+l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case`ZXY`:this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d-f*p*m;break;case`ZYX`:this._x=f*u*d-l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d+f*p*m;break;case`YZX`:this._x=f*u*d+l*p*m,this._y=l*p*d+f*u*m,this._z=l*u*m-f*p*d,this._w=l*u*d-f*p*m;break;case`XZY`:this._x=f*u*d-l*p*m,this._y=l*p*d-f*u*m,this._z=l*u*m+f*p*d,this._w=l*u*d+f*p*m;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){let e=.5/Math.sqrt(f+1);this._w=.25/e,this._x=(u-c)*e,this._y=(i-l)*e,this._z=(a-r)*e}else if(n>o&&n>d){let e=2*Math.sqrt(1+n-o-d);this._w=(u-c)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+l)/e}else if(o>d){let e=2*Math.sqrt(1+o-n-d);this._w=(i-l)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(c+u)/e}else{let e=2*Math.sqrt(1+d-n-o);this._w=(a-r)/e,this._x=(i+l)/e,this._y=(c+u)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-i*c,this._y=r*u+a*c+i*o-n*l,this._z=i*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-i*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let c=1-t;if(o<.9995){let e=Math.acos(o),l=Math.sin(e);c=Math.sin(c*e)/l,t=Math.sin(t*e)/l,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+i*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+i*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-i*r),d=2*(i*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-i*d,this.z=r+c*d+i*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this.z=on(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this.z=on(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-i*o,this.y=i*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return An.copy(this).projectOnVector(e),this.sub(An)}reflect(e){return this.sub(An.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(on(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},An=new z,jn=new kn,Mn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,c,l)}set(e,t,n,r,i,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=i,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],p=n[5],m=n[8],h=r[0],g=r[3],_=r[6],v=r[1],y=r[4],b=r[7],x=r[2],S=r[5],C=r[8];return i[0]=a*h+o*v+c*x,i[3]=a*g+o*y+c*S,i[6]=a*_+o*b+c*C,i[1]=l*h+u*v+d*x,i[4]=l*g+u*y+d*S,i[7]=l*_+u*b+d*C,i[2]=f*h+p*v+m*x,i[5]=f*g+p*y+m*S,i[8]=f*_+p*b+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*i*u+n*o*c+r*i*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,f=o*c-u*i,p=l*i-a*c,m=t*d+n*f+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/m;return e[0]=d*h,e[1]=(r*l-u*n)*h,e[2]=(o*n-r*a)*h,e[3]=f*h,e[4]=(u*t-r*c)*h,e[5]=(r*i-o*t)*h,e[6]=p*h,e[7]=(n*c-l*t)*h,e[8]=(a*t-n*i)*h,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let c=Math.cos(i),l=Math.sin(i);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Xt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Nn.makeScale(e,t)),this}rotate(e){return Xt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Nn.makeRotation(-e)),this}translate(e,t){return Xt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Nn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nn=new Mn,Pn=new Mn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fn=new Mn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function In(){let e={enabled:!0,workingColorSpace:It,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Rn(e.r),e.g=Rn(e.g),e.b=Rn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=zn(e.r),e.g=zn(e.g),e.b=zn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Lt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[It]:{primaries:t,whitePoint:r,transfer:Lt,toXYZ:Pn,fromXYZ:Fn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:t,whitePoint:r,transfer:Rt,toXYZ:Pn,fromXYZ:Fn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),e}var Ln=In();function Rn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function zn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Bn,Vn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bn===void 0&&(Bn=Wt(`canvas`)),Bn.width=e.width,Bn.height=e.height;let t=Bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Wt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Rn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Rn(t[e]/255)*255):t[e]=Rn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Hn=0,Un=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hn++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Wn(r[t].image)):e.push(Wn(r[t]))}else e=Wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Vn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Gn=0,Kn=new z,qn=class e extends $t{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_e,i=_e,a=Se,o=we,c=I,l=Te,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gn++}),this.uuid=an(),this.name=``,this.source=new Un(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kn).x}get height(){return this.source.getSize(Kn).y}get depth(){return this.source.getSize(Kn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ge:e.x-=Math.floor(e.x);break;case _e:e.x=e.x<0?0:1;break;case ve:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ge:e.y-=Math.floor(e.y);break;case _e:e.y=e.y<0?0:1;break;case ve:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null,qn.DEFAULT_MAPPING=300,qn.DEFAULT_ANISOTROPY=1;var Jn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],m=c[9],h=c[2],g=c[6],_=c[10];if(Math.abs(u-f)<a&&Math.abs(d-h)<a&&Math.abs(m-g)<a){if(Math.abs(u+f)<o&&Math.abs(d+h)<o&&Math.abs(m+g)<o&&Math.abs(l+p+_-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(l+1)/2,c=(p+1)/2,v=(_+1)/2,y=(u+f)/4,b=(d+h)/4,x=(m+g)/4;return e>c&&e>v?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=y/n,i=b/n):c>v?c<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(c),n=y/r,i=x/r):v<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(v),n=b/i,r=x/i),this.set(n,r,i,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-h)*(d-h)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-h)/v,this.z=(f-u)/v,this.w=Math.acos((l+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=on(this.x,e.x,t.x),this.y=on(this.y,e.y,t.y),this.z=on(this.z,e.z,t.z),this.w=on(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=on(this.x,e,t),this.y=on(this.y,e,t),this.z=on(this.z,e,t),this.w=on(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yn=class extends $t{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jn(0,0,e,t),this.scissorTest=!1,this.viewport=new Jn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new qn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Se,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Un(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xn=class extends Yn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zn=class extends qn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ye,this.minFilter=ye,this.wrapR=_e,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qn=class extends qn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ye,this.minFilter=ye,this.wrapR=_e,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},$n=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,c,l,u,d,f,p,m,h,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,c,l,u,d,f,p,m,h,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=r,_[1]=i,_[5]=a,_[9]=o,_[13]=c,_[2]=l,_[6]=u,_[10]=d,_[14]=f,_[3]=p,_[7]=m,_[11]=h,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/er.setFromMatrixColumn(e,0).length(),i=1/er.setFromMatrixColumn(e,1).length(),a=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(i),d=Math.sin(i);if(e.order===`XYZ`){let e=a*u,n=a*d,r=o*u,i=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=n+r*l,t[5]=e-i*l,t[9]=-o*c,t[2]=i-e*l,t[6]=r+n*l,t[10]=a*c}else if(e.order===`YXZ`){let e=c*u,n=c*d,r=l*u,i=l*d;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*c}else if(e.order===`ZXY`){let e=c*u,n=c*d,r=l*u,i=l*d;t[0]=e-i*o,t[4]=-a*d,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*u,t[9]=i-e*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order===`ZYX`){let e=a*u,n=a*d,r=o*u,i=o*d;t[0]=c*u,t[4]=r*l-n,t[8]=e*l+i,t[1]=c*d,t[5]=i*l+e,t[9]=n*l-r,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order===`YZX`){let e=a*c,n=a*l,r=o*c,i=o*l;t[0]=c*u,t[4]=i-e*d,t[8]=r*d+n,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=n*d+r,t[10]=e-i*d}else if(e.order===`XZY`){let e=a*c,n=a*l,r=o*c,i=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=e*d+i,t[5]=a*u,t[9]=n*d-r,t[2]=r*d-n,t[6]=o*u,t[10]=i*d+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nr,e,rr)}lookAt(e,t,n){let r=this.elements;return or.subVectors(e,t),or.lengthSq()===0&&(or.z=1),or.normalize(),ir.crossVectors(n,or),ir.lengthSq()===0&&(Math.abs(n.z)===1?or.x+=1e-4:or.z+=1e-4,or.normalize(),ir.crossVectors(n,or)),ir.normalize(),ar.crossVectors(or,ir),r[0]=ir.x,r[4]=ar.x,r[8]=or.x,r[1]=ir.y,r[5]=ar.y,r[9]=or.y,r[2]=ir.z,r[6]=ar.z,r[10]=or.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],p=n[13],m=n[2],h=n[6],g=n[10],_=n[14],v=n[3],y=n[7],b=n[11],x=n[15],S=r[0],C=r[4],w=r[8],T=r[12],E=r[1],D=r[5],O=r[9],k=r[13],ee=r[2],A=r[6],j=r[10],te=r[14],M=r[3],ne=r[7],re=r[11],N=r[15];return i[0]=a*S+o*E+c*ee+l*M,i[4]=a*C+o*D+c*A+l*ne,i[8]=a*w+o*O+c*j+l*re,i[12]=a*T+o*k+c*te+l*N,i[1]=u*S+d*E+f*ee+p*M,i[5]=u*C+d*D+f*A+p*ne,i[9]=u*w+d*O+f*j+p*re,i[13]=u*T+d*k+f*te+p*N,i[2]=m*S+h*E+g*ee+_*M,i[6]=m*C+h*D+g*A+_*ne,i[10]=m*w+h*O+g*j+_*re,i[14]=m*T+h*k+g*te+_*N,i[3]=v*S+y*E+b*ee+x*M,i[7]=v*C+y*D+b*A+x*ne,i[11]=v*w+y*O+b*j+x*re,i[15]=v*T+y*k+b*te+x*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],m=e[3],h=e[7],g=e[11],_=e[15],v=c*p-l*f,y=o*p-l*d,b=o*f-c*d,x=a*p-l*u,S=a*f-c*u,C=a*d-o*u;return t*(h*v-g*y+_*b)-n*(m*v-g*x+_*S)+r*(m*y-h*x+_*C)-i*(m*b-h*S+g*C)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(i*u-o*c)+r*(i*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],m=e[12],h=e[13],g=e[14],_=e[15],v=t*o-n*a,y=t*c-r*a,b=t*l-i*a,x=n*c-r*o,S=n*l-i*o,C=r*l-i*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,ee=v*k-y*O+b*D+x*E-S*T+C*w;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/ee;return e[0]=(o*k-c*O+l*D)*A,e[1]=(r*O-n*k-i*D)*A,e[2]=(h*C-g*S+_*x)*A,e[3]=(f*S-d*C-p*x)*A,e[4]=(c*E-a*k-l*T)*A,e[5]=(t*k-r*E+i*T)*A,e[6]=(g*b-m*C-_*y)*A,e[7]=(u*C-f*b+p*y)*A,e[8]=(a*O-o*E+l*w)*A,e[9]=(n*E-t*O-i*w)*A,e[10]=(m*S-h*b+_*v)*A,e[11]=(d*b-u*S-p*v)*A,e[12]=(o*T-a*D-c*w)*A,e[13]=(t*D-n*T+r*w)*A,e[14]=(h*y-m*x-g*v)*A,e[15]=(u*x-d*y+f*v)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,c=e.z,l=i*a,u=i*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,i*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,c=t._w,l=i+i,u=a+a,d=o+o,f=i*l,p=i*u,m=i*d,h=a*u,g=a*d,_=o*d,v=c*l,y=c*u,b=c*d,x=n.x,S=n.y,C=n.z;return r[0]=(1-(h+_))*x,r[1]=(p+b)*x,r[2]=(m-y)*x,r[3]=0,r[4]=(p-b)*S,r[5]=(1-(f+_))*S,r[6]=(g+v)*S,r[7]=0,r[8]=(m+y)*C,r[9]=(g-v)*C,r[10]=(1-(f+h))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=er.set(r[0],r[1],r[2]).length(),o=er.set(r[4],r[5],r[6]).length(),c=er.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tr.copy(this);let l=1/a,u=1/o,d=1/c;return tr.elements[0]*=l,tr.elements[1]*=l,tr.elements[2]*=l,tr.elements[4]*=u,tr.elements[5]*=u,tr.elements[6]*=u,tr.elements[8]*=d,tr.elements[9]*=d,tr.elements[10]*=d,t.setFromRotationMatrix(tr),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,i,a,o=Vt,c=!1){let l=this.elements,u=2*i/(t-e),d=2*i/(n-r),f=(t+e)/(t-e),p=(n+r)/(n-r),m,h;if(c)m=i/(a-i),h=a*i/(a-i);else if(o===2e3)m=-(a+i)/(a-i),h=-2*a*i/(a-i);else if(o===2001)m=-a/(a-i),h=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=h,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Vt,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-r),f=-(t+e)/(t-e),p=-(n+r)/(n-r),m,h;if(c)m=1/(a-i),h=a/(a-i);else if(o===2e3)m=-2/(a-i),h=-(a+i)/(a-i);else if(o===2001)m=-1/(a-i),h=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=h,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},er=new z,tr=new $n,nr=new z(0,0,0),rr=new z(1,1,1),ir=new z,ar=new z,or=new z,sr=new $n,cr=new kn,lr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case`XYZ`:this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(f,l),this._z=0);break;case`YXZ`:this._x=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,i),this._z=0);break;case`ZXY`:this._x=Math.asin(on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,i));break;case`ZYX`:this._y=Math.asin(-on(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,i)):(this._x=0,this._z=Math.atan2(-a,l));break;case`YZX`:this._z=Math.asin(on(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,i)):(this._x=0,this._y=Math.atan2(o,p));break;case`XZY`:this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-u,p),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cr.setFromEuler(this),this.setFromQuaternion(cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lr.DEFAULT_ORDER=`XYZ`;var ur=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},dr=0,fr=new z,pr=new kn,mr=new $n,hr=new z,gr=new z,_r=new z,vr=new kn,yr=new z(1,0,0),br=new z(0,1,0),xr=new z(0,0,1),Sr={type:`added`},Cr={type:`removed`},wr={type:`childadded`,child:null},Tr={type:`childremoved`,child:null},Er=class e extends $t{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=an(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new lr,r=new kn,i=new z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $n},normalMatrix:{value:new Mn}}),this.matrix=new $n,this.matrixWorld=new $n,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(yr,e)}rotateY(e){return this.rotateOnAxis(br,e)}rotateZ(e){return this.rotateOnAxis(xr,e)}translateOnAxis(e,t){return fr.copy(e).applyQuaternion(this.quaternion),this.position.add(fr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yr,e)}translateY(e){return this.translateOnAxis(br,e)}translateZ(e){return this.translateOnAxis(xr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mr.lookAt(gr,hr,this.up):mr.lookAt(hr,gr,this.up),this.quaternion.setFromRotationMatrix(mr),r&&(mr.extractRotation(r.matrixWorld),pr.setFromRotationMatrix(mr),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Yt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sr),wr.child=e,this.dispatchEvent(wr),wr.child=null):Yt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sr),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,_r),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,vr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),c=a(e.shapes),l=a(e.skeletons),u=a(e.animations),d=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),c.length>0&&(n.shapes=c),l.length>0&&(n.skeletons=l),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Er.DEFAULT_UP=new z(0,1,0),Er.DEFAULT_MATRIX_AUTO_UPDATE=!0,Er.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dr=class extends Er{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Or={type:`move`},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(l&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(l,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=l.joints[`index-finger-tip`],i=l.joints[`thumb-tip`],o=r.position.distanceTo(i.position);l.inputState.pinching&&o>.025?(l.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!l.inputState.pinching&&o<=.015&&(l.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Or)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=i!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ar={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},jr={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Nr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ln.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ln.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ln.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ln.workingColorSpace){if(e=sn(e,1),t=on(t,0,1),n=on(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Nr(i,r,e+1/3),this.g=Nr(i,r,e),this.b=Nr(i,r,e-1/3)}return Ln.colorSpaceToWorking(this,r),this}setStyle(e,t=Ft){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Ar[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Ln.workingToColorSpace(Pr.copy(this),e),Math.round(on(Pr.r*255,0,255))*65536+Math.round(on(Pr.g*255,0,255))*256+Math.round(on(Pr.b*255,0,255))}getHexString(e=Ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ln.workingColorSpace){Ln.workingToColorSpace(Pr.copy(this),t);let n=Pr.r,r=Pr.g,i=Pr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let e=a-o;switch(l=u<=.5?e/(a+o):e/(2-a-o),a){case n:c=(r-i)/e+(r<i?6:0);break;case r:c=(i-n)/e+2;break;case i:c=(n-r)/e+4}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ln.workingColorSpace){return Ln.workingToColorSpace(Pr.copy(this),t),e.r=Pr.r,e.g=Pr.g,e.b=Pr.b,e}getStyle(e=Ft){Ln.workingToColorSpace(Pr.copy(this),e);let t=Pr.r,n=Pr.g,r=Pr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(jr),this.setHSL(jr.h+e,jr.s+t,jr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jr),e.getHSL(Mr);let n=un(jr.h,Mr.h,t),r=un(jr.s,Mr.s,t),i=un(jr.l,Mr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pr=new B;B.NAMES=Ar;var Fr=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new B(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends Er{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Lr=new z,Rr=new z,zr=new z,Br=new z,Vr=new z,Hr=new z,Ur=new z,Wr=new z,Gr=new z,Kr=new z,qr=new Jn,Jr=new Jn,Yr=new Jn,Xr=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Lr.subVectors(e,t),r.cross(Lr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Lr.subVectors(r,t),Rr.subVectors(n,t),zr.subVectors(e,t);let a=Lr.dot(Lr),o=Lr.dot(Rr),c=Lr.dot(zr),l=Rr.dot(Rr),u=Rr.dot(zr),d=a*l-o*o;if(d===0)return i.set(0,0,0),null;let f=1/d,p=(l*c-o*u)*f,m=(a*u-o*c)*f;return i.set(1-p-m,m,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Br)!==null&&Br.x>=0&&Br.y>=0&&Br.x+Br.y<=1}static getInterpolation(e,t,n,r,i,a,o,c){return this.getBarycoord(e,t,n,r,Br)===null?(c.x=0,c.y=0,`z`in c&&(c.z=0),`w`in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(i,Br.x),c.addScaledVector(a,Br.y),c.addScaledVector(o,Br.z),c)}static getInterpolatedAttribute(e,t,n,r,i,a){return qr.setScalar(0),Jr.setScalar(0),Yr.setScalar(0),qr.fromBufferAttribute(e,t),Jr.fromBufferAttribute(e,n),Yr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(qr,i.x),a.addScaledVector(Jr,i.y),a.addScaledVector(Yr,i.z),a}static isFrontFacing(e,t,n,r){return Lr.subVectors(n,t),Rr.subVectors(e,t),Lr.cross(Rr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Lr.subVectors(this.c,this.b),Rr.subVectors(this.a,this.b),Lr.cross(Rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Vr.subVectors(r,n),Hr.subVectors(i,n),Wr.subVectors(e,n);let c=Vr.dot(Wr),l=Hr.dot(Wr);if(c<=0&&l<=0)return t.copy(n);Gr.subVectors(e,r);let u=Vr.dot(Gr),d=Hr.dot(Gr);if(u>=0&&d<=u)return t.copy(r);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Vr,a);Kr.subVectors(e,i);let p=Vr.dot(Kr),m=Hr.dot(Kr);if(m>=0&&p<=m)return t.copy(i);let h=p*l-c*m;if(h<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Hr,o);let g=u*m-p*d;if(g<=0&&d-u>=0&&p-m>=0)return Ur.subVectors(i,r),o=(d-u)/(d-u+(p-m)),t.copy(r).addScaledVector(Ur,o);let _=1/(g+h+f);return a=h*_,o=f*_,t.copy(n).addScaledVector(Vr,a).addScaledVector(Hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zr=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($r.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($r.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$r.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,$r):$r.fromBufferAttribute(r,t),$r.applyMatrix4(e.matrixWorld),this.expandByPoint($r);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ei.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ei.copy(e.boundingBox)),ei.applyMatrix4(e.matrixWorld),this.union(ei)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$r),$r.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(si),ci.subVectors(this.max,si),ti.subVectors(e.a,si),ni.subVectors(e.b,si),ri.subVectors(e.c,si),ii.subVectors(ni,ti),ai.subVectors(ri,ni),oi.subVectors(ti,ri);let t=[0,-ii.z,ii.y,0,-ai.z,ai.y,0,-oi.z,oi.y,ii.z,0,-ii.x,ai.z,0,-ai.x,oi.z,0,-oi.x,-ii.y,ii.x,0,-ai.y,ai.x,0,-oi.y,oi.x,0];return!di(t,ti,ni,ri,ci)||(t=[1,0,0,0,1,0,0,0,1],!di(t,ti,ni,ri,ci))?!1:(li.crossVectors(ii,ai),t=[li.x,li.y,li.z],di(t,ti,ni,ri,ci))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$r).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($r).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qr=[new z,new z,new z,new z,new z,new z,new z,new z],$r=new z,ei=new Zr,ti=new z,ni=new z,ri=new z,ii=new z,ai=new z,oi=new z,si=new z,ci=new z,li=new z,ui=new z;function di(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ui.fromArray(e,a);let o=i.x*Math.abs(ui.x)+i.y*Math.abs(ui.y)+i.z*Math.abs(ui.z),c=t.dot(ui),l=n.dot(ui),u=r.dot(ui);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var fi=new z,pi=new R,mi=0,hi=class extends $t{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Bt,this.updateRanges=[],this.gpuType=Ae,this.version=0,this._normalizationScale=e===void 0?void 0:Tn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix3(e),this.setXY(t,pi.x,pi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix3(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix4(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.applyNormalMatrix(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fi.fromBufferAttribute(this,t),fi.transformDirection(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?En(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Dn(e,this.array):Math.round(e*t)}},gi=class extends hi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_i=class extends hi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},V=class extends hi{constructor(e,t,n){super(new Float32Array(e),t,n)}},vi=new Zr,yi=new z,bi=new z,xi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yi.subVectors(e,this.center);let t=yi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yi.copy(e.center).add(bi)),this.expandByPoint(yi.copy(e.center).sub(bi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Si=0,Ci=new $n,wi=new Er,Ti=new z,Ei=new Zr,Di=new Zr,Oi=new z,ki=class e extends $t{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Si++}),this.uuid=an(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ht(e)?_i:gi)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Mn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,t,n){return Ci.makeTranslation(e,t,n),this.applyMatrix4(Ci),this}scale(e,t,n){return Ci.makeScale(e,t,n),this.applyMatrix4(Ci),this}lookAt(e){return wi.lookAt(e),wi.updateMatrix(),this.applyMatrix4(wi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new V(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Yt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ei.setFromBufferAttribute(n),this.morphTargetsRelative?(Oi.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Oi),Oi.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Oi)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Yt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Di.setFromBufferAttribute(n),this.morphTargetsRelative?(Oi.addVectors(Ei.min,Di.min),Ei.expandByPoint(Oi),Oi.addVectors(Ei.max,Di.max),Ei.expandByPoint(Oi)):(Ei.expandByPoint(Di.min),Ei.expandByPoint(Di.max))}Ei.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Oi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Oi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Oi.fromBufferAttribute(a,t),o&&(Ti.fromBufferAttribute(e,t),Oi.add(Ti)),r=Math.max(r,n.distanceToSquared(Oi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Yt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Yt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new hi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],c=[],l=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,c[e]=new z;let u=new z,d=new z,f=new z,p=new R,m=new R,h=new R,g=new z,_=new z;function v(e,t,r){l[e]=l[t]=l[r]=1,u.fromBufferAttribute(n,e),d.fromBufferAttribute(n,t),f.fromBufferAttribute(n,r),p.fromBufferAttribute(i,e),m.fromBufferAttribute(i,t),h.fromBufferAttribute(i,r),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let a=1/(m.x*h.y-h.x*m.y);isFinite(a)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(a),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(a),o[e].add(g),o[t].add(g),o[r].add(g),c[e].add(_),c[t].add(_),c[r].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let t=0,n=y.length;t<n;++t){let n=y[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)v(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let b=new z,x=new z,S=new z,C=new z;function w(e){S.fromBufferAttribute(r,e),C.copy(S);let t=o[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(c[e])<0?-1:1;a.setXYZW(e,b.x,b.y,b.z,n)}for(let e=0,t=n.count;e<t;++e)l[e]&&w(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new hi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,c=new z,l=new z,u=new z,d=new z;if(e)for(let f=0,p=e.count;f<p;f+=3){let p=e.getX(f+0),m=e.getX(f+1),h=e.getX(f+2);r.fromBufferAttribute(t,p),i.fromBufferAttribute(t,m),a.fromBufferAttribute(t,h),u.subVectors(a,i),d.subVectors(r,i),u.cross(d),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,h),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),u.subVectors(a,i),d.subVectors(r,i),u.cross(d),n.setXYZ(e+0,u.x,u.y,u.z),n.setXYZ(e+1,u.x,u.y,u.z),n.setXYZ(e+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Oi.fromBufferAttribute(e,t),Oi.normalize(),e.setXYZ(t,Oi.x,Oi.y,Oi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,c=0;for(let i=0,l=t.length;i<l;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[c++]=n[o++]}return new hi(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ai=new z,ji=new z,Mi=new Mn,Ni=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ai.subVectors(n,t).cross(ji.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ai),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mi.getNormalMatrix(e),r=this.coplanarPoint(Ai).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pi=0,Fi=class extends $t{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pi++}),this.uuid=an(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zt,this.stencilZFail=zt,this.stencilZPass=zt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new B().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ni().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ii=new z,Li=new z,Ri=new z,zi=new z,Bi=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Li.copy(e).add(t).multiplyScalar(.5),Ri.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Li);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ri),o=zi.dot(this.direction),c=-zi.dot(Ri),l=zi.lengthSq(),u=Math.abs(1-a*a),d,f,p,m;if(u>0){if(d=a*c-o,f=a*o-c,m=i*u,d>=0){if(f>=-m){if(f<=m){let e=1/u;d*=e,f*=e,p=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=i,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l}else f=-i,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l}else f<=-m?(d=Math.max(0,-(-a*i+o)),f=d>0?-i:Math.min(Math.max(-i,-c),i),p=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-i,-c),i),p=f*(f+2*c)+l):(d=Math.max(0,-(a*i+o)),f=d>0?i:Math.min(Math.max(-i,-c),i),p=-d*d+f*(f+2*c)+l)}else f=a>0?-i:i,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Li).addScaledVector(Ri,f),p}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),r=Ii.dot(Ii)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(i=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(i=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,p=e.z-a.z,m=t.x-a.x,h=t.y-a.y,g=t.z-a.z,_=n.x-a.x,v=n.y-a.y,y=n.z-a.z,b=Math.abs(c),x=Math.abs(l),S=Math.abs(u),C,w,T,E,D,O,k,ee,A,j,te,M;if(b>=x&&b>=S?(T=c,O=d,A=m,M=_,c>=0?(C=l,w=u,E=f,D=p,k=h,ee=g,j=v,te=y):(C=u,w=l,E=p,D=f,k=g,ee=h,j=y,te=v)):x>=S?(T=l,O=f,A=h,M=v,l>=0?(C=u,w=c,E=p,D=d,k=g,ee=m,j=y,te=_):(C=c,w=u,E=d,D=p,k=m,ee=g,j=_,te=y)):(T=u,O=p,A=g,M=y,u>=0?(C=c,w=l,E=d,D=f,k=m,ee=h,j=_,te=v):(C=l,w=c,E=f,D=d,k=h,ee=m,j=v,te=_)),T===0)return null;let ne=C/T,re=w/T,N=1/T,ie=E-ne*O,ae=D-re*O,oe=k-ne*A,se=ee-re*A,ce=j-ne*M,le=te-re*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=N*(ue*O+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vi=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new B(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hi=new $n,Ui=new Bi,Wi=new xi,Gi=new z,Ki=new z,qi=new z,Ji=new z,Yi=new z,Xi=new z,Zi=new z,Qi=new z,$i=class extends Er{constructor(e=new ki,t=new Vi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Xi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],c=i[n];r!==0&&(Yi.fromBufferAttribute(c,e),a?Xi.addScaledVector(Yi,r):Xi.addScaledVector(Yi.sub(t),r))}t.add(Xi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wi.copy(n.boundingSphere),Wi.applyMatrix4(i),Ui.copy(e.ray).recast(e.near),Wi.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Wi,Gi)===null||Ui.origin.distanceToSquared(Gi)>(e.far-e.near)**2)||(Hi.copy(i).invert(),Ui.copy(e.ray).applyMatrix4(Hi),(n.boundingBox===null||Ui.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,c=i.attributes.position,l=i.attributes.uv,u=i.attributes.uv1,d=i.attributes.normal,f=i.groups,p=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,c=f.length;i<c;i++){let c=f[i],m=a[c.materialIndex],h=Math.max(c.start,p.start),g=Math.min(o.count,Math.min(c.start+c.count,p.start+p.count));for(let i=h,a=g;i<a;i+=3){let a=o.getX(i),f=o.getX(i+1),p=o.getX(i+2);r=ta(this,m,e,n,l,u,d,a,f,p),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=c.materialIndex,t.push(r))}}else{let i=Math.max(0,p.start),c=Math.min(o.count,p.start+p.count);for(let f=i,p=c;f<p;f+=3){let i=o.getX(f),c=o.getX(f+1),p=o.getX(f+2);r=ta(this,a,e,n,l,u,d,i,c,p),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}else if(c!==void 0){if(Array.isArray(a))for(let i=0,o=f.length;i<o;i++){let o=f[i],m=a[o.materialIndex],h=Math.max(o.start,p.start),g=Math.min(c.count,Math.min(o.start+o.count,p.start+p.count));for(let i=h,a=g;i<a;i+=3){let a=i,c=i+1,f=i+2;r=ta(this,m,e,n,l,u,d,a,c,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,p.start),o=Math.min(c.count,p.start+p.count);for(let c=i,f=o;c<f;c+=3){let i=c,o=c+1,f=c+2;r=ta(this,a,e,n,l,u,d,i,o,f),r&&(r.faceIndex=Math.floor(c/3),t.push(r))}}}}};function ea(e,t,n,r,i,a,o,c){let l;if(l=t.side===1?r.intersectTriangle(o,a,i,!0,c):r.intersectTriangle(i,a,o,t.side===0,c),l===null)return null;Qi.copy(c),Qi.applyMatrix4(e.matrixWorld);let u=n.ray.origin.distanceTo(Qi);return u<n.near||u>n.far?null:{distance:u,point:Qi.clone(),object:e}}function ta(e,t,n,r,i,a,o,c,l,u){e.getVertexPosition(c,Ki),e.getVertexPosition(l,qi),e.getVertexPosition(u,Ji);let d=ea(e,t,n,r,Ki,qi,Ji,Zi);if(d){let e=new z;Xr.getBarycoord(Zi,Ki,qi,Ji,e),i&&(d.uv=Xr.getInterpolatedAttribute(i,c,l,u,e,new R)),a&&(d.uv1=Xr.getInterpolatedAttribute(a,c,l,u,e,new R)),o&&(d.normal=Xr.getInterpolatedAttribute(o,c,l,u,e,new z),d.normal.dot(r.direction)>0&&d.normal.multiplyScalar(-1));let t={a:c,b:l,c:u,normal:new z,materialIndex:0};Xr.getNormal(Ki,qi,Ji,t.normal),d.face=t,d.barycoord=e}return d}var na=class extends qn{constructor(e=null,t=1,n=1,r,i,a,o,c,l=ye,u=ye,d,f){super(null,a,o,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ra=class extends hi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ia=new $n,aa=new $n,oa=[],sa=new Zr,ca=new $n,la=new $i,ua=new xi,da=class extends $i{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ca)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),sa.copy(e.boundingBox).applyMatrix4(ia),this.boundingBox.union(sa)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),ua.copy(e.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ia),aa.multiplyMatrices(n,ia),la.matrixWorld=aa,la.raycast(e,oa);for(let e=0,n=oa.length;e<n;e++){let n=oa[e];n.instanceId=i,n.object=this,t.push(n)}oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(r*this.count),r,this.count,Be,Ae));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return i[c]=o,i.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fa=new xi,pa=new R(.5,.5),ma=new z,ha=class{constructor(e=new Ni,t=new Ni,n=new Ni,r=new Ni,i=new Ni,a=new Ni){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],c=i[2],l=i[3],u=i[4],d=i[5],f=i[6],p=i[7],m=i[8],h=i[9],g=i[10],_=i[11],v=i[12],y=i[13],b=i[14],x=i[15];if(r[0].setComponents(l-a,p-u,_-m,x-v).normalize(),r[1].setComponents(l+a,p+u,_+m,x+v).normalize(),r[2].setComponents(l+o,p+d,_+h,x+y).normalize(),r[3].setComponents(l-o,p-d,_-h,x-y).normalize(),n)r[4].setComponents(c,f,g,b).normalize(),r[5].setComponents(l-c,p-f,_-g,x-b).normalize();else if(r[4].setComponents(l-c,p-f,_-g,x-b).normalize(),t===2e3)r[5].setComponents(l+c,p+f,_+g,x+b).normalize();else if(t===2001)r[5].setComponents(c,f,g,b).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fa)}intersectsSprite(e){return fa.center.set(0,0,0),fa.radius=.7071067811865476+pa.distanceTo(e.center),fa.applyMatrix4(e.matrixWorld),this.intersectsSphere(fa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ma.x=r.normal.x>0?e.max.x:e.min.x,ma.y=r.normal.y>0?e.max.y:e.min.y,ma.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ga=new $n,_a=class e{constructor(){this.coordinateSystem=Vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ga.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ha),n[e].setFromProjectionMatrix(ga,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ha),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},va=class extends qn{constructor(e=[],t=301,n,r,i,a,o,c,l,u){super(e,t,n,r,i,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ya=class extends qn{constructor(e,t,n,r,i,a,o,c,l){super(e,t,n,r,i,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ba=class extends qn{constructor(e,t,n=ke,r,i,a,o=ye,c=ye,l,u=Re,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Un(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xa=class extends ba{constructor(e,t=ke,n=301,r,i,a=ye,o=ye,c,l=Re){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sa=class extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ca=class e extends ki{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,p=0;m(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),m(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),m(`x`,`z`,`y`,1,1,e,n,t,r,a,2),m(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),m(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),m(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(c),this.setAttribute(`position`,new V(l,3)),this.setAttribute(`normal`,new V(u,3)),this.setAttribute(`uv`,new V(d,2));function m(e,t,n,r,i,a,m,h,g,_,v){let y=a/g,b=m/_,x=a/2,S=m/2,C=h/2,w=g+1,T=_+1,E=0,D=0,O=new z;for(let a=0;a<T;a++){let o=a*b-S;for(let c=0;c<w;c++)O[e]=(c*y-x)*r,O[t]=o*i,O[n]=C,l.push(O.x,O.y,O.z),O[e]=0,O[t]=0,O[n]=h>0?1:-1,u.push(O.x,O.y,O.z),d.push(c/g),d.push(1-a/_),E+=1}for(let e=0;e<_;e++)for(let t=0;t<g;t++){let n=f+t+w*e,r=f+t+w*(e+1),i=f+(t+1)+w*(e+1),a=f+(t+1)+w*e;c.push(n,r,a),c.push(r,i,a),D+=6}o.addGroup(p,D,v),p+=D,f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wa=class e extends ki{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],c=[],l=new z,u=new R;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let i=0,d=3;i<=t;i++,d+=3){let f=n+i/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new V(a,3)),this.setAttribute(`normal`,new V(o,3)),this.setAttribute(`uv`,new V(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ta=class e extends ki{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,c=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),i=Math.floor(i);let u=[],d=[],f=[],p=[],m=0,h=[],g=n/2,_=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute(`position`,new V(d,3)),this.setAttribute(`normal`,new V(f,3)),this.setAttribute(`uv`,new V(p,2));function v(){let a=new z,v=new z,y=0,b=(t-e)/n;for(let l=0;l<=i;l++){let u=[],_=l/i,y=_*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*c+o,l=Math.sin(i),h=Math.cos(i);v.x=y*l,v.y=-_*n+g,v.z=y*h,d.push(v.x,v.y,v.z),a.set(l,b,h).normalize(),f.push(a.x,a.y,a.z),p.push(t,1-_),u.push(m++)}h.push(u)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=h[r][n],o=h[r+1][n],c=h[r+1][n+1],l=h[r][n+1];(e>0||r!==0)&&(u.push(a,o,l),y+=3),(t>0||r!==i-1)&&(u.push(o,c,l),y+=3)}l.addGroup(_,y,0),_+=y}function y(n){let i=m,a=new R,h=new z,v=0,y=n===!0?e:t,b=n===!0?1:-1;for(let e=1;e<=r;e++)d.push(0,g*b,0),f.push(0,b,0),p.push(.5,.5),m++;let x=m;for(let e=0;e<=r;e++){let t=e/r*c+o,n=Math.cos(t),i=Math.sin(t);h.x=y*i,h.y=g*b,h.z=y*n,d.push(h.x,h.y,h.z),f.push(0,b,0),a.x=n*.5+.5,a.y=i*.5*b+.5,p.push(a.x,a.y),m++}for(let e=0;e<r;e++){let t=i+e,r=x+e;n===!0?u.push(r,r+1,t):u.push(r+1,r,t),v+=3}l.addGroup(_,v,n===!0?1:2),_+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class e extends Ta{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Da=class e extends ki{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),l(n),u(),this.setAttribute(`position`,new V(i,3)),this.setAttribute(`normal`,new V(i.slice(),3)),this.setAttribute(`uv`,new V(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)p(t[a+0],n),p(t[a+1],r),p(t[a+2],i),c(n,r,i,e)}function c(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),c=t.clone().lerp(n,r/i),l=i-r;for(let e=0;e<=l;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(c,e/l)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(f(a[e][n+1]),f(a[e+1][n]),f(a[e][n])):(f(a[e][n+1]),f(a[e+1][n+1]),f(a[e+1][n]))}}function l(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function u(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=g(e)/2/Math.PI+.5,r=_(e)/Math.PI+.5;a.push(n,1-r)}m(),d()}function d(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function f(e){i.push(e.x,e.y,e.z)}function p(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function m(){let e=new z,t=new z,n=new z,r=new z,o=new R,c=new R,l=new R;for(let u=0,d=0;u<i.length;u+=9,d+=6){e.set(i[u+0],i[u+1],i[u+2]),t.set(i[u+3],i[u+4],i[u+5]),n.set(i[u+6],i[u+7],i[u+8]),o.set(a[d+0],a[d+1]),c.set(a[d+2],a[d+3]),l.set(a[d+4],a[d+5]),r.copy(e).add(t).add(n).divideScalar(3);let f=g(r);h(o,d+0,e,f),h(c,d+2,t,f),h(l,d+4,n,f)}}function h(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function g(e){return Math.atan2(e.z,-e.x)}function _(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Oa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,c=i-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(i-1);let u=n[r],d=n[r+1]-u,f=(a-u)/d;return(r+f)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),c=t||(a.isVector2?new R:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,c=new $n;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(on(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(c.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(on(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(c.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ka=class extends Oa{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=c-this.aX,r=l-this.aY;c=n*e-r*t+this.aX,l=n*t+r*e+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Aa=class extends ka{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ja(){let e=0,t=0,n=0,r=0;function i(i,a,o,c){e=i,t=o,n=-3*i+3*a-2*o-c,r=2*i-2*a+o+c}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,c){let l=(t-e)/a-(n-e)/(a+o)+(n-t)/o,u=(n-t)/o-(r-t)/(o+c)+(r-n)/c;l*=o,u*=o,i(t,n,l,u)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ma=new z,Na=new z,Pa=new ja,Fa=new ja,Ia=new ja,La=class extends Oa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:c===0&&o===i-1&&(o=i-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%i]:(Na.subVectors(r[0],r[1]).add(r[0]),l=Na);let d=r[o%i],f=r[(o+1)%i];if(this.closed||o+2<i?u=r[(o+2)%i]:(Ma.subVectors(r[i-1],r[i-2]).add(r[i-1]),u=Ma),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=l.distanceToSquared(d)**+e,n=d.distanceToSquared(f)**+e,r=f.distanceToSquared(u)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Pa.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,t,n,r),Fa.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,t,n,r),Ia.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,t,n,r)}else this.curveType===`catmullrom`&&(Pa.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Fa.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Ia.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Pa.calc(c),Fa.calc(c),Ia.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ra(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,c=e*e,l=e*c;return(2*n-2*r+a+o)*l+(-3*n+3*r-2*a-o)*c+a*e+n}function za(e,t){let n=1-e;return n*n*t}function Ba(e,t){return 2*(1-e)*e*t}function Va(e,t){return e*e*t}function Ha(e,t,n,r){return za(e,t)+Ba(e,n)+Va(e,r)}function Ua(e,t){let n=1-e;return n*n*n*t}function Wa(e,t){let n=1-e;return 3*n*n*e*t}function Ga(e,t){return 3*(1-e)*e*e*t}function Ka(e,t){return e*e*e*t}function qa(e,t,n,r,i){return Ua(e,t)+Wa(e,n)+Ga(e,r)+Ka(e,i)}var Ja=class extends Oa{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(qa(e,r.x,i.x,a.x,o.x),qa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends Oa{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(qa(e,r.x,i.x,a.x,o.x),qa(e,r.y,i.y,a.y,o.y),qa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Oa{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Oa{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Oa{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ha(e,r.x,i.x,a.x),Ha(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Oa{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ha(e,r.x,i.x,a.x),Ha(e,r.y,i.y,a.y),Ha(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Oa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,c=r[a===0?a:a-1],l=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return n.set(Ra(o,c.x,l.x,u.x,d.x),Ra(o,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},to=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:La,CubicBezierCurve:Ja,CubicBezierCurve3:Ya,EllipseCurve:ka,LineCurve:Xa,LineCurve3:Za,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:$a,SplineCurve:eo}),no=class extends Oa{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new to[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),c=o===0?0:1-e/o;return a.getPointAt(c,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let e=0;e<c.length;e++){let r=c[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new to[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ro=class extends no{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xa(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Qa(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ja(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new eo([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,i,a,o,c),this}absellipse(e,t,n,r,i,a,o,c){let l=new ka(e,t,n,r,i,a,o,c);if(this.curves.length>0){let e=l.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},io=class extends ro{constructor(e){super(e),this.uuid=an(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ro().fromJSON(n))}return this}};function ao(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=oo(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let c,l,u;if(r&&(a=mo(e,t,a,n)),e.length>80*n){c=e[0],l=e[1];let t=c,r=l;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<c&&(c=n),i<l&&(l=i),n>t&&(t=n),i>r&&(r=i)}u=Math.max(t-c,r-l),u=u===0?0:32767/u}return co(a,o,n,c,l,u,0),o}function oo(e,t,n,r,i){let a;if(i===Ro(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Fo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Fo(i/r|0,e[i],e[i+1],a);return a&&Do(a,a.next)&&(Io(a),a=a.next),a}function so(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Do(n,n.next)||Eo(n.prev,n,n.next)===0)){if(Io(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function co(e,t,n,r,i,a,o){if(!e)return;!o&&a&&yo(e,r,i,a);let c=e;for(;e.prev!==e.next;){let l=e.prev,u=e.next;if(a?uo(e,r,i,a):lo(e))t.push(l.i,e.i,u.i),Io(e),e=u.next,c=u.next;else if(e=u,e===c){o?o===1?(e=fo(so(e),t),co(e,t,n,r,i,a,2)):o===2&&po(e,t,n,r,i,a):co(so(e),t,n,r,i,a,1);break}}}function lo(e){let t=e.prev,n=e,r=e.next;if(Eo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,c=t.y,l=n.y,u=r.y,d=Math.min(i,a,o),f=Math.min(c,l,u),p=Math.max(i,a,o),m=Math.max(c,l,u),h=r.next;for(;h!==t;){if(h.x>=d&&h.x<=p&&h.y>=f&&h.y<=m&&wo(i,c,a,l,o,u,h.x,h.y)&&Eo(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function uo(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Eo(i,a,o)>=0)return!1;let c=i.x,l=a.x,u=o.x,d=i.y,f=a.y,p=o.y,m=Math.min(c,l,u),h=Math.min(d,f,p),g=Math.max(c,l,u),_=Math.max(d,f,p),v=xo(m,h,t,n,r),y=xo(g,_,t,n,r),b=e.prevZ,x=e.nextZ;for(;b&&b.z>=v&&x&&x.z<=y;){if(b.x>=m&&b.x<=g&&b.y>=h&&b.y<=_&&b!==i&&b!==o&&wo(c,d,l,f,u,p,b.x,b.y)&&Eo(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=m&&x.x<=g&&x.y>=h&&x.y<=_&&x!==i&&x!==o&&wo(c,d,l,f,u,p,x.x,x.y)&&Eo(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=v;){if(b.x>=m&&b.x<=g&&b.y>=h&&b.y<=_&&b!==i&&b!==o&&wo(c,d,l,f,u,p,b.x,b.y)&&Eo(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=y;){if(x.x>=m&&x.x<=g&&x.y>=h&&x.y<=_&&x!==i&&x!==o&&wo(c,d,l,f,u,p,x.x,x.y)&&Eo(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function fo(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Do(r,i)&&Oo(r,n,n.next,i)&&Mo(r,i)&&Mo(i,r)&&(t.push(r.i,n.i,i.i),Io(n),Io(n.next),n=e=i),n=n.next}while(n!==e);return so(n)}function po(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&To(o,e)){let c=Po(o,e);o=so(o,o.next),c=so(c,c.next),co(o,t,n,r,i,a,0),co(c,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function mo(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=oo(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(So(o))}i.sort(ho);for(let e=0;e<i.length;e++)n=go(i[e],n);return n}function ho(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function go(e,t){let n=_o(e,t);if(!n)return t;let r=Po(n,e);return so(r,r.next),so(n,n.next)}function _o(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Do(e,n))return n;do{if(Do(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let c=o,l=o.x,u=o.y,d=1/0;n=o;do{if(r>=n.x&&n.x>=l&&r!==n.x&&Co(i<u?r:a,i,l,u,i<u?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Mo(n,e)&&(t<d||t===d&&(n.x>o.x||n.x===o.x&&vo(o,n)))&&(o=n,d=t)}n=n.next}while(n!==c);return o}function vo(e,t){return Eo(e.prev,e,t.prev)<0&&Eo(t.next,e,e.next)<0}function yo(e,t,n,r){let i=e;do i.z===0&&(i.z=xo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,bo(i)}function bo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,c=0;for(let e=0;e<n&&(c++,o=o.nextZ,o);e++);let l=n;for(;c>0||l>0&&o;)c!==0&&(l===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,c--):(i=o,o=o.nextZ,l--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function xo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function So(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Co(e,t,n,r,i,a,o,c){return(i-o)*(t-c)>=(e-o)*(a-c)&&(e-o)*(r-c)>=(n-o)*(t-c)&&(n-o)*(a-c)>=(i-o)*(r-c)}function wo(e,t,n,r,i,a,o,c){return(e!==o||t!==c)&&Co(e,t,n,r,i,a,o,c)}function To(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!jo(e,t)&&(Mo(e,t)&&Mo(t,e)&&No(e,t)&&(Eo(e.prev,e,t.prev)||Eo(e,t.prev,t))||Do(e,t)&&Eo(e.prev,e,e.next)>0&&Eo(t.prev,t,t.next)>0)}function Eo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Do(e,t){return e.x===t.x&&e.y===t.y}function Oo(e,t,n,r){let i=Ao(Eo(e,t,n)),a=Ao(Eo(e,t,r)),o=Ao(Eo(n,r,e)),c=Ao(Eo(n,r,t));return!!(i!==a&&o!==c||i===0&&ko(e,n,t)||a===0&&ko(e,r,t)||o===0&&ko(n,e,r)||c===0&&ko(n,t,r))}function ko(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ao(e){return e>0?1:e<0?-1:0}function jo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Oo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Mo(e,t){return Eo(e.prev,e,e.next)<0?Eo(e,t,e.next)>=0&&Eo(e,e.prev,t)>=0:Eo(e,t,e.prev)<0||Eo(e,e.next,t)<0}function No(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Po(e,t){let n=Lo(e.i,e.x,e.y),r=Lo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Fo(e,t,n,r){let i=Lo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Io(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Lo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ro(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var zo=class{static triangulate(e,t,n=2){return ao(e,t,n)}},Bo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Vo(e),Ho(n,e);let a=e.length;t.forEach(Vo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ho(n,t[e]);let o=zo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Vo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ho(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Uo=class e extends ki{constructor(e=new io([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new V(r,3)),this.setAttribute(`uv`,new V(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,c=t.steps===void 0?1:t.steps,l=t.depth===void 0?1:t.depth,u=t.bevelEnabled===void 0||t.bevelEnabled,d=t.bevelThickness===void 0?.2:t.bevelThickness,f=t.bevelSize===void 0?d-.1:t.bevelSize,p=t.bevelOffset===void 0?0:t.bevelOffset,m=t.bevelSegments===void 0?3:t.bevelSegments,h=t.extrudePath,g=t.UVGenerator===void 0?Wo:t.UVGenerator,_,v=!1,y,b,x,S;if(h){_=h.getSpacedPoints(c),v=!0,u=!1;let e=h.isCatmullRomCurve3?h.closed:!1;y=h.computeFrenetFrames(c,e),b=new z,x=new z,S=new z}u||(m=0,d=0,f=0,p=0);let C=e.extractPoints(o),w=C.shape,T=C.holes;if(!Bo.isClockWise(w)){w=w.reverse();for(let e=0,t=T.length;e<t;e++){let t=T[e];Bo.isClockWise(t)&&(T[e]=t.reverse())}}function E(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,c=a*a+o*o,l=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));c<=10000000000000001e-36*l*l?(e.splice(r,1),n--):t=i}}E(w),T.forEach(E);let D=T.length,O=w;for(let e=0;e<D;e++){let t=T[e];w=w.concat(t)}function k(e,t,n){return t||Yt(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=w.length;function A(e,t,n){let r,i,a,o=e.x-t.x,c=e.y-t.y,l=n.x-e.x,u=n.y-e.y,d=o*o+c*c,f=o*u-c*l;if(Math.abs(f)>2**-52){let f=Math.sqrt(d),p=Math.sqrt(l*l+u*u),m=t.x-c/f,h=t.y+o/f,g=n.x-u/p,_=n.y+l/p,v=((g-m)*u-(_-h)*l)/(o*u-c*l);r=m+o*v-e.x,i=h+c*v-e.y;let y=r*r+i*i;if(y<=2)return new R(r,i);a=Math.sqrt(y/2)}else{let e=!1;o>2**-52?l>2**-52&&(e=!0):o<-(2**-52)?l<-(2**-52)&&(e=!0):Math.sign(c)===Math.sign(u)&&(e=!0),e?(r=-c,i=o,a=Math.sqrt(d)):(r=o,i=c,a=Math.sqrt(d/2))}return new R(r/a,i/a)}let j=[];for(let e=0,t=O.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(O[e],O[n],O[r]);let te=[],M,ne=j.concat();for(let e=0,t=D;e<t;e++){let t=T[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);te.push(M),ne=ne.concat(M)}let re;if(m===0)re=Bo.triangulateShape(O,T);else{let e=[],t=[];for(let n=0;n<m;n++){let r=n/m,i=d*Math.cos(r*Math.PI/2),a=f*Math.sin(r*Math.PI/2)+p;for(let t=0,n=O.length;t<n;t++){let n=k(O[t],j[t],a);ce(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=D;e<n;e++){let n=T[e];M=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=k(n[e],M[e],a);ce(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=Bo.triangulateShape(e,t)}let N=re.length,ie=f+p;for(let e=0;e<ee;e++){let t=u?k(w[e],ne[e],ie):w[e];v?(x.copy(y.normals[0]).multiplyScalar(t.x),b.copy(y.binormals[0]).multiplyScalar(t.y),S.copy(_[0]).add(x).add(b),ce(S.x,S.y,S.z)):ce(t.x,t.y,0)}for(let e=1;e<=c;e++)for(let t=0;t<ee;t++){let n=u?k(w[t],ne[t],ie):w[t];v?(x.copy(y.normals[e]).multiplyScalar(n.x),b.copy(y.binormals[e]).multiplyScalar(n.y),S.copy(_[e]).add(x).add(b),ce(S.x,S.y,S.z)):ce(n.x,n.y,l/c*e)}for(let e=m-1;e>=0;e--){let t=e/m,n=d*Math.cos(t*Math.PI/2),r=f*Math.sin(t*Math.PI/2)+p;for(let e=0,t=O.length;e<t;e++){let t=k(O[e],j[e],r);ce(t.x,t.y,l+n)}for(let e=0,t=T.length;e<t;e++){let t=T[e];M=te[e];for(let e=0,i=t.length;e<i;e++){let i=k(t[e],M[e],r);v?ce(i.x,i.y+_[c-1].y,_[c-1].x+n):ce(i.x,i.y,l+n)}}}ae(),oe();function ae(){let e=r.length/3;if(u){let e=0,t=ee*e;for(let e=0;e<N;e++){let n=re[e];le(n[2]+t,n[1]+t,n[0]+t)}e=c+m*2,t=ee*e;for(let e=0;e<N;e++){let n=re[e];le(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=re[e];le(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=re[e];le(t[0]+ee*c,t[1]+ee*c,t[2]+ee*c)}}n.addGroup(e,r.length/3-e,0)}function oe(){let e=r.length/3,t=0;se(O,t),t+=O.length;for(let e=0,n=T.length;e<n;e++){let n=T[e];se(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function se(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=c+m*2;e<n;e++){let n=ee*e,a=ee*(e+1);ue(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ce(e,t,n){a.push(e),a.push(t),a.push(n)}function le(e,t,i){de(e),de(t),de(i);let a=r.length/3,o=g.generateTopUV(n,r,a-3,a-2,a-1);fe(o[0]),fe(o[1]),fe(o[2])}function ue(e,t,i,a){de(e),de(t),de(a),de(t),de(i),de(a);let o=r.length/3,c=g.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);fe(c[0]),fe(c[1]),fe(c[3]),fe(c[1]),fe(c[2]),fe(c[3])}function de(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function fe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Go(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new to[i.type]().fromJSON(i)),new e(r,t.options)}},Wo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],c=t[r*3],l=t[r*3+1],u=t[i*3],d=t[i*3+1];return[new R(a,o),new R(c,l),new R(u,d)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],c=t[n*3+1],l=t[n*3+2],u=t[r*3],d=t[r*3+1],f=t[r*3+2],p=t[i*3],m=t[i*3+1],h=t[i*3+2],g=t[a*3],_=t[a*3+1],v=t[a*3+2];return Math.abs(c-d)<Math.abs(o-u)?[new R(o,1-l),new R(u,1-f),new R(p,1-h),new R(g,1-v)]:[new R(c,1-l),new R(d,1-f),new R(m,1-h),new R(_,1-v)]}};function Go(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Ko=class e extends Da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},qo=class e extends ki{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,d=e/o,f=t/c,p=[],m=[],h=[],g=[];for(let e=0;e<u;e++){let t=e*f-a;for(let n=0;n<l;n++){let r=n*d-i;m.push(r,-t,0),h.push(0,0,1),g.push(n/o),g.push(1-e/c)}}for(let e=0;e<c;e++)for(let t=0;t<o;t++){let n=t+l*e,r=t+l*(e+1),i=t+1+l*(e+1),a=t+1+l*e;p.push(n,r,a),p.push(r,i,a)}this.setIndex(p),this.setAttribute(`position`,new V(m,3)),this.setAttribute(`normal`,new V(h,3)),this.setAttribute(`uv`,new V(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Jo=class e extends ki{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],c=[],l=[],u=[],d=e,f=(t-e)/r,p=new z,m=new R;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;p.x=d*Math.cos(r),p.y=d*Math.sin(r),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}d+=f}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,c=r+n+2,l=r+1;o.push(i,a,l),o.push(a,c,l)}}this.setIndex(o),this.setAttribute(`position`,new V(c,3)),this.setAttribute(`normal`,new V(l,3)),this.setAttribute(`uv`,new V(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Yo=class e extends ki{constructor(e=new io([new R(0,.5),new R(-.5,-.5),new R(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let t=0;t<e.length;t++)l(e[t]),this.addGroup(o,c,t),o+=c,c=0;this.setIndex(n),this.setAttribute(`position`,new V(r,3)),this.setAttribute(`normal`,new V(i,3)),this.setAttribute(`uv`,new V(a,2));function l(e){let o=r.length/3,l=e.extractPoints(t),u=l.shape,d=l.holes;Bo.isClockWise(u)===!1&&(u=u.reverse());for(let e=0,t=d.length;e<t;e++){let t=d[e];Bo.isClockWise(t)===!0&&(d[e]=t.reverse())}let f=Bo.triangulateShape(u,d);for(let e=0,t=d.length;e<t;e++){let t=d[e];u=u.concat(t)}for(let e=0,t=u.length;e<t;e++){let t=u[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=f.length;e<t;e++){let t=f[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Xo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Xo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Zo=class e extends ki{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new z,f=new z,p=[],m=[],h=[],g=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=a+v*o,b=e*Math.cos(y),x=Math.sqrt(e*e-b*b),S=0;p===0&&a===0?S=.5/t:p===n&&c===Math.PI&&(S=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;d.x=-x*Math.cos(a),d.y=b,d.z=x*Math.sin(a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),h.push(f.x,f.y,f.z),g.push(n+S,1-v),_.push(l++)}u.push(_)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=u[e][r+1],i=u[e][r],o=u[e+1][r],l=u[e+1][r+1];(e!==0||a>0)&&p.push(t,i,l),(e!==n-1||c<Math.PI)&&p.push(i,o,l)}this.setIndex(p),this.setAttribute(`position`,new V(m,3)),this.setAttribute(`normal`,new V(h,3)),this.setAttribute(`uv`,new V(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Qo=class e extends ki{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let c=[],l=[],u=[],d=[],f=new z,p=new z,m=new z;for(let c=0;c<=n;c++){let h=a+c/n*o;for(let a=0;a<=r;a++){let o=a/r*i;p.x=(e+t*Math.cos(h))*Math.cos(o),p.y=(e+t*Math.cos(h))*Math.sin(o),p.z=t*Math.sin(h),l.push(p.x,p.y,p.z),f.x=e*Math.cos(o),f.y=e*Math.sin(o),m.subVectors(p,f).normalize(),u.push(m.x,m.y,m.z),d.push(a/r),d.push(c/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;c.push(n,i,o),c.push(i,a,o)}this.setIndex(c),this.setAttribute(`position`,new V(l,3)),this.setAttribute(`normal`,new V(u,3)),this.setAttribute(`uv`,new V(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function $o(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ts(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ts(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function es(e){let t={};for(let n=0;n<e.length;n++){let r=$o(e[n]);for(let e in r)t[e]=r[e]}return t}function ts(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ns(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function rs(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ln.workingColorSpace}var is={clone:$o,merge:es},as=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,os=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ss=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=as,this.fragmentShader=os,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$o(e.uniforms),this.uniformsGroups=ns(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new B().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Jn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Mn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new $n().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cs=class extends ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},H=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new B(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ls=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},us=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fs(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ps=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ms=class extends ps{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jt,endingEnd:jt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mt:i=e,o=2*t-n;break;case Nt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mt:a=e,c=2*n-t;break;case Nt:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=i*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-t)/(r-t),h=m*m,g=h*m,_=-f*g+2*f*h-f*m,v=(1+f)*g+(-1.5-2*f)*h+(-.5+f)*m+1,y=(-1-p)*g+(1.5+p)*h+.5*m,b=p*g-p*h;for(let e=0;e!==o;++e)i[e]=_*a[u+e]+v*a[l+e]+y*a[c+e]+b*a[d+e];return i}},hs=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(r-t),d=1-u;for(let e=0;e!==o;++e)i[e]=a[l+e]*d+a[c+e]*u;return i}},gs=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_s=class extends ps{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let e=(n-t)/(r-t),u=1-e;for(let t=0;t!==o;++t)i[t]=a[l+t]*u+a[c+t]*e;return i}let f=o*2,p=e-1;for(let m=0;m!==o;++m){let o=a[l+m],h=a[c+m],g=p*f+m*2,_=d[g],v=d[g+1],y=e*f+m*2,b=u[y],x=u[y+1],S=bs(n,t,_,b,r);i[m]=vs(S,o,v,x,h)}return i}};function vs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ys(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function bs(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=vs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let c=ys(a,t,n,r,i);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-o/c))}return a}var xs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fs(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ms(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _s(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dt:t=this.InterpolantFactoryMethodDiscrete;break;case Ot:t=this.InterpolantFactoryMethodLinear;break;case kt:t=this.InterpolantFactoryMethodSmooth;break;case At:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dt;case this.InterpolantFactoryMethodLinear:return Ot;case this.InterpolantFactoryMethodSmooth:return kt;case this.InterpolantFactoryMethodBezier:return At}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fs(this.settings)&&(Ss(this.settings.inTangents,e),Ss(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fs(this.settings)&&(Cs(this.settings.inTangents,e),Cs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Yt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Yt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Yt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Yt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ut(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Yt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===kt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ss(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Cs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xs.prototype.ValueTypeName=``,xs.prototype.TimeBufferType=Float32Array,xs.prototype.ValueBufferType=Float32Array,xs.prototype.DefaultInterpolation=Ot;var ws=class extends xs{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName=`bool`,ws.prototype.ValueBufferType=Array,ws.prototype.DefaultInterpolation=Dt,ws.prototype.InterpolantFactoryMethodLinear=void 0,ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}};Ts.prototype.ValueTypeName=`color`;var Es=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}};Es.prototype.ValueTypeName=`number`;var Ds=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let e=l+o;l!==e;l+=4)kn.slerpFlat(i,0,a,l-o,a,l,c);return i}},Os=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ds(this.times,this.values,this.getValueSize(),e)}};Os.prototype.ValueTypeName=`quaternion`,Os.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends xs{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName=`string`,ks.prototype.ValueBufferType=Array,ks.prototype.DefaultInterpolation=Dt,ks.prototype.InterpolantFactoryMethodLinear=void 0,ks.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}};As.prototype.ValueTypeName=`vector`;var js=class extends Er{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new B(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ms=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Er.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ns=new $n,Ps=new z,Fs=new z,Is=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=Te,this.map=null,this.mapPass=null,this.matrix=new $n,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new Jn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ps.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ps),Fs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ns.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ns,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,c=r?r.x/i.x:0,l=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ns)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ls=new z,Rs=new kn,zs=new z,Bs=class extends Er{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new $n,this.projectionMatrix=new $n,this.projectionMatrixInverse=new $n,this.coordinateSystem=Vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ls,Rs,zs),zs.x===1&&zs.y===1&&zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ls,Rs,zs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ls,Rs,zs),zs.x===1&&zs.y===1&&zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ls,Rs,zs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vs=new z,Hs=new R,Us=new R,Ws=class extends Bs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rn*2*Math.atan(Math.tan(nn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z)}getViewSize(e,t){return this.getViewBounds(e,Hs,Us),t.subVectors(Us,Hs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=class extends Bs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,c=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ks=class extends Is{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Er.DEFAULT_UP),this.updateMatrix(),this.target=new Er,this.shadow=new Ks}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Js=-90,Ys=1,Xs=class extends Er{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ws(Js,Ys,e,t);r.layers=this.layers,this.add(r);let i=new Ws(Js,Ys,e,t);i.layers=this.layers,this.add(i);let a=new Ws(Js,Ys,e,t);a.layers=this.layers,this.add(a);let o=new Ws(Js,Ys,e,t);o.layers=this.layers,this.add(o);let c=new Ws(Js,Ys,e,t);c.layers=this.layers,this.add(c);let l=new Ws(Js,Ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,c]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let h=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=h,e.setRenderTarget(n,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Zs=class extends Ws{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Qs=`\\[\\]\\.:\\/`,$s=RegExp(`[\\[\\]\\.:\\/]`,`g`),ec=`[^\\[\\]\\.:\\/]`,tc=`[^`+Qs.replace(`\\.`,``)+`]`,nc=`((?:WC+[\\/:])*)`.replace(`WC`,ec),rc=`(WCOD+)?`.replace(`WCOD`,tc),ic=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ec),ac=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ec),oc=RegExp(`^`+nc+rc+ic+ac+`$`),sc=[`material`,`materials`,`bones`,`map`],cc=class{constructor(e,t,n){let r=n||lc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace($s,``)}static parseTrackName(e){let t=oc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Yt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Yt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Yt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Yt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Yt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Yt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Yt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Yt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Yt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Yt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lc.Composite=cc,lc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lc.prototype.GetterByBindingType=[lc.prototype._getValue_direct,lc.prototype._getValue_array,lc.prototype._getValue_arrayElement,lc.prototype._getValue_toArray],lc.prototype.SetterByBindingTypeAndVersioning=[[lc.prototype._setValue_direct,lc.prototype._setValue_direct_setNeedsUpdate,lc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lc.prototype._setValue_array,lc.prototype._setValue_array_setNeedsUpdate,lc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lc.prototype._setValue_arrayElement,lc.prototype._setValue_arrayElement_setNeedsUpdate,lc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lc.prototype._setValue_fromArray,lc.prototype._setValue_fromArray_setNeedsUpdate,lc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uc=new $n,dc=class{constructor(e,t,n=0,r=1/0){this.ray=new Bi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Yt(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return uc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uc),this}intersectObject(e,t=!0,n=[]){return pc(e,this,n,t),n.sort(fc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)pc(e[r],this,n,t);return n.sort(fc),n}};function fc(e,t){return e.distance-t.distance}function pc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)pc(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function mc(e,t,n,r){let i=hc(r);switch(n){case F:return e*t;case Be:case Ve:return e*t/i.components*i.byteLength;case He:case Ue:return e*t*2/i.components*i.byteLength;case Le:return e*t*3/i.components*i.byteLength;case I:case We:return e*t*4/i.components*i.byteLength;case Ge:case Ke:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case qe:case Je:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Xe:case Qe:return Math.max(e,16)*Math.max(t,8)/4;case Ye:case Ze:return Math.max(e,8)*Math.max(t,8)/2;case $e:case et:case nt:case rt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tt:case it:case at:case ot:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case st:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ct:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case lt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ut:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case dt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ft:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case mt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ht:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case gt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _t:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case vt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case yt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case bt:case xt:case St:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ct:case wt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Tt:case Et:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function hc(e){switch(e){case Te:case Ee:return{byteLength:1,components:1};case Oe:case De:case je:return{byteLength:2,components:1};case Me:case Ne:return{byteLength:2,components:4};case ke:case P:case Ae:return{byteLength:4,components:1};case Fe:case Ie:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function gc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _c(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let c;if(r instanceof Float32Array)c=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)c=e.HALF_FLOAT;else if(r instanceof Uint16Array)c=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)c=e.SHORT;else if(r instanceof Uint32Array)c=e.UNSIGNED_INT;else if(r instanceof Int32Array)c=e.INT;else if(r instanceof Int8Array)c=e.BYTE;else if(r instanceof Uint8Array)c=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)c=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:c,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var vc={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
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
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`},U={common:{diffuse:{value:new B(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mn},alphaMap:{value:null},alphaMapTransform:{value:new Mn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mn}},envmap:{envMap:{value:null},envMapRotation:{value:new Mn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mn},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new B(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mn},alphaTest:{value:0},uvTransform:{value:new Mn}},sprite:{diffuse:{value:new B(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mn},alphaMap:{value:null},alphaMapTransform:{value:new Mn},alphaTest:{value:0}}},yc={basic:{uniforms:es([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:vc.meshbasic_vert,fragmentShader:vc.meshbasic_frag},lambert:{uniforms:es([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:vc.meshlambert_vert,fragmentShader:vc.meshlambert_frag},phong:{uniforms:es([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vc.meshphong_vert,fragmentShader:vc.meshphong_frag},standard:{uniforms:es([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vc.meshphysical_vert,fragmentShader:vc.meshphysical_frag},toon:{uniforms:es([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new B(0)}}]),vertexShader:vc.meshtoon_vert,fragmentShader:vc.meshtoon_frag},matcap:{uniforms:es([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:vc.meshmatcap_vert,fragmentShader:vc.meshmatcap_frag},points:{uniforms:es([U.points,U.fog]),vertexShader:vc.points_vert,fragmentShader:vc.points_frag},dashed:{uniforms:es([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vc.linedashed_vert,fragmentShader:vc.linedashed_frag},depth:{uniforms:es([U.common,U.displacementmap]),vertexShader:vc.depth_vert,fragmentShader:vc.depth_frag},normal:{uniforms:es([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:vc.meshnormal_vert,fragmentShader:vc.meshnormal_frag},sprite:{uniforms:es([U.sprite,U.fog]),vertexShader:vc.sprite_vert,fragmentShader:vc.sprite_frag},background:{uniforms:{uvTransform:{value:new Mn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vc.background_vert,fragmentShader:vc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mn}},vertexShader:vc.backgroundCube_vert,fragmentShader:vc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vc.cube_vert,fragmentShader:vc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vc.equirect_vert,fragmentShader:vc.equirect_frag},distance:{uniforms:es([U.common,U.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vc.distance_vert,fragmentShader:vc.distance_frag},shadow:{uniforms:es([U.lights,U.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:vc.shadow_vert,fragmentShader:vc.shadow_frag}};yc.physical={uniforms:es([yc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mn},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mn},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mn},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mn},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mn},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mn}}]),vertexShader:vc.meshphysical_vert,fragmentShader:vc.meshphysical_frag};var bc={r:0,b:0,g:0},xc=new $n,Sc=new Mn;Sc.set(-1,0,0,0,1,0,0,0,1);function Cc(e,t,n,r,i,a){let o=new B(0),c=i===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(o,c):i&&i.isColor&&(_(i,1),r=!0);let l=e.xr.getEnvironmentBlendMode();l===`additive`?n.buffers.color.setClear(0,0,0,1,a):l===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(u===void 0&&(u=new $i(new Ca(1,1,1),new ss({name:`BackgroundCubeMaterial`,uniforms:$o(yc.backgroundCube.uniforms),vertexShader:yc.backgroundCube.vertexShader,fragmentShader:yc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Sc),u.material.toneMapped=Ln.getTransfer(i.colorSpace)!==Rt,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new $i(new qo(2,2),new ss({name:`BackgroundMaterial`,uniforms:$o(yc.background.uniforms),vertexShader:yc.background.vertexShader,fragmentShader:yc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=Ln.getTransfer(i.colorSpace)!==Rt,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(bc,rs(e)),n.buffers.color.setClear(bc.r,bc.g,bc.b,r,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),c=t,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(o,c)},render:h,addToRenderList:g,dispose:v}}function wc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=p(null),a=i,o=!1;function c(n,r,i,c,l){let d=!1,p=f(n,c,i,r);a!==p&&(a=p,u(a.object)),d=m(n,c,i,l),d&&h(n,c,i,l),l!==null&&t.update(l,e.ELEMENT_ARRAY_BUFFER),(d||o)&&(o=!1,x(n,r,i,c),l!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(l).buffer))}function l(){return e.createVertexArray()}function u(t){return e.bindVertexArray(t)}function d(t){return e.deleteVertexArray(t)}function f(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let c=e.isInstancedMesh===!0?e.id:0,u=o[c];u===void 0&&(u={},o[c]=u);let d=u[n.id];d===void 0&&(d={},u[n.id]=d);let f=d[a];return f===void 0&&(f=p(l()),d[a]=f),f}function p(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function m(e,t,n,r){let i=a.attributes,o=t.attributes,c=0,l=n.getAttributes();for(let t in l)if(l[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;c++}return a.attributesNum!==c||a.index!==r}function h(e,t,n,r){let i={},o=t.attributes,c=0,l=n.getAttributes();for(let t in l)if(l[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,c++}a.attributes=i,a.attributesNum=c,a.index=r}function g(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function _(e){v(e,0)}function v(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function y(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function b(t,n,r,i,a,o,c){c===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function x(n,r,i,a){g();let o=a.attributes,c=i.getAttributes(),l=r.defaultAttributeValues;for(let r in c){let i=c[r];if(i.location>=0){let c=o[r];if(c===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(c=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(c=n.instanceColor)),c!==void 0){let r=c.normalized,o=c.itemSize,l=t.get(c);if(l===void 0)continue;let u=l.buffer,d=l.type,f=l.bytesPerElement,p=d===e.INT||d===e.UNSIGNED_INT||c.gpuType===1013;if(c.isInterleavedBufferAttribute){let t=c.data,l=t.isInterleavedBuffer===!0?t.stride:t.itemSize,m=c.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)v(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)_(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<i.locationSize;e++)b(i.location+e,o/i.locationSize,d,r,l*f,(m+o/i.locationSize*e)*f,p)}else{if(c.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)v(i.location+e,c.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=c.meshPerAttribute*c.count)}else for(let e=0;e<i.locationSize;e++)_(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<i.locationSize;e++)b(i.location+e,o/i.locationSize,d,r,o*f,o/i.locationSize*e*f,p)}}else if(l!==void 0){let t=l[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}y()}function S(){E();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)d(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function C(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)d(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function w(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)d(i[e].object),delete i[e];delete r[e.id]}}}function T(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)d(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function E(){D(),o=!0,a!==i&&(a=i,u(a.object))}function D(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:c,reset:E,resetDefaultState:D,dispose:S,releaseStatesOfGeometry:C,releaseStatesOfObject:T,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:_,disableUnusedAttributes:y}}function Tc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ec(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function c(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let u=n.precision===void 0?`highp`:n.precision,d=l(u);d!==u&&(L(`WebGLRenderer:`,u,`not supported, using`,d,`instead.`),u=d);let f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&f===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),v=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:h,maxTextureSize:g,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:S,samples:C}}function Dc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ni,c=new Mn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=d(e,t,0)},this.setState=function(t,o,c){let f=t.clippingPlanes,p=t.clipIntersection,m=t.clipShadows,h=e.get(t);if(!i||f===null||f.length===0||a&&!m)a?d(null):u();else{let e=a?0:r,t=e*4,i=h.clippingState||null;l.value=i,i=d(f,o,t,c);for(let e=0;e!==t;++e)i[e]=n[e];h.clippingState=i,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=e}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function d(e,n,r,i){let a=e===null?0:e.length,u=null;if(a!==0){if(u=l.value,i!==!0||u===null){let t=r+a*4,i=n.matrixWorldInverse;c.getNormalMatrix(i),(u===null||u.length<t)&&(u=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,c),o.normal.toArray(u,n),u[n+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,u}}var Oc=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new va(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ca(5,5,5),i=new ss({name:`CubemapFromEquirect`,uniforms:$o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new $i(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Se),new Xs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},kc=256,Ac=3,jc=20,Mc=256,Nc=16,Pc=3,Fc=new z,Ic=new B,Lc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new $i(new Ca(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Fc}=i,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,h=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,h===null&&(e.background=c.getClearColor(Ic));let g=new Xs(n,r,u);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,e.background=h,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kc,Cn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?kc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rc(e,!1,!1),n=Math.log2(e)-Ac;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bc(),this._integrationMaterial=Vc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Nc);for(let o=0;o<=r;o++){let c=e.lodToRoughness(o,r);if(o>r-Pc)a.roughness.value=c,this._renderCube(t,o,this._integrationMaterial);else{let e=c>0?Math.log2(n)+.5*Math.log2(6/(Mc*c**4))+.5:0;i.roughness.value=c,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Rc(e,t,n){return new Oc(e,{minFilter:we,generateMipmaps:t,type:je,colorSpace:It,depthBuffer:n})}function zc(e,t,n){return new ss({name:e,uniforms:t,vertexShader:vc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Bc(){return zc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mc}u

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
	`)}function Vc(){return zc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nc}},`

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
	`)}function Hc(){return zc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jc}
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
	`)}function Uc(){return zc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Wc(){return zc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return c(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Oc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,u),c(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Lc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&l(c)?(r===null&&(r=new Lc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,d),i.texture):null}}}return t}function c(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function l(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function u(e){let n=e.target;n.removeEventListener(`dispose`,u);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function d(e){let t=e.target;t.removeEventListener(`dispose`,d);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function f(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:f}}function Kc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Xt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function qc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function c(e){l(e.target)}function l(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,c),delete i[e.id],o.unregister(e);let l=a.get(e);l&&(t.remove(l),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function u(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,c),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function d(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function f(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,c=new(r.count>=65535?_i:gi)(Math.ceil(o/3)*6,1),l=c.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];l[n++]=r,l[n++]=i,l[n++]=i,l[n++]=a,l[n++]=a,l[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;l[t++]=n,l[t++]=r,l[t++]=r,l[t++]=i,l[t++]=i,l[t++]=n}}c.version=i;let u=a.get(e);u&&t.remove(u),a.set(e,c)}function p(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&f(e)}else f(e);return a.get(e)}function m(){for(let e in i){let t=i[e].deref();t!==void 0&&l(t)}}return{get:u,update:d,getWireframeAttribute:p,dispose:m}}function Jc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,c){c!==0&&(e.drawElementsInstanced(r,o,i,t*a,c),n.update(o,r,c))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let c=0;for(let e=0;e<o;e++)c+=a[e];n.update(c,r,1)}}function Yc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Yt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Xc(e,t,n){let r=new WeakMap,i=new Jn;function a(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,c=o.morphAttributes.position||[],l=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new Zn(g,m,h,d);_.type=Ae,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=c[t],o=l[t],d=u[t],f=m*h*4*t;for(let t=0;t<r.count;t++){let c=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[f+c+0]=i.x,g[f+c+1]=i.y,g[f+c+2]=i.z,g[f+c+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[f+c+4]=i.x,g[f+c+5]=i.y,g[f+c+6]=i.z,g[f+c+7]=0),a===!0&&(i.fromBufferAttribute(d,t),g[f+c+8]=i.x,g[f+c+9]=i.y,g[f+c+10]=i.z,g[f+c+11]=d.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new R(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=o.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:a}}function Zc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,c=r.geometry,u=t.get(r,c);if(a.get(u)!==o&&(t.update(u),a.set(u,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,l)===!1&&r.addEventListener(`dispose`,l),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return u}function c(){a=new WeakMap}function l(e){let t=e.target;t.removeEventListener(`dispose`,l),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:c}}var Qc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function $c(e,t,n,r,i,a){let o=new Xn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new ki;d.setAttribute(`position`,new V([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new V([0,2,0,0,2,0],2));let f=new cs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new $i(d,f),m=new Gs(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&c===null&&(c=new Xn(t,n,{type:je,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(t,n,{type:je,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new ba(t,n),a===!0&&(u.format=ze,u.type=Pe)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=c;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?l:c))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,f.defines={},Ln.getTransfer(h)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Qc[g];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var el=new qn,tl=new ba(1,1),nl=new xa(1),rl=new Zn,il=new Qn,al=new va,ol=[],sl=[],cl=new Float32Array(16),ll=new Float32Array(9),ul=new Float32Array(4);function dl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ol[i];if(a===void 0&&(a=new Float32Array(i),ol[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ml(e,t){let n=sl[t];n===void 0&&(n=new Int32Array(t),sl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fl(n,t))return;e.uniform2fv(this.addr,t),pl(n,t)}}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fl(n,t))return;e.uniform3fv(this.addr,t),pl(n,t)}}function vl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fl(n,t))return;e.uniform4fv(this.addr,t),pl(n,t)}}function yl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pl(n,t)}else{if(fl(n,r))return;ul.set(r),e.uniformMatrix2fv(this.addr,!1,ul),pl(n,r)}}function bl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pl(n,t)}else{if(fl(n,r))return;ll.set(r),e.uniformMatrix3fv(this.addr,!1,ll),pl(n,r)}}function xl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pl(n,t)}else{if(fl(n,r))return;cl.set(r),e.uniformMatrix4fv(this.addr,!1,cl),pl(n,r)}}function Sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fl(n,t))return;e.uniform2iv(this.addr,t),pl(n,t)}}function wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fl(n,t))return;e.uniform3iv(this.addr,t),pl(n,t)}}function Tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fl(n,t))return;e.uniform4iv(this.addr,t),pl(n,t)}}function El(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fl(n,t))return;e.uniform2uiv(this.addr,t),pl(n,t)}}function Ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fl(n,t))return;e.uniform3uiv(this.addr,t),pl(n,t)}}function kl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fl(n,t))return;e.uniform4uiv(this.addr,t),pl(n,t)}}function Al(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function jl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Al(tl):el,n.setTexture2D(t||a,i)}function Ml(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||il,i)}function Nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Al(nl):al,n.setTextureCube(t||a,i)}function Pl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rl,i)}function Fl(e){switch(e){case 5126:return hl;case 35664:return gl;case 35665:return _l;case 35666:return vl;case 35674:return yl;case 35675:return bl;case 35676:return xl;case 5124:case 35670:return Sl;case 35667:case 35671:return Cl;case 35668:case 35672:return wl;case 35669:case 35673:return Tl;case 5125:return El;case 36294:return Dl;case 36295:return Ol;case 36296:return kl;case 35678:case 36198:case 36298:case 36306:case 35682:return jl;case 35679:case 36299:case 36307:return Ml;case 35680:case 36300:case 36308:case 36293:return Nl;case 36289:case 36303:case 36311:case 36292:return Pl}}function Il(e,t){e.uniform1fv(this.addr,t)}function Ll(e,t){let n=dl(t,this.size,2);e.uniform2fv(this.addr,n)}function Rl(e,t){let n=dl(t,this.size,3);e.uniform3fv(this.addr,n)}function zl(e,t){let n=dl(t,this.size,4);e.uniform4fv(this.addr,n)}function Bl(e,t){let n=dl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Vl(e,t){let n=dl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Hl(e,t){let n=dl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ul(e,t){e.uniform1iv(this.addr,t)}function Wl(e,t){e.uniform2iv(this.addr,t)}function Gl(e,t){e.uniform3iv(this.addr,t)}function Kl(e,t){e.uniform4iv(this.addr,t)}function ql(e,t){e.uniform1uiv(this.addr,t)}function Jl(e,t){e.uniform2uiv(this.addr,t)}function Yl(e,t){e.uniform3uiv(this.addr,t)}function Xl(e,t){e.uniform4uiv(this.addr,t)}function Zl(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Al(tl):el;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ql(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||il,a[e])}function $l(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Al(nl):al;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function eu(e,t,n){let r=this.cache,i=t.length,a=ml(n,i);fl(r,a)||(e.uniform1iv(this.addr,a),pl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rl,a[e])}function tu(e){switch(e){case 5126:return Il;case 35664:return Ll;case 35665:return Rl;case 35666:return zl;case 35674:return Bl;case 35675:return Vl;case 35676:return Hl;case 5124:case 35670:return Ul;case 35667:case 35671:return Wl;case 35668:case 35672:return Gl;case 35669:case 35673:return Kl;case 5125:return ql;case 36294:return Jl;case 36295:return Yl;case 36296:return Xl;case 35678:case 36198:case 36298:case 36306:case 35682:return Zl;case 35679:case 36299:case 36307:return Ql;case 35680:case 36300:case 36308:case 36293:return $l;case 36289:case 36303:case 36311:case 36292:return eu}}var nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fl(t.type)}},ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tu(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function ou(e,t){e.seq.push(t),e.map[t.id]=t}function su(e,t,n){let r=e.name,i=r.length;for(au.lastIndex=0;;){let a=au.exec(r),o=au.lastIndex,c=a[1],l=a[2]===`]`,u=a[3];if(l&&(c|=0),u===void 0||u===`[`&&o+2===i){ou(n,u===void 0?new nu(c,e,t):new ru(c,e,t));break}{let e=n.map[c];e===void 0&&(e=new iu(c),ou(n,e)),n=e}}}var cu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);su(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function lu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var uu=37297,du=0;function fu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var pu=new Mn;function mu(e){Ln._getMatrix(pu,Ln.workingColorSpace,e);let t=`mat3( ${pu.elements.map(e=>e.toFixed(4))} )`;switch(Ln.getTransfer(e)){case Lt:return[t,`LinearTransferOETF`];case Rt:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function hu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+fu(e.getShaderSource(t),r)}return i}function gu(e,t){let n=mu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var _u={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function vu(e,t){let n=_u[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var yu=new z;function bu(){return Ln.getLuminanceCoefficients(yu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${yu.x.toFixed(4)}, ${yu.y.toFixed(4)}, ${yu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function xu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(wu).join(`
`)}function Su(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Cu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function wu(e){return e!==``}function Tu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Du=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(e){return e.replace(Du,ku)}function ku(e,t){let n=vc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ou(n)}var Au=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(e){return e.replace(Au,Mu)}function Mu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Nu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Pu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Fu(e){return Pu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Iu={302:`ENVMAP_MODE_REFRACTION`};function Lu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Iu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ru={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function zu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ru[e.combine]||`ENVMAP_BLENDING_NONE`}function Bu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,c=n.fragmentShader,l=Fu(n),u=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,d=Lu(n),f=zu(n),p=xu(n),m=Su(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(wu).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(wu).join(`
`),_.length>0&&(_+=`
`)):(g=[Nu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(wu).join(`
`),_=[Nu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:vc.tonemapping_pars_fragment,n.toneMapping===0?``:vu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,vc.colorspace_pars_fragment,gu(`linearToOutputTexel`,n.outputColorSpace),bu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(wu).join(`
`)),o=Ou(o),o=Tu(o,n),o=Eu(o,n),c=Ou(c),c=Tu(c,n),c=Eu(c,n),o=ju(o),c=ju(c),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+c,x=lu(i,i.VERTEX_SHADER,y),S=lu(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),c=r.trim(),l=a.trim(),u=!0,d=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(u=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=hu(i,x,`vertex`),n=hu(i,S,`fragment`);Yt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(c===``||l===``)&&(d=!1):L(`WebGLProgram: Program Info Log:`,o);d&&(t.diagnostics={runnable:u,programLog:o,vertexShader:{log:c,prefix:g},fragmentShader:{log:l,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new cu(i,h),T=Cu(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,uu)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=du++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Vu=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uu(e),t.set(e,n)),n}},Uu=class{constructor(e){this.id=Vu++,this.code=e,this.usedTimes=0}};function Wu(e){return e===1030||e===37490||e===36285}function Gu(e,t,n,r,i,a){let o=new ur,c=new Hu,l=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(i,o,u,d,h,g){let _=d.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?d.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=p[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision),C!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,ee;if(S){let e=yc[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=c.getVertexShaderStage(i),t=c.getFragmentShaderStage(i);c.update(i,e,t),k=e.id,ee=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=h.isInstancedMesh===!0,M=h.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,N=!!x,ie=N&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,De=ve&&!!i.iridescenceThicknessMap,Oe=ye&&!!i.sheenColorMap,P=ye&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=be&&!!i.transmissionMap,Ne=be&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,Ie=i.alphaTest>0,F=!!i.alphaHash,Le=!!i.extensions,I=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(I=e.toneMapping);let Re=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ze={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&h._colorsTexture!==null,instancing:te,instancingColor:te&&h.instanceColor!==null,instancingMorph:te&&h.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ln.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:N,envMapMode:N&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?Re.length-1:null,envMapSize:ie?Re[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&Wu(i.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:De,sheen:ye,sheenColorMap:Oe,sheenRoughnessMap:P,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:be,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ie,alphaHash:F,combine:i.combine,mapUv:ne&&m(i.map.channel),aoMapUv:ae&&m(i.aoMap.channel),lightMapUv:oe&&m(i.lightMap.channel),bumpMapUv:se&&m(i.bumpMap.channel),normalMapUv:ce&&m(i.normalMap.channel),displacementMapUv:le&&m(i.displacementMap.channel),emissiveMapUv:ue&&m(i.emissiveMap.channel),metalnessMapUv:de&&m(i.metalnessMap.channel),roughnessMapUv:fe&&m(i.roughnessMap.channel),anisotropyMapUv:xe&&m(i.anisotropyMap.channel),clearcoatMapUv:Se&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:De&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:P&&m(i.sheenRoughnessMap.channel),specularMapUv:ke&&m(i.specularMap.channel),specularColorMapUv:Ae&&m(i.specularColorMap.channel),specularIntensityMapUv:je&&m(i.specularIntensityMap.channel),transmissionMapUv:Me&&m(i.transmissionMap.channel),thicknessMapUv:Ne&&m(i.thicknessMap.channel),alphaMapUv:Fe&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(ne||Fe),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Ln.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Ln.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=yc[t];n=is.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=d.get(n);return r===void 0?(r=new Bu(e,n,t,i),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function Ku(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function qu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ju(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function c(n,r,i,a,c,l){let u=e[t];return u===void 0?(u={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:c,group:l},e[t]=u):(u.id=n.id,u.object=n,u.geometry=r,u.material=i,u.materialVariant=o(n),u.groupOrder=a,u.renderOrder=n.renderOrder,u.z=c,u.group=l),t++,u}function l(e,t,a,o,l,u,d){d.reversedDepth===!0&&(l=-l);let f=c(e,t,a,o,l,u);a.transmission>0?r.push(f):a.transparent===!0?i.push(f):n.push(f)}function u(e,t,a,o,l,u){let d=c(e,t,a,o,l,u);a.transmission>0?r.unshift(d):a.transparent===!0?i.unshift(d):n.unshift(d)}function d(e,t){n.length>1&&n.sort(e||qu),r.length>1&&r.sort(t||Ju),i.length>1&&i.sort(t||Ju)}function f(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:l,unshift:u,finish:f,sort:d}}function Xu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Yu,e.set(t,[i])):n>=r.length?(i=new Yu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Zu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new B};break;case`SpotLight`:n={position:new z,direction:new z,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function Qu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var $u=0;function ed(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function td(e){let t=new Zu,n=Qu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new $n,o=new $n;function c(i){let a=0,o=0,c=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=0;i.sort(ed);for(let e=0,C=i.length;e<C;e++){let C=i[e],w=C.color,T=C.intensity,E=C.distance,D=null;if(C.shadow&&C.shadow.map&&(D=C.shadow.map.texture.format===1030?C.shadow.map.texture:C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)a+=w.r*T,o+=w.g*T,c+=w.b*T;else if(C.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(C.sh.coefficients[e],T);S++}else if(C.isSunLight){let e=t.get(C);if(e.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let e=C.shadow,t=n.get(C);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[u]=t,r.sunShadowMap[u]=D;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[d+t]=e.getMatrix(t),r.sunShadowCascade[d+t]=e._cascadeData[t];d+=i,u++}r.sun[l]=e,l++}else if(C.isDirectionalLight){let e=t.get(C);if(e.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let e=C.shadow,t=n.get(C);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[f]=t,r.directionalShadowMap[f]=D,r.directionalShadowMatrix[f]=C.shadow.matrix,_++}r.directional[f]=e,f++}else if(C.isSpotLight){let e=t.get(C);e.position.setFromMatrixPosition(C.matrixWorld),e.color.copy(w).multiplyScalar(T),e.distance=E,e.coneCos=Math.cos(C.angle),e.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),e.decay=C.decay,r.spot[m]=e;let i=C.shadow;if(C.map&&(r.spotLightMap[b]=C.map,b++,i.updateMatrices(C),C.castShadow&&x++),r.spotLightMatrix[m]=i.matrix,C.castShadow){let e=n.get(C);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[m]=e,r.spotShadowMap[m]=D,y++}m++}else if(C.isRectAreaLight){let e=t.get(C);e.color.copy(w).multiplyScalar(T),e.halfWidth.set(C.width*.5,0,0),e.halfHeight.set(0,C.height*.5,0),r.rectArea[h]=e,h++}else if(C.isPointLight){let e=t.get(C);if(e.color.copy(C.color).multiplyScalar(C.intensity),e.distance=C.distance,e.decay=C.decay,C.castShadow){let e=C.shadow,t=n.get(C);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[p]=t,r.pointShadowMap[p]=D,r.pointShadowMatrix[p]=C.shadow.matrix,v++}r.point[p]=e,p++}else if(C.isHemisphereLight){let e=t.get(C);e.skyColor.copy(C.color).multiplyScalar(T),e.groundColor.copy(C.groundColor).multiplyScalar(T),r.hemi[g]=e,g++}}h>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=c;let C=r.hash;(C.sunLength!==l||C.directionalLength!==f||C.pointLength!==p||C.spotLength!==m||C.rectAreaLength!==h||C.hemiLength!==g||C.numSunShadows!==u||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==b||C.numLightProbes!==S)&&(r.sun.length=l,r.directional.length=f,r.spot.length=m,r.rectArea.length=h,r.point.length=p,r.hemi.length=g,r.sunShadow.length=u,r.sunShadowMap.length=u,r.sunShadowMatrix.length=d,r.sunShadowCascade.length=d,r.directionalShadow.length=_,r.directionalShadowMap.length=_,r.directionalShadowMatrix.length=_,r.pointShadow.length=v,r.pointShadowMap.length=v,r.pointShadowMatrix.length=v,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+b-x,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=x,r.numLightProbes=S,C.sunLength=l,C.directionalLength=f,C.pointLength=p,C.spotLength=m,C.rectAreaLength=h,C.hemiLength=g,C.numSunShadows=u,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=b,C.numLightProbes=S,r.version=$u++)}function l(e,t){let n=0,c=0,l=0,u=0,d=0,f=0,p=t.matrixWorldInverse;for(let t=0,m=e.length;t<m;t++){let m=e[t];if(m.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(m.matrixWorld),e.direction.transformDirection(p),n++}else if(m.isDirectionalLight){let e=r.directional[c];e.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(p),c++}else if(m.isSpotLight){let e=r.spot[u];e.position.setFromMatrixPosition(m.matrixWorld),e.position.applyMatrix4(p),e.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(p),u++}else if(m.isRectAreaLight){let e=r.rectArea[d];e.position.setFromMatrixPosition(m.matrixWorld),e.position.applyMatrix4(p),o.identity(),a.copy(m.matrixWorld),a.premultiply(p),o.extractRotation(a),e.halfWidth.set(m.width*.5,0,0),e.halfHeight.set(0,m.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),d++}else if(m.isPointLight){let e=r.point[l];e.position.setFromMatrixPosition(m.matrixWorld),e.position.applyMatrix4(p),l++}else if(m.isHemisphereLight){let e=r.hemi[f];e.direction.setFromMatrixPosition(m.matrixWorld),e.direction.transformDirection(p),f++}}}return{setup:c,setupView:l,state:r}}function nd(e){let t=new td(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function c(e){r.push(e)}function l(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:c}}function rd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new nd(e),t.set(n,[a])):r>=i.length?(a=new nd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var id=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ad=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,od=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],sd=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],cd=new $n,ld=new z,ud=new z;function dd(e,t,n){let r=new ha,i=new R,a=new R,o=new Jn,c=new ls,l=new us,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:id,fragmentShader:ad}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new ki;h.setAttribute(`position`,new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new $i(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){L(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let h=f.getFrameExtents();i.multiply(h),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,f.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=g,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new Xn(i.x,i.y,{format:He,type:je,minFilter:Se,magFilter:Se,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new ba(i.x,i.y,Ae),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=Re,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ye,f.map.depthTexture.magFilter=ye}else u.isPointLight?(f.map=new Oc(i.x),f.map.depthTexture=new xa(i.x,ke)):(f.map=new Xn(i.x,i.y),f.map.depthTexture=new ba(i.x,i.y,ke)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=Re,this.type===1?(f.map.depthTexture.compareFunction=g?518:515,f.map.depthTexture.minFilter=Se,f.map.depthTexture.magFilter=Se):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=ye,f.map.depthTexture.magFilter=ye);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let _=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let v=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<_;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ld.setFromMatrixPosition(u.matrixWorld),e.position.copy(ld),ud.copy(e.position),ud.add(od[t]),e.up.copy(sd[t]),e.lookAt(ud),e.updateMatrixWorld(),n.makeTranslation(-ld.x,-ld.y,-ld.z),cd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(cd,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),x(n,c,i,u,v,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new Xn(i.x,i.y,{format:He,type:je}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,c,l){if(n.visible===!1)return;if(n.layers.test(c)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&l===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let u=0,d=t.length;u<d;u++){let d=t[u],f=c[d.materialIndex];if(f&&f.visible){let t=b(n,f,o,l);n.onBeforeShadow(e,n,i,a,r,t,d),e.renderBufferDirect(a,null,r,t,n,d),n.onAfterShadow(e,n,i,a,r,t,d)}}}else if(c.visible){let t=b(n,c,o,l);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let u=n.children;for(let e=0,t=u.length;e<t;e++)x(u[e],i,a,o,c,l)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function fd(e,t){function n(){let t=!1,n=new Jn,r=null,i=new Jn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,c){c===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?de(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Qt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,c=null,l=null,u=null;return{setTest:function(n){t||(n?de(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||c!==n||l!==r)&&(e.stencilOp(t,n,r),o=t,c=n,l=r)},setLocked:function(e){t=e},setClear:function(t){u!==t&&(e.clearStencil(t),u=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,c=null,l=null,u=null}}}let a=new n,o=new r,c=new i,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new B(0,0,0),E=0,D=!1,O=null,k=null,ee=null,A=null,j=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),M=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),M=ne>=1);let N=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Jn().fromArray(ae),ce=new Jn().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),c.setClear(0),de(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),de(e.CULL_FACE),ve(0);function de(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function fe(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function pe(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return g!==t&&(e.useProgram(t),g=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,c,l,u,d){if(t===0)_===!0&&(fe(e.BLEND),_=!1);else if(_===!1&&(de(e.BLEND),_=!0),t!==5){if(t!==v||d!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),d)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Yt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Yt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Yt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Yt(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=d}}else a||=n,o||=r,c||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(ge[n],ge[a]),y=n,S=a),(r!==b||i!==x||o!==C||c!==w)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[c]),b=r,x=i,C=o,w=c),(l.equals(T)===!1||u!==E)&&(e.blendColor(l.r,l.g,l.b,u),T.copy(l),E=u),v=t,D=!1}function ye(t,n){t.side===2?fe(e.CULL_FACE):de(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function xe(t){t===0?fe(e.CULL_FACE):(de(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function Se(t){t!==ee&&(M&&e.lineWidth(t),ee=t)}function Ce(t,n,r){t?(de(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function we(t){t?de(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+te-1),N!==t&&(e.activeTexture(t),N=t)}function Ee(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+te-1:N);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function De(){let t=ie[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){Yt(`WebGLState:`,e)}}function P(){try{e.compressedTexImage3D(...arguments)}catch(e){Yt(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){Yt(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){Yt(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Yt(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Yt(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){Yt(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){Yt(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){Yt(`WebGLState:`,e)}}function Ie(){try{e.texImage3D(...arguments)}catch(e){Yt(`WebGLState:`,e)}}function F(t){return f[t]===void 0?e.getParameter(t):f[t]}function Le(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function I(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function ze(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Be(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},N=null,ie={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new B(0,0,0),E=0,D=!1,O=null,k=null,ee=null,A=null,j=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),c.reset()}return{buffers:{color:a,depth:o,stencil:c},enable:de,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:P,texImage2D:Fe,texImage3D:Ie,pixelStorei:Le,getParameter:F,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:I,viewport:Re,reset:Ve}}function pd(e,t,n,r,i,a,o){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new R,d=new WeakMap,f=new Set,p,m=new WeakMap,h=new Set,g=new FinalizationRegistry(e=>h.delete(e)),_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,t){return _?new OffscreenCanvas(e,t):Wt(`canvas`)}function y(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=v(n,a));let o=t?v(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,c=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let l;a&&(l=t.get(`EXT_texture_norm16`),l||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(i===e.FLOAT&&(u=e.R32F),i===e.HALF_FLOAT&&(u=e.R16F),i===e.UNSIGNED_BYTE&&(u=e.R8),i===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),i===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.R8UI),i===e.UNSIGNED_SHORT&&(u=e.R16UI),i===e.UNSIGNED_INT&&(u=e.R32UI),i===e.BYTE&&(u=e.R8I),i===e.SHORT&&(u=e.R16I),i===e.INT&&(u=e.R32I)),r===e.RG&&(i===e.FLOAT&&(u=e.RG32F),i===e.HALF_FLOAT&&(u=e.RG16F),i===e.UNSIGNED_BYTE&&(u=e.RG8),i===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),i===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RG8UI),i===e.UNSIGNED_SHORT&&(u=e.RG16UI),i===e.UNSIGNED_INT&&(u=e.RG32UI),i===e.BYTE&&(u=e.RG8I),i===e.SHORT&&(u=e.RG16I),i===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGB8UI),i===e.UNSIGNED_SHORT&&(u=e.RGB16UI),i===e.UNSIGNED_INT&&(u=e.RGB32UI),i===e.BYTE&&(u=e.RGB8I),i===e.SHORT&&(u=e.RGB16I),i===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),i===e.UNSIGNED_INT&&(u=e.RGBA32UI),i===e.BYTE&&(u=e.RGBA8I),i===e.SHORT&&(u=e.RGBA16I),i===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),i===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=c?Lt:Ln.getTransfer(o);i===e.FLOAT&&(u=e.RGBA32F),i===e.HALF_FLOAT&&(u=e.RGBA16F),i===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),i===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),g.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),g.unregister(t))}function O(e){ee(e.target)}function k(e){A(e.target)}function ee(e){e.removeEventListener(`dispose`,O),D(e),j(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function A(e){e.removeEventListener(`dispose`,k),D(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ne=0;function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function N(t,i){let a=r.get(t);if(t.isVideoTexture&&ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[ge]:e.REPEAT,[_e]:e.CLAMP_TO_EDGE,[ve]:e.MIRRORED_REPEAT},oe={[ye]:e.NEAREST,[be]:e.NEAREST_MIPMAP_NEAREST,[xe]:e.NEAREST_MIPMAP_LINEAR,[Se]:e.LINEAR,[Ce]:e.LINEAR_MIPMAP_NEAREST,[we]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),E(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let c=re(n);if(c!==t.__cacheKey){a[c]===void 0&&(a[c]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[c].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=c,t.__webglTexture=a[c].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let c=0;for(let e=1;e<o.length;e++){let t=o[c],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),l=ue(t.start,r.width,4);n.start<=i+1&&a===l&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++c,o[c]=n)}o.length=c+1;let l=n.getParameter(e.UNPACK_ROW_LENGTH),u=n.getParameter(e.UNPACK_SKIP_PIXELS),d=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,c=o.length;t<c;t++){let c=o[t],l=Math.floor(c.start/4),u=Math.ceil(c.count/4),d=l%r.width,f=Math.floor(l/r.width),p=u;n.pixelStorei(e.UNPACK_SKIP_PIXELS,d),n.pixelStorei(e.UNPACK_SKIP_ROWS,f),n.texSubImage2D(e.TEXTURE_2D,0,d,f,p,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,l),n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d)}}function fe(t,o,c){let l=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(l=e.TEXTURE_3D);let u=le(t,o),d=o.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let p=r.get(d);if(d.version!==p.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ln.getPrimaries(Ln.workingColorSpace),r=o.colorSpace===``?null:Ln.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=y(o.image,!1,i.maxTextureSize);t=Ae(o,t);let r=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=C(o.internalFormat,r,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(l,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,S=p.__version===void 0||u===!0,E=d.dataReady,D=T(o,t);if(o.isDepthTexture)h=w(o.format===ze,o.type),S&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(o.isDataTexture){if(_.length>0){v&&S&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);o.generateMipmaps=!1}else v?(S&&n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height),E&&de(o,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(g=_[i],o.format!==1023){if(r!==null){if(v){if(E){if(o.layerUpdates.size>0){let t=mc(g.width,g.height,o.format,o.type);for(let a of o.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&S&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],o.format===1023?v?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,t.width,t.height,t.depth),E){if(o.layerUpdates.size>0){let i=mc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(o.isData3DTexture)v?(S&&n.texStorage3D(e.TEXTURE_3D,D,h,t.width,t.height,t.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(o.isFramebufferTexture){if(S){if(v)n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<D;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&S){let t=je(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);o.generateMipmaps=!1}else if(v){if(S){let r=je(t);n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);b(o)&&o.mipmapsAutoUpdate===!0&&x(l),p.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,c){if(o.image.length!==6)return;let l=le(t,o),u=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=Ln.getPrimaries(Ln.workingColorSpace),r=o.colorSpace===``?null:Ln.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=y(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=Ae(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=C(o.internalFormat,_,v,o.normalized,o.colorSpace),E=o.isVideoTexture!==!0,D=d.__version===void 0||l===!0,O=u.dataReady,k=T(o,g);ce(e.TEXTURE_CUBE_MAP,o);let ee;if(o.isDepthTexture){if(S=w(o.format===ze,o.type),D){if(E)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,S,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,g.width,g.height,0,_,v,null)}}else if(p){E&&D&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,S,g.width,g.height);for(let t=0;t<6;t++){ee=h[t].mipmaps;for(let r=0;r<ee.length;r++){let i=ee[r];o.format===1023?E?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,_,v,i.data):_===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):E?O&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,i.data)}}}else{if(ee=o.mipmaps,E&&D){ee.length>0&&k++;let t=je(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,S,t.width,t.height)}for(let t=0;t<6;t++)if(m){E?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<ee.length;r++){let i=ee[r].image[t].image;E?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,i.width,i.height,0,_,v,i.data)}}else{E?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,_,v,h[t]);for(let r=0;r<ee.length;r++){let i=ee[r];E?O&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,_,v,i.image[t])}}}b(o)&&o.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,l,u,d){let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=C(o.internalFormat,f,p,o.normalized,o.colorSpace),h=r.get(i),g=r.get(o);if(g.__renderTarget=i,!h.__hasExternalTextures){let t=Math.max(1,i.width>>d),r=Math.max(1,i.height>>d);u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY?n.texImage3D(u,d,m,t,r,i.depth,0,f,p,null):n.texImage2D(u,d,m,t,r,0,f,p,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),P(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,u,g.__webglTexture,0,Oe(i)):(u===e.TEXTURE_2D||u>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&u<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,l,u,g.__webglTexture,d),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),l=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;P(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,l,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],l=a.convert(o.format,o.colorSpace),u=a.convert(o.type),d=C(o.internalFormat,l,u,o.normalized,o.colorSpace);P(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),d,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),d,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,d,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);l.__renderTarget=i;let u=o?i.depthTexture.image[0]:i.depthTexture.image;l.__webglTexture&&u.width===i.width&&u.height===i.height||(u.width=i.width,u.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):N(i.depthTexture,0);let d=l.__webglTexture,f=Oe(i),p=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,m=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)P(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,m,p,d,0,f):e.framebufferTexture2D(e.FRAMEBUFFER,m,p,d,0);else if(i.depthTexture.format===1027)P(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,m,p,d,0,f):e.framebufferTexture2D(e.FRAMEBUFFER,m,p,d,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Te(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(i.__webglFramebuffer[0],t,0):Te(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(i.maxSamples,e.samples)}function P(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ke(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ln.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Yt(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=ne;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let i=t.texture,c=r.get(t),l=r.get(i);t.addEventListener(`dispose`,k),E(t);let u=t.textures,d=t.isWebGLCubeRenderTarget===!0,f=u.length>1;if(f||(l.__webglTexture===void 0&&(l.__webglTexture=e.createTexture()),l.__version=i.version,o.memory.textures++),d){c.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){c.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)c.__webglFramebuffer[t][n]=e.createFramebuffer()}else c.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){c.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)c.__webglFramebuffer[t]=e.createFramebuffer()}else c.__webglFramebuffer=e.createFramebuffer();if(f)for(let t=0,n=u.length;t<n;t++){let n=r.get(u[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&P(t)===!1){c.__webglMultisampledFramebuffer=e.createFramebuffer(),c.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer);for(let n=0;n<u.length;n++){let r=u[n];c.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),l=C(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),d=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,d,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,c.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(c.__webglDepthRenderbuffer=e.createRenderbuffer(),he(c.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(d){n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(c.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(c.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);b(i)?x(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(f){for(let i=0,a=u.length;i<a;i++){let a=u[i],o=r.get(a),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,o.__webglTexture),ce(l,a),me(c.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,l,0),b(a)&&x(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,l.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(c.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(c.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);b(i)?x(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(b(a)&&a.mipmapsAutoUpdate===!0){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),x(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(P(t)===!1){let i=t.textures,a=t.width,o=t.height,c=e.COLOR_BUFFER_BIT,u=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,d=r.get(t),f=i.length>1;if(f)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,d.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,d.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(c|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(c|=e.STENCIL_BUFFER_BIT)),f){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,d.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,c,e.NEAREST),l===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&De.push(u),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),f)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,d.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,d.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=me,this.useMultisampledRTT=P,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):ee(t))}h.clear(),f.clear()}}function md(e,t){function n(n,r=``){let i,a=Ln.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var hd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gd=`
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

}`,_d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ss({vertexShader:hd,fragmentShader:gd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $i(new qo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends $t{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new _d,_={},v=t.getContextAttributes(),y=null,b=null,x=[],S=[],C=new R,w=null,T=null,E=new Ws;E.viewport=new Jn;let D=new Ws;D.viewport=new Jn;let O=[E,D],k=new Zs,ee=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new kr,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new kr,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new kr,x[e]=t),t.getHandSpace()};function j(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,A=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),p=null,f=null,d=null,r=null,b=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,M),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?ze:Re,a=v.stencil?Pe:ke);let c={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(c),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Xn(f.textureWidth,f.textureHeight,{format:I,type:Te,depthTexture:new ba(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Xn(p.framebufferWidth,p.framebufferHeight,{format:I,type:Te,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(ee!==k.near||A!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ee=k.near,A=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;ne(k,i);for(let e=0;e<a.length;e++)ne(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),re(e,k,i)};function re(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(e){return _[e]};let N=null;function ie(t,i){if(u=i.getViewerPose(l||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=O[n];o===void 0&&(o=new Ws,o.layers.enable(n),o.viewport=new Jn,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new Sa,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}N&&N(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let ae=new gc;ae.setAnimationLoop(ie),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}},yd=new $n,bd=new Mn;bd.set(-1,0,0,0,1,0,0,0,1);function xd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,rs(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),f(e,t)):t.isMeshPhongMaterial?(a(e,t),d(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),p(e,t),t.isMeshPhysicalMaterial&&m(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),h(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),g(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&c(e,t)):t.isPointsMaterial?l(e,t,n,r):t.isSpriteMaterial?u(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(yd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(bd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function c(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function l(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function d(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function f(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function p(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function m(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function h(e,t){t.matcap&&(e.matcap.value=t.matcap)}function g(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Sd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function c(e,n){let o=i[e.id];o===void 0&&(h(e),o=l(e),i[e.id]=o,e.addEventListener(`dispose`,_));let c=n.program;r.updateUBOMapping(e,c);let d=t.render.frame;a[e.id]!==d&&(u(e),a[e.id]=d)}function l(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)d(t[n],e,n,a);else d(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(t,n,r,i){if(p(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=g(i,!0);f(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else f(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function f(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)m(i[n],e,n)===!0&&(t=!0);return t}return m(i,r,a)}function m(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function h(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],c=Array.isArray(t[e])||Array.isArray(a.value),l=n;for(let e=0,t=o.length;e<t;e++){let t=g(o[e],c),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(l=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-l)/Float32Array.BYTES_PER_ELEMENT),a.__offset=l}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function g(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function _(t){let n=t.target;n.removeEventListener(`dispose`,_),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function v(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:c,dispose:v}}var Cd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wd=null;function Td(){return wd===null&&(wd=new na(Cd,16,16,He,je),wd.name=`DFG_LUT`,wd.minFilter=Se,wd.magFilter=Se,wd.wrapS=_e,wd.wrapT=_e,wd.generateMipmaps=!1,wd.needsUpdate=!0),wd}var Ed=class{constructor(e={}){let{canvas:t=Gt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Te}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=p,g=new Set([We,Ue,Ve]),_=new Set([Te,ke,Oe,Pe,Me,Ne]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},x=null,S=null,C=[],w=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,O=null,k=null,ee=null,A=null;this._outputColorSpace=Ft;let j=0,te=0,M=null,ne=-1,re=null,N=new Jn,ie=new Jn,ae=null,oe=new B(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new Jn(0,0,ce,le),me=new Jn(0,0,ce,le),he=!1,ge=new ha,_e=new _a,ve=!1,ye=!1,be=new $n,xe=new z,Se=new Jn,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function De(){return M===null?ue:1}let P=n;function Ae(e,n){return t.getContext(e,n)}let Fe,Ie,F,Le,I,Re,ze,Be,He,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),P===null){let t=`webgl2`;if(P=Ae(t,e),P===null)throw Ae(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Yt(`WebGLRenderer: `+e.message),e}function at(){Fe=new Kc(P),Fe.init(),nt=new md(P,Fe),Ie=new Ec(P,Fe,e,nt),F=new fd(P,Fe),Ie.reversedDepthBuffer&&f&&F.buffers.depth.setReversed(!0),k=P.createFramebuffer(),ee=P.createFramebuffer(),A=P.createFramebuffer(),Le=new Yc(P),I=new Ku,Re=new pd(P,Fe,F,I,Ie,nt,Le),ze=new Gc(E),Be=new _c(P),rt=new wc(P,Be),He=new qc(P,Be,Le,rt),Ge=new Zc(P,He,Be,rt,Le),$e=new Xc(P,Ie,Re),Xe=new Dc(I),Ke=new Gu(E,ze,Fe,Ie,rt,Xe),qe=new xd(E,I),Je=new Xu,Ye=new rd(Fe),Qe=new Cc(E,ze,F,Ge,m,c),Ze=new dd(E,Ge,Ie),it=new Sd(P,Le,Ie,F),et=new Tc(P,Fe,Le),tt=new Jc(P,Fe,Le),Le.programs=Ke.programs,E.capabilities=Ie,E.extensions=Fe,E.properties=I,E.renderLists=Je,E.shadowMap=Ze,E.state=F,E.info=Le}h!==1009&&(T=new $c(h,t.width,t.height,o,r,i));let ot=new vd(E,P);this.xr=ot,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){ot.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)Yt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}T.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.viewport(N.copy(pe).multiplyScalar(De()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),F.scissor(ie.copy(me).multiplyScalar(De()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){F.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=g.has(t)}if(e){let e=M.texture.type,t=_.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferuiv(P.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,P.clearBufferiv(P.COLOR,0,y))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),O=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Qe.dispose(),Je.dispose(),Ye.dispose(),Re.dispose(),I.dispose(),ze.dispose(),Ge.dispose(),He.dispose(),rt.dispose(),it.dispose(),Ke.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,gt),ot.removeEventListener(`sessionend`,_t),vt.stop()};function st(e){e.preventDefault(),qt(`WebGLRenderer: Context Lost.`),D=!0}function ct(){qt(`WebGLRenderer: Context Restored.`),D=!1;let e=Le.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;at(),Le.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function lt(e){Yt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),I.remove(e)}function ft(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=kt(e,t,n,r,i);F.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if(l=He.getWireframeAttribute(n),l===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;rt.setup(i,r,c,n,l);let g,_=et;if(l!==null&&(g=Be.get(l),_=tt,_.setIndex(g)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*De()),_.setMode(P.LINES)):_.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*De()),i.isLineSegments?_.setMode(P.LINES):i.isLineLoop?_.setMode(P.LINE_LOOP):_.setMode(P.LINE_STRIP)}else i.isPoints?_.setMode(P.POINTS):i.isSprite&&_.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?Be.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(p,h,t)}else _.render(p,h)};function pt(e,t,n,r){O!==null&&e.isNodeMaterial&&O.setObject(r,e),ve===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),O!==null&&O.renderStart(e,t,n),S=Ye.get(n),S.init(t),w.push(S),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),ye=this.localClippingEnabled,ve=Xe.init(this.clippingPlanes,ye),ve===!0&&Xe.setGlobalState(this.clippingPlanes,t),O!==null&&Ze.render(S.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),S=w.pop(),O!==null&&O.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new gc;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,ot.setAnimationLoop(e),e===null?vt.stop():vt.start()},ot.addEventListener(`sessionstart`,gt),ot.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Yt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(D===!0)return;O!==null&&O.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=T!==null&&(M===null||n)&&T.begin(E,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(E,e,t,M),S=Ye.get(e,w.length),S.init(t),S.state.textureUnits=Re.getTextureUnits(),w.push(S),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,Vt,t.reversedDepth),ye=this.localClippingEnabled,ve=Xe.init(this.clippingPlanes,ye),x=Je.get(e,C.length),x.init(),C.push(x),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=E.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,E.sortObjects)}yt(e,t,0,E.sortObjects),x.finish(),O!==null&&O.updateLights(S.state.lightsArray),E.sortObjects===!0&&x.sort(de,fe),Ee=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ee&&Qe.addToRenderList(x,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&Xe.beginShadows();let i=S.state.shadowsArray;if(Ze.render(i,e,t),ve===!0&&Xe.endShadows(),(r&&T.hasRenderPass())===!1){let n=x.opaque,r=x.transmissive;if(S.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xt(n,r,e,i[t]);Ee&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(x,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Ee&&Qe.render(e),bt(x,e,t)}M!==null&&te===0&&(Re.updateMultisampleRenderTarget(M),Re.updateRenderTargetMipmap(M)),r&&T.end(E),e.isScene===!0&&e.onAfterRender(E,e,t),rt.resetDefaultState(),ne=-1,re=null,w.pop(),w.length>0?(S=w[w.length-1],Re.setTextureUnits(S.state.textureUnits),ve===!0&&Xe.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,C.pop(),x=C.length>0?C[C.length-1]:null,O!==null&&O.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)S.pushLight(e),e.castShadow&&S.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=Ge.update(e),a=e.material;a.visible&&x.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,c=r.length;o<c;o++){let c=r[o],l=a[c.materialIndex];l&&l.visible&&x.push(e,i,l,n,Se.z,c,t)}}else a.visible&&x.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;S.setupLightsView(n),ve===!0&&Xe.setGlobalState(E.clippingPlanes,n),r&&F.viewport(N.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);S.state.transmissionRenderTarget[r.id]=new Xn(1,1,{generateMipmaps:!0,type:e?je:Te,minFilter:we,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ln.workingColorSpace})}let a=S.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*E.transmissionResolutionScale,o.w*E.transmissionResolutionScale);let c=E.getRenderTarget(),l=E.getActiveCubeFace(),u=E.getActiveMipmapLevel();E.setRenderTarget(a),E.getClearColor(oe),se=E.getClearAlpha(),se<1&&E.setClearColor(0xffffff,.5),E.clear(),Ee&&Qe.render(n);let d=E.toneMapping;E.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),S.setupLightsView(r),ve===!0&&Xe.setGlobalState(E.clippingPlanes,r),St(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:c,group:l}=t[i];if(c.side===2&&a.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,Ct(a,n,r,o,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}E.setRenderTarget(c,l,u),E.setClearColor(oe,se),f!==void 0&&(r.viewport=f),E.toneMapping=d}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:c,group:l}=a,u=a.material;u.allowOverride===!0&&r!==null&&(u=r),o.layers.test(n.layers)&&Ct(o,t,n,c,u,l)}}function Ct(e,t,n,r,i,a){O!==null&&i.isNodeMaterial&&O.setObject(e,i),e.onBeforeRender(E,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(E,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=2):E.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(E,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=Ce);let r=I.get(e),i=S.state.lights,a=S.state.shadowsArray,o=i.state.version,c=Ke.getParameters(e,i.state,a,t,n,S.state.lightProbeGridArray),l=Ke.getProgramCacheKey(c),u=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let d=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,d),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,u===void 0&&(e.addEventListener(`dispose`,ut),u=new Map,r.programs=u,r.programVariants=new Map);let f=u.get(l);if(f!==void 0){if(r.currentProgram===f&&r.lightsStateVersion===o)return Ot(e,c),f}else c.uniforms=Ke.getUniforms(e),O!==null&&e.isNodeMaterial&&O.build(e,n,c),e.onBeforeCompile(c,E),f=Ke.acquireProgram(c,l),u.set(l,f),r.uniforms=c.uniforms;let p=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(p.clippingPlanes=Xe.uniform),Ot(e,c),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(p.ambientLightColor.value=i.state.ambient,p.lightProbe.value=i.state.probe,p.sunLights.value=i.state.sun,p.sunLightShadows.value=i.state.sunShadow,p.directionalLights.value=i.state.directional,p.directionalLightShadows.value=i.state.directionalShadow,p.spotLights.value=i.state.spot,p.spotLightShadows.value=i.state.spotShadow,p.rectAreaLights.value=i.state.rectArea,p.ltc_1.value=i.state.rectAreaLTC1,p.ltc_2.value=i.state.rectAreaLTC2,p.pointLights.value=i.state.point,p.pointLightShadows.value=i.state.pointShadow,p.hemisphereLights.value=i.state.hemi,p.sunShadowMatrix.value=i.state.sunShadowMatrix,p.sunShadowCascade.value=i.state.sunShadowCascade,p.directionalShadowMatrix.value=i.state.directionalShadowMatrix,p.spotLightMatrix.value=i.state.spotLightMatrix,p.spotLightMap.value=i.state.spotLightMap,p.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(S.state.lightProbeGridArray),r.currentProgram=f,r.uniformsList=null,f}function Et(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,c=a.programVariants.get(o);return c===void 0?(c=Tt(e,t,n),a.programVariants.set(o,c)):(a.currentProgram=c,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),c}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=cu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=Ce),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=M===null?E.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ln.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=ze.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(g=E.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=I.get(r),x=S.state.lights;if(ve===!0&&(ye===!0||e!==re)){let t=e===re&&r.id===ne;Xe.setState(r,e,t)}let C=!1,w=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==x.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?C=!0:y.envMap===u?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Xe.numPlanes||y.numIntersection!==Xe.numIntersection)?C=!0:y.vertexAlphas===d&&y.vertexTangents===f&&y.morphTargets===p&&y.morphNormals===m&&y.morphColors===h&&y.morphTargetsCount===v&&y.numLightProbeGrids===wt(S.state.lightProbeGridArray)?(y.outputColorSpace!==c||y.toneMapping!==g)&&(w=!0):C=!0:C=!0:(C=!0,y.__version=r.version);let T=y.currentProgram;(C===!0||w===!0)&&(T=w===!0?Et(r,t,i,c,g):Tt(r,t,i),O&&r.isNodeMaterial&&O.onUpdateProgram(r,T,y));let D=!1,k=!1,ee=!1,A=T.getUniforms(),j=y.uniforms;if(F.useProgram(T.program)&&(D=!0,k=!0,ee=!0),r.id!==ne&&(ne=r.id,k=!0),D||re!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,xe.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,k=!0,ee=!0)}if(y.needsLights&&(x.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,x.state.sunShadowMap,Re),x.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,Re),x.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,x.state.spotShadowMap,Re),x.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,x.state.pointShadowMap,Re)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,Re),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,Re),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,Re));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&$e.update(i,n,T),(k||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Td()),k){if(A.setValue(P,`toneMappingExposure`,E.toneMappingExposure),y.needsLights&&At(j,ee),a&&r.fog===!0&&qe.refreshFogUniforms(j,a),qe.refreshMaterialUniforms(j,r,ue,le,S.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=b,t=0;for(let n of S.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}cu.upload(P,Dt(y),j,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(cu.upload(P,Dt(y),j,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,T),it.bind(n,T)}}return T}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,te=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,F.viewport(N),F.scissor(ie),F.setScissorTest(ae),ne=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(a=!0);let l=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(l[t])?l[t][n]:l[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,N.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else N.copy(pe).multiplyScalar(ue).floor(),ie.copy(me).multiplyScalar(ue).floor(),ae=he;if(n!==0&&(r=k),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(N),F.scissor(ie),F.setScissorTest(ae),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ne=-1};function Mt(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,c=0){if(!(e&&e.isWebGLRenderTarget)){Yt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let l=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(l=l[o],Array.isArray(l)&&(l=l[0])),l){F.bindFramebuffer(P.FRAMEBUFFER,l);try{let o=e.textures[c],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+c);let d=Mt(o);if(d.__formatReadable===!1){Yt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){Yt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),a)}finally{let e=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,c=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let l=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(l=l[o],Array.isArray(l)&&(l=l[0])),l){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,l);let o=e.textures[c],u=o.format,d=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+c);let f=Mt(o);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,nt.convert(u),nt.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let m=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,m);let h=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Zt(P,h,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(h),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,c=t===null?0:t.y;Re.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,c,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,c,l,u,d,f,p,m,h,g=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,c=n.max.y-n.min.y,l=n.isBox3?n.max.z-n.min.z:1,u=n.min.x,d=n.min.y,f=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(g.width*t),c=Math.floor(g.height*t),l=e.isDataArrayTexture?g.depth:e.isData3DTexture?Math.floor(g.depth*t):1,u=0,d=0,f=0}r===null?(p=0,m=0,h=0):(p=r.x,m=r.y,h=r.z);let _=nt.convert(t.format),v=nt.convert(t.type),y;t.isData3DTexture?(Re.setTexture3D(t,0),y=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),y=P.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),y=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let b=F.getParameter(P.UNPACK_ROW_LENGTH),x=F.getParameter(P.UNPACK_IMAGE_HEIGHT),S=F.getParameter(P.UNPACK_SKIP_PIXELS),C=F.getParameter(P.UNPACK_SKIP_ROWS),w=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,g.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,g.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,u),F.pixelStorei(P.UNPACK_SKIP_ROWS,d),F.pixelStorei(P.UNPACK_SKIP_IMAGES,f);let T=e.isDataArrayTexture||e.isData3DTexture,E=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),g=I.get(n.__renderTarget),_=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,g.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,_.__webglFramebuffer);for(let n=0;n<l;n++)T&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,f+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,h+n)),P.blitFramebuffer(u,d,u+o,d+c,p,m,p+o,m+c,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ee),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<l;e++)T?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,f+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),E?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,h+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?E?P.copyTexSubImage3D(y,a,p,m,h+e,u,d,o,c):P.copyTexSubImage2D(y,a,p,m,u,d,o,c):P.blitFramebuffer(u,d,u+o,d+c,p,m,p+o,m+c,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else E?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(y,a,p,m,h,o,c,l,_,v,g.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(y,a,p,m,h,o,c,l,_,g.data):P.texSubImage3D(y,a,p,m,h,o,c,l,_,v,g):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,p,m,o,c,_,v,g.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,p,m,g.width,g.height,_,g.data):P.texSubImage2D(P.TEXTURE_2D,a,p,m,o,c,_,v,g);F.pixelStorei(P.UNPACK_ROW_LENGTH,b),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,x),F.pixelStorei(P.UNPACK_SKIP_PIXELS,S),F.pixelStorei(P.UNPACK_SKIP_ROWS,C),F.pixelStorei(P.UNPACK_SKIP_IMAGES,w),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(y),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,te=0,M=null,F.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ln._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ln._getUnpackColorSpace()}};function Dd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},c=e[0].morphTargetsRelative,l=new ki;l.morphTargetsRelative=c;let u=0;for(let d=0;d<e.length;++d){let f=e[d],p=0,m=0;if(n!==(f.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in f.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(f.attributes[e]),p++}if(p!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. Make sure all geometries have the same number of attributes.`),null;if(c!==f.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in f.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(f.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(f.morphAttributes[t]),m++}if(m!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=f.index.count;else if(f.attributes.position!==void 0)e=f.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+d+`. The geometry must have either an index or a position attribute`),null;l.addGroup(u,e,d),u+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}l.setIndex(n)}for(let e in a){let t=Od(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;l.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Od(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;l.morphAttributes[e].push(r)}}}return l}function Od(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let c=e[o];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=c.normalized),r!==c.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=c.count*n}let o=new t(a),c=new hi(o,n,r),l=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=l/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);c.setComponent(t+e,i,n)}}else o.set(r.array,l);l+=r.count*n}return i!==void 0&&(c.gpuType=i),c}function kd(e,t,n,{repeatX:r=1,repeatY:i=1,aniso:a=4}={}){let o=document.createElement(`canvas`);o.width=e,o.height=t,n(o.getContext(`2d`),e,t);let c=new ya(o);return c.colorSpace=Ft,c.wrapS=c.wrapT=ge,c.repeat.set(r,i),c.anisotropy=a,c.needsUpdate=!0,c}function Ad(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function jd(e,t){let n=new B(e);return n.offsetHSL(0,0,t),`#`+n.getHexString()}function Md(e,t,n,r,i,a,o,c){let{frame:l=`#f0ece2`,glassTop:u=`#6f879b`,glassBot:d=`#2a3b4b`,arch:f=!1,litChance:p=.26,sill:m=!0,tallDoor:h=!1}=a,g=o()<p,_=o();e.fillStyle=`rgba(0,0,0,0.22)`,e.fillRect(t-3,n-3,r+6,i+6),e.fillStyle=l,f?(e.beginPath(),e.moveTo(t-2,n+i+2),e.lineTo(t-2,n+r*.5),e.arc(t+r/2,n+r*.5,r/2+2,Math.PI,0),e.lineTo(t+r+2,n+i+2),e.closePath(),e.fill()):e.fillRect(t-2,n-2,r+4,i+4);let v=Math.max(2,r*.055),y=t+v,b=n+v,x=r-v*2,S=i-v*2,C;g?(C=e.createLinearGradient(y,b,y,b+S),C.addColorStop(0,`#ffe2a3`),C.addColorStop(.55,`#ffc36e`),C.addColorStop(1,`#d58e42`)):(C=e.createLinearGradient(y,b,y+x*.4,b+S),C.addColorStop(0,u),C.addColorStop(.45,`#415e77`),C.addColorStop(1,d)),e.fillStyle=C,f?(e.beginPath(),e.moveTo(y,b+S),e.lineTo(y,b+x*.5),e.arc(y+x/2,b+x*.5,x/2,Math.PI,0),e.lineTo(y+x,b+S),e.closePath(),e.fill()):e.fillRect(y,b,x,S),_<.32?(e.fillStyle=g?`rgba(150,90,40,0.45)`:`rgba(235,230,220,0.55)`,e.fillRect(y,b,x*.24,S),e.fillRect(y+x*.76,b,x*.24,S)):_>.74&&!g&&(e.fillStyle=`rgba(220,215,205,0.25)`,e.beginPath(),e.moveTo(y,b),e.lineTo(y+x*.55,b),e.lineTo(y,b+S*.7),e.fill()),e.fillStyle=l,e.fillRect(y+x/2-Math.max(1,r*.022),b,Math.max(2,r*.044),S),a.cross!==!1&&e.fillRect(y,b+S*.36,x,Math.max(2,i*.028)),h&&(e.fillStyle=l,e.fillRect(y,b+S*.58,x,Math.max(2,i*.035))),m&&(e.fillStyle=`rgba(255,255,255,0.5)`,e.fillRect(t-5,n+i+2,r+10,Math.max(2,i*.035)),e.fillStyle=`rgba(0,0,0,0.18)`,e.fillRect(t-5,n+i+5+Math.max(2,i*.035),r+10,3)),f&&(e.fillStyle=l,e.fillRect(t+r/2-4,n-7,8,Math.max(5,r*.16)))}var Nd={three:{wall:`#c9a16b`,trim:`#eadfc7`,frame:`#f2ecdf`,floorsTint:.02,drawBase(e,t,n,r,i,a){let o=e.createLinearGradient(0,n,0,n+i);o.addColorStop(0,`#d3ad78`),o.addColorStop(1,`#c39a63`),e.fillStyle=o,e.fillRect(t,n,r,i);for(let o=0;o<3;o++)e.fillStyle=`rgba(80,55,30,${.025+a()*.03})`,e.fillRect(t+a()*r,n+a()*i,20+a()*50,8+a()*40)},afterBay(e,t,n,r,i,a,o){}},panel:{wall:`#b5b2a8`,trim:`#d8d5cb`,frame:`#e9e7df`,drawBase(e,t,n,r,i,a){let o=[`#bdb9ae`,`#b2afa5`,`#b9b5a9`,`#c1bdb1`];e.fillStyle=o[Math.floor(a()*o.length)],e.fillRect(t,n,r,i);for(let o=0;o<4;o++)e.fillStyle=`rgba(70,68,62,${.025+a()*.035})`,e.fillRect(t+a()*r,n+a()*i,3+a()*8,25+a()*70);e.strokeStyle=`rgba(72,70,64,0.35)`,e.lineWidth=3,e.strokeRect(t+1.5,n+1.5,r-3,i-3)}},stalin:{wall:`#c69b5d`,trim:`#ead9b8`,frame:`#f1e8d5`,drawBase(e,t,n,r,i,a){let o=e.createLinearGradient(0,n,0,n+i);o.addColorStop(0,`#d0a769`),o.addColorStop(1,`#bd9054`),e.fillStyle=o,e.fillRect(t,n,r,i);for(let o=0;o<4;o++)e.fillStyle=`rgba(90,60,25,${.025+a()*.03})`,e.fillRect(t+a()*r,n+a()*i,15+a()*40,6+a()*30)}},podium:{wall:`#514b45`,trim:`#7a7068`,frame:`#c8b89a`,drawBase(e,t,n,r,i,a){e.fillStyle=`#57504a`,e.fillRect(t,n,r,i);for(let o=0;o<10;o++)e.fillStyle=`rgba(${a()>.5?`255,235,200`:`0,0,0`},${.025+a()*.03})`,e.fillRect(t+a()*r,n+a()*i,8+a()*30,4+a()*20)}},glass:{wall:`#33495f`,trim:`#8ea6bb`,frame:`#41566a`,drawBase(e,t,n,r,i,a){e.fillStyle=`#31465b`,e.fillRect(t,n,r,i)}},school:{wall:`#bf8b5c`,trim:`#f0e4cf`,frame:`#f4eee0`,drawBase(e,t,n,r,i,a){let o=e.createLinearGradient(0,n,0,n+i);o.addColorStop(0,`#c99666`),o.addColorStop(1,`#b07d51`),e.fillStyle=o,e.fillRect(t,n,r,i),e.fillStyle=`rgba(84,48,26,0.18)`;for(let a=n+10;a<n+i;a+=22)e.fillRect(t,a,r,2);e.fillStyle=`rgba(255,235,205,0.08)`;for(let a=n+12;a<n+i;a+=44)e.fillRect(t,a,r,3);for(let o=0;o<3;o++)e.fillStyle=`rgba(70,40,20,${.02+a()*.04})`,e.fillRect(t+a()*r,n+a()*i,24+a()*50,10+a()*30)}},kindergarten:{wall:`#e9cfa4`,trim:`#fbf2df`,frame:`#fff7ea`,drawBase(e,t,n,r,i,a){e.fillStyle=`#efd6aa`,e.fillRect(t,n,r,i),e.fillStyle=`rgba(232,150,110,0.28)`,e.fillRect(t,n+i-28,r,28),e.fillStyle=`rgba(255,255,255,0.16)`,e.fillRect(t+6,n+6,r-12,i-34);for(let o=0;o<2;o++)e.fillStyle=`rgba(140,100,60,${.025+a()*.03})`,e.fillRect(t+a()*r,n+a()*i,18+a()*30,6+a()*20)}},hospital:{wall:`#e1e7e4`,trim:`#f7faf7`,frame:`#ffffff`,drawBase(e,t,n,r,i,a){e.fillStyle=`#e8eeeb`,e.fillRect(t,n,r,i),e.strokeStyle=`rgba(150,170,175,0.16)`,e.lineWidth=2;for(let a=n;a<=n+i;a+=32)e.beginPath(),e.moveTo(t,a),e.lineTo(t+r,a),e.stroke();for(let a=t;a<=t+r;a+=32)e.beginPath(),e.moveTo(a,n),e.lineTo(a,n+i),e.stroke();e.fillStyle=`rgba(110,160,185,0.2)`,e.fillRect(t,n+i-14,r,14);for(let o=0;o<2;o++)e.fillStyle=`rgba(90,110,115,${.02+a()*.03})`,e.fillRect(t+a()*r,n+a()*i,10+a()*24,18+a()*40)}},station:{wall:`#d9b878`,trim:`#f4e6c8`,frame:`#fbf2dc`,drawBase(e,t,n,r,i,a){let o=e.createLinearGradient(0,n,0,n+i);o.addColorStop(0,`#e2c384`),o.addColorStop(1,`#c9a468`),e.fillStyle=o,e.fillRect(t,n,r,i);let c=t+8,l=e.createLinearGradient(c,0,c+18,0);l.addColorStop(0,`rgba(255,245,215,0.4)`),l.addColorStop(1,`rgba(100,70,30,0.22)`),e.fillStyle=l,e.fillRect(c,n+6,18,i-10),e.fillStyle=`rgba(120,70,35,0.12)`,e.fillRect(t,n+i-22,r,22);for(let o=0;o<2;o++)e.fillStyle=`rgba(90,60,25,${.02+a()*.03})`,e.fillRect(t+a()*r,n+a()*i,18+a()*36,6+a()*22)}}};function Pd(e,t,n,{front:r=!1,seed:i=1,doorBay:a=null}={}){let o=t*128,c=n*128,l=kd(o,c,l=>{let u=Ad(i*7919+t*131+n*17+(r?3:0)),d=Nd[e]||Nd.panel;for(let i=0;i<n;i++)for(let n=0;n<t;n++){let o=n*128,f=c-(i+1)*128;d.drawBase(l,o,f,128,128,u);let p=i===0,m=58.88,h=69.12,g=o+(128-m)/2,_=f+25.6,v={frame:d.frame,arch:!1,litChance:e===`glass`?.42:.24,glassTop:e===`glass`?`#6a8aa8`:`#6d879c`,glassBot:e===`glass`?`#1d2e42`:`#283847`};if(e===`glass`){l.fillStyle=u()<.28?`rgba(255,214,150,0.85)`:u()<.5?`#3e5c79`:`#294159`,l.fillRect(o+3,f+3,122,122);let e=l.createLinearGradient(o,f,o+128,f+128);e.addColorStop(0,`rgba(160,200,235,0.32)`),e.addColorStop(.5,`rgba(20,35,55,0.08)`),e.addColorStop(1,`rgba(10,20,35,0.35)`),l.fillStyle=e,l.fillRect(o+3,f+3,122,122),u()<.5&&(l.fillStyle=`rgba(10,20,32,0.28)`,l.fillRect(o+3,f+70.4,122,25.6)),l.fillStyle=`#233443`,l.fillRect(o+64-2,f,4,128),l.fillStyle=`#6f879c`,l.fillRect(o,f,128,4),l.fillRect(o,f+128-4,128,4),l.fillStyle=`#5d7387`,l.fillRect(o,f+64-1.5,128,3)}else if(e===`podium`){if(p){let e=o+14,t=f+22,n=l.createLinearGradient(e,t,e,t+84);n.addColorStop(0,`#ffe0a0`),n.addColorStop(.5,`#e8a85d`),n.addColorStop(1,`#8c5a33`),l.fillStyle=`#1d1916`,l.fillRect(e-5,t-5,110,94),l.fillStyle=n,l.fillRect(e,t,100,84),l.fillStyle=`rgba(40,25,15,0.55)`;for(let n=0;n<3;n++)l.fillRect(e+8+u()*70,t+84*.45+u()*84*.3,6,42);l.fillStyle=d.frame,l.fillRect(e+50-2,t,4,84)}else m=48.64,h=84.48,g=o+(128-m)/2,_=f+18,v.litChance=.15,v.sill=!1,Md(l,g,_,m,h,v,u,!1)}else if(p&&r&&(a===null?n===Math.floor(t/2):n===a)){let e=43.52,t=81.92,n=o+42.239999999999995,r=f+128-t-8;l.fillStyle=`rgba(0,0,0,0.25)`,l.fillRect(n-7,r-7,57.52,91.92),l.fillStyle=d.frame,l.fillRect(n-4,r-4,51.52,89.92);let i=l.createLinearGradient(0,r,0,r+t);i.addColorStop(0,`#4a3425`),i.addColorStop(1,`#2c1d14`),l.fillStyle=i,l.fillRect(n,r,e,t),l.fillStyle=`#e6c37a`,l.fillRect(n+e-10,r+t*.52,4,4),l.fillStyle=`rgba(255,220,160,0.7)`,l.fillRect(n+5,r+6,33.52,t*.24),l.fillStyle=d.trim,l.fillRect(o+10,f+10,108,9)}else if(e===`stalin`&&p&&(v.arch=!0,m=53.76,h=76.8,g=o+(128-m)/2,_=f+23.04),e===`panel`&&(m=66.56,h=60.16,g=o+(128-m)/2,_=f+28.16,v.cross=!1),e===`panel`&&u()<.42)Md(l,o+25.6,f+21.76,34.56,78.08,v,u,p),Md(l,o+67.84,f+28.16,35.84,58.88,v,u,p);else if(e===`panel`&&u()<.3){let e=o+16,t=f+20;l.fillStyle=`#6c6a64`,l.fillRect(e-4,t-4,104,96),l.fillStyle=u()<.4?`#d8b171`:`#38546c`,l.fillRect(e,t,96,88),l.fillStyle=d.frame,l.fillRect(e+48-2,t,4,88),l.fillRect(e,t+35.2,96,3),l.fillStyle=`rgba(255,255,255,0.22)`,l.fillRect(e,t,96,4)}else e===`stalin`&&u()<.6?(Md(l,o+18,f+18,12.8,81.92,v,u,p),Md(l,o+22+12.8,f+22,74.24,64,v,u,p)):Md(l,g,_,m,h,v,u,p)}if(e===`three`){l.fillStyle=`rgba(242,231,208,0.9)`,l.fillRect(0,c-128-6,o,10),l.fillRect(0,c-256-3,o,6),l.fillStyle=`rgba(70,45,25,0.16)`,l.fillRect(0,c-8,o,8),l.fillStyle=`rgba(255,245,225,0.13)`;for(let e=c-128+10;e<c;e+=26)l.fillRect(0,e,o,3)}if(e===`stalin`){for(let e=0;e<=t;e++){let t=Math.min(o-14,Math.max(0,e*128-8)),n=l.createLinearGradient(t,0,t+16,0);n.addColorStop(0,`rgba(255,238,200,0.34)`),n.addColorStop(.5,`rgba(245,220,170,0.5)`),n.addColorStop(1,`rgba(80,50,20,0.24)`),l.fillStyle=n,l.fillRect(t,4,16,c-16)}l.fillStyle=`#ead8b5`,l.fillRect(0,0,o,12),l.fillStyle=`rgba(80,50,20,0.3)`,l.fillRect(0,12,o,6),l.fillStyle=`#d8c09a`,l.fillRect(0,c-128-5,o,8)}e===`panel`&&(l.fillStyle=`rgba(40,38,34,0.35)`,l.fillRect(0,0,o,5))});return l.wrapS=l.wrapT=_e,l}function Fd(e=`#9b6a3f`){return kd(256,256,(t,n,r)=>{let i=Ad(19);t.fillStyle=e,t.fillRect(0,0,n,r);for(let a=0;a<r;a+=24){t.fillStyle=jd(e,(i()-.5)*.12),t.fillRect(0,a+2,n,21),t.fillStyle=`rgba(40,22,10,0.38)`,t.fillRect(0,a,n,3);for(let e=0;e<5;e++)t.fillStyle=`rgba(50,28,12,${.05+i()*.08})`,t.fillRect(i()*n,a+5+i()*13,20+i()*60,1.5);t.fillStyle=`rgba(40,22,10,0.25)`,t.fillRect(a/24%2*70+30,a,2,24)}},{repeatX:1,repeatY:1})}function Id(e=`#7a3f2f`){return kd(256,256,(t,n,r)=>{let i=Ad(37);t.fillStyle=e,t.fillRect(0,0,n,r);let a=r/8,o=n/8;for(let n=0;n<8;n++)for(let r=-1;r<9;r++){let c=r*o+n%2*o*.5,l=n*a;t.fillStyle=jd(e,(i()-.5)*.11),t.fillRect(c+1,l+1,o-2,a-2),t.fillStyle=`rgba(0,0,0,0.28)`,t.fillRect(c,l+a-2.5,o,2.5),t.fillStyle=`rgba(255,255,255,0.08)`,t.fillRect(c+1,l+1,o-2,2)}},{repeatX:2.2,repeatY:2.2})}function Ld(e=`#9b9b95`){return kd(256,256,(t,n,r)=>{let i=Ad(53);t.fillStyle=e,t.fillRect(0,0,n,r);for(let e=0;e<60;e++)t.fillStyle=`rgba(${i()>.5?`255,255,255`:`0,0,0`},${.02+i()*.04})`,t.beginPath(),t.arc(i()*n,i()*r,8+i()*32,0,7),t.fill()},{repeatX:2,repeatY:2})}function Rd(e=`#9c4f3a`){return kd(256,256,(t,n,r)=>{let i=Ad(71);t.fillStyle=`#c9b8a4`,t.fillRect(0,0,n,r);for(let n=0;n<16;n++)for(let r=-1;r<8;r++){let a=r*38+n%2*38*.5,o=n*16;t.fillStyle=jd(e,(i()-.5)*.12),t.fillRect(a+1.5,o+1.5,35,13)}},{repeatX:2,repeatY:2})}function zd(e,{bg:t=`#1e6fb8`,fg:n=`#ffffff`,sub:r=``,round:i=!1,border:a=`#ffffff`,width:o=256,height:c=128,decor:l=null}={}){let u=kd(o,c,(o,c,u)=>{o.clearRect(0,0,c,u),o.fillStyle=t,i?(o.beginPath(),o.arc(c/2,u/2,Math.min(c,u)/2-4,0,7),o.fill()):o.fillRect(0,0,c,u),a&&(o.strokeStyle=a,o.lineWidth=Math.max(4,u*.05),i?(o.beginPath(),o.arc(c/2,u/2,Math.min(c,u)/2-12,0,7),o.stroke()):o.strokeRect(7,7,c-14,u-14)),o.fillStyle=n,o.textAlign=`center`,o.textBaseline=`middle`,r?(o.font=`800 ${u*.42}px "Arial Black", Arial, sans-serif`,o.fillText(e,c/2,u*.42),o.font=`700 ${u*.22}px Arial, sans-serif`,o.fillText(r,c/2,u*.76)):(o.font=`900 ${u*(e.length>3?.44:.62)}px "Arial Black", Arial, sans-serif`,o.fillText(e,c/2,u*.53)),typeof l==`function`&&l(o,c,u)});return u.wrapS=u.wrapT=_e,u}var Bd=.018;function Vd(){return kd(512,512,(e,t,n)=>{e.fillStyle=`#759d5e`,e.fillRect(0,0,t,n);let r=4242,i=()=>(r=r*16807%0x7fffffff,r/0x7fffffff);for(let r=0;r<900;r++){let r=110+Math.floor(i()*55);e.fillStyle=`rgba(${50+Math.floor(i()*30)},${r},${50+Math.floor(i()*30)},${.06+i()*.1})`,e.beginPath(),e.ellipse(i()*t,i()*n,4+i()*28,3+i()*16,i()*3,0,7),e.fill()}for(let r=0;r<1400;r++){e.strokeStyle=i()>.5?`rgba(168,196,120,0.16)`:`rgba(52,84,44,0.18)`,e.lineWidth=1;let r=i()*t,a=i()*n;e.beginPath(),e.moveTo(r,a),e.lineTo(r+(i()-.5)*4,a-2-i()*4),e.stroke()}},{repeatX:60,repeatY:60,aniso:8})}function Hd(){return kd(256,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,t,n);r.addColorStop(0,`#4f93b4`),r.addColorStop(.5,`#3c81a6`),r.addColorStop(1,`#4a8eb0`),e.fillStyle=r,e.fillRect(0,0,t,n);let i=7331,a=()=>(i=i*16807%0x7fffffff,i/0x7fffffff);for(let r=0;r<70;r++){e.strokeStyle=`rgba(210,238,250,${.05+a()*.12})`,e.lineWidth=1+a()*2.5;let r=a()*n,i=a()*t;e.beginPath(),e.moveTo(i,r),e.bezierCurveTo(i+18,r-3,i+34,r+3,i+58+a()*40,r),e.stroke()}},{repeatX:1,repeatY:1,aniso:4})}function Ud(){return new ss({side:1,depthWrite:!1,fog:!1,uniforms:{topColor:{value:new B(5082310)},midColor:{value:new B(0xa9cfe8)},horizonColor:{value:new B(0xf3e7cf)},bottomColor:{value:new B(0xb9c6c8)}},vertexShader:`varying vec3 vWorld;
      void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWorld = wp.xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 topColor; uniform vec3 midColor; uniform vec3 horizonColor; uniform vec3 bottomColor; varying vec3 vWorld;
      void main(){
        vec3 d = normalize(vWorld - cameraPosition);
        float h = d.y;
        vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.22, h));
        col = mix(col, topColor, smoothstep(0.18, 0.75, h));
        col = mix(bottomColor, col, smoothstep(-0.12, 0.02, h));
        gl_FragColor = vec4(col, 1.0);
      }`})}function Wd(e){return(c(e/8+r)-r)*8}function Gd(e,t,n,r,i,a){let o=Math.max(2,Math.round(Math.abs(n-t)/12)),c=[],l=[],u=[],d=[];for(let f=0;f<=o;f++){let p=t+(n-t)*(f/o),m=e(p);if(c.push(m-r/2,i,p,m+r/2,i,p),l.push(0,1,0,0,1,0),u.push((m-r/2)/a,p/a,(m+r/2)/a,p/a),f<o){let e=f*2;d.push(e,e+2,e+1,e+2,e+3,e+1)}}let f=new ki;return f.setAttribute(`position`,new V(c,3)),f.setAttribute(`normal`,new V(l,3)),f.setAttribute(`uv`,new V(u,2)),f.setIndex(d),f}function Kd(e,t,n,r,i,a){let o=r/2,c=i/2,l=new ki;return l.setAttribute(`position`,new V([e-o,t,n-c,e+o,t,n-c,e+o,t,n+c,e-o,t,n+c],3)),l.setAttribute(`normal`,new V([0,1,0,0,1,0,0,1,0,0,1,0],3)),l.setAttribute(`uv`,new V([(e-o)/a,(n-c)/a,(e+o)/a,(n-c)/a,(e+o)/a,(n+c)/a,(e-o)/a,(n+c)/a],2)),l.setIndex([0,2,1,0,3,2]),l}function qd(t){let n=new Dr;n.name=`environment`,t.add(n),t.fog=new Fr(0xdce6ea,520,2400);let i=new $i(new Zo(4200,32,20),Ud());i.renderOrder=-10,t.add(i);let a=new Ms(0xdfefff,9274479,1);t.add(a);let o=new qs(0xfff0d6,2.5);o.position.set(130,190,110),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.left=-165,o.shadow.camera.right=165,o.shadow.camera.top=165,o.shadow.camera.bottom=-165,o.shadow.camera.near=20,o.shadow.camera.far=540,o.shadow.bias=-6e-4,o.shadow.normalBias=.04,t.add(o),t.add(o.target);let u=new H({map:Vd(),roughness:1,metalness:0}),d=new $i(new qo(4800,4800),u);d.rotation.x=-Math.PI/2,d.position.y=-.02,d.receiveShadow=!0,n.add(d);let f=Hd(),p=new H({map:f,color:0xffffff,roughness:.16,metalness:.25,transparent:!0,opacity:.93,side:2}),m=[],h=[],g=new H({color:0xbfb59f,roughness:.95}),_=(e,t)=>t>=0&&t<320&&e>=0&&e<320&&Math.abs(e-c(t))<=1.32;for(let e=0;e<320;e++)for(let t=0;t<320;t++){if(!_(t,e))continue;let n=(t-r)*8,i=(e-r)*8;m.push(Kd(n,Bd,i,8,8,26));for(let[r,a]of[[1,0],[-1,0],[0,1],[0,-1]]){if(_(t+r,e+a))continue;let o=new Ca(r===0?8.3:.9,.12,a===0?8.3:.9);o.translate(n+r*4.28,.045,i+a*4.28),h.push(o)}}let v=e+.2,y=3400;m.push(Gd(Wd,v,y,(l*2+.1)*8,Bd,26)),m.push(Gd(Wd,-v,-3400,(l*2+.1)*8,Bd,26));for(let e of[1,-1]){let t=e>0?v:-v,n=e>0?y:-3400;for(let e of[-1,1]){let r=e*((l+.06)*8+.35);h.push(Gd(e=>Wd(e)+r,t,n,.9,.05,6))}}let b=new $i(Dd(m,!1),p);b.receiveShadow=!0,b.renderOrder=1,n.add(b);for(let e of m)e.dispose();let x=new $i(Dd(h,!1),g);x.receiveShadow=!0,x.castShadow=!1,n.add(x);for(let e of h)e.dispose();let S=(()=>{let e=20261;return()=>(e=e*16807%0x7fffffff,e/0x7fffffff)})(),C=[8362630,9413522,7638146,0x99ab99,7309692];for(let t=0;t<22;t++){let r=t/22*Math.PI*2+S()*.25,i=e*1.14+S()*520,a=55+S()*95,o=new $i(new Ea(110+S()*130,a,7,2),new H({color:C[t%C.length],roughness:1,flatShading:!0}));o.position.set(Math.cos(r)*i,a*.5-3,Math.sin(r)*i),o.rotation.y=S()*3,n.add(o)}let w=new H({color:0xffffff,roughness:1,metalness:0,transparent:!0,opacity:.86,depthWrite:!1,fog:!1}),T=new Ko(1,1),E=new Dr;for(let e=0;e<16;e++){let e=S()*Math.PI*2,t=190+S()*480,n=Math.cos(e)*t,r=Math.sin(e)*t,i=120+S()*80,a=new Dr,o=16+S()*22;for(let e=0;e<4;e++){let t=new $i(T,w);t.position.set((e-1.5)*o*.95,(S()-.5)*o*.25,(S()-.5)*o*.5),t.scale.set(o*(.7+S()*.4),o*(.32+S()*.16),o*(.5+S()*.3)),a.add(t)}a.position.set(n,i,r),E.add(a)}n.add(E);let D=[],O=[],k=(e,t)=>Math.abs(e)<1294&&Math.abs(t)<1294,ee=0;for(;D.length+O.length<760&&ee++<16e3;){let t=S()*Math.PI*2,n=e*1.04+S()*260,r=Math.cos(t)*n*1.02,i=Math.sin(t)*n;if(k(r,i)||Math.abs(r-Wd(i))<20)continue;let a={x:r,z:i,s:1.25+S()*1.7,rot:S()*6.28,tone:S()};S()<.46?D.push(a):O.push(a)}let A=new Er,j=new Ta(.28,.42,2.6,6),te=new H({color:6243632,roughness:1}),M=[...D,...O],ne=new da(j,te,M.length);ne.castShadow=!0,ne.receiveShadow=!0,M.forEach((e,t)=>{A.position.set(e.x,1.3*e.s,e.z),A.rotation.set(0,e.rot,0),A.scale.set(e.s,e.s,e.s),A.updateMatrix(),ne.setMatrixAt(t,A.matrix)}),ne.instanceMatrix.needsUpdate=!0,n.add(ne);let re=new Ea(2.5,6.2,7);re.translate(0,3.1,0);let N=new da(re,new H({color:0xffffff,roughness:1}),D.length);N.castShadow=!0,N.receiveShadow=!0;let ie=[new B(4155976),new B(5077586),new B(3498058),new B(5799767)];D.forEach((e,t)=>{A.position.set(e.x,1.9*e.s,e.z),A.rotation.set(0,e.rot,0),A.scale.set(e.s,e.s,e.s),A.updateMatrix(),N.setMatrixAt(t,A.matrix),N.setColorAt(t,ie[Math.floor(e.tone*ie.length)])}),N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0),n.add(N);let ae=new da(new Ko(2.9,1),new H({color:0xffffff,roughness:1}),O.length);ae.castShadow=!0,ae.receiveShadow=!0;let oe=[new B(6130765),new B(7182932),new B(5209413),new B(8168028),new B(9086539)];return O.forEach((e,t)=>{A.position.set(e.x,2.1*e.s+2.6*e.s,e.z),A.rotation.set(0,e.rot,0),A.scale.set(e.s*1.1,e.s*.95,e.s*1.1),A.updateMatrix(),ae.setMatrixAt(t,A.matrix),ae.setColorAt(t,oe[Math.floor(e.tone*oe.length)])}),ae.instanceMatrix.needsUpdate=!0,ae.instanceColor&&(ae.instanceColor.needsUpdate=!0),n.add(ae),{group:n,sky:i,sun:o,hemi:a,waterMat:p,waterTex:f,clouds:E,update(e,t){f.offset.x+=e*.012,f.offset.y+=e*.005,i.position.copy(t.position),E.rotation.y+=e*.0016}}}var Jd=new Ca(1,1,1),Yd=null;function Xd(){if(Yd)return Yd;let e=(e,t=.8,n=.02,r={})=>new H({color:e,roughness:t,metalness:n,...r});return Yd={white:e(0xf0ede5,.7),cream:e(0xe7dcc3,.8),trim:e(0xf4efe3,.65),darkWood:e(4861469,.8),doorWood:e(6962981,.65),porchWood:e(0x9a6b43,.8),stone:e(9341568,.9),concrete:e(0xb8b4a9,.9),concreteDark:e(7828331,.92),sidewalk:e(0xbcb6a8,.92),asphalt:e(3488576,.95),asphaltDark:e(2501423,.96),foundation:e(7236194,.9),glass:e(3428458,.12,.55,{emissive:1715264,emissiveIntensity:.35}),glassWarm:e(0xffc777,.3,.1,{emissive:0xffb04d,emissiveIntensity:.85}),frame:e(0xf2eee4,.55,.05),roofRed:e(9125683,.85),roofBrown:e(5978667,.88),roofGreen:e(4154965,.8),roofDark:e(3816770,.85),metal:e(0x9aa3aa,.4,.75),metalDark:e(5002074,.45,.7),gold:e(0xd7a94a,.3,.8,{emissive:5914122,emissiveIntensity:.2}),red:e(0xb7342a,.55),brick:e(0x9f523d,.9),green:e(4160074,.85),grass:e(7314002,.95),leaf:e(4684349,.95),leafLight:e(7117642,.95),leafDark:e(3432247,.95),trunk:e(7031346,.95),skin:e(0xe0b08b,.8),yellow:e(0xf0b62e,.6),blue:e(3042206,.55),awning:e(0xd8492f,.75),field:e(0xd9b65a,.98),fieldGreen:e(8824903,.98),soil:e(8084026,.98),skip:new H({color:2976415,roughness:.6})}}var Zd=new Map;function Qd(e,t){return Zd.has(e)||Zd.set(e,t()),Zd.get(e)}var $d=new Map;function ef(e,t,n,{front:r=!1,seed:i=1,doorBay:a=null}={}){let o=`facade:${e}:${t}:${n}:${+!!r}:${i}:${a??`x`}`;if($d.has(o))return $d.get(o);let c=Qd(o,()=>Pd(e,t,n,{front:r,seed:i,doorBay:a})),l=new H({map:c,roughness:e===`glass`?.25:.84,metalness:e===`glass`?.35:.02,emissive:0xffffff,emissiveMap:c,emissiveIntensity:e===`glass`?.22:.12});return $d.set(o,l),l}function tf(e,t,n,r){let{style:i,baysX:a,floors:o,baysZ:c=Math.max(1,Math.round(a*n/e)),seed:l=1,doorBay:u=null,front:d=!0}=r,f=Xd().roofDark,p=ef(i,a,o,{front:d,seed:l,doorBay:u}),m=ef(i,a,o,{front:!1,seed:l+11}),h=ef(i,c,o,{front:!1,seed:l+23}),g=ef(i,c,o,{front:!1,seed:l+37}),_=new $i(new Ca(e,t,n),[h,g,f,f,p,m]);return _.castShadow=!0,_.receiveShadow=!0,_}function W(e,t,n,r,i,a,o,c,{cast:l=!0,receive:u=!0,rx:d=0,ry:f=0,rz:p=0}={}){let m=new $i(Jd,i);return m.scale.set(t,n,r),m.position.set(a,o,c),m.rotation.set(d,f,p),m.castShadow=l,m.receiveShadow=u,e.add(m),m}var nf=new Map;function G(e,t,n,r,i,a,o,c,{seg:l=10,cast:u=!0,rx:d=0,ry:f=0,rz:p=0,open:m=!1}={}){let h=`${t.toFixed(2)}|${n.toFixed(2)}|${r.toFixed(2)}|${l}|${+!!m}`,g=nf.get(h);g||(g=new Ta(t,n,r,l,1,m),nf.set(h,g));let _=new $i(g,i);return _.position.set(a,o,c),_.rotation.set(d,f,p),_.castShadow=u,_.receiveShadow=!0,e.add(_),_}var rf=null;function af(e,t,n,r,i,a,{cast:o=!0,detail:c=1}={}){rf||=new Ko(1,1);let l=new $i(rf,n);return l.scale.setScalar(t),l.position.set(r,i,a),l.castShadow=o,l.receiveShadow=!0,e.add(l),l}function of(e,t,n,r,i,a,o,{seg:c=8,cast:l=!0}={}){let u=new $i(new Ea(t,n,c),r);return u.position.set(i,a,o),u.castShadow=l,u.receiveShadow=!0,e.add(u),u}function sf(e,t,n,r=1,i=0,a=0){let o=Xd();G(e,.12*r,.17*r,1.6*r,o.trunk,t,a+.8*r,n,{seg:6}),i%3==0?(af(e,1.15*r,o.leaf,t,a+2.5*r,n,{cast:!1}),af(e,.85*r,o.leafLight,t+.55*r,a+2.95*r,n-.2*r,{cast:!1}),af(e,.75*r,o.leafDark,t-.5*r,a+2.2*r,n+.25*r,{cast:!1})):i%3==1?(of(e,1.15*r,2.7*r,o.leafDark,t,a+2.9*r,n,{cast:!1}),of(e,.85*r,2*r,o.leaf,t,a+4*r,n,{cast:!1})):(af(e,+r,o.leaf,t,a+2.35*r,n,{cast:!1}),af(e,1.25*r,o.leafDark,t+.2*r,a+2.9*r,n+.15*r,{cast:!1}))}function cf(e,t,n,r,i=.85,a=1.1,o=!1,{frame:c=null,sill:l=!0,shutters:u=!1}={}){let d=Xd(),f=c||d.frame;W(e,i+.2,a+.2,.1,f,t,n,r,{cast:!1}),W(e,i,a,.12,o?d.glassWarm:d.glass,t,n,r+.035,{cast:!1}),W(e,.055,a,.14,f,t,n,r+.04,{cast:!1}),W(e,i,.05,.14,f,t,n+.08,r+.04,{cast:!1}),l&&W(e,i+.34,.09,.22,f,t,n-a/2-.13,r+.04,{cast:!1}),u&&(W(e,.26,a+.12,.08,d.roofGreen,t-i/2-.25,n,r+.02,{cast:!1}),W(e,.26,a+.12,.08,d.roofGreen,t+i/2+.25,n,r+.02,{cast:!1}))}function lf(e,t,n,r,i,{h:a=.62,color:o=`white`,posts:c=!0}={}){let l=Xd(),u=o===`white`?l.frame:l.darkWood,d=r-t,f=i-n,p=Math.hypot(d,f),m=Math.atan2(d,f),h=(t+r)/2,g=(n+i)/2;if(W(e,.08,.07,p,u,h,a,g,{ry:m,cast:!1}),W(e,.08,.07,p,u,h,a*.55,g,{ry:m,cast:!1}),c){let r=Math.max(1,Math.round(p/1.6));for(let i=0;i<=r;i++){let o=i/r;W(e,.11,a+.1,.11,u,t+d*o,(a+.1)/2,n+f*o,{cast:!1})}}}function uf(e,t,n,r=0){let i=Xd();W(e,1.5,.08,.45,i.porchWood,t,.42,n,{ry:r,cast:!1}),W(e,1.5,.42,.07,i.porchWood,t,.68,n-.2,{ry:r,cast:!1}),W(e,.08,.42,.4,i.metalDark,t-.6,.21,n,{ry:r,cast:!1}),W(e,.08,.42,.4,i.metalDark,t+.6,.21,n,{ry:r,cast:!1})}var df={main:2.85,crosswalk:2.55,children:2.55,roadworks:2.55,underground:2.55,yard:2.55,parking:2.45,gasSign:2.55,bussign:2.55,tramsign:2.55,disabled:2.45,hospitalSign:2.45,yield:2.55,speedbump:2.45},ff=2.5,pf=new Map;function mf(e){return pf.has(e)}function hf(e){let t=pf.get(e);if(!t)return null;let n=new Dr,r=t.template.clone(!0),i=df[e]||ff;return r.scale.setScalar(i),n.add(r),n.userData.sign=e,n.userData.height=i,n.userData.width=t.size.x*i,n}var gf=.12,_f=.139,vf=.126,yf=new z(0,1,0);function bf(e,t){return new kn().setFromAxisAngle(yf,-Math.atan2(t,e))}function xf(e,t,n,r,i,a,o=0,c=0){let l=new Ca(e,t,n);return c&&l.rotateZ(c),o&&l.rotateY(o),l.translate(r,i,a),l}function Sf(e,t,n,r,i,a=6){let o=r/2,c=i/2,l=new ki;return l.setAttribute(`position`,new V([e-o,t,n-c,e+o,t,n-c,e+o,t,n+c,e-o,t,n+c],3)),l.setAttribute(`normal`,new V([0,1,0,0,1,0,0,1,0,0,1,0],3)),l.setAttribute(`uv`,new V([(e-o)/a,(n-c)/a,(e+o)/a,(n-c)/a,(e+o)/a,(n+c)/a,(e-o)/a,(n+c)/a],2)),l.setIndex([0,2,1,0,3,2]),l}function Cf(e,t,n,r){let i=n/2,a=[],o=[],c=[],l=e=>e/6,u=(e,t,n,r,i,a)=>(r-t)*(i-e)-(n-e)*(a-t),d=(t,n,i,d,f,p)=>{if(u(t,n,i,d,f,p)<0){let e=i,t=d;i=f,d=p,f=e,p=t}let m=a.length/3;a.push(t+e.x,r,n+e.z,i+e.x,r,d+e.z,f+e.x,r,p+e.z),o.push(l(t+e.x),l(n+e.z),l(i+e.x),l(d+e.z),l(f+e.x),l(p+e.z)),c.push(m,m+1,m+2)},f=(e,t,n,r)=>{d(e,t,n,r,n,t),d(e,t,e,r,n,r)},p=(e,t,n,r,i,a=12)=>{for(let o=0;o<a;o++){let c=o/a*Math.PI/2,l=(o+1)/a*Math.PI/2,u=e+r*n*Math.cos(c),f=t+i*n*Math.sin(c),p=e+r*n*Math.cos(l),m=t+i*n*Math.sin(l);d(e,t,u,f,p,m)}};t.E&&f(0,-i,4,i),t.W&&f(-4,-i,0,i),t.N&&f(-i,-4,i,0),t.S&&f(-i,0,i,4);let m=+!!t.E+ +!!t.W,h=+!!t.N+ +!!t.S;if(m===1&&h===1){let e=t.E?1:-1,n=t.S?1:-1;p(0,0,i,-e,-n,14)}let g=Math.max(.8,Math.min(1.35,4-i));for(let[e,n,r,a]of[[1,1,t.E,t.S],[1,-1,t.E,t.N],[-1,1,t.W,t.S],[-1,-1,t.W,t.N]])r&&a&&p(e*i,n*i,g,e,n,10);return{pos:a,uv:o,idx:c}}function wf(e,t,n,r){let{pos:i,uv:a,idx:o}=Cf(e,t,n,r),c=new ki;c.setAttribute(`position`,new V(i,3));let l=new Float32Array(i.length);for(let e=1;e<l.length;e+=3)l[e]=1;return c.setAttribute(`normal`,new hi(l,3)),c.setAttribute(`uv`,new V(a,2)),c.setIndex(o),c}function Tf(e,t,n,r,i,a,o,c={}){let l=e.nodes.get(t.from),u=e.nodes.get(t.to);if(!l||!u)return null;let d=t.length,f=t.dx/d,p=-(t.dz/d),m=f,h=l.elev||0,g=u.elev||0,_=Math.abs(g-h)>.01?4:1,v=c.yBase??gf,y=c.uvScale??4,b=a/2,x=[],S=[],C=[],w=[];for(let e=0;e<=_;e++){let a=e/_,c=n+(r-n)*a,u=Math.max(0,Math.min(1,c/d)),f=u,T=l.x+t.dx*u,E=l.z+t.dz*u,D=v+h+(g-h)*f+(o-gf),O=i||0;if(x.push(T+p*(O+b),D,E+m*(O+b),T+p*(O-b),D,E+m*(O-b)),S.push(0,1,0,0,1,0),C.push(0,c/y,1,c/y),e<_){let t=e*2;w.push(t,t+2,t+1,t+2,t+3,t+1)}}let T=new ki;return T.setAttribute(`position`,new V(x,3)),T.setAttribute(`normal`,new V(S,3)),T.setAttribute(`uv`,new V(C,2)),T.setIndex(w),T}function Ef(e,t,n,r,i){let a=t.x-e.x,o=t.z-e.z,c=Math.hypot(a,o)||1,l=-o/c,u=a/c,d=n/2,f=gf+r-.055,p=gf+i-.055,m=-.4,h=[e.x+l*d,m,e.z+u*d,e.x-l*d,m,e.z-u*d,e.x-l*d,f,e.z-u*d,e.x+l*d,f,e.z+u*d,t.x+l*d,m,t.z+u*d,t.x-l*d,m,t.z-u*d,t.x-l*d,p,t.z-u*d,t.x+l*d,p,t.z+u*d],g=[0,1,5,0,5,4,3,7,6,3,6,2,0,3,7,0,7,4,1,5,6,1,6,2,0,2,1,0,3,2,4,5,6,4,6,7],_=new ki;return _.setAttribute(`position`,new V(h,3)),_.setAttribute(`uv`,new V(new Float32Array(16),2)),_.setIndex(g),_.computeVertexNormals(),_}function Df(){return kd(256,256,(e,t,n)=>{e.fillStyle=`#363c42`,e.fillRect(0,0,t,n);let r=1337,i=()=>(r=r*16807%0x7fffffff,r/0x7fffffff);for(let r=0;r<900;r++){let r=i()>.5?255:0;e.fillStyle=`rgba(${r},${r},${r},${.02+i()*.05})`,e.fillRect(i()*t,i()*n,1+i()*3,1+i()*3)}for(let r=0;r<12;r++){e.strokeStyle=`rgba(15,18,22,${.08+i()*.1})`,e.lineWidth=1+i()*2;let r=i()*t,a=i()*n;e.beginPath(),e.moveTo(r,a),e.lineTo(r+20+i()*60,a+(i()-.5)*18),e.stroke()}},{repeatX:1,repeatY:1,aniso:4})}function Of(e,t,n,{cast:r=!1,receive:i=!0}={}){if(!t.length)return null;let a=Dd(t,!1);for(let e of t)e.dispose();let o=new $i(a,n);return o.castShadow=r,o.receiveShadow=i,e.add(o),o}function kf(e,t){let n=new Dr;n.name=`roads`;let r=[],a=[],o=[],c=[],l=[],u=[],d=[],f=[],p=t=>({E:!!e.nodeIdAt(t.gx+1,t.gz),W:!!e.nodeIdAt(t.gx-1,t.gz),N:!!e.nodeIdAt(t.gx,t.gz-1),S:!!e.nodeIdAt(t.gx,t.gz+1)}),m=new Map;for(let t of e.edges.values()){if(t.type!==`road`)continue;let e=t.from<t.to?`${t.from}|${t.to}`:`${t.to}|${t.from}`;m.has(e)||m.set(e,t)}for(let t of m.values()){let n=e.nodes.get(t.from),i=e.nodes.get(t.to);if(!n||!i)continue;let a=t.length,d=t.width,f=Tf(e,t,0,a,0,d,gf);f&&r.push(f);let m=n.elev||0,h=i.elev||0;if(Math.abs(h-m)>.01){let e=Ef(n,i,d,m,h);e&&u.push(e)}let g=e=>e-gf,_=Math.max(2.35,a-2.15),v=(n,r,i)=>{let a=Tf(e,t,2.15,_,n,r,g(_f));a&&i.push(a)},y=(n,r,i,o=1.25,c=1.1)=>{for(let l=2.35;l+o<=a-2.3+1e-6;l+=o+c){let a=Tf(e,t,l,l+o,n,r,g(_f));a&&i.push(a)}},b=t.lanes;if(b===2?(y(0,.13,o),v(d/2-.3,.1,o),v(-d/2+.3,.1,o)):b===3?(v(.14,.09,c),v(-.14,.09,c),y(d/6,.11,o),y(-d/6,.11,o),v(d/2-.3,.1,o),v(-d/2+.3,.1,o)):(v(.14,.09,c),v(-.14,.09,c),y(d/4,.11,o),y(-d/4,.11,o),v(d/2-.3,.1,o),v(-d/2+.3,.1,o)),!m&&!h){let e=e=>{let t=p(e),n=+!!t.E+ +!!t.W+ +!!t.N+ +!!t.S;return n>=2&&(t.E&&t.W&&!t.N&&!t.S||t.N&&t.S&&!t.E&&!t.W)?0:n<=1?-4:2.8},r=e(n),o=a-e(i),c=o-r;if(c>.5){let e=bf(t.dx/a,t.dz/a),i=t.dx/a,u=t.dz/a,f=(r+o)/2,p=n.x+i*f,m=n.z+u*f;for(let t of[-1,1]){let n=t*(d/2+.14),r=p+-u*n,a=m+i*n,o=new Ca(c,.24,.3);o.applyQuaternion(e),o.translate(r,.105,a),l.push(o)}}}}for(let t of e.nodes.values()){if(t.kind!==`tile`)continue;let n=p(t),i=Af(t.lanes||2);for(let n of e.out.get(t.id)||[]){let t=e.edges.get(n);t&&t.type===`road`&&(i=Math.max(i,t.width))}n.E||n.W,n.N||n.S;let a=n.E||n.W?8:(n.N||n.S,i),c=n.N||n.S?8:(n.E||n.W,i),l=[`E`,`W`,`N`,`S`].filter(e=>n[e]),f=!!(n.E||n.W),m=!!(n.N||n.S),h=!!t.bridge,g=!h&&l.length>=2&&f&&m,_=t.elev||0,v=(n,r)=>{let i=e.nodeIdAt(t.gx+n,t.gz+r);return i?e.nodes.get(i):null},y=(e,t)=>{let n=v(e,t);return!!n&&Math.abs((n.elev||0)-_)>.01};if(h&&(y(1,0)||y(-1,0)||y(0,1)||y(0,-1))||r.push(g?wf(t,n,Math.max(i,4.8),vf+_):Sf(t.x,vf+_,t.z,a,c,6)),h){let r=n.E||n.W||!(n.N||n.S),a=Math.max(.35,_-.42),o=-.35,c=Math.max(.5,a-o),l=(a+o)/2,f=r?[y(-1,0)?0:4,y(1,0)?0:4]:[y(0,-1)?0:4,y(0,1)?0:4],p=f[0],m=f[1],h=p+m;if(h>.2){let e=-p,n=m,a=p>0?.04:0,o=m>0?.04:0,f=h+a+o,g=(e-a+n+o)/2,v=gf+_-.265;if(r){let r=t.x+g;u.push(xf(f,.5,i+.5,r,v,t.z));for(let a of[-1,1]){let o=a*(i/2-.35),c=o*1.2;u.push(xf(f,.95,.62,r,_-.62,t.z+o)),d.push(xf(h,.14,.16,t.x+(e+n)/2,_+.86,t.z+c)),d.push(xf(h,.1,.1,t.x+(e+n)/2,_+.5,t.z+c));let l=Math.max(2,Math.round(h/1.15));for(let n=0;n<=l;n++){let r=t.x+e+h*n/l;d.push(xf(.13,.92,.13,r,_+.42,t.z+c))}}for(let e of[-1,1])(e<0?p:m)>3.1&&u.push(xf(1.05,c,i-.5,t.x+e*2.7,l,t.z))}else{let r=t.z+g;u.push(xf(i+.5,.5,f,t.x,v,r));for(let a of[-1,1]){let o=a*(i/2-.35),c=o*1.2;u.push(xf(.62,.95,f,t.x+o,_-.62,r)),d.push(xf(.16,.14,h,t.x+c,_+.86,t.z+(e+n)/2)),d.push(xf(.1,.1,h,t.x+c,_+.5,t.z+(e+n)/2));let l=Math.max(2,Math.round(h/1.15));for(let n=0;n<=l;n++){let r=t.z+e+h*n/l;d.push(xf(.13,.92,.13,t.x+c,_+.42,r))}}for(let e of[-1,1])(e<0?p:m)>3.1&&u.push(xf(i-.5,c,1.05,t.x,l,t.z+e*2.7))}}for(let[n,r]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=e.nodeIdAt(t.gx+n,t.gz+r),o=a?e.nodes.get(a):null;if(!o||o.elev)continue;let c=Math.hypot(o.x-t.x,o.z-t.z)||8,l=-Math.atan2(_,c),f=-Math.atan2(r,n),p=(t.x+o.x)/2,m=(t.z+o.z)/2,h=-r,g=n;for(let e of[-1,1]){let t=e*(i/2+.18),n=h*t,r=g*t;u.push(xf(c+.3,.62,.24,p+n,_/2+.3,m+r,f,l)),d.push(xf(c+.3,.11,.14,p+n,_/2+.66,m+r,f,l))}}continue}let b=[];if(n.E&&b.push([1,0]),n.W&&b.push([-1,0]),n.N&&b.push([0,-1]),n.S&&b.push([0,1]),b.length>=3)for(let[e,n]of b){let r=e!==0;for(let i=0;i<5;i++){let a=(i-2)*.72,c=t.x+e*2.85+(r?0:a),l=t.z+n*2.85+(r?a:0);o.push(Sf(c,.14,l,r?1.75:.34,r?.34:1.75,4))}}}let h=[];for(let t of e.interchanges){let e=i(t.ix,t.iz),n=new Jo(N-1.75,N+1.75,48);n.rotateX(-Math.PI/2),n.translate(e.x,.13,e.z),a.push(n);let r=new Jo(N+1.75,N+2.1,48);r.rotateX(-Math.PI/2),r.translate(e.x,.075,e.z),l.push(r);let c=new Jo(N-1.95,N-1.72,48);c.rotateX(-Math.PI/2),c.translate(e.x,.14,e.z),u.push(c);let d=new wa(N-1.9,40);d.rotateX(-Math.PI/2),d.translate(e.x,.1,e.z),f.push(d);for(let[t,n]of[[0,-1],[1,0],[0,1],[-1,0]]){let r=Sf(e.x+t*7.9,.129,e.z+n*7.9,t?2.4:4.6,n?2.4:4.6,6);a.push(r);let i=new wa(.62,3);i.rotateZ(Math.PI),i.rotateX(-Math.PI/2),i.rotateY(Math.atan2(t,n)),i.translate(e.x+t*7.3,.146,e.z+n*7.3),o.push(i)}h.push({x:e.x,z:e.z})}let g=new H({map:Df(),roughness:.94,metalness:.02}),_=new H({color:3554627,roughness:.94,metalness:.02}),v=new H({color:0xf4f1e6,roughness:.72,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),y=new H({color:0xf1c13b,roughness:.72,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),b=new H({color:0xcfc9bb,roughness:.92}),x=new H({color:0xbfb9aa,roughness:.93,side:2}),S=new H({color:9937835,roughness:.42,metalness:.65}),C=new H({color:7314005,roughness:1});Of(n,r,g,{receive:!0}),Of(n,a,_,{receive:!0}),Of(n,o,v),Of(n,c,y),Of(n,l,b,{cast:!0,receive:!0}),Of(n,u,x,{cast:!0,receive:!0}),Of(n,d,S,{cast:!0,receive:!0}),Of(n,f,C);for(let e of h){let t=new Dr;t.position.set(e.x,0,e.z),G(t,1.65,1.8,.55,x,0,.36,0,{seg:24}),G(t,1.4,1.4,.12,new H({color:5940936,roughness:.15,metalness:.2}),0,.6,0,{seg:24,cast:!1}),G(t,.28,.4,1.3,x,0,1,0,{seg:12}),G(t,.95,.3,.28,x,0,1.72,0,{seg:18}),af(t,.55,new H({color:0xd8f0fa,transparent:!0,opacity:.55,roughness:.2,depthWrite:!1}),0,2.1,0,{cast:!1});for(let e=0;e<4;e++){let n=e*Math.PI/2+Math.PI/4;sf(t,Math.cos(n)*3.45,Math.sin(n)*3.45,.72,e,.06),uf(t,Math.cos(n+.6)*4.15,Math.sin(n+.6)*4.15,-(n+.6)+Math.PI/2)}n.add(t)}let w=[],T=new Map,E=(e,t)=>(T.has(e)||T.set(e,t()),T.get(e)),D=(e,t,n=!1)=>{let r=new H({map:e,roughness:.5,metalness:.05,side:2}),i=new $i(n?new wa(t/2,26):new qo(t,t),r);return i.castShadow=!0,i},O={speed20:`20`,speed40:`40`,speed60:`60`,speedend:`60`};for(let t of e.nodes.values()){if(t.kind!==`tile`||!t.sign)continue;let r=new Dr;r.position.set(t.x,t.elev||0,t.z);let i=`x`;for(let n of e.out.get(t.id)||[]){let t=e.edges.get(n);if(t&&t.type===`road`){i=t.axis;break}}let a=i===`x`?3.05:3.62,o=i===`x`?3.62:3.05,c=i===`x`?Math.PI/2:0,l=S,u=e=>G(r,.062,.082,e,l,a,e/2,o,{seg:7});if(t.sign!==`signal`&&mf(t.sign)){let e=hf(t.sign);if(e){e.position.set(a,0,o),e.rotation.y=c,r.add(e),n.add(r);continue}}if(t.sign===`signal`){G(r,.085,.11,4.4,l,a,2.2,o,{seg:8}),Nf(r,1.9,.11,.11,l,a-.85,4.35,o-.1),Nf(r,.46,1.32,.46,l,a-1.7,4,o-.1);let e=new Vi({color:4527124}),n=new Vi({color:4536852}),c=new Vi({color:1326370}),u=[4.42,4,3.58];for(let t=0;t<3;t++){let i=[e,n,c][t],l=new $i(Mf(.14),i);l.position.set(a-1.7,u[t],o+.14),r.add(l);let d=new $i(Mf(.14),i);d.position.set(a-1.7,u[t],o-.34),r.add(d)}w.push({mats:[e,n,c],axis:i,node:t})}else if(O[t.sign]){u(2.55);let e=O[t.sign],n=D(t.sign===`speedend`?E(`speedend`,()=>zd(e,{round:!0,bg:`#f7f4ec`,fg:`#4a4f55`,border:`#8e959c`,width:256,height:256,decor:(e,t,n)=>{e.strokeStyle=`#6f767d`,e.lineWidth=t*.055,e.beginPath(),e.moveTo(t*.2,n*.8),e.lineTo(t*.8,n*.2),e.stroke()}})):E(`speed${e}`,()=>zd(e,{round:!0,bg:`#f7f4ec`,fg:`#1c2024`,border:`#c22828`,width:256,height:256})),1.12,!0);n.position.set(a,2.55,o),n.rotation.y=c,r.add(n)}else if(t.sign===`main`){u(2.8);let e=D(E(`main`,()=>zd(`ГЛАВНАЯ`,{bg:`#1c6eb5`,fg:`#ffffff`,border:`#ffd463`,sub:`ДОРОГА`,width:384,height:256})),1.55);e.scale.y=.72,e.position.set(a,2.72,o),e.rotation.y=c,r.add(e)}else if(t.sign===`yield`){u(2.6);let e=(e,t,n)=>{let r=new io;r.moveTo(-e*.62,e*.5),r.lineTo(e*.62,e*.5),r.lineTo(0,-e*.62),r.closePath();let i=new $i(new Yo(r),new H({color:t,roughness:.55,side:2}));return i.position.set(a,2.7,o+n),i.rotation.y=c,i.castShadow=!0,i};r.add(e(1.25,0xc22828,0)),r.add(e(.92,0xf7f4ec,.012))}else if(t.sign===`stop`){u(2.55);let e=D(E(`stop`,()=>zd(`STOP`,{bg:`#be1f23`,fg:`#ffffff`,border:`#f7f4ec`,width:256,height:256})),1.24,!0);e.geometry=new wa(.62,8),e.position.set(a,2.6,o),e.rotation.y=c,r.add(e)}else if(t.sign===`noparking`){u(2.5);let e=D(E(`noparking`,()=>zd(`P`,{round:!0,bg:`#1c6eb5`,fg:`#ffffff`,border:`#c22828`,width:256,height:256,decor:(e,t,n)=>{e.strokeStyle=`#c22828`,e.lineWidth=t*.09,e.beginPath(),e.moveTo(t*.18,n*.82),e.lineTo(t*.82,n*.18),e.stroke()}})),1.14,!0);e.position.set(a,2.5,o),e.rotation.y=c,r.add(e)}else{let e={crosswalk:{text:`ПЕРЕХОД`,bg:`#1c6eb5`,fg:`#ffffff`,border:`#f7f4ec`,sub:``},children:{text:`ДЕТИ`,bg:`#f2c536`,fg:`#20242a`,border:`#20242a`,sub:``},roadworks:{text:`РЕМОНТ`,bg:`#e8871e`,fg:`#20242a`,border:`#20242a`,sub:``}}[t.sign];if(!e)continue;u(2.6);let n=D(E(t.sign,()=>zd(e.text,{...e,width:320,height:240})),1.2);n.position.set(a,2.62,o),n.rotation.y=c,r.add(n)}n.add(r)}return t.add(n),{group:n,signals:w}}function Af(e){return e<=2?4.8:e===3?6.3:7.4}var jf=new Map;function Mf(e){return jf.has(e)||jf.set(e,new Ko(e,1)),jf.get(e)}function Nf(e,t,n,r,i,a,o,c){let l=new $i(new Ca(t,n,r),i);return l.position.set(a,o,c),l.castShadow=!0,l.receiveShadow=!0,e.add(l),l}function Pf(e,t){if(!e||!e.length)return;let n=t.signalPhase(t.time),r={red:new B(0xff4638),yellow:new B(0xffcb3d),green:new B(4186987)},i={red:4527124,yellow:4536852,green:1326370};for(let t of e){let e;e=t.axis===n.axis?n.color:`red`,n.axis===`x`&&t.axis===`z`&&n.color!==`yellow`&&(e=`red`),n.axis===`z`&&t.axis===`x`&&n.color===`green`&&(e=`red`),n.axis===`z`&&t.axis===`x`&&n.color===`yellow`&&(e=`yellow`),n.axis===`x`&&t.axis===`z`&&n.color===`green`&&(e=`red`);let a=[`red`,`yellow`,`green`];for(let n=0;n<3;n++){let o=a[n]===e;t.mats[n].color.copy(o?r[a[n]]:new B(i[a[n]]))}}}var Ff=new Map;function If(e,t,n){let r=`g:${e.toFixed(2)}:${t.toFixed(2)}:${n.toFixed(2)}`;if(Ff.has(r))return Ff.get(r);let i=e/2,a=n/2,o=[-i,0,-a],c=[i,0,-a],l=[i,0,a],u=[-i,0,a],d=[-i,t,0],f=[i,t,0],p=[],m=[],h=(e,t,n,r,i)=>{p.push(...e,...t,...n,...e,...n,...r),m.push(...i[0],...i[1],...i[2],...i[0],...i[2],...i[3])};h(u,l,f,d,[[0,0],[1,0],[1,.62],[0,.62]]),h(c,o,d,f,[[0,0],[1,0],[1,.62],[0,.62]]),p.push(...c,...o,...d,...c,...d,...f),m.push(0,0,1,0,.5,.7,0,0,.5,.7,1,0),h(o,c,l,u,[[0,0],[1,0],[1,1],[0,1]]);let g=new ki;return g.setAttribute(`position`,new V(p,3)),g.setAttribute(`uv`,new V(m,2)),g.computeVertexNormals(),Ff.set(r,g),g}function Lf(e,t,n){let r=`p:${e.toFixed(2)}:${t.toFixed(2)}:${n.toFixed(2)}`;if(Ff.has(r))return Ff.get(r);let i=e/2,a=n/2,o=[-i,0,-a],c=[i,0,-a],l=[i,0,a],u=[-i,0,a],d=[0,t,0],f=[],p=[],m=(e,t,n)=>{f.push(...e,...t,...n),p.push(0,0,1,0,.5,1)};m(u,l,d),m(c,o,d),m(l,c,d),m(o,u,d),m(o,c,l),m(o,l,u);let h=new ki;return h.setAttribute(`position`,new V(f,3)),h.setAttribute(`uv`,new V(p,2)),h.computeVertexNormals(),Ff.set(r,h),h}var Rf=new Map;function zf(e,t,n={}){if(Rf.has(e))return Rf.get(e);let r=new H({map:t(),roughness:.86,metalness:.02,...n});return Rf.set(e,r),r}function K(){return Xd()}function Bf(e=`red`){let t={red:`#8f4334`,brown:`#6a4634`,green:`#446b58`,dark:`#3d4146`,metal:`#69737a`};return zf(`roof:${e}`,()=>Id(t[e]||t.red),{roughness:.88})}function Vf(e=`#a9774b`){return zf(`wood:${e}`,()=>Fd(e),{roughness:.9})}function Hf(){return Vf(`#9f3d30`)}function Uf(e=`#9c4f3a`){return zf(`brick:${e}`,()=>Rd(e),{roughness:.92})}function q(e=`#c2beb3`){return zf(`conc:${e}`,()=>Ld(e),{roughness:.92})}var Wf=new Map;function Gf(e,t,n,r){let i=`${e}:${JSON.stringify(t)}:${n}:${r}`,a=Wf.get(i);a||(a=new H({map:zd(e,t),roughness:.55,metalness:.05,side:2,transparent:!!t?.transparent}),Wf.set(i,a));let o=new $i(new qo(n,r),a);return o.castShadow=!1,o}function Kf(e,t,n,r,i,a,o=0){let c=new $i(n,t);return c.position.set(r,i,a),c.rotation.y=o,c.castShadow=!0,c.receiveShadow=!0,e.add(c),c}function qf(e,t,n,r,i,a,o,c,l=0){return Kf(e,i,If(t,n,r),a,o,c,l)}function Jf(e,t,{pad:n=`#3b4147`,lines:r=!0,curb:i=!0}={}){let a=d[t],{slots:o}=j(t);if(!o.length)return;let c=zf(`lot:${n}`,()=>kd(256,256,(e,t,r)=>{e.fillStyle=n,e.fillRect(0,0,t,r);let i=991,a=()=>(i=i*16807%0x7fffffff,i/0x7fffffff);for(let n=0;n<260;n++)e.fillStyle=`rgba(${a()>.5?`255,255,255`:`0,0,0`},${.02+a()*.035})`,e.fillRect(a()*t,a()*r,1+a()*4,1+a()*4)}),{roughness:.95}),l=new H({color:0xf3efe5,roughness:.8}),u=new Map;for(let e of o)u.has(e.lz)||u.set(e.lz,[]),u.get(e.lz).push(e.lx);for(let[t,n]of u){n.sort((e,t)=>e-t);let o=n[0],u=n[n.length-1],d=n.length>1?(u-o)/(n.length-1):2.6,f=a.w*8,p=Math.min(f-1,u-o+d+.5),m=4.15;if(W(e,p,.09,m,c,0,.045,t,{cast:!1}),i&&(W(e,p+.24,.13,.18,K().sidewalk,0,.065,t-m/2-.06,{cast:!1}),W(e,p+.24,.13,.18,K().sidewalk,0,.065,t+m/2+.06,{cast:!1}),W(e,.18,.13,m,K().sidewalk,-p/2-.06,.065,t,{cast:!1}),W(e,.18,.13,m,K().sidewalk,p/2+.06,.065,t,{cast:!1})),r){for(let r=0;r<=n.length;r++){let n=o-d/2+r*d;Math.abs(n)>p/2-.1||W(e,.11,.025,4,l,n,.105,t,{cast:!1})}W(e,p-.9,.025,.1,l,0,.105,t-2.02,{cast:!1})}}}function Yf(e,t,n,r,i=2.8,a=null){W(e,i,.07,Math.abs(r-n),a||q(`#c9c5ba`),t,.05,(n+r)/2,{cast:!1})}function Xf(e,t,n,r=1){af(e,.42*r,K().leaf,t,.42*r+.1,n,{cast:!1}),af(e,.32*r,K().leafLight,t+.25*r,.58*r+.1,n-.1,{cast:!1})}function Zf(e,t,n,r=1.2,i=.7){W(e,r,.14,i,K().soil,t,.09,n,{cast:!1});let a=[0xe2575a,0xf0bf4a,0xe58db8,0xf4efe3];for(let o=0;o<6;o++)af(e,.09,new H({color:a[o%a.length],roughness:.7}),t+(o/5-.5)*(r-.25),.2,n+(o%2-.5)*i*.35,{cast:!1})}function Qf(e,t,n,r=3.2){G(e,.06,.09,r,K().metalDark,t,r/2,n,{seg:6,cast:!1}),W(e,.5,.08,.18,K().metalDark,t+.2,r,n,{cast:!1}),af(e,.13,K().glassWarm,t+.4,r-.06,n,{cast:!1})}function $f(e=0){let t=new Dr,n=Vf(`#a9774b`),r=Bf([`red`,`brown`,`green`][e%3]),i=4.2,a=2.7,o=2.5,c=-2.35;W(t,4.45,.34,2.95,K().foundation,0,.17,c),W(t,i,o,a,n,0,1.59,c);for(let e of[-1,1])for(let n of[-1,1])W(t,.16,o,.16,K().trim,e*(i/2-.02),1.59,c+n*(a/2-.02));W(t,.3,1.95,.12,K().trim,-1.25,1.32,-.99,{cast:!1}),qf(t,5.300000000000001,1.75,3.5500000000000003,r,0,2.84,c),W(t,.55,1.9,.55,Uf(`#9c4f3a`),1.25,3.59,-2.7),W(t,.7,.16,.7,K().concreteDark,1.25,4.59,-2.7),W(t,2.1,.18,1.15,K().porchWood,0,.36,-.48),W(t,1.3,.12,.36,K().porchWood,0,.22,.24);for(let e of[-.92,.92])W(t,.12,2.15,.12,K().trim,e,1.42,-.07999999999999996);qf(t,2.5,.55,1.55,r,0,2.48,-.55),W(t,.98,1.85,.1,K().doorWood,0,1.31,-.96,{cast:!1}),W(t,1.14,.12,.16,K().trim,0,2.29,-.95,{cast:!1}),af(t,.05,K().gold,.33,1.28,-.9,{cast:!1}),cf(t,-1.45,1.78,-.99,.82,1.02,e%2==0,{shutters:!0}),cf(t,1.45,1.78,-.99,.82,1.02,e%2==1,{shutters:!0}),cf(t,0,3.55,-.99,.55,.65,!1,{sill:!1});for(let e of[-1,1])W(t,.1,1.05,.8,K().glass,e*2.12,1.7,c,{cast:!1}),W(t,.14,1.22,.98,K().frame,e*2.105,1.7,c,{cast:!1});return Jf(t,`cottage`,{pad:`#6e6a62`}),Yf(t,0,.25,.75,1.4,q(`#c9c5ba`)),lf(t,-3.75,-3.75,-3.75,3.65,{h:.62}),lf(t,3.75,-3.75,3.75,3.65,{h:.62}),lf(t,-3.75,-3.75,3.75,-3.75,{h:.62}),lf(t,-3.75,3.65,-1.55,3.65,{h:.62}),lf(t,1.55,3.65,3.75,3.65,{h:.62}),Xf(t,-2.95,-.25,1),Xf(t,2.95,-.4,.85),sf(t,-2.9,-2.9,.72,e,.05),Zf(t,-2.7,1.5,1.1,.7),Zf(t,2.8,1.4,.9,.65),t}function ep(){let e=new Dr,t=4.9,n=2.85,r=2.72,i=-2.05,a=zf(`plaster:cream`,()=>kd(128,128,(e,t,n)=>{e.fillStyle=`#e9dfc9`,e.fillRect(0,0,t,n);for(let r=0;r<40;r++)e.fillStyle=`rgba(120,100,70,${.02+r%3*.012})`,e.fillRect(r*37%t,r*53%n,8,5)}),{roughness:.86});W(e,5.2,.36,3.15,K().foundation,0,.18,i),W(e,t,r*2,n,a,0,3.08,i),W(e,5.0600000000000005,.16,3.0100000000000002,K().trim,0,3.12,i),W(e,5.180000000000001,.24,3.13,K().trim,0,5.880000000000001,i);for(let a of[-1,1])for(let o of[-1,1])W(e,.22,r*2,.24,K().trim,a*(t/2-.02),3.08,i+o*(n/2-.02));Kf(e,Bf(`red`),Lf(5.9,1.65,3.8),0,6.000000000000001,i),W(e,5.92,.16,3.8200000000000003,K().trim,0,6.0200000000000005,i,{cast:!1}),W(e,1.05,.85,.8,K().trim,0,6.73,-1.4999999999999998),cf(e,0,6.720000000000001,-1.0799999999999998,.5,.55,!1,{sill:!1}),qf(e,1.35,.48,1,Bf(`red`),0,7.160000000000001,-1.4999999999999998),W(e,.5,1.6,.5,Uf(`#9c4f3a`),-1.55,7.030000000000001,-2.5999999999999996),W(e,.66,.14,.66,K().concreteDark,-1.55,7.830000000000001,-2.5999999999999996),W(e,2.6,.18,1.25,K().porchWood,0,.4,-.07499999999999973),W(e,1.6,.12,.4,K().porchWood,0,.22,.7350000000000003),W(e,1.05,2.05,.12,K().doorWood,0,1.44,-.5849999999999997,{cast:!1}),W(e,1.24,.13,.2,K().trim,0,2.52,-.5749999999999997,{cast:!1});for(let t of[-1.05,1.05])W(e,.16,2.35,.16,K().trim,t,1.58,.19500000000000017);W(e,2.7,.2,1.2,K().trim,0,2.82,-.12499999999999978),W(e,2.25,.15,.8,K().trim,0,3.14,-.2649999999999998);for(let t=0;t<=7;t++)W(e,.055,.72,.055,K().metalDark,-1.05+t*.3,3.56,.0950000000000002,{cast:!1});return W(e,2.35,.07,.09,K().metalDark,0,3.94,.0950000000000002,{cast:!1}),W(e,2.1,.9,.08,K().doorWood,0,3.75,-.5849999999999997,{cast:!1}),W(e,1,1.72,.1,K().glass,0,3.97,-.5499999999999998,{cast:!1}),cf(e,-1.55,1.75,-.6149999999999998,.9,1.15,!0,{shutters:!0}),cf(e,1.55,1.75,-.6149999999999998,.9,1.15,!1,{shutters:!0}),cf(e,-1.55,3.12+1.35,-.6149999999999998,.85,1.05,!1,{shutters:!0}),cf(e,1.55,3.12+1.35,-.6149999999999998,.85,1.05,!0,{shutters:!0}),Jf(e,`townhouse`,{pad:`#3f454b`}),Yf(e,0,.05,.85,1.5),lf(e,-3.78,-3.78,-3.78,3.72,{h:.75,color:`darkWood`}),lf(e,3.78,-3.78,3.78,3.72,{h:.75,color:`darkWood`}),lf(e,-3.78,-3.78,3.78,-3.78,{h:.75,color:`darkWood`}),Xf(e,-3.35,-.4,.95),Xf(e,3.35,-.5,.95),sf(e,3.15,-2.95,.62,2,.05),Zf(e,-3.2,1.15,.9,.65),Zf(e,3.2,1.15,.9,.65),Qf(e,-2.6,3.55,2.4),e}function tp(e=0){let t=new Dr,n=2.95,r=-2.35;W(t,10.1,.42,3.9,K().foundation,0,.21,r);let i=tf(9.6,8.850000000000001,3.4,{style:`three`,baysX:3,floors:3,seed:11+e*7,doorBay:1});i.position.set(0,4.845000000000001,r),t.add(i);let a=-3.05;W(t,1.75,3.25,.7,zf(`plaster:tan`,()=>kd(64,64,(e,t,n)=>{e.fillStyle=`#cda875`,e.fillRect(0,0,t,n)})),a,5.27,-.3200000000000001);for(let e=1;e<=2;e++)for(let r=-1;r<=1;r++){let i=a+r*.52;W(t,.36,1.25,.07,K().frame,i,.42+e*n+.98,.06999999999999984,{cast:!1}),W(t,.27,1.08,.08,(e+r)%2==0?K().glass:K().glassWarm,i,.42+e*n+.98,.10999999999999988,{cast:!1})}W(t,2,.16,.95,K().trim,a,6.82,-.2500000000000001,{cast:!1}),qf(t,.95,.72,2.05,Bf(`brown`),a,6.87,-.23000000000000015,Math.PI/2),qf(t,10.549999999999999,1.9,4.3,Bf(`brown`),0,9.270000000000001,r),W(t,10.65,.15,4.4,K().trim,0,9.290000000000001,r,{cast:!1});for(let e of[-2.8,2.8])W(t,1.25,.9,1,K().trim,e,9.990000000000002,-1.9000000000000001),cf(t,e,9.97,-1.3900000000000001,.55,.6,e>0,{sill:!1}),qf(t,1.55,.5,1.15,Bf(`brown`),e,10.420000000000002,-1.9000000000000001);W(t,3,.2,1.35,K().porchWood,0,.36,.029999999999999916),W(t,2,.14,.45,K().porchWood,0,.2,.8699999999999999),W(t,3.4,.2,1.6,K().trim,0,3.22,-.030000000000000138);for(let e of[-1.45,1.45])W(t,.2,2.6500000000000004,.2,K().trim,e,1.745,.5999999999999999);for(let e of[-3.05,3.05])for(let r of[2,3]){let i=.42+(r-1)*n+.08;if(!(r===2&&e<0)){W(t,2,.14,.75,K().trim,e,i,-.29000000000000015);for(let n=0;n<=6;n++)W(t,.05,.68,.05,K().metalDark,e-.9+n*.3,i+.4,.039999999999999813,{cast:!1});W(t,2.05,.06,.08,K().metalDark,e,i+.76,.039999999999999813,{cast:!1}),W(t,.95,1.85,.08,K().doorWood,e-.35,i+.95,-.6200000000000001,{cast:!1}),W(t,.85,1.45,.09,K().glass,e+.42,i+.95,-.6100000000000001,{cast:!1})}}return Jf(t,`three`,{pad:`#3f454b`}),Yf(t,0,-.2,.05,1.8),Xf(t,-6.85,.7,1.15),Xf(t,6.85,1,1.1),sf(t,-7.1,-2.5,.85,e+1,.05),sf(t,7.1,-2.6,.8,e+2,.05),sf(t,6.9,2.7,.55,0,.05),uf(t,-6.75,2.5,Math.PI/2),lf(t,-7.75,-3.8,-7.75,.4,{h:.55,color:`darkWood`}),lf(t,7.75,-3.8,7.75,.4,{h:.55,color:`darkWood`}),t}function np(e,t,n,r,i,a=0){W(e,t+.3,.28,n+.3,K().roofDark,0,r+.14,i);for(let a of[-1,1])W(e,t+.4,.55,.24,K().trim,0,r+.38,i+a*(n/2+.05));for(let a of[-1,1])W(e,.24,.55,n+.4,K().trim,a*(t/2+.05),r+.38,i);W(e,2.8,1.7,2.6,K().concrete,-t*.22,r+1.1,i-n*.18),W(e,3.1,.18,2.9,K().concreteDark,-t*.22,r+1.98,i-n*.18),W(e,1.25,.85,1.1,K().metal,t*.2,r+.7,i-n*.1),G(e,.16,.16,2.6,K().metalDark,t*.34,r+1.5,i-n*.24,{seg:6}),G(e,.05,.05,1.8,K().metalDark,t*.3,r+2.4,i-n*.24,{seg:5}),W(e,.08,2.4,.08,K().metalDark,-t*.42,r+1.4,i+n*.2,{cast:!1});for(let a=0;a<3;a++)W(e,.9,.05,.05,K().metalDark,-t*.42,r+2+a*.2,i+n*.2,{cast:!1})}function rp(e=0){let t=new Dr,n=11.4,r=8.6,i=-2.75;W(t,11.75,.55,8.95,K().foundation,0,.275,i);let a=tf(n,14.25,r,{style:`panel`,baysX:6,floors:5,seed:23+e*5,doorBay:2});a.position.set(0,7.575,i),t.add(a),W(t,11.85,.28,9.049999999999999,q(`#bebbaf`),0,14.7+.1,i),np(t,n,r,14.7+.2,i,e);let o=-.5/6*n;W(t,2.9,.22,1.9,q(`#b5b2a8`),o,.42,2.5),W(t,2,.14,.5,q(`#a9a69c`),o,.24,3.5999999999999996),W(t,2.55,.16,1.35,K().trim,o,.45+2.35,2.1999999999999997);for(let e of[-1.15,1.15])W(t,.16,2.35,.16,K().trim,o+e,1.63,2.7699999999999996);W(t,1.15,2.05,.1,K().doorWood,o,1.5,1.5899999999999999,{cast:!1});for(let e of[-4.25,.95,3.9])for(let n=1;n<5;n++){if(n===0)continue;let r=.45+n*2.85+.12;W(t,1.55,.13,.72,q(`#c3c0b5`),e,r,1.9099999999999997),W(t,1.55,.72,.07,q(`#b0ada2`),e,r+.36,2.25)}Jf(t,`panel`,{pad:`#3c4248`}),Yf(t,o,1.35,2.15,1.6,q(`#c4c1b6`)),uf(t,-6.75,1.7,.35),uf(t,5.15,1.7,-.35),sf(t,-6.9,-6.2,.95,e,.05),sf(t,6.85,-6.1,.9,e+1,.05),sf(t,-6.9,-3.8,.55,2,.05),sf(t,6.9,-3.9,.6,0,.05),Xf(t,3,1.35,1.1),Xf(t,-4.6,1.35,1);for(let e of[-7,7])Qf(t,e*.55,7.1,3.6);return t}function ip(e=0){let t=new Dr,n=11.6,r=8.2;W(t,11.95,.42,8.549999999999999,K().foundation,0,.21,-3),W(t,11.82,1.15,8.42,Uf(`#9d5542`),0,.55,-3);let i=tf(n,12.749999999999998,r,{style:`panel`,baysX:7,floors:4,seed:83+e*3,doorBay:3});i.position.set(0,7.524999999999999,-3),t.add(i),W(t,12.1,.28,8.7,q(`#b9b5a9`),0,14.04,-3),np(t,n,r,14.2,-3,e);let a=new H({color:0xf4efe2,roughness:.9,side:2}),o=new H({color:0xc45a4a,roughness:.85,side:2});for(let e=1;e<5;e++){let n=1.15+e*2.78-.55;W(t,10.1,.13,1.05,q(`#c3c0b5`),0,n,1.5799999999999996),W(t,10.1,.72,.06,K().metalDark,0,n+.4,2.0599999999999996,{cast:!1});for(let r=0;r<4;r++){let i=-5.8+1.6+r*2.5+e%2*.4;W(t,1.35,.5,.03,r%3==0?o:a,i,n+.55,2.0999999999999996,{cast:!1})}}let c=.2;W(t,3.2,.2,2.1,q(`#b5b2a8`),c,.55,2.1999999999999997),W(t,2.2,2.3,.12,K().doorWood,c,1.6,1.1799999999999997,{cast:!1}),W(t,3,.18,1.2,K().trim,c,2.9,1.7999999999999996);let l=Gf(`ОБЩЕЖИТИЕ`,{bg:`#2f5f8f`,fg:`#fff7e8`,border:`#d8e6f2`,width:384,height:110},3.2,.92);l.position.set(c,3.35,1.2599999999999996),t.add(l),W(t,.1,1.5,.1,K().metalDark,-6.4,.9,2.9),W(t,1.6,1,.08,K().trim,-6.4,1.75,2.9),Jf(t,`dorm`,{pad:`#4b4e50`}),Yf(t,c,1.25,2.25,1.7,q(`#c4c1b6`));for(let e of[-5.4,-3.6])G(t,.04,.04,1.5,K().metalDark,e,.75,6.2,{seg:5,rz:Math.PI/2,cast:!1}),G(t,.5,.5,.07,K().metalDark,e+.45,.5,6.2,{seg:10,cast:!1});for(let e of[4.6,5.3])W(t,.8,1.2,.8,K().green,e,.6,6.4);return sf(t,-7,-6.2,.8,e,.05),sf(t,7,-6,.72,e+1,.05),Qf(t,6.8,6.9,3.2),t}function ap(e=0){let t=new Dr,n=8.5,r=2.82,i=-2.85;W(t,11.4,.5,8.9,K().foundation,0,.25,i);let a=tf(11,25.38,n,{style:`panel`,baysX:6,floors:9,seed:97+e*7,doorBay:2});a.position.set(0,13.139999999999999,i),t.add(a),W(t,11.55,.32,9.05,q(`#b7b4a9`),0,25.97,i),np(t,11,n,26.15,i,e),W(t,2.5,26.58,3,q(`#c2beb1`),-6.2,13.29,-3.6500000000000004),W(t,2.9,.3,3.4,K().roofDark,-6.2,26.7,-3.6500000000000004);for(let e=0;e<9;e++)W(t,.9,1,.08,K().glass,-6.2,1.4+e*r,-2.1300000000000003,{cast:!1});for(let e=1;e<9;e++){let n=.45+e*r+.1;for(let e of[1.8,4.05])W(t,1.75,.13,.9,q(`#c6c2b6`),e,n,1.8199999999999998),W(t,1.75,.82,.06,q(`#9aa0a0`),e,n+.47,2.3,{cast:!1})}W(t,4.2,2.4,.12,K().glassWarm,3.05,1.65,1.45,{cast:!1}),W(t,4.4,.16,1,K().awning,3.05,3,1.95);let o=Gf(`ПРОДУКТЫ`,{bg:`#1f6f8f`,fg:`#fff6df`,sub:`24 ЧАСА`,border:`#ccecf4`,width:512,height:180},4.6,1.55);o.position.set(3.05,3.85,1.48),t.add(o),W(t,2.5,.2,1.7,q(`#b9b6aa`),-.4,.4,2.3),W(t,1.45,2.2,.1,K().doorWood,-.4,1.45,1.46,{cast:!1}),W(t,2.4,.18,1,K().trim,-.4,2.75,1.8499999999999999),Jf(t,`brezhnevka`,{pad:`#3c4248`}),Yf(t,-.4,1.3,2.2,1.8,q(`#c4c1b6`)),uf(t,-6.2,1.6,.3),uf(t,6.2,1.6,-.3);for(let n of[-7,7])sf(t,n,-6.1,.9,e+ +(n>0),.05);Xf(t,.6,1.25,1),Xf(t,5.4,1.25,.9);for(let e of[-6.6,6.6])Qf(t,e,6.9,3.6);return t}function op(e=0){let t=new Dr;W(t,4.7,.18,3.1999999999999997,q(`#b9b5aa`),0,.09,-1),W(t,4.4,2.75,2.9,Vf(`#8f6b45`),0,1.555,-1),W(t,4.75,.24,3.25,K().roofDark,0,2.93+.12,-1),W(t,2.6,1.15,.12,K().glassWarm,-.3,1.85,.51,{cast:!1}),W(t,2.9,.16,.45,K().trim,-.3,1.25,.7),W(t,2.7,.72,.05,K().metalDark,-.3,1.85,.58,{cast:!1});for(let e=0;e<5;e++)W(t,1.02,.12,1.25,e%2?K().trim:K().awning,-2.06+e*1.03,2.7,.95,{rx:.28});W(t,5.2,.1,.1,K().metalDark,0,2.55,1.55,{cast:!1});let n=Gf(`ПРОДУКТЫ`,{bg:`#c53a2f`,fg:`#fff7e8`,sub:`ЛАРЁК · 24 ЧАСА`,border:`#ffe2b0`,width:512,height:170},3.4,1.15);n.position.set(0,3.35,.47),t.add(n),W(t,3.55,1.22,.12,K().metalDark,0,3.35,.35),W(t,.75,.6,.75,K().blue,2.55,.48,1);for(let e=0;e<3;e++)W(t,.62,.34,.44,Vf(`#b08a5c`),-2.7+e*.7,.35,3.1);return G(t,.28,.24,.85,K().metalDark,3.2,.6,3,{seg:10}),sf(t,-3.1,-2.9,.55,e,.05),Jf(t,`kiosk`,{pad:`#3b4147`}),t}function sp(e=0){let t=new Dr,n=-2.55;W(t,10.6,.45,7.6000000000000005,K().foundation,0,.225,n),W(t,10.2,6.3,7.2,Uf(`#98513d`),0,3.6,n),W(t,10.7,.3,7.7,q(`#b6b1a4`),0,6.9,n),W(t,11.1,.22,8.1,K().roofDark,0,7.11,n),W(t,3.4,1,2.2,q(`#c0bbae`),0,7.65,-2.9499999999999997),W(t,3.7,.2,2.5,K().roofDark,0,8.2,-2.9499999999999997);for(let e=0;e<3;e++)W(t,.55,.8,.1,K().metalDark,-1+e*1,7.6,-1.7999999999999998,{cast:!1});for(let e=0;e<2;e++)for(let n=0;n<4;n++){let r=-3.8+n*2.5,i=1.75+e*3.15;W(t,1.05,1.25,.08,K().frame,r,i,1.0800000000000003,{cast:!1}),W(t,.88,1.08,.1,K().glassWarm,r,i,1.1200000000000003,{cast:!1}),W(t,.06,1.08,.12,K().frame,r,i,1.1500000000000004,{cast:!1})}W(t,3,.22,2.2,q(`#c5c0b3`),0,.46,2.0500000000000003),W(t,1.7,2.45,.12,K().doorWood,0,1.65,1.1100000000000003,{cast:!1}),W(t,3.2,.2,1.2,K().trim,0,3,1.6000000000000003);let r=Gf(`БАНЯ`,{bg:`#8a3f2d`,fg:`#fff2da`,sub:`ПАРНАЯ · САУНА`,border:`#f0d6a8`,width:512,height:170},4,1.35);r.position.set(0,3.75,1.1300000000000003),t.add(r),W(t,4.15,1.42,.12,K().metalDark,0,3.75,1.0300000000000002),G(t,.62,.82,7.4,Uf(`#8d4837`),-5.1-.35,3.9,-3.65,{seg:12}),G(t,.9,.78,.4,K().trim,-5.1-.35,7.7,-3.65,{seg:12}),W(t,3.2,3.2,4.4,Vf(`#8a623d`),6.3,1.6,-2.15),qf(t,3.8,1.1,4.9,Bf(`dark`),6.3,3.2,-2.15);let i=new H({color:0xf2f7f8,transparent:!0,opacity:.4,roughness:1,depthWrite:!1});for(let e=0;e<4;e++)af(t,.7-e*.11,i,-5.1-.35+e*.4,8.2+e*.75,-3.65-e*.2,{cast:!1});return Jf(t,`bath`,{pad:`#4a4a48`}),Yf(t,0,1.35,2.4,2,q(`#c6bfae`)),sf(t,-7,-6.3,.85,e,.05),sf(t,7,-6.1,.8,e+1,.05),sf(t,7.2,1.2,.6,2,.05),uf(t,-5.8,2.1,.3),Qf(t,5.2,6.8,3.4),t}function cp(e=0){let t=new Dr,n=-3.05;for(let e of[-1,1]){let r=tf(5.2,17.700000000000003,7.9,{style:`stalin`,baysX:2,floors:6,seed:51+e*3,front:!1});r.position.set(e*6.45,9.3,n),t.add(r),W(t,5.7,.35,8.4,q(`#cbbd9e`),e*6.45,18.200000000000003,n),W(t,5.9,.55,8.6,K().trim,e*6.45,18.53,n);for(let n=2;n<=5;n++)for(let r of[-1,1]){let i=e*6.45+(r===-1?-1.15:1.15),a=.45+(n-1)*2.95+.3;W(t,1.35,.13,.7,K().trim,i,a,1.2400000000000004),W(t,1.35,.62,.06,K().metalDark,i,a+.34,1.5700000000000003,{cast:!1})}}let r=-2.65,i=tf(7.6,20.650000000000002,8.7,{style:`stalin`,baysX:3,floors:7,seed:59,doorBay:1});i.position.set(0,10.775,r),t.add(i),W(t,8.15,.38,9.25,q(`#cbbd9e`),0,21.1+.05,r),W(t,8.45,.58,9.549999999999999,K().trim,0,21.1+.42,r);let a=tf(4.7,2.55,4.6,{style:`stalin`,baysX:2,floors:1,seed:67,front:!1});a.position.set(0,23.125,-3),t.add(a),W(t,5.2,.3,5.1,K().trim,0,24.500000000000004,-3),Kf(t,Bf(`green`),Lf(4.9,2.3,4.8),0,24.650000000000002,-3),G(t,.12,.2,4.4,K().gold,0,28.950000000000003,-3,{seg:6}),af(t,.32,new H({color:0xe8b23a,metalness:.75,roughness:.25,emissive:9067024,emissiveIntensity:.6}),0,31.150000000000002,-3,{cast:!1}),W(t,6.9,.65,2.7,q(`#d3c7aa`),0,.7,2.6499999999999995),W(t,2.8,.22,.7,q(`#c2b79d`),0,.22,4.25);for(let e=0;e<4;e++){let n=-2.55+e*1.7;G(t,.3,.36,8.1,K().trim,n,5.05,2.9499999999999997,{seg:12}),W(t,.85,.28,.85,K().trim,n,9.1,2.9499999999999997),W(t,.9,.26,.9,K().trim,n,1.07,2.9499999999999997)}W(t,7,.85,2.1,K().trim,0,9.35,2.6499999999999995);let o=qf(t,2.2,1.75,7.2,K().trim,0,9.78,2.6499999999999995);o.rotation.y=Math.PI/2,W(t,1.95,2.85,.14,K().doorWood,0,1.9,1.7499999999999998,{cast:!1}),af(t,.5,K().glassWarm,0,2.7,1.8399999999999999,{cast:!1}),W(t,2.55,.2,.25,K().trim,0,3.37,1.7599999999999998,{cast:!1}),Jf(t,`stalin`,{pad:`#3c4248`}),Yf(t,0,1.55,2.55,2.2,q(`#c9c5b9`));for(let n of[-10.4,-5.2,5.2,10.4])sf(t,n,-6.2,.85,e+ +(n>0),.05),Qf(t,n*.92,7.15,3.4);return uf(t,-8.2,2.25,.25),uf(t,8.2,2.25,-.25),Zf(t,-7.2,2.2,1.6,.75),Zf(t,7.2,2.2,1.6,.75),t}function lp(e=0){let t=new Dr,n=10.4,r=-3.45;W(t,17.2,.35,10.8,K().foundation,0,.175,r);let i=tf(16.8,5.8,n,{style:`podium`,baysX:7,floors:1,seed:41,front:!0});i.position.set(0,3.1999999999999997,r),t.add(i),W(t,17.35,.35,10.950000000000001,K().roofDark,0,6.25,r),W(t,17.5,.5,.28,K().trim,0,6.6,1.81),W(t,17.5,.5,.28,K().trim,0,6.6,r-n/2-.06),W(t,.28,.5,11.1,K().trim,8.46,6.6,r),W(t,.28,.5,11.1,K().trim,-8.46,6.6,r),W(t,6.4,.22,1.55,K().metalDark,0,4,2.3),W(t,6,.1,1.4,K().glass,0,.3+3.57,2.3,{cast:!1});for(let e of[-3,3])W(t,.22,3.55,.22,K().metal,e,2.08,2.83);W(t,2.7,3.3,.2,K().metalDark,0,1.95,1.8,{cast:!1}),W(t,2.3,2.95,.22,K().glass,0,.3+1.62,1.87,{cast:!1}),W(t,.08,2.95,.25,K().frame,0,.3+1.62,1.91,{cast:!1});let a=9.2,o=-4.3,c=tf(12,53.1,a,{style:`glass`,baysX:5,floors:18,seed:43,front:!1});c.position.set(0,32.9,o),t.add(c);for(let e of[-1,1])for(let n of[-1,1])W(t,.42,53.4,.42,K().metalDark,e*5.9,32.9,o+n*(a/2-.1));for(let e=6;e<18;e+=6){let n=6.35+e*2.95;W(t,12.35,.32,9.549999999999999,zf(`glassband`,()=>kd(64,16,(e,t,n)=>{e.fillStyle=`#9fb2c0`,e.fillRect(0,0,t,n),e.fillStyle=`#41566a`,e.fillRect(0,5,t,6)})),0,n,o)}let l=tf(8.6,7.4,6.6,{style:`glass`,baysX:4,floors:3,seed:47,front:!1});l.position.set(0,63.150000000000006,o),t.add(l),W(t,9.3,.42,7.3,K().metalDark,0,67.05000000000001,o);for(let e=-1;e<=1;e++)W(t,.22,1.9+(e===0?1.1:0),.5,K().metal,e*2.2,67.75000000000001+(e===0?.5:0),o);G(t,.08,.22,8.8,K().metal,0,71.65000000000002,o,{seg:8}),G(t,.03,.06,2.8,K().metalDark,0,77.45000000000002,o,{seg:6}),af(t,.22,new H({color:0xff4d4d,emissive:0xff3030,emissiveIntensity:1.8,roughness:.4}),0,78.65000000000002,o,{cast:!1}),W(t,2.4,.55,1.6,K().metal,-6.8,6.1+.55,-6.25),W(t,2,.35,1.2,K().concreteDark,6.6,6.6,-6.45),Jf(t,`metropolis`,{pad:`#353b41`}),Yf(t,0,1.8,2.7,3.6,q(`#bdb9ae`)),W(t,15.4,.08,1.25,q(`#c6c2b7`),0,.05,2.5,{cast:!1});for(let n of[-10.5,10.5])sf(t,n,-8.8,.95,e+ +(n>0),.05),sf(t,n,-4.2,.7,2,.05),sf(t,n,.3,.7,0,.05),Qf(t,n*.95,3,3.5),uf(t,n*.72,1.55,n>0?-.4:.4);return sf(t,-9.8,-11,.8,1,.05),sf(t,9.8,-11,.8,2,.05),Zf(t,-7.3,2.4699999999999998,1.3,.65),Zf(t,7.3,2.4699999999999998,1.3,.65),t}function up(e=0){let t=new Dr,n=-2.95;W(t,12.049999999999999,.3,8.549999999999999,K().foundation,0,.15,n);let r=tf(11.7,4.6,8.2,{style:`podium`,baysX:6,floors:1,seed:73,front:!0});r.position.set(0,2.58,n),t.add(r),W(t,12.2,.32,8.7,K().roofDark,0,5.04,n),W(t,12.319999999999999,.42,.26,K().trim,0,5.26,1.1999999999999995);let i=Gf(`ПРОДУКТЫ`,{bg:`#c53a2f`,fg:`#fff7e8`,sub:`МАГАЗИН У ДОМА`,border:`#ffe2b0`,width:640,height:190},8.4,2.4);i.position.set(0,6.43,.7999999999999995),t.add(i),W(t,8.55,2.48,.16,K().metalDark,0,6.43,.6699999999999995);for(let e of[-3.6,3.6])W(t,.14,2.2,.14,K().metalDark,e,5.53,.2899999999999995,{cast:!1});let a=[K().awning,K().trim];for(let e=0;e<9;e++){let n=new $i(Jd,a[e%2]);n.scale.set(1.22,.13,1.35),n.position.set(-4.9+e*1.225,3.05,1.6999999999999995),n.rotation.x=.32,n.castShadow=!0,t.add(n)}W(t,11.2,.14,.14,K().metalDark,0,2.86,2.2799999999999994,{cast:!1}),W(t,2.9,3,.16,K().metalDark,0,1.62,1.2099999999999995,{cast:!1}),W(t,2.5,2.68,.18,K().glassWarm,0,1.55,1.2699999999999996,{cast:!1}),W(t,.09,2.68,.2,K().frame,0,1.55,1.3099999999999994,{cast:!1}),W(t,3.4,.16,1.1,K().trim,0,3.2,1.7699999999999996);for(let[e,n]of[[-4.2,-4.4],[-2.6,-4.4],[4.2,-3.5]])W(t,1.3,.75,1,K().metal,e,5.58,n),W(t,1.05,.08,.85,K().metalDark,e,5.99,n,{cast:!1});W(t,1.7,.22,1.2,K().glass,1.2,5.32,-4.8),W(t,2.2,.09,1,q(`#c5c1b6`),-5.5,.16,2.5);for(let e of[-6.4,-4.6])W(t,.12,1.5,.12,K().metal,e,.85,2.5);let o=new H({color:0x9aa3aa,metalness:.6,roughness:.4});for(let e=0;e<4;e++)W(t,.55,.5,.85,o,-6.2+e*.14,.55,2.6,{cast:!1});for(let e of[-3.4,3.4,5.2])W(t,.22,.75,.22,K().yellow,e,.38,2.8999999999999995,{cast:!1});return Jf(t,`shop`,{pad:`#373d43`}),Yf(t,0,1.55,2.7,2.8,q(`#c7c3b8`)),sf(t,-7,-6.5,.8,e,.05),sf(t,7.05,-6.5,.82,e+1,.05),sf(t,-6.95,.1,.55,2,.05),Qf(t,-7,7.2,3.4),Qf(t,7,7.2,3.4),uf(t,6.9,1.3,-.4),Xf(t,5.9,1.15,.85),Xf(t,-3.95,1.15,.85),t}function dp(e,t,n,r,i,a=`wheat`){W(e,r,.12,i,K().soil,t,.08,n,{cast:!1});let o=Math.floor(i/.72),c=new H({color:a===`wheat`?0xd9b24c:7314750,roughness:.95});for(let a=0;a<o;a++)W(e,r-.35,.22,.28,c,t,.27,n-i/2+.42+a*.72,{cast:!1})}function fp(e=0){let t=new Dr,n=Hf(),r=-5.6,i=6.6,a=6.8,o=4.6,c=-2.75;W(t,6.949999999999999,.4,7.1499999999999995,K().foundation,r,.2,c),W(t,i,o,a,n,r,2.6999999999999997,c);for(let e of[-1,1])for(let n of[-1,1])W(t,.2,o,.2,K().trim,r+e*(i/2-.03),2.6999999999999997,c+n*(a/2-.03));W(t,2.9,3.15,.12,K().trim,r,1.98,.6699999999999999,{cast:!1}),W(t,2.6,2.9,.14,K().darkWood,r,1.9,.7299999999999999,{cast:!1});for(let e of[Math.PI/4,-Math.PI/4])for(let n of[-1,1])W(t,.14,2.7,.08,K().trim,r+n*.68,1.9,.8299999999999998,{rz:e,cast:!1});W(t,.14,2.9,.1,K().trim,r,1.9,.8499999999999999,{cast:!1}),qf(t,7.5,2.9,7.7,Bf(`dark`),r,5,c),W(t,.55,1.5,.55,K().trim,r,7.55,c),qf(t,.95,.65,.95,Bf(`dark`),r,8.25,c),W(t,1.05,1.15,.1,K().darkWood,r,5.78,-2.75,{cast:!1}),W(t,1.25,.12,.16,K().trim,r,6.38,c,{cast:!1});let l=-10.35,u=-3.2;G(t,1.35,1.45,.5,q(`#a9a59b`),l,.25,u,{seg:16}),G(t,1.25,1.25,9.6,q(`#d6d2c6`),l,5.3,u,{seg:16});for(let e of[3.2,6.2,9.1])G(t,1.29,1.29,.18,K().metalDark,l,e,u,{seg:16,cast:!1});af(t,1.25,K().metal,l,10.1,u,{cast:!1}).scale.y=.62,G(t,.25,.32,.55,K().metalDark,l,11,u,{seg:8});let d=7.6,f=-2.95,p=5.2;W(t,5.5,.35,3.9,K().foundation,d,.175,f),W(t,p,3,3.6,zf(`plaster:white`,()=>kd(64,64,(e,t,n)=>{e.fillStyle=`#eee7d8`,e.fillRect(0,0,t,n);for(let r=0;r<25;r++)e.fillStyle=`rgba(120,110,90,0.04)`,e.fillRect(r*19%t,r*31%n,9,3)})),d,1.85,f),qf(t,6.15,1.65,4.45,Bf(`green`),d,3.35,f),W(t,.5,1.5,.5,Uf(),d-p*.3,4.2,-3.35);let m=new H({color:3691370,roughness:.25,metalness:.3}),h=K().frame;for(let e of[-1.45,1.35])W(t,.98,1.18,.1,h,d+e,1.95,-1.1300000000000001,{cast:!1}),W(t,.82,1,.12,m,d+e,1.95,-1.09,{cast:!1}),W(t,.05,1,.14,h,d+e,1.95,-1.06,{cast:!1});W(t,1,1.95,.12,K().doorWood,d,.35+.99,-1.11,{cast:!1}),W(t,2.1,.16,1,K().porchWood,d,.4,-.6000000000000001),qf(t,2.5,.5,1.4,Bf(`green`),d,2.55,-.7300000000000002);for(let e of[6.699999999999999,8.5])W(t,.12,2.15,.12,K().trim,e,1.35,-.20000000000000018);dp(t,-8.85,4.15,5.3,5.9,`wheat`),dp(t,8.85,4.15,5.3,5.9,`corn`),lf(t,-11.75,1,-6,1,{h:.8,color:`darkWood`}),lf(t,6,1,11.75,1,{h:.8,color:`darkWood`}),lf(t,11.75,1,11.75,7.55,{h:.8,color:`darkWood`}),lf(t,6,1,6,7.55,{h:.8,color:`darkWood`}),lf(t,-11.75,7.55,-11.75,1,{h:.8,color:`darkWood`}),lf(t,-6,1,-6,7.55,{h:.8,color:`darkWood`});let g=new H({color:0xd8b65a,roughness:.95});G(t,.55,.55,1,g,5.6,.65,-.8,{seg:12,rz:Math.PI/2,cast:!1}),G(t,.5,.5,.9,g,5.6,.58,.6,{seg:12,rx:Math.PI/2,cast:!1});let _=Gf(`ФЕРМА`,{bg:`#3f6d43`,fg:`#fff6df`,sub:`ЭКО-ХОЗЯЙСТВО`,border:`#e6d3a4`,width:384,height:150},3.3,1.3);return W(t,3.4,1.4,.12,K().darkWood,5.5,2.45,1.9),_.position.set(5.5,2.45,1.97),t.add(_),W(t,.16,2.7,.16,K().darkWood,3.95,1.35,1.86),W(t,.16,2.7,.16,K().darkWood,7.05,1.35,1.86),sf(t,11,-6.3,.85,e,.05),sf(t,3.6,-6.6,.7,e+1,.05),sf(t,-2,-6.5,.65,2,.05),Jf(t,`farm`,{pad:`#5e5a50`}),Yf(t,1.2,1.45,2.6,1.6,q(`#c6bfa9`)),t}function pp(e=0){let t=new Dr,n=14.6,r=6.5,i=-2.6,a=-2.9,o=q(`#b9b5aa`);W(t,15,.45,8.4,K().foundation,i,.22,a),W(t,n,r,8,o,i,3.7,a);for(let e=0;e<6;e++){let a=-9.55+e*13.9/5;if(W(t,.45,r,.22,Uf(),a,3.7,1.1800000000000002),e<5){let r=i-n/2+(e+.5)*(n/5);W(t,1.85,1.25,.12,K().frame,r,6.95-1.65,1.1500000000000001,{cast:!1});for(let e=-1;e<=1;e++)W(t,.52,1.1,.14,K().glass,r+e*.6,6.95-1.65,1.1900000000000002,{cast:!1})}}W(t,14.9,.45,8.3,K().metalDark,i,6.45,a);for(let e=0;e<3;e++){let r=-7.466666666666667+e*n/3;qf(t,5.116666666666666,1.45,8.7,Bf(`metal`),r,7.17,a)}W(t,4.2,3.9,.16,K().metalDark,-5,2.4,1.2000000000000002,{cast:!1});for(let e=0;e<6;e++)W(t,3.9,.08,.18,K().metal,-5,.85+e*.6,1.2400000000000002,{cast:!1});W(t,5.4,.5,1.7,q(`#a5a196`),-5,.25,1.9500000000000002);let c=Gf(`ЗАВОД`,{bg:`#2d4d68`,fg:`#f6f2e8`,sub:`ПРОИЗВОДСТВО`,border:`#d7b56b`,width:512,height:170},6,1.95);c.position.set(0,8.2,1.35),t.add(c),W(t,6.2,2.05,.2,Uf(),0,8.2,1.2000000000000002);let l=8.9,u=-4.6;W(t,2.6,2.4,2.6,q(`#9f9b91`),l,1.2,u),G(t,1,1.35,12.5,Uf(`#9c4f3a`),l,8.65,u,{seg:14});for(let e=0;e<4;e++){let n=13+e*1.08;G(t,.96-e*.03,.99-e*.03,.55,e%2==0?K().trim:K().red,l,n,u,{seg:14,cast:!1})}G(t,1.25,1.05,.45,K().metalDark,l,17.5,u,{seg:14});let d=new H({color:0xf1f1ee,transparent:!0,opacity:.42,roughness:1,depthWrite:!1});for(let e=0;e<4;e++){let n=af(t,.9+e*.35,d,l+e*.85+Math.sin(e*2)*.4,18.4+e*1.15,-4.8-e*.45,{cast:!1});n.renderOrder=2}for(let[e,n,r,i]of[[7.6,.4,1.35,5],[10.25,1.45,1.15,4.4]])G(t,r,r,i,zf(`tank`,()=>kd(64,64,(e,t,n)=>{e.fillStyle=`#c7ccd0`,e.fillRect(0,0,t,n),e.fillStyle=`rgba(70,80,90,0.18)`,e.fillRect(0,22,t,4)}),{metalness:.45,roughness:.45}),e,.3+i/2,n,{seg:18}),G(t,r+.08,r+.08,.22,K().metalDark,e,.5+i,n,{seg:18}),G(t,.12,.12,2.6,K().metal,e,.55+i+1.3,n-.4,{seg:6});G(t,.22,.22,3.6,K().metal,6.4,3.5,1.1,{seg:8,rz:Math.PI/2}),G(t,.22,.22,2.3,K().metal,4.8,3.5,1.1,{seg:8,rz:Math.PI/2}),W(t,2.2,2.6,2,q(`#c6c2b7`),5.9,1.3,2),W(t,2.5,.2,2.3,K().roofDark,5.9,2.7,2),W(t,1.5,1,.1,K().glass,5.9,1.7,3.02,{cast:!1}),lf(t,-11.7,-7.55,11.7,-7.55,{h:1.15,color:`darkWood`}),lf(t,-11.7,-7.55,-11.7,7.55,{h:1.15,color:`darkWood`}),lf(t,11.7,-7.55,11.7,1,{h:1.15,color:`darkWood`});for(let e of[-12.8+2.2,5.3])W(t,.22,1.15,.22,K().yellow,e,.58,7.2,{cast:!1});return W(t,2.5,.16,.16,K().red,4.1,1.05,7.2,{cast:!1}),Jf(t,`factory`,{pad:`#41474d`}),Yf(t,-2.5,1.35,2.7,2.6,q(`#aca89e`)),sf(t,11,-6.6,.65,e,.05),sf(t,-11,-6.6,.6,e+1,.05),t}function mp(){let e=new Dr;W(e,6.9,.14,4.4,q(`#c6c2b7`),0,.07,-1.25,{cast:!1}),W(e,7.2,.11,.26,K().yellow,0,.055,.98,{cast:!1});for(let t of[-2.85,2.85])for(let n of[-2.9,-.7])W(e,.14,2.7,.14,K().metalDark,t,1.35,n);W(e,6.5,.17,2.75,K().metalDark,0,2.76,-1.8),W(e,6.56,.26,.16,K().yellow,0,2.72,-.42),W(e,6.2,.1,2.5,K().glass,0,2.67,-1.8,{cast:!1});let t=new H({color:0xaed9e6,transparent:!0,opacity:.34,roughness:.12,metalness:.25,depthWrite:!1});W(e,5.6,2.25,.08,t,0,1.45,-2.92,{cast:!1}),W(e,5.75,.12,.14,K().metalDark,0,2.56,-2.92,{cast:!1}),W(e,5.75,.12,.14,K().metalDark,0,.38,-2.92,{cast:!1});for(let n of[-1,1])W(e,.08,2.25,2.1,t,n*2.85,1.45,-1.8,{cast:!1}),W(e,.12,.12,2.2,K().metalDark,n*2.85,2.56,-1.8,{cast:!1});let n=Gf(`ГОРОД`,{bg:`#2f6f8f`,fg:`#ffffff`,sub:`ЖИВИ УДОБНО`,border:`#ffd27a`,width:256,height:384},1.25,1.9);n.position.set(-1.45,1.45,-2.86),e.add(n),uf(e,1.35,-2.2,0),G(e,.07,.08,3.2,K().metalDark,3.35,1.6,-.25,{seg:8});let r=Gf(`А`,{bg:`#f2b632`,fg:`#1d2126`,sub:`АВТОБУС`,border:`#1d2126`,width:256,height:256},1.15,1.15);r.position.set(3.35,2.75,-.19),e.add(r);let i=r.clone();return i.rotation.y=Math.PI,i.position.z=-.31,e.add(i),W(e,.75,1,.07,K().trim,2.35,1.65,-2.55),W(e,.62,.82,.08,K().frame,2.35,1.65,-2.52,{cast:!1}),G(e,.24,.2,.75,K().metalDark,-2.55,.5,.3,{seg:10}),sf(e,3.1,.25,.56,1,.05),W(e,7.4,.07,2.9,zf(`lot:#343a40`,()=>kd(128,128,(e,t,n)=>{e.fillStyle=`#343a40`,e.fillRect(0,0,t,n)}),{roughness:.95}),0,.035,2.5,{cast:!1}),W(e,2.3,.04,.22,K().yellow,0,.09,1.45,{cast:!1}),e}function hp(e,t,n,r,i=1.2){let a=new H({color:0xc32828,roughness:.55});W(e,i,i*.32,.12,a,t,n,r,{cast:!1}),W(e,i*.32,i,.12,a,t,n,r,{cast:!1})}function gp(e=0){let t=new Dr,n=20.4,r=7.8,i=-4.35;W(t,20.849999999999998,.52,8.25,K().foundation,0,.26,i);let a=tf(n,9.149999999999999,r,{style:`school`,baysX:8,floors:3,seed:121+e*5,front:!0,doorBay:3});a.position.set(0,4.994999999999999,i),t.add(a),W(t,21.049999999999997,.34,8.45,q(`#c7bdac`),0,9.709999999999999,i),np(t,n,r,9.849999999999998,i,e),W(t,6.2,.42,.5,K().trim,0,10.12,-.5499999999999997),qf(t,6.8,1.1,.65,Bf(`red`),0,10.269999999999998,-.5499999999999997);let o=Gf(`ШКОЛА № 12`,{bg:`#234b7a`,fg:`#fff8e8`,border:`#ffd35a`,sub:`СРЕДНЯЯ ОБЩЕОБРАЗОВАТЕЛЬНАЯ`,width:640,height:190},8.2,2.35);o.position.set(0,11.319999999999999,-.8999999999999997),t.add(o),W(t,8.35,2.5,2.2,q(`#b9b2a2`),0,10.12,-1.9499999999999997);let c=-.5/8*n;W(t,4.4,.22,2.4,q(`#b9b4a7`),c,.42,.5500000000000003),W(t,3,.16,.7,q(`#aaa598`),c,.18,1.8000000000000003),W(t,3.8,.18,1.6,K().trim,c,3.27,.30000000000000027);for(let e of[-1.75,1.75])W(t,.2,2.82,.2,K().trim,c+e,.42+1.42,.9300000000000002);W(t,2.3,2.4,.14,K().doorWood,c,.42+1.2,-.38999999999999974,{cast:!1}),W(t,5.4,6.6,8.6,Uf(`#a35b45`),-13.3,3.3,-1.8),W(t,5.9,.38,9.1,q(`#bfb6a5`),-13.3,6.75,-1.8),qf(t,6.3,1.65,9.4,Bf(`brown`),-13.3,6.95,-1.8);for(let e=0;e<3;e++)W(t,.12,2.2,2.2,K().glass,-10.55,3.8,-3.6+e*2.7,{cast:!1});G(t,.055,.08,8.8,K().metal,-10.6,4.4,1.9,{seg:7}),W(t,.06,.85,1.75,new H({color:0xf2f2f0,roughness:.8,side:2}),-10.6,8.1,2.72,{cast:!1}),W(t,.07,.85,.64,K().blue,-10.6,8.1,2.16,{cast:!1}),W(t,.075,.85,.42,K().red,-10.6,8.1,1.84,{cast:!1}),W(t,13,.07,2.9,q(`#b65a48`),5.8,.08,-10.3,{cast:!1});let l=new H({color:0xf6f2e6,roughness:.8});W(t,13,.02,.1,l,5.8,.13,-10.3,{cast:!1}),W(t,.1,.02,2.7,l,5.8,.13,-10.3,{cast:!1});for(let e of[-1,12.6])W(t,.12,1.7,.12,K().trim,e,.9,-10.3,{cast:!1});W(t,5,.12,.12,K().trim,5.8,1.75,-10.3,{cast:!1}),Jf(t,`school`,{pad:`#3c4146`}),Yf(t,c,.35,2.2,2.8,q(`#bdb8ab`)),lf(t,11.9,-10.8,11.9,1,{h:1.05,color:`darkWood`}),lf(t,11.9,1,11.9,7.4,{h:1.05,color:`darkWood`});for(let n of[-11,9.4])sf(t,n,-9.4,.78,e+ +(n>0),.05);return sf(t,11,1,.62,2,.05),Qf(t,-9.6,1.3,3.3),Qf(t,9.6,1.3,3.3),uf(t,-7.4,1.2,.35),uf(t,7.4,1.2,-.35),t}function _p(e=0){let t=new Dr,n=9.6,r=5.9,i=-4.55;W(t,10,.45,6.300000000000001,K().foundation,0,.225,i);let a=tf(n,5.9,r,{style:`kindergarten`,baysX:4,floors:2,seed:141+e*4,front:!0,doorBay:1});a.position.set(0,3.35,i),t.add(a),W(t,10.15,.3,6.45,q(`#e4d7bd`),0,6.44,i),W(t,10.32,.3,.34,K().red,0,6.750000000000001,-1.5799999999999996),W(t,10.32,.3,.34,K().blue,0,6.750000000000001,i-r/2-.02),G(t,1.15,1.3,2.2,zf(`plaster:pink`,()=>kd(64,64,(e,t,n)=>{e.fillStyle=`#e8b7a6`,e.fillRect(0,0,t,n)})),n/2-1,7.3500000000000005,-5.85,{seg:12});let o=new H({color:0xd8624a,roughness:.75}),c=new $i(new Ea(1.5,1.9,12),o);c.position.set(n/2-1,9.350000000000001,-5.85),c.castShadow=!0,t.add(c);let l=-.125*n;W(t,2.9,.2,1.7,K().porchWood,l,.4,-.7499999999999997),W(t,2.2,.14,.55,K().porchWood,l,.18,.15000000000000036),W(t,1.5,2.1,.12,K().doorWood,l,.4+1.05,-1.5399999999999996,{cast:!1});for(let e of[-1.25,1.25])W(t,.16,2.45,.16,K().trim,l+e,1.62,-.44999999999999973);qf(t,3.3,.7,2,Bf(`red`),l,2.82,-.9499999999999996);let u=Gf(`ДЕТСКИЙ САД`,{bg:`#f4e5b8`,fg:`#8a3b2c`,border:`#d6943c`,sub:`СОЛНЫШКО`,width:512,height:180},4.6,1.6);u.position.set(l,.4+3.55,-1.3599999999999997),t.add(u),W(t,1.5,.18,1.3,zf(`sand`,()=>kd(64,64,(e,t,n)=>{e.fillStyle=`#dcc27d`,e.fillRect(0,0,t,n)})),6.5,.2,-1.4,{cast:!1}),W(t,1.78,.24,.16,K().porchWood,6.5,.34,-.72),W(t,1.78,.24,.16,K().porchWood,6.5,.34,-2.08);for(let e of[-7,-6.1])W(t,.13,2,.13,K().metalDark,e,1.15,-2.1,{cast:!1});W(t,1.2,.13,.13,K().metalDark,-6.55,2.12,-2.1,{cast:!1});for(let e of[-6.9,-6.2])G(t,.025,.025,1.5,K().metalDark,e,1.2,-2.1,{seg:5,cast:!1}),W(t,.38,.08,.24,K().red,e,.55,-2.1,{cast:!1});W(t,.16,2.2,4.4,zf(`plaster:cream`,()=>kd(32,32,(e,t,n)=>{e.fillStyle=`#efe4c8`,e.fillRect(0,0,t,n)})),-5.9,1.35,-1),qf(t,2.3,.55,4.8,Bf(`green`),-5.9,2.5,-1);for(let e of[-2.9,-.9,1.1])W(t,.13,2.2,.13,K().trim,-4.8-2.15,1.2,e);return Jf(t,`kindergarten`,{pad:`#43484d`}),Yf(t,l,.35,2,2.5,q(`#c0bbae`)),lf(t,7.6,-7.6,7.6,.8,{h:.9,color:`white`}),lf(t,-7.6,-7.6,-7.6,.8,{h:.9,color:`white`}),lf(t,-7.6,7.3,7.6,7.3,{h:.9,color:`white`}),sf(t,-6.4,-6.1,.72,e,.05),sf(t,6.6,-6.2,.7,e+1,.05),Xf(t,2.6,.7,.9),Xf(t,-2.8,.7,.9),uf(t,3.5,.85,-.2),t}function vp(e=0){let t=new Dr,n=11.2,r=-4.35;W(t,11.6,.45,7.4,K().foundation,0,.225,r);let i=tf(n,9.149999999999999,7,{style:`hospital`,baysX:4,floors:3,seed:171+e*5,front:!0,doorBay:1});i.position.set(0,4.994999999999999,r),t.add(i),W(t,11.75,.3,7.55,q(`#c7d0cb`),0,9.719999999999999,r),np(t,n,7,9.87,r,e);let a=Gf(`ПОЛИКЛИНИКА`,{bg:`#f4f6f4`,fg:`#b72f2f`,border:`#b72f2f`,sub:`ФИЛИАЛ № 4`,width:640,height:190},7.4,2.15);a.position.set(0,11.019999999999998,-.7099999999999996),t.add(a),W(t,7.7,2.35,2.5,q(`#d8dfdb`),0,10.12,-2.0999999999999996),hp(t,-2.25,11.019999999999998,-.6599999999999997,1),W(t,4.2,.2,2,q(`#d4dbd7`),0,3.15,.10000000000000031);for(let e of[-1.9,1.9])W(t,.17,3,.17,K().trim,e,1.55,.8700000000000003);return W(t,1.8,2.15,.12,K().glass,0,1.45,-.7899999999999996,{cast:!1}),W(t,2.1,2.32,.1,K().frame,0,1.45,-.8399999999999996,{cast:!1}),W(t,2.5,.2,2.3,q(`#b8bfbb`),2.45,.34,.15000000000000036,{rx:.08}),Jf(t,`polyclinic`,{pad:`#3d4348`}),Yf(t,0,.35,2.3,2.5,q(`#c2c7c3`)),sf(t,-6.8,-6.2,.72,e,.05),sf(t,6.9,-6.3,.68,e+1,.05),Qf(t,-6.7,1.2,3.1),Qf(t,6.7,1.2,3.1),uf(t,4.6,1.05,-.35),t}function yp(e=0){let t=new Dr,n=-4.95;W(t,25.45,.52,8.45,K().foundation,0,.26,n);let r=tf(25,12.4,8,{style:`hospital`,baysX:8,floors:4,seed:191+e*6,front:!0,doorBay:4});r.position.set(0,6.65,n),t.add(r),W(t,25.65,.34,8.65,q(`#c5cec9`),0,13,n),np(t,25,8,13.17,n,e),G(t,2.4,2.4,.18,q(`#4a5450`),-6,13.6,-6.15,{seg:20});let i=new H({color:0xf4f4ee,roughness:.8});W(t,1.2,.03,.25,i,-6,12.85+.86,-6.15,{cast:!1}),W(t,.25,.03,1.5,i,-6.55,12.85+.86,-6.15,{cast:!1}),W(t,.25,.03,1.5,i,-5.45,12.85+.86,-6.15,{cast:!1}),W(t,8,.24,2.5,q(`#d2dad6`),0,3.55,-.20000000000000018),W(t,7.2,.1,2.1,K().glass,0,3.72,-.20000000000000018,{cast:!1});for(let e of[-3.5,3.5])W(t,.2,3.45,.2,K().trim,e,1.85,.7699999999999998);W(t,3.4,2.55,.12,K().glass,0,1.62,-.8900000000000001,{cast:!1}),W(t,3.8,2.78,.11,K().frame,0,1.62,-.9400000000000002,{cast:!1});let a=Gf(`БОЛЬНИЦА`,{bg:`#f7faf7`,fg:`#b92c2c`,border:`#b92c2c`,sub:`ПРИЁМНОЕ ОТДЕЛЕНИЕ 24 Ч`,width:700,height:190},10.4,2.7);a.position.set(0,14.45,-.7500000000000002),t.add(a),W(t,10.7,2.9,1.6,q(`#d6dfdb`),0,14,-1.6500000000000001),hp(t,-3.9,14.45,-.7100000000000002,1.5),W(t,4.8,3.8,6.4,q(`#e0e7e3`),-13.4,2.3,-1.4),W(t,5.2,.3,6.8,q(`#c3ccc7`),-13.4,4.32,-1.4),W(t,2.4,2.1,.14,K().doorWood,-13.4,1.65,1.82,{cast:!1}),W(t,3.5,.16,1.9,q(`#c7cec9`),-13.4,3.05,2.1);let o=new Dr;W(o,4.6,2.1,1.95,K().white,0,1.45,0),W(o,1.3,1.45,1.9,K().white,2.35,1.15,0),W(o,1.15,.85,.06,K().glass,2.55,1.5,.98,{cast:!1}),W(o,1.15,.85,.06,K().glass,2.55,1.5,-.98,{cast:!1}),W(o,3,.24,2,K().red,-.3,1.05,0,{cast:!1}),W(o,.8,.18,.55,K().blue,.8,2.58,0);for(let e of[-1.35,1.35])for(let t of[-.95,.95])G(o,.36,.36,.25,K().metalDark,e,.38,t,{seg:10,rx:Math.PI/2,cast:!1});return o.position.set(-7.8,.02,1.45),o.rotation.y=Math.PI/2,t.add(o),Jf(t,`hospital`,{pad:`#3b4146`}),Yf(t,0,.35,2.35,3.4,q(`#c1c7c3`)),sf(t,-14,-7,.8,e,.05),sf(t,14.2,-7.2,.78,e+1,.05),sf(t,14.4,.2,.55,2,.05),Qf(t,-12,1.35,3.3),Qf(t,12,1.35,3.3),uf(t,6.8,1.25,-.35),uf(t,-5.2,1.25,.35),t}function bp(e=0){let t=new Dr,n=-4.65,r=Uf(`#a35941`);W(t,17,.45,7.6000000000000005,K().foundation,0,.225,n);let i=tf(16.6,6.4,7.2,{style:`podium`,baysX:6,floors:2,seed:211+e*5,front:!0,doorBay:3});i.position.set(0,3.62,n),t.add(i),W(t,17.200000000000003,.35,7.8,q(`#c3b8a0`),0,6.98,n),W(t,17.400000000000002,.28,.38,K().trim,0,6.82+.44,-1.0300000000000002);let a=-6.4,o=-2.9;W(t,3,8.6,3,r,a,4.72,o),W(t,3.35,.32,3.35,K().trim,a,9.18,o),qf(t,3.8,1.8,3.8,Bf(`green`),a,9.34,o),G(t,.05,.08,2.2,K().gold,a,11.62,o,{seg:6});let c=new Vi({map:kd(128,128,(e,t,n)=>{e.fillStyle=`#f7eed7`,e.beginPath(),e.arc(t/2,n/2,56,0,7),e.fill(),e.strokeStyle=`#3d2b1f`,e.lineWidth=7,e.stroke(),e.fillStyle=`#3d2b1f`;for(let t=0;t<12;t++){let n=t*Math.PI/6;e.fillRect(64+Math.cos(n)*44-3,64+Math.sin(n)*44-3,6,6)}e.lineWidth=6,e.beginPath(),e.moveTo(64,64),e.lineTo(64,26),e.stroke(),e.beginPath(),e.moveTo(64,64),e.lineTo(92,74),e.stroke()})});for(let[e,n,r]of[[0,1.53,0],[0,-1.53,Math.PI],[1.53,0,Math.PI/2],[-1.53,0,-Math.PI/2]]){let i=new $i(new wa(.82,24),c);i.position.set(a+e,7.92,o+n),i.rotation.y=r,t.add(i)}W(t,3.2,2.65,.14,K().doorWood,0,1.72,-.9800000000000002,{cast:!1}),W(t,3.6,.2,1.8,K().trim,0,3.25,-.3300000000000003),W(t,2.6,.12,.4,q(`#bab2a0`),0,.18,.5999999999999996);for(let e=0;e<5;e++){if(e===2)continue;let n=-6.2+e*3.05;e%2==0?K().awning:K().trim,W(t,2.4,1,.16,K().porchWood,n,.52,1.2499999999999996);for(let e=0;e<3;e++)W(t,.85,.1,1.6,e%2?K().trim:K().awning,n-.82+e*.82,2.55,1.1999999999999997,{rx:.22});for(let e of[-1.05,1.05])W(t,.1,2.15,.1,K().metalDark,n+e,1.32,1.8499999999999996);for(let e=0;e<4;e++)W(t,.38,.3,.38,e%2?K().green:K().red,n-.75+e*.5,1.16,1.2299999999999995,{cast:!1})}let l=Gf(`РЫНОК`,{bg:`#7b2e25`,fg:`#fff3d6`,border:`#e8b85d`,sub:`КОЛХОЗНЫЙ · ФЕРМЕРСКИЙ`,width:640,height:180},8,2.25);return l.position.set(1,8.57,-.8100000000000003),t.add(l),W(t,8.3,2.4,1.9,Uf(`#8f4a36`),1,6.82+1.15,-1.9000000000000004),Jf(t,`market`,{pad:`#3e4449`}),Yf(t,0,.35,2.4,2.7,q(`#c0bbae`)),sf(t,-9.2,-7,.7,e,.05),sf(t,9.4,-7,.72,e+1,.05),Qf(t,-9,1.2,3.2),Qf(t,9,1.2,3.2),t}function xp(e=0){let t=new Dr,n=-6.75;W(t,24.5,.55,8.7,K().foundation,0,.275,n);let r=tf(24,10.649999999999999,8.2,{style:`station`,baysX:9,floors:3,seed:231+e*6,front:!0,doorBay:4});r.position.set(0,5.805,n),t.add(r),W(t,24.75,.4,8.95,q(`#d8c7a7`),0,11.309999999999999,n),W(t,25,.38,.48,K().trim,0,11.68,-2.6200000000000006);let i=-2.05;W(t,5.6,16.2,3.3,zf(`stationTower`,()=>kd(64,64,(e,t,n)=>{e.fillStyle=`#d8b77d`,e.fillRect(0,0,t,n)}),{roughness:.85}),0,8.58,i),W(t,6.1,.36,3.8,K().trim,0,16.86,i),W(t,5.859999999999999,.34,3.5599999999999996,q(`#d6c39f`),0,11.729999999999999,i);for(let e=0;e<4;e++)for(let n of[-1.5,1.5])W(t,1,1.7,.12,K().glass,n,3.4+e*3.35,-.35999999999999993,{cast:!1});let a=new Vi({map:kd(192,192,(e,t,n)=>{e.fillStyle=`#fbf2d9`,e.beginPath(),e.arc(t/2,n/2,86,0,7),e.fill(),e.strokeStyle=`#4a3626`,e.lineWidth=10,e.stroke(),e.fillStyle=`#4a3626`,e.font=`bold 26px Arial`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t=1;t<=12;t++){let n=(t-3)*Math.PI/6;e.fillText(String(t),96+Math.cos(n)*64,96+Math.sin(n)*64)}e.lineWidth=8,e.beginPath(),e.moveTo(96,96),e.lineTo(96,34),e.stroke(),e.beginPath(),e.moveTo(96,96),e.lineTo(146,112),e.stroke()})});for(let[e,n]of[[1.71,0],[-1.71,Math.PI]]){let r=new $i(new wa(1.65,28),a);r.position.set(0,12.4,i+e),r.rotation.y=n,t.add(r)}Kf(t,Bf(`green`),Lf(6.3,4.3,4),0,17.04,i),G(t,.07,.14,3.8,K().gold,0,22.88,i,{seg:6}),af(t,.36,new H({color:0xe8c246,metalness:.7,roughness:.25,emissive:8016656,emissiveIntensity:.5}),0,25.08,i,{cast:!1}),W(t,8.6,.42,3,q(`#d3c3a2`),0,.28,-1.3000000000000005),W(t,4.2,.2,1,q(`#c5b492`),0,.18,.49999999999999956);for(let e of[-3.4,-1.8,1.8,3.4])G(t,.28,.34,6.7,K().trim,e,3.83,-.8000000000000005,{seg:12}),W(t,.82,.22,.82,K().trim,e,.58,-.8000000000000005),W(t,.82,.24,.82,K().trim,e,7.23,-.8000000000000005);W(t,8.4,.5,2.6,K().trim,0,7.6,-1.3000000000000005),qf(t,8.9,1.75,2.8,Bf(`green`),0,7.85,-1.3000000000000005,Math.PI/2),W(t,2.9,3.4,.16,K().doorWood,0,2.2,-2.5800000000000005,{cast:!1}),W(t,2.3,2.6,.18,K().glassWarm,-2.6,2.13,-2.5700000000000003,{cast:!1}),W(t,2.3,2.6,.18,K().glassWarm,2.6,2.13,-2.5700000000000003,{cast:!1});let o=Gf(`ВОКЗАЛ`,{bg:`#e9d6a8`,fg:`#3d2a1c`,border:`#8c6a3d`,sub:`ЖЕЛЕЗНОДОРОЖНЫЙ УЗЕЛ`,width:640,height:190},7.8,2.35);o.position.set(0,.48+7.15,.04999999999999938),t.add(o),W(t,24.5,.32,1.45,q(`#b8b3a7`),0,.16,-11.25),W(t,24.5,.12,.25,K().yellow,0,.37,-10.72,{cast:!1}),W(t,22,.22,2.2,K().metalDark,0,4.35,-11.15);for(let e of[-9.5,-4.75,0,4.75,9.5])W(t,.18,4.1,.18,K().metal,e,2.2,-11.15);for(let e of[-7.2,-2.4,2.4,7.2])uf(t,e,-11.1,Math.PI);W(t,5.2,4.4,2.8,zf(`stationWing`,()=>kd(64,64,(e,t,n)=>{e.fillStyle=`#c9a468`,e.fillRect(0,0,t,n)}),{roughness:.88}),14.5,2.6,-10.1),W(t,5.6,.28,3.2,Bf(`green`),14.5,4.94,-10.1),Jf(t,`station`,{pad:`#383e44`}),Yf(t,0,.35,1.6,3.2,q(`#bcb7aa`));for(let n of[-14,14])sf(t,n,-8.4,.85,e+ +(n>0),.05),sf(t,n,-4.8,.65,2,.05),Qf(t,n*.92,-1.2,3.8);return uf(t,-12.2,-1.6,.4),uf(t,12.2,-1.6,-.4),Zf(t,-12.4,-3,1.8,.8),Zf(t,12.4,-3,1.8,.8),t}function Sp(e=0){let t=new Dr,n=-4.6;W(t,15.5,.55,6.9,K().foundation,0,.275,n),W(t,15,8.2,6.4,Uf(`#9b503d`),0,4.55,n),W(t,15.55,.36,6.95,q(`#bfb7a5`),0,8.829999999999998,n);let r=3.8;for(let e=0;e<3;e++){let n=-4.7+e*4.7;W(t,r,5.4,.2,K().metalDark,n,3.1,-7.85,{cast:!1}),W(t,3.3,4.6,.24,K().doorWood,n,2.75,-7.87,{cast:!1});for(let e=0;e<4;e++)W(t,.14,4.4,.12,K().metal,n-r/2+.25+3.3/3*e,2.75,-7.99,{cast:!1});W(t,4.2,.35,.34,K().trim,n,5.95,-7.91)}qf(t,15.8,2.5,7.2,Bf(`metal`),0,8.989999999999998,n);for(let e of[-5.2,-1.7,1.7,5.2])W(t,2.3,2.8,.12,K().frame,e,5.8,-1.3599999999999994,{cast:!1}),W(t,1.95,2.45,.14,K().glass,e,5.8,-1.3199999999999994,{cast:!1});G(t,.55,.8,12.4,Uf(`#8c4536`),-8,6.2,-5.8,{seg:12}),G(t,.72,.58,.42,K().metalDark,-8,12.6,-5.8,{seg:12}),W(t,5.2,4.8,5.2,q(`#bdb6a7`),9.8,2.45,-4.9),W(t,5.5,.3,5.5,K().roofDark,9.8,4.98,-4.9),W(t,2.6,2.9,.14,K().metalDark,9.8,1.75,-2.27,{cast:!1}),W(t,2.9,.14,1.3,K().metal,9.8,3.4,-1.7);let i=-9.7,a=-1.4;G(t,3.1,3.2,.35,q(`#8d8a82`),i,.18,a,{seg:24}),G(t,2.55,2.55,.12,K().metalDark,i,.4,a,{seg:24,cast:!1}),W(t,5.3,.2,.72,K().metal,i,.5,a),W(t,.22,.1,.55,K().yellow,i,.62,a,{cast:!1});for(let[e,n]of[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]])G(t,.09,.12,5,K().metalDark,7.2+e,2.5,-8.5+n,{seg:6});G(t,1.5,1.5,2,K().metal,7.2,5.8,-8.5,{seg:16}),of(t,1.68,1.1,K().metalDark,7.2,7.35,-8.5,{seg:16});let o=Gf(`ЛОКОМОТИВНОЕ ДЕПО`,{bg:`#23384d`,fg:`#fff2d0`,border:`#e0b257`,sub:`ТЯГОВЫЙ ЦЕХ · ПУТЕВОЕ ХОЗЯЙСТВО`,width:760,height:190},8.8,2.25);o.position.set(0,10.229999999999999,-1.0799999999999994),t.add(o),W(t,9.1,2.4,.24,K().metalDark,0,10.229999999999999,-1.2399999999999995);for(let e of[-4.2,4.2])W(t,.16,1.6,.16,K().metalDark,e,9.2,-1.2399999999999995,{cast:!1});return Jf(t,`depot`,{pad:`#41464b`}),Yf(t,0,.35,2.2,2.6,q(`#c0bbae`)),sf(t,-10.8,.8,.7,e,.05),sf(t,10.7,.8,.72,e+1,.05),Qf(t,-6.4,1,3.2),Qf(t,6.4,1,3.2),uf(t,5.2,-1,-.3),t}function Cp(e,t=0){let n;switch(e){case`cottage`:n=$f(t);break;case`townhouse`:n=ep();break;case`three`:n=tp(t);break;case`panel`:n=rp(t);break;case`dorm`:n=ip(t);break;case`stalin`:n=cp(t);break;case`brezhnevka`:n=ap(t);break;case`metropolis`:n=lp(t);break;case`shop`:n=up(t);break;case`kiosk`:n=op(t);break;case`farm`:n=fp(t);break;case`bath`:n=sp(t);break;case`factory`:n=pp(t);break;case`busstop`:n=mp();break;case`school`:n=gp(t);break;case`kindergarten`:n=_p(t);break;case`hospital`:n=yp(t);break;case`polyclinic`:n=vp(t);break;case`market`:n=bp(t);break;case`station`:n=xp(t);break;case`depot`:n=Sp(t);break;default:n=new Dr}return n.traverse(e=>{e.isMesh&&(e.castShadow=e.castShadow!==!1,e.receiveShadow=!0)}),n.userData.type=e,n}function wp(e){let t=0,n=String(e??`x`);for(let e=0;e<n.length;e++)t=t*31+n.charCodeAt(e)|0;return Math.abs(t)%3}var Tp=new z;function Ep(e,t,n,r,i,a){let o=2*Math.PI*i/4,c=Math.max(a-2*i,0),l=Math.PI/4;Tp.copy(t),Tp[r]=0,Tp.normalize();let u=.5*o/(o+c),d=1-Tp.angleTo(e)/l;return Math.sign(Tp[n])===1?d*u:c/(o+c)+u+u*(1-d)}var Dp=class e extends Ca{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new z,l=new z,u=new z(e,t,n).divideScalar(2).subScalar(i),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,h=new z,g=.5/a;for(let r=0,a=0;r<d.length;r+=3,a+=2)switch(c.fromArray(d,r),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[r+0]=u.x*Math.sign(c.x)+l.x*i,d[r+1]=u.y*Math.sign(c.y)+l.y*i,d[r+2]=u.z*Math.sign(c.z)+l.z*i,f[r+0]=l.x,f[r+1]=l.y,f[r+2]=l.z,Math.floor(r/m)){case 0:h.set(1,0,0),p[a+0]=Ep(h,l,`z`,`y`,i,n),p[a+1]=1-Ep(h,l,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),p[a+0]=1-Ep(h,l,`z`,`y`,i,n),p[a+1]=1-Ep(h,l,`y`,`z`,i,t);break;case 2:h.set(0,1,0),p[a+0]=1-Ep(h,l,`x`,`z`,i,e),p[a+1]=Ep(h,l,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),p[a+0]=1-Ep(h,l,`x`,`z`,i,e),p[a+1]=1-Ep(h,l,`z`,`x`,i,n);break;case 4:h.set(0,0,1),p[a+0]=1-Ep(h,l,`x`,`y`,i,e),p[a+1]=1-Ep(h,l,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),p[a+0]=Ep(h,l,`x`,`y`,i,e),p[a+1]=1-Ep(h,l,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Op=new Map;function kp(e,t){return Op.has(e)||Op.set(e,t()),Op.get(e)}function Ap(e){return kp(`car:${e}`,()=>new H({color:e,roughness:.38,metalness:.16}))}function jp(){return kp(`glass`,()=>new H({color:3229007,roughness:.1,metalness:.08,emissive:1386032,emissiveIntensity:.55}))}function Mp(){return kp(`dark`,()=>new H({color:1514014,roughness:.82,metalness:.2}))}function Np(){return kp(`chrome`,()=>new H({color:0xcdd5dc,roughness:.3,metalness:.55}))}function Pp(){return kp(`rim`,()=>new H({color:0xc8ccd1,roughness:.45,metalness:.15}))}function Fp(){return kp(`tire`,()=>new H({color:1118999,roughness:.96,metalness:.02}))}function Ip(){return kp(`head`,()=>new H({color:0xfff6df,roughness:.18,metalness:.1,emissive:0xffd88a,emissiveIntensity:1.25}))}function Lp(){return kp(`tail`,()=>new H({color:9312018,roughness:.25,metalness:.15,emissive:0xff2a1c,emissiveIntensity:1.15}))}function Rp(){return kp(`plate`,()=>new H({color:0xf1f2ec,roughness:.62,metalness:.05}))}function zp(){return kp(`taxi`,()=>new H({color:3812357,roughness:.4,metalness:.1,emissive:0xffc21a,emissiveIntensity:1.2}))}var Bp=new Map,Vp=new $n,Hp=new kn,Up=new lr,Wp=new z,Gp=new z(1,1,1);function Kp(e){return e.index?e.toNonIndexed():e}function J(e,t,n,r=.05,i=1){let a=Math.max(.004,Math.min(r,Math.min(e,t,n)*.44)),o=`rb:${e.toFixed(3)}:${t.toFixed(3)}:${n.toFixed(3)}:${a.toFixed(3)}:${i}`;return Bp.has(o)||Bp.set(o,new Dp(e,t,n,i,a)),Bp.get(o).clone()}function Y(e,t,n,r,i,a=0,o=0,c=0){Up.set(a,o,c),Hp.setFromEuler(Up),Wp.set(n,r,i),Vp.compose(Wp,Hp,Gp),t.applyMatrix4(Vp),e.push(Kp(t))}function qp(e){if(!e.length)return null;let t=Dd(e,!1);return t.computeBoundingSphere(),t}function Jp(e,t,n,r,i){let a=new io;a.moveTo(-e/2,0),a.lineTo(e/2,0),a.lineTo(e/2-r,t),a.lineTo(-e/2+i,t),a.closePath();let o=new Uo(a,{depth:n,steps:1,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2});o.translate(0,0,-n/2);let c=o.attributes.position;for(let e=0;e<c.count;e++){let n=Math.max(0,Math.min(1,c.getY(e)/t));c.setZ(e,c.getZ(e)*(1-.12*n))}return c.needsUpdate=!0,o.computeVertexNormals(),o}var Yp={sedan:{wheelR:.33,clear:.22,belt:.52,cabLen:.46,cabX:-.05,frontSlope:.28,rearSlope:.34,axleF:.315,axleR:-.315},hatch:{wheelR:.32,clear:.21,belt:.54,cabLen:.56,cabX:-.1,frontSlope:.3,rearSlope:.12,axleF:.31,axleR:-.31},wagon:{wheelR:.33,clear:.22,belt:.52,cabLen:.62,cabX:-.13,frontSlope:.28,rearSlope:.07,axleF:.31,axleR:-.32,roofRails:!0},crossover:{wheelR:.35,clear:.3,belt:.55,cabLen:.56,cabX:-.08,frontSlope:.3,rearSlope:.16,axleF:.31,axleR:-.31,roofRails:!0,cladding:!0},suv:{wheelR:.38,clear:.34,belt:.55,cabLen:.6,cabX:-.1,frontSlope:.26,rearSlope:.1,axleF:.31,axleR:-.31,roofRails:!0,cladding:!0},pickup:{wheelR:.38,clear:.34,belt:.54,cabLen:.32,cabX:.18,frontSlope:.34,rearSlope:.07,axleF:.33,axleR:-.3,bed:!0,roofRails:!1,cladding:!0},van:{wheelR:.35,clear:.26,belt:.42,box:!0,axleF:.33,axleR:-.3},coupe:{wheelR:.33,clear:.2,belt:.5,cabLen:.42,cabX:-.07,frontSlope:.34,rearSlope:.42,axleF:.315,axleR:-.315},classic:{wheelR:.31,clear:.24,belt:.52,cabLen:.48,cabX:-.04,frontSlope:.16,rearSlope:.18,axleF:.31,axleR:-.31,roundLights:!0,chromeBumpers:!0},compact:{wheelR:.31,clear:.22,belt:.54,cabLen:.54,cabX:-.08,frontSlope:.3,rearSlope:.18,axleF:.3,axleR:-.3},taxi:{wheelR:.33,clear:.22,belt:.52,cabLen:.46,cabX:-.05,frontSlope:.28,rearSlope:.34,axleF:.315,axleR:-.315,taxi:!0},lada:{wheelR:.31,clear:.25,belt:.54,cabLen:.5,cabX:-.04,frontSlope:.15,rearSlope:.17,axleF:.31,axleR:-.31,roundLights:!0,chromeBumpers:!0,boxy:!0},niva:{wheelR:.36,clear:.35,belt:.55,cabLen:.66,cabX:-.14,frontSlope:.2,rearSlope:.08,axleF:.32,axleR:-.32,roofRails:!0,cladding:!0,boxy:!0,roundLights:!0},volga:{wheelR:.33,clear:.22,belt:.51,cabLen:.5,cabX:-.07,frontSlope:.25,rearSlope:.3,axleF:.31,axleR:-.31,roundLights:!0,chromeBumpers:!0,chromeGrille:!0},moskvich:{wheelR:.3,clear:.23,belt:.53,cabLen:.48,cabX:-.05,frontSlope:.2,rearSlope:.22,axleF:.31,axleR:-.31,chromeBumpers:!0,boxy:!0},gazelle:{wheelR:.36,clear:.3,belt:.44,box:!0,boxy:!0,axleF:.33,axleR:-.3},uaz:{wheelR:.4,clear:.39,belt:.56,cabLen:.62,cabX:-.08,frontSlope:.1,rearSlope:.04,axleF:.32,axleR:-.32,cladding:!0,roofRails:!0,boxy:!0,roundLights:!0,spare:!0},chery:{wheelR:.35,clear:.3,belt:.55,cabLen:.58,cabX:-.08,frontSlope:.32,rearSlope:.17,axleF:.31,axleR:-.31,roofRails:!0,cladding:!0},geely:{wheelR:.33,clear:.21,belt:.52,cabLen:.5,cabX:-.05,frontSlope:.36,rearSlope:.4,axleF:.315,axleR:-.315},haval:{wheelR:.39,clear:.35,belt:.56,cabLen:.62,cabX:-.1,frontSlope:.27,rearSlope:.11,axleF:.31,axleR:-.31,roofRails:!0,cladding:!0},byd:{wheelR:.34,clear:.2,belt:.52,cabLen:.5,cabX:-.05,frontSlope:.3,rearSlope:.36,axleF:.315,axleR:-.315,ev:!0},changan:{wheelR:.36,clear:.31,belt:.55,cabLen:.6,cabX:-.11,frontSlope:.34,rearSlope:.24,axleF:.31,axleR:-.31,roofRails:!0,cladding:!0}},Xp=new Map;function Zp(e,t){let n=`w:${e.toFixed(3)}:${t.toFixed(3)}`;if(Xp.has(n))return Xp.get(n);let r=new Ta(e,e,t,14,1);r.rotateX(Math.PI/2);let i=[],a=new Ta(e*.6,e*.6,t*1.03,12,1);a.rotateX(Math.PI/2),i.push(Kp(a));for(let n=0;n<5;n++){let r=new Ca(e*1.08,e*.12,t*.52);r.rotateZ(n*Math.PI*2/5),i.push(Kp(r))}let o=new Ta(e*.17,e*.17,t*1.06,8);o.rotateX(Math.PI/2),i.push(Kp(o));let c=Dd(i,!1),l=Dd([Kp(r),c],!0);return l.computeBoundingSphere(),Xp.set(n,l),l}var Qp=new Map;function $p(e,t,n,r){let i=Yp[e]||Yp.sedan,a=[],o=[],c=[],l=[],u=[],d=[],f=[],p=[],m=i.wheelR??.33,h=Math.min(.27,Math.max(.2,n*.14)),g=Math.max(.18,i.clear??m*.68),_=Math.max(g+.3,r*(i.belt??.52)),v=_-g,y=n*.88,b=r-.035,x=Math.max(.3,b-_);Y(a,J(t,v,n,i.boxy?Math.min(.075,v*.3):Math.min(.22,v*.45,n*.15),2),0,g+v/2,0),Y(a,J(t*.985,.05,n*.965,.02),0,_,0);let S=t*i.cabX+t*i.cabLen/2-.1;if(i.box){let e=t*.99,r=n*.985,i=Math.max(.5,b-_),u=Math.min(t*.22,i*.62);Y(a,Jp(e,i,r,u,.06),0,_,0);let d=Math.hypot(u,i),f=Math.atan2(u,i);Y(o,J(.05,d*.94,r*.86,.02),e/2-u/2,_+i*.505,0,0,0,f);for(let t of[-1,1])Y(a,J(.07,d*.98,.075,.022),e/2-u/2,_+i*.505,r*.445*t,0,0,f);let p=e/2-u-t*.21;for(let n of[-1,1]){Y(o,J(t*.2,i*.4,.05,.02),p,_+i*.64,n*(r/2-.004)),Y(c,J(.03,i*.74,.024,.008),p-t*.14,_+i*.42,n*(r/2+.004)),Y(l,J(.15,.032,.03,.012),p-t*.06,_+.1,n*(r/2+.014));for(let t of[-e*.02,-e*.34])Y(c,J(.028,i*.84,.024,.008),t,_+i*.45,n*(r/2+.004));Y(c,J(.03,i*.86,.028,.01),-e/2-.005,_+i*.45,n*r*.44),Y(l,J(e*.94,.035,.026,.01),0,_+.05,n*(r/2+.004))}for(let t of[-1,1])Y(o,J(.05,i*.26,r*.36,.02),-e/2-.008,_+i*.7,t*r*.21);Y(c,J(.03,i*.86,.028,.01),-e/2-.005,_+i*.45,0),Y(a,J(.05,.06,r*.88,.02),-e/2-.01,_+i*.32,0),Y(a,J(Math.max(.4,e-u-.06),.07,r*.985,.03),-(u-.06)/2,b,0),S=e/2-u-.16}else{let e=t*i.cabLen,r=t*i.cabX,u=Math.max(.12,e*i.frontSlope),d=Math.max(.1,e*i.rearSlope);Y(o,Jp(e,x,y,u,d),r,_,0);let f=Math.max(.2,e-u-d),m=r+(u-d)/2;Y(a,J(f,.07,y*1.01,i.boxy?.02:.03),m,b,0);let h=Math.atan2(x,u),S=Math.atan2(x,d);for(let t of[-1,1])Y(a,J(Math.hypot(u,x)*.92,.08,.055,.02),r+e/2-u/2,_+x/2,y/2*t,0,0,-h),Y(a,J(Math.hypot(d,x)*.92,.09,.055,.02),r-e/2+d/2,_+x/2,y/2*t,0,0,S),Y(a,J(.075,x*.98,.05,.02),r+e*.04,_+x/2,y/2*t),Y(l,J(e*.96,.028,.024,.008),r,_+.03,t*(y/2+.006));for(let t of[-1,1]){for(let i of[-e*.22,e*.2])Y(l,J(.16,.032,.03,.012),r+i,_-.08,t*(n/2+.012));for(let i of[-e*.32,e*.3])Y(c,J(.024,v*.62,.018,.007),r+i,g+v*.46,t*(n/2+.008))}if(i.bed){let i=r-e/2-.06,o=-t/2+.08,l=Math.max(.4,i-o),u=(i+o)/2,d=Math.max(.22,v*.55);Y(c,J(l,.04,n*.86,.01),u,_+.02,0);for(let e of[-1,1])Y(a,J(l,d,.08,.025),u,_+d/2,e*(n/2-.04));Y(a,J(.09,d,n*.94,.025),-t/2+.06,_+d/2,0),Y(a,J(.09,d*.9,n*.94,.025),i,_+d*.45,0)}if(i.roofRails)for(let e of[-1,1])Y(l,J(f*.86,.045,.05,.018),m,b+.055,y*.36*e);i.taxi&&Y(p,J(.52,.16,.28,.03),m,b+.14,0)}let C=i.chromeBumpers?l:a;for(let e of[1,-1])Y(C,J(.2,v*.36,n*.99,.05),e*(t/2-.03),g+v*.22,0),Y(c,J(.23,.1,n*.94,.025),e*(t/2-.03),g+.07,0);if(i.ev)Y(a,J(.05,v*.3,n*.5,.03),t/2+.035,g+v*.58,0),Y(l,J(.025,.035,n*.46,.012),t/2+.07,g+v*.68,0);else if(i.chromeGrille){Y(l,J(.06,v*.3,n*.44,.02),t/2+.035,g+v*.6,0);for(let e=-2;e<=2;e++)Y(l,J(.03,.025,n*.42,.01),t/2+.075,g+v*.6+e*v*.06,0)}else Y(c,J(.06,v*.26,n*.42,.025),t/2+.035,g+v*.6,0),Y(l,J(.02,v*.3,n*.46,.012),t/2+.005,g+v*.6,0);let w=Math.max(.1,v*.16);if(i.roundLights)for(let e of[-1,1]){let r=new Ta(.135,.135,.05,16);r.rotateZ(Math.PI/2),Y(l,r,t/2+.045,g+v*.66,e*n*.3);let i=new Ta(.1,.1,.06,16);i.rotateZ(Math.PI/2),Y(u,i,t/2+.06,g+v*.66,e*n*.3)}else for(let e of[-1,1])Y(u,J(.07,w,n*.22,.03),t/2+.045,g+v*.66,e*n*.31);for(let e of[-1,1])Y(d,J(.07,w*1.05,n*.22,.03),-t/2-.045,g+v*.66,e*n*.31);Y(f,J(.02,.1,.28,.012),t/2+.075,g+v*.3,0),Y(f,J(.02,.1,.28,.012),-t/2-.075,g+v*.3,0);for(let e of[-1,1])Y(a,J(.16,.09,.13,.03),S,_+.13,e*(n/2+.1)),Y(c,J(.07,.035,.09,.01),S-.05,_+.1,e*(n/2+.05));if(i.cladding)for(let e of[-1,1]){Y(c,J(t*.82,.1,.045,.02),0,g+.055,e*(n/2+.005));for(let r of[t*(i.axleF??.31),t*(i.axleR??-.31)])Y(c,J(m*1.7,.07,.06,.025),r,m+.02,e*(n/2+.01))}let T=t*(i.axleF??.31),E=t*(i.axleR??-.31),D=n/2-h*.42,O=[{x:T,z:D},{x:T,z:-D},{x:E,z:D},{x:E,z:-D}];for(let e of[-1,1]){for(let t of[T,E])Y(c,new Qo(m*1.12,m*.1,3,10,Math.PI),t,m,e*(n/2+.006)),Y(a,new Qo(m*1.16,.042,5,12,Math.PI),t,m,e*(n/2+.016));i.cladding||Y(c,J(t*.42,.09,.035,.012),0,g+.055,e*(n/2+.006))}if(i.spare){let e=new Ta(m*.92,m*.92,h*.9,14);e.rotateX(Math.PI/2),Y(c,e,-t/2-.13,g+v*.55,0);let n=new Ta(m*.42,m*.42,h*.95,12);n.rotateX(Math.PI/2),Y(l,n,-t/2-.14,g+v*.55,0)}return{body:qp(a),glass:qp(o),dark:qp(c),chrome:qp(l),head:qp(u),tail:qp(d),plate:qp(f),taxi:qp(p),wheels:O,wheelR:m,wheelW:h}}function em(e,t,n,r){let i=`${e}:${t.toFixed(2)}:${n.toFixed(2)}:${r.toFixed(2)}`;return Qp.has(i)||Qp.set(i,$p(e,t,n,r)),Qp.get(i)}function tm(e,t,n,r=!1){if(!t)return null;let i=new $i(t,n);return i.castShadow=r,i.receiveShadow=!1,e.add(i),i}function nm(e){let t=new Dr,n=e.model||`sedan`,r=em(n,e.len||4.5,e.wid||1.8,e.hgt||(n===`van`?2.05:1.44));tm(t,r.body,Ap(e.color),!0),tm(t,r.glass,jp(),!1),tm(t,r.dark,Mp()),tm(t,r.chrome,Np()),tm(t,r.head,Ip()),tm(t,r.tail,Lp()),tm(t,r.plate,Rp()),r.taxi&&tm(t,r.taxi,zp());let i=Zp(r.wheelR,r.wheelW),a=[];for(let e of r.wheels){let n=new $i(i,[Fp(),Pp()]);n.position.set(e.x,r.wheelR,e.z),n.castShadow=!0,t.add(n),a.push(n)}return t.userData.kind=`car`,t.userData.wheels=a,t.userData.wheelRadius=r.wheelR,t}var rm=null;function im(e,t,n){let r=[],i=[],a=[],o=[],c=[],l=[],u=[],d=.48,f=.5,p=n-f;Y(r,J(e,p,t,.22),0,f+p/2,0),Y(u,J(e*.985,.16,t*1.005,.06),0,n+.03,0);let m=e*.82,h=p*.36;for(let n of[-1,1]){Y(i,J(m,h,.06,.02),0,f+p*.64,n*(t/2+.01));for(let e=0;e<=6;e++)Y(r,J(.09,h+.06,.06,.02),-m/2+e*m/6,f+p*.64,n*(t/2+.015));Y(u,J(e*.95,.14,.05,.02),0,f+p*.32,n*(t/2+.012))}Y(i,J(.07,h*1.02,t*.84,.03),e/2+.02,f+p*.64,0),Y(i,J(.07,h*.9,t*.78,.03),-e/2-.02,f+p*.66,0),Y(c,J(.05,.28,t*.48,.02),e/2+.06,f+p*.86,0);for(let n of[e*.32,-e*.03])Y(i,J(1,p*.6,.07,.02),n,f+p*.5,t/2+.02),Y(r,J(.07,p*.62,.08,.02),n+.52,f+p*.5,t/2+.03),Y(a,J(.03,p*.58,.04,.01),n-.5,f+p*.5,t/2+.03);for(let n of[1,-1])Y(a,J(.16,.26,t*.94,.05),n*(e/2+.02),.66,0);let g=.18;for(let n of[-1,1])Y(c,J(.07,g,t*.2,.03),e/2+.07,.8,n*t*.32),Y(l,J(.07,g,t*.2,.03),-e/2-.07,.8200000000000001,n*t*.32);Y(u,J(2.3,.26,t*.5,.08),-e*.1,n+.2,0);let _=e*.31,v=-e*.29,y=.34,b=t/2-y*.35;if(s.spare){let t=new Ta(d*.92,d*.92,y*.9,14);t.rotateX(Math.PI/2),Y(a,t,-e/2-.13,clear+p*.55,0);let n=new Ta(d*.42,d*.42,y*.95,12);n.rotateX(Math.PI/2),Y(o,n,-e/2-.14,clear+p*.55,0)}return{body:qp(r),glass:qp(i),dark:qp(a),chrome:qp(o),head:qp(c),tail:qp(l),white:qp(u),wheels:[{x:_,z:b},{x:_,z:-b},{x:v,z:b},{x:v,z:-b}],wheelR:d,wheelW:y}}function am(e){let t=new Dr,n=e.len||9.4,r=e.wid||2.5,i=e.hgt||3.05;rm||=im(n,r,i);let a=rm;tm(t,a.body,Ap(e.color),!0),tm(t,a.glass,jp(),!1),tm(t,a.dark,Mp()),tm(t,a.chrome,Np()),tm(t,a.head,Ip()),tm(t,a.tail,Lp()),tm(t,a.white,Ap(0xf2efe6),!0);let o=Zp(a.wheelR,a.wheelW),c=[];for(let e of a.wheels){let n=new $i(o,[Fp(),Pp()]);n.position.set(e.x,a.wheelR,e.z),n.castShadow=!0,t.add(n),c.push(n)}return t.userData.kind=`bus`,t.userData.wheels=c,t.userData.wheelRadius=a.wheelR,t}function om(e){return e.kind===`bus`?am(e):nm(e)}var sm=(e,t,n)=>Math.max(t,Math.min(n,e)),cm=new z(0,1,0),lm=new z(0,0,1),um=class{constructor(e){this.canvas=e,this.renderer=new Ed({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.06,this.renderer.outputColorSpace=Ft,this.scene=new Ir,this.camera=new Ws(42,1,.5,7e3),this.env=qd(this.scene),this.cityGroup=new Dr,this.cityGroup.name=`city`,this.scene.add(this.cityGroup),this.roadGroup=null,this.signals=[],this.buildingMeshes=new Map,this.vehicleMeshes=new Map,this.game=null,this.hoverGroup=new Dr,this.hoverGroup.name=`hover`,this.scene.add(this.hoverGroup),this.hoverPool=[],this.hoverMatOk=new Vi({color:8188580,transparent:!0,opacity:.4,depthWrite:!1,side:2}),this.hoverMatBad=new Vi({color:0xff6b6b,transparent:!0,opacity:.42,depthWrite:!1,side:2}),this.hoverMatSel=new Vi({color:0xffd66b,transparent:!0,opacity:.5,depthWrite:!1,side:2}),this.hoverPlaneGeo=new qo(7.72,7.72),this.hoverPlaneGeo.rotateX(-Math.PI/2),this.hoverTime=0,this.raycaster=new dc,this.groundPlane=new Ni(new z(0,1,0),0),this._ndc=new R,this._hit=new z,this._qYaw=new kn,this._qPitch=new kn,this.cur={tx:4,tz:4,dist:158,az:.52,el:.64},this.desired={...this.cur},this.orbit=!1,this.orbitSpeed=.032,this.ready=!1,this.resize()}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}setGame(e){this.game=e,this.clearCity(),this.desired.tx=t.tx,this.desired.tz=t.tz,window.innerWidth<800?this.desired.dist=240:this.desired.dist=190,this.syncRoads(!0),this.syncBuildings(!0)}clearCity(){this.roadGroup&&=(this.cityGroup.remove(this.roadGroup),this.roadGroup.traverse(e=>{e.isMesh&&e.geometry.dispose()}),null),this.signals=[];for(let e of this.buildingMeshes.values())this.cityGroup.remove(e);this.buildingMeshes.clear();for(let e of this.vehicleMeshes.values())this.cityGroup.remove(e);this.vehicleMeshes.clear()}syncRoads(e=!1){let t=this.game;if(!t||!e&&!t.roadDirty)return;this.roadGroup&&=(this.cityGroup.remove(this.roadGroup),this.roadGroup.traverse(e=>{e.isMesh&&e.geometry.dispose()}),null);let n=kf(t,this.cityGroup);this.roadGroup=n.group,this.signals=n.signals,t.roadDirty=!1}syncBuildings(e=!1){let t=this.game;if(!t)return;if(e){for(let e of this.buildingMeshes.values())this.cityGroup.remove(e);this.buildingMeshes.clear()}let n=new Set;for(let e of t.buildingOrder){if(n.add(e.id),this.buildingMeshes.has(e.id))continue;let t=Cp(e.type,wp(e.id+`:`+e.gx));t.position.set(e.cx,0,e.cz),t.rotation.y=e.rotY,this.cityGroup.add(t),this.buildingMeshes.set(e.id,t)}for(let[e,t]of[...this.buildingMeshes])n.has(e)||(this.cityGroup.remove(t),this.buildingMeshes.delete(e))}syncVehicles(e=0){let t=this.game;if(!t)return;let n=new Set;for(let r of t.vehicles.values()){n.add(r.id);let t=this.vehicleMeshes.get(r.id);t||(t=om(r),this.cityGroup.add(t),this.vehicleMeshes.set(r.id,t)),t.position.set(r.x,r.y,r.z),r.pitch?(this._qYaw.setFromAxisAngle(cm,-r.yaw),this._qPitch.setFromAxisAngle(lm,r.pitch),t.quaternion.copy(this._qYaw).multiply(this._qPitch)):t.rotation.set(0,-r.yaw,0);let i=t.userData.wheels;if(i&&e>0&&r.speed>.05){let n=r.speed*e/(t.userData.wheelRadius||.33);for(let e of i)e.rotation.z-=n}t.visible=!0}for(let[e,t]of[...this.vehicleMeshes])n.has(e)||(this.cityGroup.remove(t),this.vehicleMeshes.delete(e))}rotateBy(e,t){this.orbit=!1,this.desired.az+=e,this.desired.el=sm(this.desired.el+t,.2,1.36)}zoomBy(e){this.desired.dist=sm(this.desired.dist*e,15,900)}panPixels(t,n){this.orbit=!1;let r=this.canvas.clientHeight||window.innerHeight,i=2*this.desired.dist*Math.tan(On.degToRad(this.camera.fov/2))/Math.max(1,r)*1.05,a=this.desired.az,o=Math.cos(a),c=-Math.sin(a),l=-Math.sin(a),u=-Math.cos(a),d=1/Math.max(.35,Math.sin(this.desired.el)),f=-o*t*i+l*n*i*d,p=-c*t*i+u*n*i*d,m=e+55;this.desired.tx=sm(this.desired.tx+f,-m,m),this.desired.tz=sm(this.desired.tz+p,-m,m)}panKeys(t,n){let r=this.desired.az,i=-Math.sin(r),a=-Math.cos(r),o=Math.cos(r),c=-Math.sin(r),l=Math.max(24,this.desired.dist*.6)*t,u=0,d=0;if((n.has(`KeyW`)||n.has(`ArrowUp`))&&(u+=i,d+=a),(n.has(`KeyS`)||n.has(`ArrowDown`))&&(u-=i,d-=a),(n.has(`KeyD`)||n.has(`ArrowRight`))&&(u+=o,d+=c),(n.has(`KeyA`)||n.has(`ArrowLeft`))&&(u-=o,d-=c),u||d){this.orbit=!1;let t=e+55;this.desired.tx=sm(this.desired.tx+u*l,-t,t),this.desired.tz=sm(this.desired.tz+d*l,-t,t)}}rotateKeys(e,t){this.rotateBy(t*e*1.3,0)}focusTile(e,t,n=null){let r=i(e,t);this.orbit=!1,this.desired.tx=r.x,this.desired.tz=r.z,n&&(this.desired.dist=sm(n,15,900))}updateCamera(e){this.orbit&&(this.desired.az+=this.orbitSpeed*e);let t=1-Math.exp(-e*9),n=this.cur,r=this.desired;n.tx+=(r.tx-n.tx)*t,n.tz+=(r.tz-n.tz)*t,n.dist+=(r.dist-n.dist)*t,n.az+=(r.az-n.az)*t,n.el+=(r.el-n.el)*t;let i=Math.cos(n.el);this.camera.position.set(n.tx+n.dist*i*Math.sin(n.az),n.dist*Math.sin(n.el),n.tz+n.dist*i*Math.cos(n.az)),this.camera.lookAt(n.tx,.5,n.tz),this.camera.updateMatrixWorld(),this.env.sun.position.set(n.tx+125,200,n.tz+105),this.env.sun.target.position.set(n.tx,0,n.tz),this.env.sun.target.updateMatrixWorld()}screenToTile(e,t,n=!0){let r=this.canvas.getBoundingClientRect(),i=(e-r.left)/r.width*2-1,c=-((t-r.top)/r.height)*2+1;this._ndc.set(i,c),this.raycaster.setFromCamera(this._ndc,this.camera);let l=this.raycaster.ray.intersectPlane(this.groundPlane,this._hit);if(!l)return null;let u=a(l.x,l.z);return o(u.gx,u.gz)?{gx:u.gx,gz:u.gz,outside:!1}:n?{gx:sm(u.gx,0,319),gz:sm(u.gz,0,319),outside:!0}:null}tileToScreen(e,t,n=.2){let r=i(e,t),a=new z(r.x,n,r.z).project(this.camera),o=this.canvas.getBoundingClientRect();return{x:o.left+(a.x*.5+.5)*o.width,y:o.top+(-a.y*.5+.5)*o.height,visible:a.z<1&&a.x>-1&&a.x<1&&a.y>-1&&a.y<1}}showHover(e,t=`ok`){if(t===`none`||!e||!e.length){for(let e of this.hoverPool)e.visible=!1;return}let n=t===`bad`?this.hoverMatBad:t===`sel`?this.hoverMatSel:this.hoverMatOk,r=0;for(let t of e){if(r>=this.hoverPool.length){let e=new $i(this.hoverPlaneGeo,this.hoverMatOk);e.renderOrder=4,this.hoverGroup.add(e),this.hoverPool.push(e)}let e=this.hoverPool[r++],a=i(t.gx,t.gz),o=.2,c=this.game?.nodes?.get(`t:${t.gx},${t.gz}`);c?.elev&&(o+=c.elev),e.position.set(a.x,o,a.z),e.material=n,e.visible=!0}for(;r<this.hoverPool.length;r++)this.hoverPool[r].visible=!1}update(e){this.hoverTime+=e;let t=this.game;t&&(this.syncRoads(!1),this.syncBuildings(!1),this.syncVehicles(e),Pf(this.signals,t));let n=.34+.1*Math.sin(this.hoverTime*4.2);this.hoverMatOk.opacity=n+.06,this.hoverMatBad.opacity=n+.12,this.hoverMatSel.opacity=.42+.1*Math.sin(this.hoverTime*3.2),this.updateCamera(e),this.env.update(e,this.camera),this.renderer.render(this.scene,this.camera),this.ready=!0}shortcutView(){this.desired.tx=52,this.desired.tz=4,this.desired.dist=122,this.desired.az=.42,this.desired.el=.36}},dm=`megapolis_saves_v3`,fm=`megapolis_player_v1`,pm=class{constructor(){this.saves=this._read(),this.meta=this._readMeta()}_read(){try{let e=localStorage.getItem(dm);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>e&&e.id&&e.data&&e.data.v===3&&Array.isArray(e.data.tiles)):[]}catch{return[]}}_readMeta(){try{return JSON.parse(localStorage.getItem(fm)||`{}`)||{}}catch{return{}}}setMeta(e){this.meta={...this.meta,...e};try{localStorage.setItem(fm,JSON.stringify(this.meta))}catch{}}_write(){try{return localStorage.setItem(dm,JSON.stringify(this.saves)),!0}catch{return!1}}list(){return[...this.saves].sort((e,t)=>(t.data.savedAt||0)-(e.data.savedAt||0))}get(e){return this.saves.find(t=>t.id===e)||null}save(e){let t=e.serialize();t.savedAt=Date.now();let n=e.slotId;n||(n=`slot-`+Date.now().toString(36)+`-`+Math.floor(Math.random()*1e4).toString(36),e.slotId=n,t.slotId=n);let r={id:n,data:t},i=this.saves.findIndex(e=>e.id===n);return i>=0?this.saves[i]=r:this.saves.push(r),this._write(),r}load(e){let t=this.get(e);if(!t)return null;try{return JSON.parse(JSON.stringify(t.data))}catch{return null}}remove(e){this.saves=this.saves.filter(t=>t.id!==e),this._write()}};function mm(){return`city-`+Date.now().toString(36)+`-`+Math.floor(Math.random()*46656).toString(36).padStart(3,`0`)}function hm(e){if(!e)return``;try{return new Date(e).toLocaleString(`ru-RU`,{day:`2-digit`,month:`short`,hour:`2-digit`,minute:`2-digit`})}catch{return``}}function gm(e){e.budget=5e7;let t=(t,n)=>{let r=e.tileAt(t+136,n+136);r&&(r.k===`water`?e.placeRoad(t+136,n+136,!0):r.k===`grass`&&e.isUnlocked(`road`)&&e.placeRoad(t+136,n+136,!1))},n=(e,n,r,i)=>{if(n===i)for(let i=Math.min(e,r);i<=Math.max(e,r);i++)t(i,n);else for(let r=Math.min(n,i);r<=Math.max(n,i);r++)t(e,r)};for(let e=9;e<=22;e++)t(e,14),t(e,20),t(e,29),t(e,35);for(let e=14;e<=35;e++)t(9,e),t(15,e),t(22,e);for(let e=9;e<=22;e++)t(e,24);t(23,24),e.placeInterchange(161,160),n(27,24,43,24),n(27,18,45,18),n(27,31,45,31);for(let e=13;e<=37;e++)t(27,e),t(34,e),t(40,e),t(45,e);for(let e=27;e<=45;e++)t(e,13),t(e,37);for(let e=18;e<=31;e++)t(37,e);let r=[[15,24],[16,24],[17,24],[18,24],[19,24],[20,24],[21,24],[22,24],[18,14],[18,18],[18,20],[18,29],[18,32],[9,24],[15,20],[15,29],[34,24],[34,18],[34,31],[40,24],[27,24],[27,18],[27,31],[15,35],[22,20]];for(let[t,n]of r)e.tileAt(t+136,n+136)?.k===`road`&&e.upgradeRoad(t+136,n+136);for(let[t,n]of r.slice(0,8))e.tileAt(t+136,n+136)?.k===`road`&&e.tileAt(t+136,n+136).lanes===3&&e.upgradeRoad(t+136,n+136);let i=0;for(let t of e.buildingOrder)t.id>i&&(i=t.id);let a=987654321,o=()=>(a=a*16807%0x7fffffff,a/0x7fffffff),c=(t,n,r=800)=>{let i=0;for(let a=0;a<r&&i<n;a++){let n=6+Math.floor(o()*38)+136,r=8+Math.floor(o()*30)+136;e.placeBuilding(t,n,r).ok&&i++}return i};c(`cottage`,9),c(`townhouse`,8),c(`shop`,3),c(`kiosk`,3),c(`three`,7),c(`farm`,2),c(`bath`,2),c(`panel`,6),c(`dorm`,3),c(`factory`,2),c(`busstop`,5),c(`stalin`,3),c(`brezhnevka`,2),c(`metropolis`,2);for(let[t,n,r]of[[`signal`,15,24],[`speed40`,18,29],[`main`,9,24],[`signal`,34,18],[`speed40`,27,24]])e.tileAt(n+136,r+136)?.k===`road`&&e.placeSign(n+136,r+136,t);return e.budget=3e5,e.stats.buildingsBuilt=0,e.stats.roadsBuilt=0,e.stats.busLaunched=0,e}var X=(e,t=``)=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${e}</svg>`,_m={cursor:X(`<path d="M5 3l6.5 16 2.2-6.3L20 10.5z"/><path d="M13.7 12.7L19 18"/>`),road:X(`<path d="M7 21L10 3"/><path d="M17 21L14 3"/><path d="M12 5v3M12 11v3M12 17v2"/>`),lanes:X(`<path d="M4 21L8 3M20 21L16 3"/><path d="M12 4v16" stroke-dasharray="2.4 2.4"/><path d="M5 12h9M11 9l3 3-3 3"/>`),bridge:X(`<path d="M2 17h20"/><path d="M4 17V9M20 17V9"/><path d="M4 12c5-5 11-5 16 0"/><path d="M8 12v5M12 10v7M16 12v5"/><path d="M2 20h20"/>`),interchange:X(`<circle cx="12" cy="12" r="4"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/><path d="M9 5l3 3 3-3M9 19l3-3 3 3"/>`),bulldoze:X(`<path d="M3 17h18v3H3z"/><path d="M6 17V9h7l2 4h3l2 4"/><path d="M9 9V5h4v4"/><circle cx="7" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/>`),signal:X(`<rect x="8" y="2.5" width="8" height="17" rx="2.5"/><circle cx="12" cy="7" r="1.3" fill="currentColor"/><circle cx="12" cy="11.3" r="1.3"/><circle cx="12" cy="15.6" r="1.3"/><path d="M12 19.5V22"/>`),speed40:X(`<circle cx="12" cy="12" r="9"/><text x="12" y="15.3" text-anchor="middle" font-size="7.2" font-weight="800" fill="currentColor" stroke="none" font-family="Arial, sans-serif">40</text>`),speed20:X(`<circle cx="12" cy="12" r="9"/><text x="12" y="15.3" text-anchor="middle" font-size="7.2" font-weight="800" fill="currentColor" stroke="none" font-family="Arial, sans-serif">20</text>`),speed60:X(`<circle cx="12" cy="12" r="9"/><text x="12" y="15.3" text-anchor="middle" font-size="7.2" font-weight="800" fill="currentColor" stroke="none" font-family="Arial, sans-serif">60</text>`),speedend:X(`<circle cx="12" cy="12" r="9"/><text x="12" y="15" text-anchor="middle" font-size="6.6" font-weight="800" fill="currentColor" stroke="none" font-family="Arial, sans-serif">60</text><path d="M5.5 18.5L18.5 5.5"/>`),main:X(`<path d="M12 2.8l8.5 9.2-8.5 9.2-8.5-9.2z"/><path d="M12 7v10M9 10l3-3 3 3"/>`),yield:X(`<path d="M12 3.5L21 19H3z"/><path d="M12 8.5l4.6 8H7.4z"/>`),stop:X(`<path d="M7.6 3h8.8L21 7.6v8.8L16.4 21H7.6L3 16.4V7.6z"/><text x="12" y="15" text-anchor="middle" font-size="5.6" font-weight="800" fill="currentColor" stroke="none" font-family="Arial, sans-serif">STOP</text>`),crosswalk:X(`<path d="M4 19L8 5M9 19l4-14M14 19l4-14"/><circle cx="17.5" cy="5.5" r="1.8"/><path d="M17.5 7.5V13l2 2.5M17.5 10l-2 2M17.5 13l-2 3.5"/>`),children:X(`<circle cx="8.5" cy="6.5" r="2.2"/><path d="M8.5 9v6M8.5 15l-2 5M8.5 15l2 5M6 11.5h5"/><circle cx="16.5" cy="8" r="1.8"/><path d="M16.5 10v4.5M16.5 14.5l-1.5 4M16.5 14.5l1.5 4M14.7 12h3.6"/>`),roadworks:X(`<path d="M12 3L21 20H3z"/><path d="M12 8v5M12 16.5v.3"/><path d="M7 20l1.5-4h7L17 20"/>`),noparking:X(`<circle cx="12" cy="12" r="9"/><path d="M9.5 17V7h3.4a3.2 3.2 0 010 6.4H9.5"/><path d="M5.5 18.5L18.5 5.5"/>`),cottage:X(`<path d="M3.5 11.5L12 4l8.5 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/><path d="M15.5 6.5V4h2v4"/>`),townhouse:X(`<path d="M4 21V9l8-5 8 5v12"/><path d="M4 21h16"/><path d="M8 21v-5h3v5M13 21v-5h3v5"/><path d="M8 11h2.5M13.5 11H16M10.5 8h3"/>`),three:X(`<path d="M5 21V6.5L12 3l7 3.5V21z"/><path d="M3 21h18"/><path d="M8.5 9h2M13.5 9h2M8.5 13h2M13.5 13h2M10 21v-4h4v4"/>`),panel:X(`<path d="M4 21V4h16v17z"/><path d="M2.5 21h19"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/><path d="M10.5 21v-3h3v3"/>`),stalin:X(`<path d="M6 21V10h4V5h4v5h4v11z"/><path d="M3 21h18"/><path d="M12 5V2M10.5 7.5h3M8 13h1.5M14.5 13H16M8 17h1.5M14.5 17H16"/>`),metropolis:X(`<path d="M7 21V8h6v13"/><path d="M13 21V3h5v18"/><path d="M3 21h19"/><path d="M9.5 11v1.5M9.5 15v1.5M15.5 6.5v1.5M15.5 10.5V12M15.5 14.5V16"/><path d="M13 5L10.5 8"/>`),shop:X(`<path d="M4 9.5L6 4h12l2 5.5"/><path d="M4 9.5h16V20H4z"/><path d="M4 9.5c0 1.5 1.1 2.5 2.7 2.5S9.2 11 9.2 9.5c0 1.5 1.2 2.5 2.8 2.5s2.8-1 2.8-2.5c0 1.5 1.2 2.5 2.8 2.5S20 11 20 9.5"/><path d="M9 20v-5.5h6V20"/>`),farm:X(`<path d="M3 21V10l5-4 5 4v11z"/><path d="M13 21V7c0-2 1.5-3.5 3.5-3.5S20 5 20 7v14"/><path d="M3 21h18"/><path d="M7.5 21v-5h3v5"/><path d="M6 9.5h5M15.5 8h3M15.5 12h3"/>`),factory:X(`<path d="M3 21V11l5 3V11l5 3V8l4 3V4h4v17z"/><path d="M3 21h18"/><path d="M7 17h2M11 17h2M16 17h2"/><path d="M18.5 2V1"/>`),busstop:X(`<rect x="4" y="5" width="16" height="12" rx="2.5"/><path d="M4 11h16"/><circle cx="8" cy="17" r="1.8"/><circle cx="16" cy="17" r="1.8"/><path d="M7 8h2M11 8h2M15 8h2"/>`),money:X(`<circle cx="12" cy="12" r="9"/><path d="M9.5 7.5L12 11.5l2.5-4M9 12.5h6M9 15h6M12 11.5V18"/>`),people:X(`<circle cx="9" cy="8" r="3.2"/><path d="M2.8 20c0-3.4 2.8-5.8 6.2-5.8s6.2 2.4 6.2 5.8"/><circle cx="17" cy="9" r="2.4"/><path d="M16.8 14.6c2.8.2 4.6 2.2 4.6 5.2"/>`),car:X(`<path d="M3 16.5l1.5-4.8L7 8h10l2.5 3.7L21 16.5v2h-2.2a2 2 0 01-4 0H9.2a2 2 0 01-4 0H3z"/><path d="M5 12h14M7.5 8.5L6 12M16.5 8.5L18 12"/>`),bus:X(`<rect x="3.5" y="3.5" width="17" height="14" rx="2.5"/><path d="M3.5 10h17"/><path d="M7 7h2.5M14.5 7H17"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/><path d="M5 21h14"/>`),flow:X(`<path d="M4 17a8 8 0 1116 0"/><path d="M12 13l4-4"/><circle cx="12" cy="13" r="1.5" fill="currentColor"/><path d="M4 20h16"/>`),jam:X(`<path d="M12 3l9.5 17h-19z"/><path d="M12 9.5v4.5M12 17.2v.3"/>`),save:X(`<path d="M5 3.5h11l3 3V20.5H5z"/><path d="M8 3.5v5h7v-5M8 20.5v-6h8v6"/>`),menu:X(`<path d="M4 7h16M4 12h16M4 17h16"/>`),home:X(`<path d="M3.5 11.5L12 4l8.5 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>`),pause:X(`<rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor"/>`),play:X(`<path d="M7 4.5l12 7.5-12 7.5z" fill="currentColor"/>`),fast:X(`<path d="M3 5l8 7-8 7zM12 5l8 7-8 7z" fill="currentColor" stroke="none"/>`),close:X(`<path d="M6 6l12 12M18 6L6 18"/>`),trash:X(`<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/><path d="M10 11v5.5M14 11v5.5"/>`),up:X(`<path d="M12 19V5M6 11l6-6 6 6"/>`),check:X(`<path d="M4.5 12.5l5 5L19.5 6.5"/>`),lock:X(`<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/>`),clock:X(`<circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l3.5 2"/>`),info:X(`<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.3"/>`),target:X(`<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>`),expand:X(`<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>`),leaf:X(`<path d="M20 4C10 4 4 9 4 16c0 2 1 4 1 4s5-1 8-4c4-4 7-8 7-12z"/><path d="M5 20c3-6 7-9 11-11"/>`),settings:X(`<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>`)};_m.rail=X(`<path d="M6 21L9 3M18 21L15 3"/><path d="M5.5 8h13M4.5 14h15"/><path d="M7.8 18h8.4M8.5 4.5h7"/>`),_m.train=X(`<path d="M6 15V5.5A2.5 2.5 0 018.5 3h7A2.5 2.5 0 0118 5.5V15a3 3 0 01-3 3H9a3 3 0 01-3-3z"/><path d="M6 10h12"/><circle cx="9.2" cy="13.2" r="1" fill="currentColor"/><circle cx="14.8" cy="13.2" r="1" fill="currentColor"/><path d="M8.5 20L6.5 22M15.5 20l2 2"/>`),_m.noentry=X(`<circle cx="12" cy="12" r="9"/><rect x="6.2" y="10.4" width="11.6" height="3.2" rx="0.5" fill="currentColor" stroke="none"/>`),_m.noleft=X(`<circle cx="12" cy="12" r="9"/><path d="M15 15.5V11a2.5 2.5 0 00-2.5-2.5H9"/><path d="M11.4 6.4L8.8 8.5l2.6 2.1"/><path d="M5.5 18.5L18.5 5.5"/>`),_m.noright=X(`<circle cx="12" cy="12" r="9"/><path d="M9 15.5V11a2.5 2.5 0 012.5-2.5H15"/><path d="M12.6 6.4l2.6 2.1-2.6 2.1"/><path d="M5.5 18.5L18.5 5.5"/>`),_m.noturn=X(`<circle cx="12" cy="12" r="9"/><path d="M8 16.5V11h6.5a2 2 0 010 4H11"/><path d="M5.5 18.5L18.5 5.5"/>`),_m.oneway=X(`<rect x="3" y="9.5" width="18" height="5" rx="1"/><path d="M6 12h11M14 9l3.2 3-3.2 3"/>`),_m.parking=X(`<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9.5 17V7.5h3.8a3 3 0 010 6H9.5"/>`),_m.speedbump=X(`<path d="M3 16.5c2.2-6 5.4-6 7.2-2.2 1.4 3 4.4 3 5.8 0 1.8-3.8 3-4.2 5-1"/><path d="M3 20h18"/>`),_m.hospitalSign=X(`<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M12 7v10M7 12h10"/>`),_m.bussign=X(`<rect x="4" y="4" width="16" height="14" rx="2.5"/><path d="M4 11h16"/><circle cx="8" cy="15" r="1" fill="currentColor"/><circle cx="16" cy="15" r="1" fill="currentColor"/><path d="M7 21h10M8 18v3M16 18v3"/>`),_m.tramsign=X(`<rect x="6" y="5" width="12" height="13" rx="2"/><path d="M6 11h12"/><circle cx="9" cy="14.5" r="1" fill="currentColor"/><circle cx="15" cy="14.5" r="1" fill="currentColor"/><path d="M12 5L10 2h4M8 21l1.5-3M16 21l-1.5-3"/>`),_m.disabled=X(`<rect x="4" y="4" width="16" height="16" rx="2.5"/><circle cx="11.5" cy="7.5" r="1.5"/><path d="M11.5 10v4.2H16l1.6 3.6"/><path d="M9 18.2a4.6 4.6 0 004.5-3.6"/>`),_m.notrucks=X(`<circle cx="12" cy="12" r="9"/><path d="M6.5 15.5V9.5h7.2v6M13.7 11.5h2.4L18 13.5v2h-4.3"/><circle cx="9" cy="16" r="1"/><circle cx="15.3" cy="16" r="1"/><path d="M5.5 18.5L18.5 5.5"/>`),_m.gasSign=X(`<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M7 17V8h4.2v9M7 12.5h4.2"/><path d="M14 8h2l1.5 5.5v3a1.3 1.3 0 002.5 0V10l-1.6-2"/>`),_m.nostopping=X(`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6.5"/><path d="M5.5 18.5L18.5 5.5"/>`),_m.novehicles=X(`<circle cx="12" cy="12" r="9"/><path d="M7 17V7h10v10z"/><path d="M5.5 18.5L18.5 5.5"/>`),_m.roundtraffic=X(`<circle cx="12" cy="12" r="9"/><path d="M9 7.5a5 5 0 11-1.5 7"/><path d="M6.6 11.6L7.5 15l3.2-1.2"/>`),_m.goStraight=X(`<circle cx="12" cy="12" r="9"/><path d="M12 17.5V7M8.5 10.2L12 6.6l3.5 3.6"/>`),_m.turnright=X(`<circle cx="12" cy="12" r="9"/><path d="M9 17v-5.5A2.5 2.5 0 0111.5 9H16"/><path d="M13.4 6.2L16 9l-2.6 2.8"/>`),_m.yard=X(`<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M7.5 16.5V11l4.5-4 4.5 4v5.5z"/><path d="M10.5 16.5v-3h3v3"/>`),_m.underground=X(`<circle cx="12" cy="12" r="9"/><path d="M6.5 11h11M8 13v-3.5a4 4 0 018 0V13"/><path d="M9.5 18l2.5-2 2.5 2"/>`);function Z(e,t=``){let n=_m[e]||_m.info;return t?n.replace(`class="ic"`,`class="ic ${t}"`):n}var vm=e=>document.getElementById(e),ym=vm(`scene`),bm=vm(`lobby`),xm=vm(`hud`),Sm=vm(`modal-root`),Cm=vm(`toasts`),wm=document.body,Tm=window.matchMedia(`(pointer: coarse)`).matches,Em=new pm,Q,Dm=null,$={screen:`lobby`,game:null,mode:Em.meta.mode===`endless`?`endless`:`hard`,selected:`road`,category:`roads`,inspectTile:null,modal:null,modalBeforePause:!1,paused:!1,speed:1,keys:new Set,drag:null,stroke:null,tapPlan:null,gesture:null,mouse:{x:0,y:0},mouseInside:!1,touchPointers:new Map,hoverTile:null,lastError:{text:``,t:0},pendingDelete:null,autosaveT:0,hudT:0,minimapT:0,planHtml:``,inspectHtml:``,lastInspectKey:``,gameOverShown:!1,savedFlashT:0},Om=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function km(e,t=`info`,n=3200){let r=document.createElement(`div`);for(r.className=`toast ${t}`,r.innerHTML=`<span class="toast-ic">${Z(t===`success`?`check`:t===`danger`?`jam`:`info`)}</span><span>${Om(e)}</span>`,Cm.appendChild(r);Cm.children.length>4;)Cm.removeChild(Cm.firstChild);window.setTimeout(()=>{r.classList.add(`out`),window.setTimeout(()=>r.remove(),320)},n)}function Am(e){let t=performance.now();$.lastError.text===e&&t-$.lastError.t<1800||($.lastError={text:e,t},km(e,`warn`,2400))}function jm(){$.screen=`lobby`,wm.dataset.screen=`lobby`,xm.classList.add(`hidden`),bm.classList.remove(`hidden`),bm.innerHTML=`
    <div class="lobby-shade"></div>
    <div class="lobby-inner">
      <header class="brand">
        <div class="brand-logo">М</div>
        <div>
          <div class="brand-kicker">3D-симулятор города и транспорта</div>
          <h1>МЕГАПОЛИС</h1>
          <p class="brand-sub">Город, который едет</p>
        </div>
      </header>
      <div class="lobby-cols">
        <section class="glass panel new-panel">
          <div class="panel-title"><span>Новый город</span><span class="pill">С нуля</span></div>
          <p class="panel-lead">Чистая долина с рекой в вашем распоряжении. Проектируйте дороги, расширяйте магистрали, стройте районы и управляйте потоками.</p>
          <label class="field-label" for="city-name">Название города</label>
          <input id="city-name" class="text-input" maxlength="26" autocomplete="off" placeholder="Например, Новоречье" value="${Om(Em.meta.name||``)}" />
          <div class="mode-cards" id="mode-cards">
            ${Object.values(b).map(e=>`
              <button type="button" class="mode-card ${e.id===$.mode?`active`:``}" data-act="mode" data-mode="${e.id}">
                <span class="mode-ico ${e.id}">${Z(e.id===`hard`?`jam`:`leaf`)}</span>
                <span class="mode-body"><b>${e.name}</b><em>${e.tag}</em><small>${e.desc}</small></span>
                <span class="mode-check">${Z(`check`)}</span>
              </button>`).join(``)}
          </div>
          <button type="button" class="btn primary big" data-act="new-game">${Z(`play`)}<span>Основать город</span></button>
          <div class="lobby-controls">
            <span>${Z(`cursor`)} Перетаскивание — камера</span>
            <span>${Z(`expand`)} Колесо / щипок — масштаб</span>
            <span>${Z(`road`)} Клик — строительство</span>
          </div>
        </section>
        <section class="glass panel saves-panel">
          <div class="panel-title"><span>Сохранения</span><span class="pill" id="saves-count">0</span></div>
          <div id="saves-list" class="saves-list"></div>
        </section>
      </div>
      <footer class="lobby-foot">
        <span>МЕГАПОЛИС · открытый город без готовых шаблонов</span>
        <button type="button" class="link-btn" data-act="controls">${Z(`info`)} Управление и правила</button>
      </footer>
    </div>`,Mm()}function Mm(){let e=Em.list(),t=vm(`saves-list`),n=vm(`saves-count`);t&&(n.textContent=String(e.length),t.innerHTML=e.length?e.map(e=>{let t=e.data,n=b[t.mode]||b.endless,r=t.status===`failed`;return`<div class="save-card ${r?`failed`:``}">
      <div class="save-main">
        <div class="save-name"><span>${Om(t.name||`Без названия`)}</span><span class="tag ${t.mode}">${r?`Провал`:n.name}</span></div>
        <div class="save-meta">
          <span>${Z(`people`)} ${E(t.pop||t.stats?.peakPop||0)}</span>
          <span>${Z(`money`)} ${T(t.budget||0)}</span>
          <span>${Z(`clock`)} ${hm(t.savedAt)}</span>
        </div>
      </div>
      <div class="save-actions">
        <button type="button" class="btn small primary-ghost" data-act="load-save" data-id="${Om(e.id)}">${Z(`play`)}<span>${r?`Открыть`:`Продолжить`}</span></button>
        <button type="button" class="icon-btn danger" data-act="delete-save" data-id="${Om(e.id)}" title="Удалить сохранение">${Z(`trash`)}</button>
      </div>
    </div>`}).join(``):`<div class="saves-empty">
      <div class="empty-ico">${Z(`save`)}</div>
      <b>Пока нет сохранений</b>
      <span>Оснуйте город — он появится здесь. Игра также сохраняется автоматически.</span>
    </div>`)}function Nm(e){$.mode=e===`endless`?`endless`:`hard`,document.querySelectorAll(`.mode-card`).forEach(e=>e.classList.toggle(`active`,e.dataset.mode===$.mode))}function Pm(){let e=(vm(`city-name`)?.value||``).trim().slice(0,26)||`Новый город`;Em.setMeta({name:e,mode:$.mode}),Xh(new he({slotId:mm(),name:e,mode:$.mode,seed:(Date.now()^Math.floor(Math.random()*0x7fffffff))>>>0})),km(`Добро пожаловать! Начните с прокладки дороги — выберите «Дорога» и ведите по земле.`,`info`,5200)}function Fm(e){let t=Em.load(e);if(!t)km(`Сохранение не найдено`,`warn`),Mm();else try{let n=new he({slotId:e,name:t.name,mode:t.mode,seed:t.seed,load:t});Xh(n),n.status===`failed`?mh(!0):km(`Город «${n.name}» загружен`,`success`)}catch(e){console.error(e),km(`Не удалось загрузить сохранение`,`danger`)}}function Im(e){let t=Em.get(e);t&&($.pendingDelete=e,uh(`
    <div class="modal-card small">
      <div class="modal-ico danger">${Z(`trash`)}</div>
      <h2>Удалить сохранение?</h2>
      <p>Город «${Om(t.data.name)}» будет удалён без возможности восстановления.</p>
      <div class="modal-actions">
        <button type="button" class="btn ghost" data-act="close-modal">Отмена</button>
        <button type="button" class="btn danger" data-act="confirm-delete">${Z(`trash`)}<span>Удалить</span></button>
      </div>
    </div>`))}function Lm(){xm.classList.remove(`hidden`),xm.innerHTML=`
    <header class="hud-top">
      <div class="hud-city">
        <div class="city-logo">М</div>
        <div class="city-title"><b id="hud-city-name"></b><span id="hud-mode" class="tag"></span></div>
      </div>
      <div class="hud-stats">
        <div class="stat money" title="Бюджет города"><span class="stat-ic">${Z(`money`)}</span><div><b id="st-money">0 ₽</b><small id="st-income">+0 ₽/мин</small></div></div>
        <div class="stat" title="Население города"><span class="stat-ic">${Z(`people`)}</span><div><b id="st-pop">0</b><small>жителей</small></div></div>
        <div class="stat" id="stat-flow" title="Доля автомобилей в движении"><span class="stat-ic">${Z(`flow`)}</span><div><b id="st-flow">100%</b><small>поток</small></div></div>
        <div class="stat" title="Автомобили и автобусы"><span class="stat-ic">${Z(`car`)}</span><div><b id="st-cars">0</b><small id="st-buses">авто</small></div></div>
        <div class="stat jam-stat" id="stat-jam" title="Время до остановки города"><span class="stat-ic">${Z(`jam`)}</span><div><b id="st-jam">05:00</b><small id="st-jam-label">запас до коллапса</small><i class="jam-bar"><span id="jam-bar-fill"></span></i></div></div>
      </div>
      <div class="hud-actions">
        <div class="speed-group" role="group" aria-label="Скорость игры">
          <button type="button" class="icon-btn" data-act="pause" id="btn-pause" title="Пауза (Пробел)">${Z(`pause`)}</button>
          <button type="button" class="speed-btn active" data-act="speed" data-speed="1">1×</button>
          <button type="button" class="speed-btn" data-act="speed" data-speed="2">2×</button>
          <button type="button" class="speed-btn" data-act="speed" data-speed="3">3×</button>
        </div>
        <button type="button" class="icon-btn" data-act="save" id="btn-save" title="Сохранить город">${Z(`save`)}</button>
        <button type="button" class="icon-btn" data-act="menu" title="Меню (Esc)">${Z(`menu`)}</button>
      </div>
    </header>
    <aside class="hud-left">
      <div class="glass minimap-card">
        <div class="card-head"><span>Карта города</span><span id="mini-time">00:00</span></div>
        <canvas id="minimap" width="288" height="288"></canvas>
        <div class="mini-legend"><span><i class="dot road"></i>Дороги</span><span><i class="dot home"></i>Жильё</span><span><i class="dot car"></i>Транспорт</span></div>
      </div>
      <div class="glass plan-card" id="plan-card"></div>
    </aside>
    <aside class="glass inspect-card hidden" id="inspect-card"></aside>
    <div class="hud-bottom">
      <div id="plan-chip" class="plan-chip hidden">
        <span class="plan-chip-ic">${Z(`road`)}</span>
        <span id="plan-chip-text"></span>
        <button type="button" class="plan-chip-cancel" data-act="cancel-plan">Отмена</button>
      </div>
      <div id="tool-hint" class="tool-hint"></div>
      <div class="glass dock">
        <div class="dock-top">
          <div class="dock-tabs" id="dock-tabs"></div>
          <div class="dock-quick">
            <button type="button" class="quick-btn" data-act="select" data-key="inspect" id="btn-inspect">${Z(`cursor`)}<span>Обзор</span></button>
            <button type="button" class="quick-btn danger" data-act="select" data-key="bulldoze" id="btn-bulldoze">${Z(`bulldoze`)}<span>Снести</span></button>
          </div>
        </div>
        <div class="dock-items" id="dock-items"></div>
      </div>
    </div>`,Qm(),Ih(),Bm(),Hm()}function Rm(){let e=$.selected;if(h[e])return{key:e,type:`tool`,cfg:h[e],kind:h[e].kind};let t=d[e];return t?{key:e,type:`building`,cfg:t,kind:`building`,btype:t.id}:{key:`inspect`,type:`tool`,cfg:h.inspect,kind:`inspect`}}function zm(e,t){return d[e]?T(t.cost):e===`bridge`?`${E(t.cost)} ₽ / вода`:t.tileCost?`от ${E(t.cost)} ₽ / кл.`:t.cost?T(t.cost):`бесплатно`}function Bm(){let e=vm(`dock-tabs`),t=vm(`dock-items`);if(!e||!t)return;let n={roads:`road`,homes:`cottage`,services:`shop`,signs:`signal`};e.innerHTML=u.map(e=>`
    <button type="button" class="tab ${e.id===$.category?`active`:``}" data-act="category" data-cat="${e.id}">
      ${Z(n[e.id]||`info`)}<span>${e.label}</span>
    </button>`).join(``),t.innerHTML=(g[$.category]||[]).map(e=>{let t=!!d[e],n=t?d[e]:h[e];if(!n)return``;let r=t?e:h[e]?.icon||`info`,i=t&&!$.game?.isUnlocked(e),a=zm(e,n),o=t?n.sub:n.hint||``;return`<button type="button" class="item-card ${$.selected===e?`active`:``} ${i?`locked`:``}" data-act="select" data-key="${e}">
      <span class="item-ic">${Z(r)}</span>
      <span class="item-body"><b>${n.name}</b><small>${o}</small><em>${a}</em></span>
      ${i?`<span class="item-lock">${Z(`lock`)}<span>${n.unlockPop} жителей</span></span>`:``}
    </button>`}).join(``),Vm()}function Vm(){let e=$.game;e&&(document.querySelectorAll(`.item-card`).forEach(t=>{let n=t.dataset.key,r=d[n]||h[n];if(!r)return;t.classList.toggle(`active`,$.selected===n);let i=!!d[n]&&!e.isUnlocked(n);t.classList.toggle(`locked`,i),t.classList.toggle(`poor`,!i&&$.screen===`game`&&e.budget<(r.cost||0))}),document.querySelectorAll(`.tab`).forEach(e=>e.classList.toggle(`active`,e.dataset.cat===$.category)),document.querySelectorAll(`.quick-btn`).forEach(e=>e.classList.toggle(`active`,$.selected===e.dataset.key)))}function Hm(){let e=Rm(),t=vm(`tool-hint`);if(t){let n=``;n=e.kind===`inspect`?`<b>Обзор</b> — нажмите на здание или дорогу. Перетаскивание мышью вращает камеру.`:e.kind===`bulldoze`?`<b>Снести</b> — кликните по объекту. Возвращается часть стоимости.${Tm?` Два пальца — камера.`:``}`:e.type===`building`?`<b>${e.cfg.name}</b> — ${e.cfg.desc} <span class="hint-cost">${zm(e.key,e.cfg)}</span>`:`<b>${e.cfg.name}</b> — ${e.cfg.hint}. <span class="hint-cost">${zm(e.key,e.cfg)}</span>`,t.innerHTML=n}document.querySelectorAll(`.item-card`).forEach(e=>e.classList.toggle(`active`,$.selected===e.dataset.key)),document.querySelectorAll(`.quick-btn`).forEach(e=>e.classList.toggle(`active`,$.selected===e.dataset.key))}function Um(e){if(!h[e]&&!d[e])return;let t=$.game;t&&(d[e]&&!t.isUnlocked(e)?km(`${d[e].name} откроется при ${d[e].unlockPop} жителях`,`warn`):(kh(),$.selected=e,h[e]?([`road`,`bridge`,`upgrade`].includes(e)&&($.category=`roads`),[`signal`,`speed40`,`main`].includes(e)&&($.category=`signs`)):$.category=d[e].cat,Bm(),Hm(),Q.showHover([],`none`)))}function Wm(){let e=$.game;if(!e)return;let t=e.getStats(),n=(e,t)=>{let n=vm(e);n&&n.textContent!==t&&(n.textContent=t)};n(`st-money`,T(t.budget)),n(`st-income`,`${t.incomePerMin>=0?`+`:``}${T(Math.round(t.incomePerMin))}/мин`),n(`st-pop`,E(t.pop)),n(`st-flow`,`${Math.round((t.flow??1)*100)}%`),n(`st-cars`,E(t.cars)),n(`st-buses`,t.buses?`авто · ${t.buses} авт.`:`авто`),n(`mini-time`,D(t.time)),n(`hud-city-name`,e.name||`Новый город`);let r=vm(`hud-mode`);if(r){let t=(b[e.mode]||b.hard).name;r.textContent!==t&&(r.textContent=t,r.className=`tag ${e.mode}`)}let i=vm(`stat-flow`);i&&(i.dataset.level=t.flow>=.55?`good`:t.flow>=.25?`warn`:`bad`);let a=vm(`stat-jam`);if(a){let r=e.mode===`hard`;if(a.style.display=r?``:`none`,r){n(`st-jam`,D(Math.max(0,300-t.jamSec))),n(`st-jam-label`,t.jamActive?`ГОРОД В ПРОБКЕ`:`запас до коллапса`);let e=vm(`jam-bar-fill`);e&&(e.style.width=`${Math.min(100,t.jamSec/300*100).toFixed(1)}%`),a.classList.toggle(`active`,t.jamActive)}}wm.classList.toggle(`jam-active`,e.mode===`hard`&&t.jamActive);let o=vm(`btn-pause`);o&&(o.innerHTML=Z($.paused||e.status!==`active`?`play`:`pause`))}function Gm(){let e=$.game,t=vm(`plan-card`);if(!e||!t)return;let n=0,r=0,i=0,a=0;for(let t of e.buildingOrder)d[t.type].cat===`homes`&&n++,[`shop`,`kiosk`,`farm`,`bath`,`factory`].includes(t.type)&&r++;for(let t of e.tiles)for(let e of t)e.k===`road`&&a++;i=a;let o=e.stats.trips||0,c=[{done:i>0,text:`Проложите первые дороги`,tip:`Вкладка «Дороги» → «Дорога», тяните по земле`},{done:n>0,text:`Постройте жильё`,tip:`Дом приводит жителей, налоги и автомобили`},{done:r>0,text:`Постройте магазин или производство`,tip:`Жителям нужны места для поездок и работы`},{done:!!e.busSystemActive,text:`Запустите автобусный маршрут`,tip:`Две остановки на связанных дорогах`},{done:o>0&&(e.flow>.35||e.pop<10),text:`Держите транспорт в движении`,tip:`Расширяйте узкие места и ставьте светофоры`}],l=c.findIndex(e=>!e.done),u=c.filter(e=>e.done).length,f=`
    <div class="card-head"><span>${$.mode===`hard`?`План развития`:`Развитие города`}</span><span class="plan-count">${u}/${c.length}</span></div>
    <ul class="plan-list">
      ${c.map((e,t)=>`<li class="${e.done?`done`:t===l?`now`:``}">
        <span class="plan-check">${e.done?Z(`check`):`<i>${t+1}</i>`}</span>
        <span class="plan-body"><b>${e.text}</b>${t===l?`<small>${e.tip}</small>`:``}</span>
      </li>`).join(``)}
    </ul>
    ${$.mode===`hard`?`<div class="plan-note danger">${Z(`jam`)}<span>Если движение встанет и продержится 5 минут подряд — город остановится.</span></div>`:`<div class="plan-note">${Z(`leaf`)}<span>Бесконечный режим: стройте город любого размера без риска проиграть.</span></div>`}
  `;f!==$.planHtml&&($.planHtml=f,t.innerHTML=f)}function Km(){let e=$.game,t=vm(`inspect-card`);if(!e||!t)return;if(!$.inspectTile){t.classList.contains(`hidden`)||(t.classList.add(`hidden`),$.inspectHtml=``,$.lastInspectKey=``);return}let{gx:n,gz:r}=$.inspectTile,i=e.tileAt(n,r);if(!i){$.inspectTile=null,t.classList.add(`hidden`);return}let a=``,o=`${n},${r}`;if(i.bId){let n=e.buildings.get(i.bId);if(!n){$.inspectTile=null,t.classList.add(`hidden`);return}let r=d[n.type],o=r.cat===`homes`,c=o?[...e.vehicles.values()].filter(e=>e.kind===`car`&&e.homeId===n.id):[],l=n.slots.filter(e=>!e.by).length,u=[];o?(u.push([`Жители`,`${E(r.capacity)} чел.`]),u.push([`Автомобили`,`${c.length} шт.`]),u.push([`Парковка`,`${l} из ${n.slots.length} своб.`]),u.push([`Налог`,`${T(r.tax)} / 20 с`])):n.type===`busstop`?(u.push([`Маршрут`,e.busSystemActive?`активен`:`нужны 2 связанные остановки`]),u.push([`Ожидают`,`${n.waiting||0} чел.`]),u.push([`Автобусы`,`${[...e.vehicles.values()].filter(e=>e.kind===`bus`).length} шт.`]),u.push([`Посадки`,E(e.stats.busRides||0)])):(u.push([`Доход`,`${T(r.income)} / ${Math.round((r.interval||2e4)/1e3)} с`]),u.push([`Рабочих мест`,`${r.job||0}`]),u.push([`Парковка`,`${l} из ${n.slots.length} своб.`]),u.push([`Посетителей`,`${e.vehicles.size?[...e.vehicles.values()].filter(e=>e.destId===n.id).length:0} в пути`]));let f=Math.round(r.cost*.4);a=`<div class="inspect-head"><div><span class="inspect-kicker">${o?`Жильё`:n.type===`busstop`?`Транспорт`:`Сервис`}</span><h3>${r.name}</h3></div><button type="button" class="icon-btn ghost" data-act="close-inspect" title="Закрыть">${Z(`close`)}</button></div>
      <div class="inspect-rows">${u.map(([e,t])=>`<div><span>${e}</span><b>${t}</b></div>`).join(``)}</div>
      <div class="inspect-actions"><button type="button" class="btn danger-ghost" data-act="inspect-bulldoze">${Z(`bulldoze`)}<span>Снести (+${T(f)})</span></button></div>`}else if(i.k===`road`){let t=`t:${n},${r}`,o=e.nodes.get(t),c=i.lanes||2,l=c>=4?0:c===2?1800:2600,u=i.sign?h[i.sign]?.name||i.sign:`нет`;a=`<div class="inspect-head"><div><span class="inspect-kicker">${i.bridge?`Мост`:`Дорога`}</span><h3>${i.bridge?`Мостовая переправа`:`Участок дороги`}</h3></div><button type="button" class="icon-btn ghost" data-act="close-inspect" title="Закрыть">${Z(`close`)}</button></div>
      <div class="inspect-rows">
        <div><span>Полос</span><b>${c} ${c===3?`(реверсивная)`:``}</b></div>
        <div><span>Знак</span><b>${u}</b></div>
        <div><span>Транспорт рядом</span><b>${o?[...e.vehicles.values()].filter(e=>e.edgeId===`${o.id}>${o.id}`||e.edgeId&&e.edgeId.split(`>`).includes(o.id)).length:0}</b></div>
      </div>
      <div class="inspect-actions">
        ${c<4?`<button type="button" class="btn primary-ghost" data-act="inspect-upgrade">${Z(`lanes`)}<span>+ Полоса (${T(l)})</span></button>`:``}
        <button type="button" class="btn danger-ghost" data-act="inspect-bulldoze">${Z(`bulldoze`)}<span>Снести</span></button>
      </div>`}else a=i.k===`interchange`?`<div class="inspect-head"><div><span class="inspect-kicker">Развязка</span><h3>Кольцевой перекрёсток</h3></div><button type="button" class="icon-btn ghost" data-act="close-inspect" title="Закрыть">${Z(`close`)}</button></div>
      <div class="inspect-rows"><div><span>Пропускная способность</span><b>высокая</b></div><div><span>Подключение</span><b>со всех 4 сторон</b></div></div>
      <div class="inspect-actions"><button type="button" class="btn danger-ghost" data-act="inspect-bulldoze">${Z(`bulldoze`)}<span>Снести (+${T(Math.round(h.interchange.cost*.35))})</span></button></div>`:`<div class="inspect-head"><div><span class="inspect-kicker">Участок</span><h3>${i.k===`water`?`Река`:`Свободная земля`}</h3></div><button type="button" class="icon-btn ghost" data-act="close-inspect" title="Закрыть">${Z(`close`)}</button></div>
      <p class="inspect-note">${i.k===`water`?`Через реку можно перекинуть мост: выберите «Мост» во вкладке «Дороги».`:`Постройте рядом дорогу, чтобы возвести здесь здание. Площадь участка 8 × 8 м.`}</p>`;a!==$.inspectHtml&&($.inspectHtml=a,$.lastInspectKey=o,t.innerHTML=a),t.classList.remove(`hidden`)}var qm=null,Jm=null,Ym=null,Xm=-1,Zm=-1;function Qm(){let e=vm(`minimap`);e&&(qm=e.getContext(`2d`),Jm||(Jm=document.createElement(`canvas`),Jm.width=Jm.height=288,Ym=Jm.getContext(`2d`)),e.addEventListener(`click`,t=>{if(!$.game)return;let n=e.getBoundingClientRect(),r=Math.max(0,Math.min(319,Math.floor((t.clientX-n.left)/n.width*320))),i=Math.max(0,Math.min(319,Math.floor((t.clientY-n.top)/n.height*320)));Q.focusTile(r,i)}))}function $m(e){let t=.9;Ym.clearRect(0,0,288,288),Ym.fillStyle=`#6f9a58`,Ym.fillRect(0,0,288,288);for(let n=0;n<320;n++)for(let r=0;r<320;r++){let i=e.tiles[n]?.[r];if(i&&(i.k===`water`?(Ym.fillStyle=`#4a90b4`,Ym.fillRect(r*t,n*t,1.25,1.25)):i.k===`road`?(Ym.fillStyle=i.bridge?`#b9c1c8`:`#3b4249`,Ym.fillRect(r*t,n*t,1.2,1.2)):i.k===`interchange`&&(Ym.fillStyle=`#4b535a`,Ym.fillRect(r*t,n*t,1.2,1.2)),i.bId)){let a=e.buildings.get(i.bId);a&&(Ym.fillStyle=a.type===`busstop`?`#ffd45c`:d[a.type].cat===`homes`?`#f1e3c2`:`#ef9a5a`,Ym.fillRect(r*t,n*t,1.3,1.3))}}Xm=e.vers,Zm=e.buildingOrder.length}function eh(){let e=$.game;if(!e||!qm||!vm(`minimap`))return;let t=qm,n=.9;if(!Jm)return;(Xm!==e.vers||Zm!==e.buildingOrder.length)&&$m(e),t.clearRect(0,0,288,288),t.drawImage(Jm,0,0);for(let r of e.vehicles.values()){let e=(r.x/8+160)*n,i=(r.z/8+160)*n;r.kind===`bus`?(t.fillStyle=`#ffcc33`,t.fillRect(e-2.2,i-2.2,4.4,4.4)):(t.fillStyle=r.state===`drive`||r.state===`transition`?`#ffffff`:`#c7d2d9`,t.fillRect(e-1.1,i-1.1,2.2,2.2))}let r=Q.cur,i=(r.tx/8+160)*n,a=(r.tz/8+160)*n,o=Math.max(7,Math.min(288*.46,r.dist*.42*(n/6)));t.strokeStyle=`rgba(255,214,107,0.95)`,t.lineWidth=2.5,t.beginPath(),t.ellipse(i,a,o,o*.78,0,0,Math.PI*2),t.stroke(),t.fillStyle=`rgba(255,214,107,0.12)`,t.fill()}var th=new Set([`road`,`bridge`,`upgrade`,`bulldoze`]),nh=th;function rh(){let e=$.game;if(!e||e.status!==`active`)return!1;try{return Em.save(e),!0}catch{return!1}}function ih(){let e=vm(`btn-save`);e&&(e.classList.add(`flash`),window.setTimeout(()=>e.classList.remove(`flash`),900))}function ah(e=!1){let t=$.game;if(!t)return!1;if(t.status!==`active`)return e||km(`Партия завершена — результат уже в архиве`,`warn`,2200),!1;try{return Em.save(t),e||km(`Город сохранён`,`success`,2e3),ih(),!0}catch{return e||km(`Не удалось сохранить город`,`danger`,2400),!1}}function oh(){document.querySelectorAll(`.speed-btn`).forEach(e=>e.classList.toggle(`active`,Number(e.dataset.speed)===$.speed))}function sh(e){let t=$.game;t&&t.status===`active`&&!$.modal&&($.speed=Math.max(1,Math.min(3,e|0)),$.paused=!1,oh(),Wm())}function ch(){let e=vm(`btn-pause`);if(!e)return;let t=$.game,n=$.paused||!!$.modal||t?.status!==`active`;e.innerHTML=Z(n?`play`:`pause`),e.classList.toggle(`active`,n)}function lh(e=null){let t=$.game;t&&t.status===`active`&&!$.modal&&($.paused=e===null?!$.paused:!!e,ch(),Wm())}function uh(e,t={}){$.modal||($.modalBeforePause=$.paused,$.screen===`game`&&$.game?.status===`active`&&!$.paused&&($.paused=!0)),$.modal=t.id||`modal`,$.modalClosable=t.closable!==!1,$.modalOnClose=t.onClose||null,Sm.innerHTML=`<div class="modal-overlay" data-overlay="1"><div class="modal-wrap">${e}</div></div>`;let n=Sm.firstElementChild;n&&requestAnimationFrame(()=>n.classList.add(`show`)),ch(),Wm()}function dh(e=!1){if(!$.modal||!e&&!$.modalClosable)return;let t=$.modalOnClose;$.modal=null,$.modalOnClose=null,$.modalClosable=!0;let n=Sm.firstElementChild;n?(n.classList.remove(`show`),window.setTimeout(()=>{$.modal||(Sm.innerHTML=``)},170)):Sm.innerHTML=``,$.screen===`game`&&$.game?.status===`active`&&($.paused=$.modalBeforePause),ch(),typeof t==`function`&&t()}function fh(){let e=$.game;if(!e)return;let t=b[e.mode]||b.hard;uh(`
    <div class="modal-card menu-card">
      <div class="modal-top">
        <div class="modal-ico">${Z(`settings`)}</div>
        <button type="button" class="icon-btn ghost" data-act="close-modal" title="Продолжить">${Z(`close`)}</button>
      </div>
      <h2>Меню города</h2>
      <p class="modal-sub">«${Om(e.name)}» · ${t.name} · в игре ${D(e.time)}</p>
      <div class="menu-grid">
        <button type="button" class="menu-item primary" data-act="menu-continue">${Z(`play`)}<span><b>Продолжить</b><small>Вернуться в город</small></span></button>
        <button type="button" class="menu-item" data-act="save">${Z(`save`)}<span><b>Сохранить город</b><small>Записать текущее состояние</small></span></button>
        <button type="button" class="menu-item" data-act="controls" data-from="menu">${Z(`info`)}<span><b>Управление и правила</b><small>Мышь, клавиатура и сенсор</small></span></button>
        <button type="button" class="menu-item" data-act="menu-lobby">${Z(`home`)}<span><b>В главное меню</b><small>Город сохранится автоматически</small></span></button>
      </div>
      <div class="menu-foot">${Z(`save`)} Автосохранение каждые 20 секунд</div>
    </div>`,{id:`menu`})}function ph(e=!1){uh(`
    <div class="modal-card help-card">
      <div class="modal-top">
        <div class="modal-ico">${Z(`info`)}</div>
        <button type="button" class="icon-btn ghost" data-act="close-modal" title="Закрыть">${Z(`close`)}</button>
      </div>
      <h2>Управление и правила</h2>
      <div class="help-grid">
        <section class="help-block">
          <h3>${Z(`cursor`)} Мышь и клавиатура</h3>
          <ul>
            <li><b>ЛКМ</b> — построить, выбрать, поставить знак. С выбранной «Дорогой», «Мостом», «+ Полосой» или «Снести» можно вести мышь, чтобы строить/сносить серию клеток.</li>
            <li><b>ЛКМ с перетаскиванием</b> (в «Обзоре», на зданиях и знаках) — вращение камеры. <b>ПКМ</b> — тоже вращение.</li>
            <li><b>СКМ</b> или <b>Shift + ЛКМ</b> — перемещение камеры. <b>Колесо</b> — масштаб.</li>
            <li><b>W A S D</b> / стрелки — двигать камеру, <b>Q / E</b> — поворот, <b>+ / −</b> — масштаб.</li>
            <li><b>Пробел</b> — пауза, <b>1 2 3</b> — скорость, <b>Esc</b> — меню.</li>
          </ul>
        </section>
        <section class="help-block">
          <h3>${Z(`expand`)} Сенсорные экраны</h3>
          <ul>
            <li><b>Касание</b> — постройка, выбор здания или клетки в «Обзоре».</li>
            <li><b>Один палец</b> — рисует дорогу/сносит выбранным инструментом; в «Обзоре» и на точечных инструментах перетаскивание вращает камеру.</li>
            <li><b>Два пальца</b> — перемещение, щипок для масштаба и поворот двумя пальцами.</li>
            <li>Кнопки <b>+ − ⟲ ⟳</b> и прицел справа — камера и быстрый возврат к центру города.</li>
          </ul>
        </section>
        <section class="help-block">
          <h3>${Z(`jam`)} Режим «Испытание»</h3>
          <p>Если движение полностью встанет (меньше 16% машин двигаются, на дороге хотя бы 5 автомобилей) и продержится так <b>300 секунд подряд</b>, город остановится и партия завершится. Светофоры, расширение дорог, дублирующие маршруты и автобусы помогают разгрузить улицы.</p>
        </section>
        <section class="help-block">
          <h3>${Z(`leaf`)} «Бесконечный город»</h3>
          <p>Тот же город и экономика, но без поражения: пробки не завершают игру. Стройте, экспериментируйте и сохраняйте город в любой момент. В обоих режимах прогресс хранится в браузере.</p>
        </section>
      </div>
    </div>`,{id:`help`,onClose:e?fh:null})}function mh(e=!1){let t=$.game;if(!t)return;if($.gameOverShown=!0,$.paused=!0,$.drag=null,$.stroke=null,$.tapPlan=null,$.gesture=null,$.keys.clear(),Th(),wm.classList.remove(`jam-active`),t.status===`failed`)try{Em.save(t)}catch{}let n=t.getStats(),r=(b[t.mode]||b.hard).name;Sm.innerHTML=`
    <div class="modal-overlay gameover-overlay show">
      <div class="modal-wrap">
        <div class="modal-card gameover-card">
          <div class="go-badge">${Z(`jam`)}</div>
          <span class="go-kicker">${e?`Сохранённая партия`:`Испытание провалено`}${r===`Испытание`?``:` · `+r}</span>
          <h2>Город остановился</h2>
          <p class="modal-sub">Движение полностью встало и не восстановилось за 5 минут. «${Om(t.name)}» прожил ${D(t.time)}, но улицы не выдержали потока.</p>
          <div class="go-stats">
            <div><span>Население</span><b>${E(n.pop)}</b></div>
            <div><span>Поездок</span><b>${E(t.stats.trips||0)}</b></div>
            <div><span>Автомобилей</span><b>${E(n.cars)}</b></div>
            <div><span>Бюджет</span><b>${T(n.budget)}</b></div>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn ghost" data-act="gameover-lobby">${Z(`home`)}<span>В главное меню</span></button>
            <button type="button" class="btn primary" data-act="gameover-new">${Z(`play`)}<span>Новый город</span></button>
          </div>
        </div>
      </div>
    </div>`,$.modal=`gameover`,$.modalClosable=!1,$.modalOnClose=null,Wm()}function hh(){let e=$.game;if(!e)return;let t=e.drainEvents();if(t.length)for(let e of t)e.type===`unlock`?(km(`Открыто новое здание: ${e.name}`,`success`,3600),$.planHtml=``,Bm(),Hm()):e.type===`jamStart`?km(`Пробка! Если движение не восстановится за 5 минут — город остановится.`,`danger`,5200):e.type===`jamEnd`?km(`Движение восстановилось — отсчёт пробки сброшен.`,`success`,2600):e.type===`busLaunched`?(km(`Автобусный маршрут запущен: ${e.count} авт. · ${e.stops} остановок`,`success`,3600),$.planHtml=``):e.type===`busUnavailable`?km(`Остановки есть, но между ними нет дороги — автобус не вышел.`,`warn`,3200):e.type===`gameover`&&($.gameOverShown||mh(!1));$.game&&$.game.status===`failed`&&!$.gameOverShown&&mh(!1)}function gh(e,t){if(!Q||$.screen!==`game`||!$.game||$.modal)return;let n=Q.screenToTile(e,t,!0);if($.hoverTile=n,!n){Q.showHover([],`none`);return}let r=$.game,i=Rm(),a=r.tileAt(n.gx,n.gz);if(!a){Q.showHover([],`none`);return}let c=[{gx:n.gx,gz:n.gz}];if(i.kind===`inspect`)Q.showHover(c,`sel`);else if(i.kind===`bulldoze`)a.bId||a.k===`road`||a.k===`interchange`?Q.showHover(c,`bad`):Q.showHover([],`none`);else if(i.kind===`road`){let e=a.k===`grass`&&!a.bId&&r.budget>=h.road.cost;Q.showHover(c,e?`ok`:`bad`)}else if(i.kind===`bridge`){let e=a.k===`water`?h.bridge.cost:h.road.cost,t=(a.k===`water`||a.k===`grass`)&&!a.bId&&r.budget>=e;Q.showHover(c,t?`ok`:`bad`)}else if(i.kind===`upgrade`){let e=a.lanes||2,t=a.k===`road`&&e<4&&r.budget>=r.upgradeCost(a);Q.showHover(c,t?`ok`:`bad`)}else if(i.kind===`sign`){let e=a.k===`road`&&a.sign!==i.cfg.sign&&r.budget>=i.cfg.cost;Q.showHover(c,e?`ok`:`bad`)}else if(i.kind===`interchange`){let e=[],t=r.budget>=h.interchange.cost;for(let i=-1;i<=1;i++)for(let a=-1;a<=1;a++){let c=n.gx+a,l=n.gz+i;if(!o(c,l)){t=!1;continue}e.push({gx:c,gz:l});let u=r.tileAt(c,l);(!u||u.k!==`grass`||u.bId)&&(t=!1)}Q.showHover(e,t?`ok`:`bad`)}else if(i.kind===`building`){let e=i.cfg,t=r.findPlacementNear(i.key,n.gx,n.gz),a=(t.cells||[]).map(([e,t])=>({gx:e,gz:t}));if(!a.length){Q.showHover([],`none`);return}let o=t.ok&&r.isUnlocked(i.key)&&r.budget>=e.cost;Q.showHover(a,o?`ok`:`bad`)}else Q.showHover([],`none`)}function _h(){$.mouseInside&&!$.drag&&!$.stroke&&$.screen===`game`&&gh($.mouse.x,$.mouse.y)}function vh(e,t,n={}){let r=$.game;if(!r||r.status!==`active`)return{ok:!1};let i=Rm(),a={ok:!1,reason:``};return i.kind===`road`?a=r.placeRoad(e,t,!1):i.kind===`bridge`?a=r.placeRoad(e,t,!0):i.kind===`upgrade`?a=r.upgradeRoad(e,t):i.kind===`interchange`?a=r.placeInterchange(e,t):i.kind===`sign`?a=r.placeSign(e,t,i.cfg.sign):i.kind===`building`?a=r.placeBuildingNear(i.key,e,t):i.kind===`bulldoze`&&(a=r.bulldoze(e,t)),a.ok?(n.quiet||(i.kind===`bulldoze`?a.refund&&km(`Снесено · +${T(a.refund)}`,`info`,1600):i.kind===`building`?km(`${i.cfg.name} построен`,`success`,1600):i.kind===`interchange`?km(`Кольцевая развязка готова — подведите к ней дороги`,`success`,2800):i.kind===`sign`&&km(`${i.cfg.name} установлен`,`success`,1500)),$.inspectTile&&($.inspectHtml=``,$.game?.status===`active`&&Km()),Vm(),a):(!n.quiet&&a.reason&&!($.stroke&&i.kind===`bulldoze`)&&Am(a.reason),a)}function yh(e){e&&$.screen===`game`&&$.game&&!$.modal&&(Rm().kind===`inspect`?($.inspectTile={gx:e.gx,gz:e.gz},$.inspectHtml=``,Km()):vh(e.gx,e.gz))}function*bh(e,t){let n=e.gx,r=e.gz,i=t.gx,a=t.gz,o=Math.abs(i-n),c=n<i?1:-1,l=-Math.abs(a-r),u=r<a?1:-1,d=o+l;for(let e=0;e<256&&(yield{gx:n,gz:r},n!==i||r!==a);e++){let e=2*d;e>=l&&(d+=l,n+=c),e<=o&&(d+=o,r+=u)}}function xh(e,t){let n=[],r=new Set,i=e=>{let t=`${e.gx},${e.gz}`;r.has(t)||(r.add(t),n.push(e))},a=Math.abs(t.gx-e.gx)>=Math.abs(t.gz-e.gz)?{gx:t.gx,gz:e.gz}:{gx:e.gx,gz:t.gz};for(let t of bh(e,a))i(t);for(let e of bh(a,t))i(e);return n}function Sh(e,t){let n=$.game,r=n?.tileAt(t.gx,t.gz);if(!r)return{ok:!1,cost:0};if(e.kind===`road`)return{ok:r.k===`grass`&&!r.bId,cost:h.road.cost};if(e.kind===`bridge`)return r.bId||r.k!==`water`&&r.k!==`grass`?{ok:!1,cost:0}:{ok:!0,cost:r.k===`water`?h.bridge.cost:h.road.cost};if(e.kind===`upgrade`){let e=r.lanes||2;return{ok:r.k===`road`&&e<4,cost:n.upgradeCost(r)}}return e.kind===`bulldoze`?{ok:!!(r.bId||r.k===`road`||r.k===`interchange`),cost:0}:{ok:!1,cost:0}}function Ch(e,t){let n=0,r=0;for(let i of t){let t=Sh(e,i);t.ok||r++,n+=t.cost}return{cost:n,bad:r,affordable:($.game?.budget??0)>=n}}function wh(e,t,n=`draft`){let r=vm(`plan-chip`),{cost:i,bad:a,affordable:o}=Ch(e,t),c=a===0&&o;if(Q.showHover(t,c?`ok`:`bad`),!r)return;let l=vm(`plan-chip-text`);if(l){let r=n===`tap`?`Коснитесь конца`:`Чертёж`;l.innerHTML=`<b>${Om(e.cfg.name)}</b> · ${r}: ${t.length} кл. · ${i?`−`+T(i):`бесплатно`}${a?` · <em>${a} нельзя</em>`:``}`}r.classList.remove(`hidden`),r.classList.toggle(`bad`,!c)}function Th(){let e=vm(`plan-chip`);e&&e.classList.add(`hidden`)}function Eh(e,t=`drag`){let n=Rm();return th.has(n.kind)?($.tapPlan=null,$.stroke={mode:t,tool:$.selected,start:{gx:e.gx,gz:e.gz},cells:[{gx:e.gx,gz:e.gz}],startedAt:performance.now()},wh(n,$.stroke.cells,t),!0):!1}function Dh(e){let t=$.stroke;if(!t)return;let n=Rm();if(t.tool!==$.selected){kh();return}let r=n.kind===`road`||n.kind===`bridge`||n.kind===`upgrade`?xh(t.start,e):[...bh(t.start,e)];r.length>192&&(r.length=192),t.cells=r,wh(n,r,t.mode)}function Oh(){let e=$.stroke;if(!e)return;let t=Rm();if(e.tool!==$.selected){kh();return}$.stroke=null,Th(),Q.showHover([],`none`);let n=0,r=0,i=0,a=``;for(let t of e.cells){let e=vh(t.gx,t.gz,{quiet:!0});e.ok?(n++,r+=e.cost||0,i+=e.refund||0):e.reason&&!a&&(a=e.reason)}n?(t.kind===`bulldoze`?(i||n>1)&&km(`Снесено: ${n} · +${T(i)}`,`info`,2200):(n>1||r>0)&&km(`${t.cfg.name}: ${n} кл. · −${T(r)}${n<e.cells.length?` · ${e.cells.length-n} пропущено`:``}`,`success`,2200),$.inspectTile&&($.inspectHtml=``,Km()),Hm()):a&&Am(a)}function kh(){$.stroke=null,$.tapPlan=null,Th(),Q&&Q.showHover([],`none`)}function Ah(e){return Eh(e,`drag`)}function jh(e){Dh(e)}function Mh(e){if(!e)return;let t=Rm();if(!th.has(t.kind)||t.kind===`bulldoze`){yh(e);return}let n=performance.now();if($.stroke&&$.stroke.mode===`tap`&&$.stroke.tool===$.selected){if(n-$.stroke.startedAt>12e3){Eh(e,`tap`);return}Dh(e),Oh()}else $.stroke&&kh(),Eh(e,`tap`)}function Nh(e){let t=$.game,n=$.inspectTile;if(!t||!n||$.modal)return;let r;r=e===`upgrade`?t.upgradeRoad(n.gx,n.gz):t.bulldoze(n.gx,n.gz),r.ok?(e===`bulldoze`?(km(`Снесено${r.refund?` · +`+T(r.refund):``}`,`info`,1700),$.inspectTile=null):km(`Дорога расширена`,`success`,1400),$.inspectHtml=``,Km(),Vm(),Bm()):r.reason&&Am(r.reason)}function Ph(){Q&&(Q.orbit=!1,Q.desired.tx=t.tx,Q.desired.tz=t.tz,Q.desired.az=.52,Q.desired.el=.64,Q.desired.dist=window.innerWidth<800?240:190,_h())}function Fh(e=!0){if(!Q)return;let t=window.innerWidth<900;Q.orbit=!1,Q.desired.tx=30,Q.desired.tz=8,Q.desired.dist=t?235:152,Q.desired.az=.58,Q.desired.el=t?.52:.4,e&&(Q.cur={...Q.desired})}function Ih(){!vm(`touch-controls`)&&xm&&xm.insertAdjacentHTML(`beforeend`,`
    <div class="touch-controls" id="touch-controls" aria-label="Камера">
      <button type="button" class="touch-btn" data-act="cam-zoom-in" title="Приблизить" aria-label="Приблизить">+</button>
      <button type="button" class="touch-btn" data-act="cam-zoom-out" title="Отдалить" aria-label="Отдалить">−</button>
      <button type="button" class="touch-btn" data-act="cam-rot-l" title="Повернуть влево" aria-label="Повернуть влево">⟲</button>
      <button type="button" class="touch-btn" data-act="cam-rot-r" title="Повернуть вправо" aria-label="Повернуть вправо">⟳</button>
      <button type="button" class="touch-btn wide" data-act="cam-home" title="Центр города" aria-label="Центр города">${Z(`target`)}</button>
    </div>`)}function Lh(){let e=[...$.touchPointers.values()];if(e.length<2)return null;let[t,n]=e,r=n.x-t.x,i=n.y-t.y;return{midX:(t.x+n.x)/2,midY:(t.y+n.y)/2,dist:Math.hypot(r,i),angle:Math.atan2(i,r)}}function Rh(){let e=Lh();e?($.gesture={prevMidX:e.midX,prevMidY:e.midY,prevDist:e.dist,prevAngle:e.angle},Q&&(Q.orbit=!1)):$.gesture=null}function zh(){$.drag=null,$.stroke=null,$.tapPlan=null,$.gesture=null,$.touchPointers.clear(),Th()}function Bh(e){if($.screen===`game`&&$.game&&!$.modal&&e.target===ym&&$.game.status===`active`){if(e.pointerType===`mouse`){if(e.preventDefault(),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),$.mouse.x=e.clientX,$.mouse.y=e.clientY,$.mouseInside=!0,e.button===2){$.drag={mode:`orbit`,lastX:e.clientX,lastY:e.clientY,button:2};return}if(e.button===1||e.button===0&&e.shiftKey){e.preventDefault(),$.drag={mode:`pan`,lastX:e.clientX,lastY:e.clientY,button:e.button};return}if(e.button!==0)return;let t=Rm(),n=Q.screenToTile(e.clientX,e.clientY,!0);if(nh.has(t.kind)&&n){try{ym.setPointerCapture(e.pointerId)}catch{}Ah(n),$.drag={mode:`paint`,pointerId:e.pointerId};return}try{ym.setPointerCapture(e.pointerId)}catch{}$.drag={mode:`maybe-orbit`,pointerId:e.pointerId,button:0,lastX:e.clientX,lastY:e.clientY,startX:e.clientX,startY:e.clientY,moved:!1,tile:n,clickable:!0}}else if(e.pointerType===`touch`){e.preventDefault(),document.activeElement&&document.activeElement.blur&&document.activeElement.blur(),$.touchPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{ym.setPointerCapture(e.pointerId)}catch{}if($.touchPointers.size===1){let t=Rm(),n=Q.screenToTile(e.clientX,e.clientY,!0);$.gesture=null,$.drag={mode:`touch-pending`,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,lastX:e.clientX,lastY:e.clientY,tile:n,toolKind:t.kind,painting:!1,moved:!1},n&&gh(e.clientX,e.clientY)}else $.touchPointers.size===2&&($.drag&&=null,kh(),Rh(),$.mouseInside=!1)}}}function Vh(e){if($.screen!==`game`||!$.game||!Q)return;if(e.pointerType===`mouse`){if($.mouse.x=e.clientX,$.mouse.y=e.clientY,!$.drag&&!$.stroke){$.mouseInside=e.target===ym;return}let t=$.drag;if(t){if(t.mode===`paint`){let t=Q.screenToTile(e.clientX,e.clientY,!0);t&&jh(t);return}if(t.mode===`maybe-orbit`){let n=e.clientX-t.lastX,r=e.clientY-t.lastY;!t.moved&&Math.hypot(e.clientX-t.startX,e.clientY-t.startY)>6&&(t.moved=!0),t.moved&&(t.mode=`orbit`,Q.rotateBy(-n*.0055,-r*.0038),t.lastX=e.clientX,t.lastY=e.clientY,$.mouseInside=!1);return}let n=e.clientX-t.lastX,r=e.clientY-t.lastY;t.lastX=e.clientX,t.lastY=e.clientY,t.mode===`orbit`?Q.rotateBy(-n*.0055,-r*.0038):t.mode===`pan`&&Q.panPixels(n,r),$.mouseInside=!1;return}if($.stroke){let t=Q.screenToTile(e.clientX,e.clientY,!0);t&&jh(t)}return}if(e.pointerType!==`touch`)return;let t=$.touchPointers.get(e.pointerId);if(t&&(t.x=e.clientX,t.y=e.clientY),$.gesture&&$.touchPointers.size>=2){let e=Lh();if(!e||e.dist<4)return;let t=$.gesture;t.prevDist>4&&(Q.desired.dist=Math.max(15,Math.min(900,Q.desired.dist*(t.prevDist/e.dist))));let n=e.midX-t.prevMidX,r=e.midY-t.prevMidY;Math.abs(n)+Math.abs(r)>.01&&Q.panPixels(n,r);let i=e.angle-t.prevAngle;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;Math.abs(i)<.6&&(Q.desired.az-=i*.85),Q.orbit=!1,t.prevMidX=e.midX,t.prevMidY=e.midY,t.prevDist=e.dist,t.prevAngle=e.angle;return}let n=$.drag;if(!n||n.pointerId!==e.pointerId)return;if(!n.moved){if(Math.hypot(e.clientX-n.startX,e.clientY-n.startY)<=8)return;n.moved=!0,Q&&Q.showHover([],`none`)}let r=e.clientX-n.lastX,i=e.clientY-n.lastY;n.lastX=e.clientX,n.lastY=e.clientY,Q.rotateBy(-r*.0065,-i*.0045),$.mouseInside=!1}function Hh(e){if($.screen===`game`&&$.game){if(e.pointerType===`touch`){if($.touchPointers.delete(e.pointerId),$.gesture)$.touchPointers.size<2&&($.gesture=null,$.drag=null,kh());else if($.drag&&$.drag.pointerId===e.pointerId){let t=$.drag;$.drag=null,e.type!==`pointercancel`&&t.painting?Oh():e.type!==`pointercancel`&&!t.moved&&t.mode===`touch-pending`&&Mh(t.tile),!$.stroke&&Q&&Q.showHover([],`none`)}$.touchPointers.size===0&&($.gesture=null)}else if(e.pointerType===`mouse`){let t=$.drag;t?($.drag=null,e.type!==`pointercancel`&&t.mode===`paint`?Oh():e.type!==`pointercancel`&&t.mode===`maybe-orbit`&&!t.moved&&t.clickable?yh(t.tile):$.stroke&&kh(),!$.stroke&&Q&&Q.showHover([],`none`)):$.stroke&&Oh()}}}function Uh(e){if($.screen!==`game`||$.modal||!Q)return;e.preventDefault();let t=Math.exp(Math.max(-70,Math.min(70,e.deltaY))*.0015);Q.zoomBy(t),_h()}function Wh(){ym.addEventListener(`contextmenu`,e=>e.preventDefault()),ym.addEventListener(`pointerdown`,Bh),window.addEventListener(`pointermove`,Vh,{passive:!1}),window.addEventListener(`pointerup`,Hh),window.addEventListener(`pointercancel`,Hh),ym.addEventListener(`wheel`,Uh,{passive:!1}),ym.addEventListener(`pointerleave`,()=>{$.screen===`game`&&!$.drag&&!$.stroke&&($.mouseInside=!1,Q&&Q.showHover([],`none`))}),window.addEventListener(`blur`,zh),window.addEventListener(`resize`,()=>{Q&&Q.resize()}),window.addEventListener(`orientationchange`,()=>{window.setTimeout(()=>{Q&&Q.resize()},200)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&$.screen===`game`&&$.game?.status===`active`&&rh()}),window.addEventListener(`pagehide`,()=>{$.screen===`game`&&$.game?.status===`active`&&rh()})}function Gh(e){let t=(e.target&&e.target.tagName||``).toLowerCase();if(t===`input`||t===`textarea`){e.code===`Enter`&&$.screen===`lobby`&&Pm();return}if(e.code===`Escape`){if(e.preventDefault(),$.modal){dh();return}$.screen===`game`&&$.game&&fh();return}if($.screen!==`game`||!$.game||$.modal)return;let n=e.code;n===`Space`?(e.preventDefault(),e.repeat||lh()):n===`Digit1`||n===`Numpad1`?sh(1):n===`Digit2`||n===`Numpad2`?sh(2):n===`Digit3`||n===`Numpad3`?sh(3):[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyQ`,`KeyE`,`Equal`,`Minus`,`NumpadAdd`,`NumpadSubtract`].includes(n)&&(e.preventDefault(),$.keys.add(n),(n===`Equal`||n===`NumpadAdd`)&&(Q.zoomBy(.92),_h()),(n===`Minus`||n===`NumpadSubtract`)&&(Q.zoomBy(1.09),_h()))}function Kh(e){$.keys.delete(e.code)}function qh(){window.addEventListener(`keydown`,Gh),window.addEventListener(`keyup`,Kh)}function Jh(e){let t=e.dataset.act;if(t===`mode`)Nm(e.dataset.mode);else if(t===`new-game`)Pm();else if(t===`load-save`)Fm(e.dataset.id);else if(t===`delete-save`)Im(e.dataset.id);else if(t===`confirm-delete`){let e=$.pendingDelete;$.pendingDelete=null,e&&Em.remove(e),dh(!0),Mm(),km(`Сохранение удалено`,`info`,1800)}else t===`close-modal`?dh():t===`controls`?ph(e.dataset.from===`menu`):t===`pause`?lh():t===`speed`?sh(Number(e.dataset.speed)||1):t===`save`?ah(!1):t===`menu`?$.game&&fh():t===`menu-continue`?dh():t===`menu-lobby`?Zh(!0):t===`gameover-lobby`?Zh(!1):t===`gameover-new`?(Zh(!1),requestAnimationFrame(()=>{let e=vm(`city-name`);e&&(e.focus(),e.select&&e.select())})):t===`select`?(Um(e.dataset.key),_h()):t===`cancel-plan`?kh():t===`category`?(kh(),$.category=e.dataset.cat,Bm(),Hm()):t===`close-inspect`?($.inspectTile=null,$.inspectHtml=``,Km()):t===`inspect-bulldoze`?Nh(`bulldoze`):t===`inspect-upgrade`?Nh(`upgrade`):t===`cam-zoom-in`?Q?.zoomBy(.8):t===`cam-zoom-out`?Q?.zoomBy(1.25):t===`cam-rot-l`?Q?.rotateBy(-.38,0):t===`cam-rot-r`?Q?.rotateBy(.38,0):t===`cam-home`&&Ph()}function Yh(){document.addEventListener(`click`,e=>{let t=e.target&&e.target.closest?e.target.closest(`[data-act]`):null;t?(e.preventDefault(),document.activeElement===t&&t.blur&&t.blur(),Jh(t)):e.target&&e.target.dataset&&e.target.dataset.overlay&&$.modal&&$.modalClosable&&dh()})}function Xh(e){$.game=e,$.screen=`game`,wm.dataset.screen=`game`,$.mode=e.mode,$.paused=!1,$.speed=1,$.selected=`road`,$.category=`roads`,$.inspectTile=null,$.inspectHtml=``,$.lastInspectKey=``,$.lastInspectKey=``,$.planHtml=``,$.modal=null,$.modalClosable=!0,$.modalOnClose=null,$.gameOverShown=e.status===`failed`,$.autosaveT=0,$.hudT=0,$.minimapT=0,$.planT=0,$.mouseInside=!1,$.hoverTile=null,$.keys.clear(),$.drag=null,$.stroke=null,$.tapPlan=null,$.gesture=null,$.touchPointers.clear(),$.pendingDelete=null,$h=0,Sm.innerHTML=``,wm.classList.remove(`jam-active`),bm.classList.add(`hidden`),bm.innerHTML=``,Lm(),oh(),Q.setGame(e),Q.orbit=!1;let n=window.innerWidth<800;Q.desired.tx=t.tx,Q.desired.tz=t.tz,Q.desired.dist=n?240:190,Q.desired.az=.52,Q.desired.el=.64,Q.cur={...Q.desired},Q.showHover([],`none`),Xm=-1,Zm=-1,Wm(),Gm(),eh(),Tm&&window.setTimeout(()=>{$.screen===`game`&&$.game===e&&!$.paused&&!$.modal&&km(`Коснитесь клетки, чтобы построить. Для дороги коснитесь начала и конца — появится чертёж. Ведите пальцем — камера, два пальца — масштаб.`,`info`,6200)},400)}function Zh(e=!0){let t=$.game;if(e&&t&&t.status===`active`)try{Em.save(t)}catch{}$.game=null,$.screen=`lobby`,$.paused=!1,$.speed=1,$.modal=null,$.modalClosable=!0,$.modalOnClose=null,$.inspectTile=null,$.inspectHtml=``,$.planHtml=``,$.gameOverShown=!1,$.keys.clear(),$.drag=null,$.stroke=null,$.tapPlan=null,$.gesture=null,$.touchPointers.clear(),$.mouseInside=!1,Th(),Sm.innerHTML=``,wm.classList.remove(`jam-active`),Dm&&Q&&(Q.setGame(Dm),Fh(!0),Q.orbit=!0,Q.orbitSpeed=.028,Q.showHover([],`none`)),jm(),bm.scrollTop=0}var Qh=performance.now(),$h=0,eg=0;function tg(e){let t=Math.min(.05,Math.max(.001,(e-Qh)/1e3));if(Qh=e,!Q)requestAnimationFrame(tg);else{if($.screen===`lobby`&&Dm){eg+=t;let e=1/30,n=0;for(;eg>=e&&n<3;)Dm.update(e),eg-=e,n++;eg>.1&&(eg=0),Dm.drainEvents(),Q.orbit=!0,Q.orbitSpeed=.028,Q.update(t)}else if($.screen===`game`&&$.game){let e=$.game;if(hh(),e.status===`active`&&!$.paused&&!$.modal){$.keys.size&&(Q.panKeys(t,$.keys),$.keys.has(`KeyQ`)&&Q.rotateBy(t*1.25,0),$.keys.has(`KeyE`)&&Q.rotateBy(-t*1.25,0)),$h+=t*$.speed;let n=1/30,r=0;for(;$h>=n&&r<8&&(e.update(n),$h-=n,r++,e.status===`active`););($h>n*2||e.status!==`active`)&&($h=0),$.autosaveT+=t,$.autosaveT>=20&&e.status===`active`&&($.autosaveT=0,rh()&&ih()),hh()}else $h=0,!$.modal&&$.keys.size&&(Q.panKeys(t,$.keys),$.keys.has(`KeyQ`)&&Q.rotateBy(t*1.25,0),$.keys.has(`KeyE`)&&Q.rotateBy(-t*1.25,0));$.mouseInside&&!$.drag&&!$.stroke&&!$.modal&&gh($.mouse.x,$.mouse.y),$.hudT=($.hudT||0)+t,$.hudT>=.12&&($.hudT=0,Wm(),Km()),$.minimapT=($.minimapT||0)+t,$.minimapT>=.16&&($.minimapT=0,eh()),$.planT=($.planT||0)+t,$.planT>=.7&&($.planT=0,Gm()),Q.update(t)}else Q.update(t);requestAnimationFrame(tg)}}function ng(){if(ym){try{Q=new um(ym)}catch(e){console.error(`3D init failed`,e),bm.classList.remove(`hidden`),bm.innerHTML=`<div class="lobby-shade"></div><div class="lobby-inner"><div class="glass panel" style="max-width:560px;margin:10vh auto;padding:28px"><h2>Не удалось запустить 3D</h2><p class="panel-lead">Для игры нужен WebGL. Включите аппаратное ускорение в браузере или откройте игру в современном браузере и обновите страницу.</p></div></div>`;return}Dm=new he({slotId:`demo`,name:`Демо`,mode:`endless`,seed:20260214}),gm(Dm),Q.setGame(Dm),Fh(!0),Q.orbit=!0,Q.orbitSpeed=.028,jm(),Wh(),qh(),Yh(),requestAnimationFrame(tg)}}ng();