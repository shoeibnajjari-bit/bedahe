(() => {
  "use strict";

  document.querySelectorAll("img").forEach(img=>img.addEventListener("error",()=>{if(!img.dataset.fallback){img.dataset.fallback="1";img.src="../assets/images/product-placeholder.svg";}}));

  const chips = document.querySelectorAll(".filter-chip");
  const cards = document.querySelectorAll(".product-card");
  const search = document.getElementById("product-search");

  const filterProducts = () => {
    const active = document.querySelector(".filter-chip.active")?.dataset.filter || "all";
    const term = (search?.value || "").trim().toLocaleLowerCase("fa");
    cards.forEach((card) => {
      const categoryMatch = active === "all" || card.dataset.category === active;
      const nameMatch = !term || (card.dataset.name || "").toLocaleLowerCase("fa").includes(term);
      card.classList.toggle("is-hidden", !(categoryMatch && nameMatch));
    });
  };

  chips.forEach((chip) => chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    filterProducts();
  }));
  search?.addEventListener("input", filterProducts);

  const sidebar = document.querySelector(".admin-sidebar");
  const menuToggle = document.querySelector(".admin-menu-toggle");
  menuToggle?.addEventListener("click", () => sidebar?.classList.toggle("is-open"));
  sidebar?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => sidebar.classList.remove("is-open")));

  const toast = document.querySelector(".admin-toast");
  document.querySelectorAll("[data-demo-action]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!toast) return;
      toast.textContent = `«${button.dataset.demoAction}» در نسخه نمایشی است و هنوز به پایگاه داده متصل نیست.`;
      toast.classList.add("show");
      window.clearTimeout(window.__bedaheToastTimer);
      window.__bedaheToastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
    });
  });

  const portalMenu=document.querySelector(".portal-menu-toggle");
  const portalNav=document.querySelector(".portal-nav");
  const closePortalMenu=()=>{portalNav?.classList.remove("is-open");portalMenu?.setAttribute("aria-expanded","false");if(portalMenu)portalMenu.innerHTML='<i class="fa-solid fa-bars"></i>';};
  portalMenu?.addEventListener("click",()=>{const open=portalNav?.classList.toggle("is-open");portalMenu.setAttribute("aria-expanded",String(Boolean(open)));portalMenu.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';});
  portalNav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",closePortalMenu));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closePortalMenu();});
  window.addEventListener("resize",()=>{if(innerWidth>760)closePortalMenu();});

  const hatProducts={bicycle:{name:"دسته کارت حرفه‌ای Bicycle",price:480000,image:"https://images.unsplash.com/photo-1529480780361-c8cb81eb5735?auto=format&fit=crop&w=800&q=85"},coin:{name:"سکه شعبده ناپدیدشونده",price:320000,image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=85"},rope:{name:"طناب شعبده‌بازی",price:260000,image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=85"},case:{name:"جعبه نگهداری کارت",price:190000,image:"https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=800&q=85"},pad:{name:"پد اجرای کلوزآپ",price:650000,image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=85"},stand:{name:"پایه نمایش ابزار",price:890000,image:"https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=85"}};
  const hatKey="bedahe-magic-hat-cart-v1",fmtToman=n=>new Intl.NumberFormat("fa-IR").format(n)+" تومان",faNum=n=>new Intl.NumberFormat("fa-IR").format(n);
  let hatItems=[];try{const saved=JSON.parse(localStorage.getItem(hatKey)||"[]");if(Array.isArray(saved))hatItems=saved.filter(x=>hatProducts[x.id]&&Number.isInteger(x.quantity)&&x.quantity>0).map(x=>({id:x.id,quantity:Math.min(99,x.quantity)}));}catch(_){}
  const hat=document.createElement("div");hat.className="hat-cart-layer";hat.innerHTML='<button class="hat-cart-backdrop" type="button" data-hat-close aria-label="بستن کلاه شعبده"></button><aside class="hat-cart-drawer" role="dialog" aria-modal="true" aria-labelledby="hat-title"><div class="hat-cart-head"><div><span class="portal-eyebrow">BEDAHE MAGIC SHOP</span><h2 id="hat-title"><i class="fa-solid fa-hat-wizard"></i> کلاه شعبده</h2><p>هر چیزی که انتخاب کنی، اینجاست.</p></div><button class="hat-cart-close" type="button" data-hat-close aria-label="بستن"><i class="fa-solid fa-xmark"></i></button></div><div class="hat-cart-items" data-hat-items></div><div class="hat-cart-empty" data-hat-empty><i class="fa-solid fa-hat-wizard"></i><b>کلاه هنوز خالیه!</b><span>اولین وسیله شعبده‌بازی رو بهش اضافه کن.</span><button type="button" class="portal-button" data-hat-continue>رفتن به فروشگاه</button></div><div class="hat-cart-foot" data-hat-foot><div class="hat-cart-total"><span>جمع کل نمونه</span><strong data-hat-total>۰ تومان</strong></div><p>این سبد فقط در همین مرورگر ذخیره می‌شود؛ پرداخت و ثبت سفارش واقعی فعال نیست.</p><button class="portal-button hat-checkout-demo" type="button" data-hat-checkout>ثبت سفارش آزمایشی <i class="fa-solid fa-arrow-left"></i></button><button class="hat-clear" type="button" data-hat-clear>خالی کردن کلاه</button></div></aside>';
  document.body.appendChild(hat);
  const hatItemsNode=hat.querySelector("[data-hat-items]"),hatEmpty=hat.querySelector("[data-hat-empty]"),hatFoot=hat.querySelector("[data-hat-foot]");
  const saveHat=()=>{try{localStorage.setItem(hatKey,JSON.stringify(hatItems));}catch(_){}};
  const renderHat=()=>{const count=hatItems.reduce((s,x)=>s+x.quantity,0);document.querySelectorAll("[data-hat-count]").forEach(n=>{n.textContent=faNum(count);n.classList.toggle("has-items",count>0);});hatEmpty.hidden=count>0;hatFoot.hidden=count===0;hatItemsNode.innerHTML="";
    hatItems.forEach(item=>{const p=hatProducts[item.id],row=document.createElement("article");row.className="hat-cart-item";row.innerHTML='<img src="'+p.image+'" alt=""><div class="hat-cart-item-info"><b></b><strong>'+fmtToman(p.price)+'</strong><div class="hat-quantity"><button type="button" data-hat-minus="'+item.id+'">−</button><span>'+faNum(item.quantity)+'</span><button type="button" data-hat-plus="'+item.id+'">+</button></div></div><button type="button" class="hat-remove" data-hat-remove="'+item.id+'" aria-label="حذف"><i class="fa-regular fa-trash-can"></i></button>';row.querySelector("b").textContent=p.name;const img=row.querySelector("img");img.onerror=()=>{img.onerror=null;img.src="../assets/images/product-placeholder.svg";};hatItemsNode.appendChild(row);});
    const total=hatItems.reduce((s,x)=>s+hatProducts[x.id].price*x.quantity,0),totalNode=hat.querySelector("[data-hat-total]");if(totalNode)totalNode.textContent=fmtToman(total);saveHat();};
  const openHat=()=>{hat.classList.add("is-open");document.body.classList.add("hat-cart-open");hat.querySelector(".hat-cart-close")?.focus();},closeHat=()=>{hat.classList.remove("is-open");document.body.classList.remove("hat-cart-open");};
  const addToHat=id=>{if(!hatProducts[id])return;const found=hatItems.find(x=>x.id===id);if(found)found.quantity=Math.min(99,found.quantity+1);else hatItems.push({id,quantity:1});renderHat();openHat();};
  document.querySelectorAll("[data-hat-open]").forEach(b=>b.addEventListener("click",openHat));
  document.querySelectorAll("[data-add-to-hat]").forEach(b=>b.addEventListener("click",()=>addToHat(b.dataset.addToHat)));
  hat.addEventListener("click",e=>{if(e.target.closest("[data-hat-close]")){closeHat();return;}const plus=e.target.closest("[data-hat-plus]");if(plus){const x=hatItems.find(i=>i.id===plus.dataset.hatPlus);if(x)x.quantity=Math.min(99,x.quantity+1);renderHat();return;}const minus=e.target.closest("[data-hat-minus]");if(minus){const x=hatItems.find(i=>i.id===minus.dataset.hatMinus);if(x){x.quantity--;if(x.quantity<1)hatItems=hatItems.filter(i=>i!==x);}renderHat();return;}const remove=e.target.closest("[data-hat-remove]");if(remove){hatItems=hatItems.filter(i=>i.id!==remove.dataset.hatRemove);renderHat();return;}if(e.target.closest("[data-hat-clear]")){hatItems=[];renderHat();return;}if(e.target.closest("[data-hat-continue]")){closeHat();document.querySelector("#products")?.scrollIntoView({behavior:"smooth"});return;}if(e.target.closest("[data-hat-checkout]"))alert("این نسخه نمایشی است؛ ثبت سفارش واقعی در مرحله داینامیک‌سازی اضافه می‌شود.");});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeHat();});renderHat();

  const productRoot=document.querySelector("[data-product-detail]");
  if(productRoot){
    const catalog={
      bicycle:{name:"دسته کارت حرفه‌ای Bicycle",category:"ورق و کارت",price:"۴۸۰٬۰۰۰ تومان",image:"https://images.unsplash.com/photo-1529480780361-c8cb81eb5735?auto=format&fit=crop&w=1200&q=90",tag:"پرفروش",desc:"یک دسته کارت کلاسیک برای تمرین کارت‌تری، کنترل کارت و ساخت روتین‌های شعبده با ورق. مناسب هنرجویان تازه‌کار و اجراهای نزدیک.",course:"cardistry",features:["مناسب تمرین روزانه","کیفیت مناسب اجرای نزدیک","همراه با مسیر آموزشی پیشنهادی"]},
      coin:{name:"سکه شعبده ناپدیدشونده",category:"شعبده نزدیک",price:"۳۲۰٬۰۰۰ تومان",image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=90",tag:"مناسب شروع",desc:"ابزاری تمرینی برای یادگیری جلوه‌های ناپدیدسازی، انتقال و ظاهرکردن سکه در شعبده نزدیک.",course:"coin",features:["مناسب تمرین تکنیک‌های پایه","قابل استفاده در اجرای نزدیک","دارای آموزش پیشنهادی"]},
      rope:{name:"طناب شعبده‌بازی",category:"ابزار صحنه",price:"۲۶۰٬۰۰۰ تومان",image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=90",tag:"ویژه اجرا",desc:"طناب نمایشی برای ساخت روتین‌های تعاملی و تمرین تکنیک‌های پایه‌ی شعبده صحنه.",course:"stage",features:["مناسب روتین‌های نمایشی","قابل استفاده در تمرین و اجرا","آموزش مرتبط در آکادمی"]},
      case:{name:"جعبه نگهداری کارت",category:"ورق و کارت",price:"۱۹۰٬۰۰۰ تومان",image:"https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=1200&q=90",tag:"اکسسوری",desc:"جعبه‌ای ساده برای نگهداری مرتب دسته کارت و ابزارهای کوچک شعبده.",course:"cardistry",features:["نگهداری منظم ابزار","ابعاد جمع‌وجور","مکمل دسته کارت"]},
      pad:{name:"پد اجرای کلوزآپ",category:"شعبده نزدیک",price:"۶۵۰٬۰۰۰ تومان",image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=90",tag:"تجهیزات",desc:"سطحی مناسب برای تمرین و اجرای ترفندهای ظریف در شعبده نزدیک.",course:"coin",features:["سطح مناسب اجرای نزدیک","کمک به کنترل ابزار","مناسب تمرین خانگی"]},
      stand:{name:"پایه نمایش ابزار",category:"ابزار صحنه",price:"۸۹۰٬۰۰۰ تومان",image:"https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=90",tag:"صحنه",desc:"پایه‌ای برای چیدمان مرتب ابزارها و آماده‌سازی فضای اجرای نمایشی.",course:"stage",features:["چیدمان مرتب ابزار","مناسب صحنه و استودیو","طراحی ساده"]}};
    const id=new URLSearchParams(location.search).get("id")||"bicycle",p=catalog[id]||catalog.bicycle;
    productRoot.innerHTML='<div class="detail-hero"><div class="portal-container"><div class="breadcrumbs"><a href="../">خانه</a><span>/</span><a href="./">فروشگاه</a><span>/</span><span>'+p.name+'</span></div></div></div><div class="portal-container detail-layout"><div class="detail-gallery"><img src="'+p.image+'" alt="'+p.name+'"></div><div class="detail-copy"><span class="portal-eyebrow">'+p.category+' · '+p.tag+'</span><h1>'+p.name+'</h1><p class="detail-lead">'+p.desc+'</p><div class="detail-price">'+p.price+'<small>قیمت نمونه؛ پرداخت آنلاین در این نسخه فعال نیست.</small></div><div class="detail-actions"><button class="portal-button" type="button" data-add-to-hat='+id+'>افزودن به کلاه <i class="fa-solid fa-hat-wizard"></i></button><a class="detail-secondary" href="../courses/lesson.html?id='+p.course+'">مشاهده آموزش مرتبط <i class="fa-solid fa-arrow-left"></i></a></div><div class="detail-points">'+p.features.map(f=>'<div><b><i class="fa-solid fa-check"></i> ویژگی محصول</b><span>'+f+'</span></div>').join("")+'</div></div></div><div class="portal-container detail-tabs"><h2>درباره محصول</h2><p>'+p.desc+' این صفحه یک نمونه‌ی طراحی است و مشخصات نهایی، موجودی و قیمت باید پیش از اتصال به سیستم فروش تأیید شوند.</p></div>';
    productRoot.querySelector("[data-add-to-hat]")?.addEventListener("click",()=>addToHat(id));
    const detailImage=productRoot.querySelector(".detail-gallery img");detailImage?.addEventListener("error",()=>{if(!detailImage.dataset.fallback){detailImage.dataset.fallback="1";detailImage.src="../assets/images/product-placeholder.svg";}});
  }
  const lessonRoot=document.querySelector("[data-lesson-detail]");
  if(lessonRoot){
    const lessons={
      cardistry:{name:"سه اصل برای شروع کارت‌تری",course:"جادوی کارت و کارت‌تری",duration:"۰۶:۲۲",level:"مقدماتی",desc:"در این درس با سه اصل پایه برای شروع تمرین کارت‌تری آشنا می‌شوی: کنترل کارت، ریتم حرکت و تمرین منظم. ویدیو در نسخه فعلی نمایشی است و پس از آماده‌شدن فایل اصلی به پلیر متصل خواهد شد.",items:["آشنایی با ابزار و آماده‌سازی","کنترل کارت و حرکت پایه","ساخت روتین کوتاه","تمرین و جمع‌بندی"]},
      coin:{name:"تمرین پایه برای شعبده با سکه",course:"شعبده با سکه",duration:"۰۴:۵۰",level:"مقدماتی",desc:"در این درس ساختار تمرین تکنیک‌های پایه‌ی شعبده با سکه را مرور می‌کنیم؛ از کنترل دست تا هدایت توجه مخاطب.",items:["آماده‌سازی سکه","تمرین پنهان‌سازی","انتقال و ظاهرکردن","ساخت اجرای کوتاه"]},
      stage:{name:"چطور توجه مخاطب را هدایت کنیم؟",course:"روتین‌های شعبده صحنه",duration:"۰۹:۱۱",level:"همه سطوح",desc:"در این درس با روایت، زمان‌بندی و هدایت توجه مخاطب برای ساخت یک اجرای صحنه‌ای منسجم آشنا می‌شوی.",items:["تعریف نقطه تمرکز","روایت و زمان‌بندی","تعامل با مخاطب","طراحی پایان اجرا"]}};
    const id=new URLSearchParams(location.search).get("id")||"cardistry",l=lessons[id]||lessons.cardistry;
    lessonRoot.innerHTML='<div class="detail-hero"><div class="portal-container"><div class="breadcrumbs"><a href="../">خانه</a><span>/</span><a href="./">آموزش</a><span>/</span><span>'+l.course+'</span></div></div></div><div class="portal-container lesson-layout"><article class="lesson-main"><div class="lesson-player"><div class="lesson-player-placeholder"><div><i class="fa-solid fa-play"></i><p>جایگاه پلیر ویدیوی آموزشی</p></div></div></div><h1>'+l.name+'</h1><div class="lesson-meta"><span><i class="fa-regular fa-clock"></i> '+l.duration+'</span><span><i class="fa-solid fa-layer-group"></i> '+l.level+'</span><span><i class="fa-solid fa-graduation-cap"></i> '+l.course+'</span></div><p>'+l.desc+'</p><div class="detail-tabs"><h2>درباره این درس</h2><p>این صفحه نمونه‌ی رابط تماشای آموزش است. در نسخه داینامیک، ویدیو، وضعیت پیشرفت، دسترسی هنرجو و فایل‌های ضمیمه از سرویس محتوا دریافت می‌شوند.</p><a class="detail-secondary" href="../courses/">بازگشت به فهرست دوره‌ها <i class="fa-solid fa-arrow-left"></i></a></div></article><aside class="lesson-sidebar"><h2>سرفصل‌های این درس</h2>'+l.items.map((x,i)=>'<div class="lesson-item '+(!i?'active':'')+'"><i class="fa-solid '+(!i?'fa-circle-play':'fa-circle-check')+'"></i><div><b>'+x+'</b><small>'+(i===0?'بخش فعلی':'بخش بعدی')+'</small></div><small>'+(i+1)+'</small></div>').join("")+'<div class="lesson-note">ویدیو و محتوای این صفحه فعلاً نمونه است؛ پخش واقعی پس از بارگذاری محتوای تأییدشده فعال می‌شود.</div></aside></div>';
  }

})();