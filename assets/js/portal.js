(() => {
  "use strict";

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
    productRoot.innerHTML='<div class="detail-hero"><div class="portal-container"><div class="breadcrumbs"><a href="../">خانه</a><span>/</span><a href="./">فروشگاه</a><span>/</span><span>'+p.name+'</span></div></div></div><div class="portal-container detail-layout"><div class="detail-gallery"><img src="'+p.image+'" alt="'+p.name+'"></div><div class="detail-copy"><span class="portal-eyebrow">'+p.category+' · '+p.tag+'</span><h1>'+p.name+'</h1><p class="detail-lead">'+p.desc+'</p><div class="detail-price">'+p.price+'<small>قیمت نمونه؛ خرید آنلاین در این نسخه فعال نیست.</small></div><div class="detail-actions"><button class="portal-button" type="button" data-detail-demo>افزودن به سبد خرید <i class="fa-solid fa-bag-shopping"></i></button><a class="detail-secondary" href="../courses/lesson.html?id='+p.course+'">مشاهده آموزش مرتبط <i class="fa-solid fa-arrow-left"></i></a></div><div class="detail-points">'+p.features.map(f=>'<div><b><i class="fa-solid fa-check"></i> ویژگی محصول</b><span>'+f+'</span></div>').join("")+'</div></div></div><div class="portal-container detail-tabs"><h2>درباره محصول</h2><p>'+p.desc+' این صفحه یک نمونه‌ی طراحی است و مشخصات نهایی، موجودی و قیمت باید پیش از اتصال به سیستم فروش تأیید شوند.</p></div>';
    productRoot.querySelector("[data-detail-demo]")?.addEventListener("click",()=>alert("سبد خرید در نسخه نمایشی فعال نیست."));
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