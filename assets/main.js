(function(){
  var KEY='lycorax-lang', root=document.documentElement;
  var btn=document.getElementById('langBtn');
  function apply(lang){
    var ar = lang==='ar';
    root.lang = ar ? 'ar' : 'en';
    root.dir = ar ? 'rtl' : 'ltr';
    document.querySelectorAll('main > .wrap').forEach(function(w){
      var isAr = w.classList.contains('ar-wrap');
      w.hidden = ar ? !isAr : isAr;
    });
    document.querySelectorAll('header .en, header .ar, footer .en, footer .ar, .skip .en, .skip .ar, .tagline .en, .tagline .ar').forEach(function(el){
      var isAr = el.classList.contains('ar');
      el.hidden = ar ? !isAr : isAr;
    });
    if(btn){
      btn.textContent = ar ? 'English' : 'العربية';
      btn.lang = ar ? 'en' : 'ar';
      btn.setAttribute('aria-label', ar ? 'Switch language to English' : 'Switch language to Arabic');
    }
    try{ localStorage.setItem(KEY, lang); }catch(e){}
  }
  var saved='en';
  try{ saved = localStorage.getItem(KEY) || 'en'; }catch(e){}
  apply(saved==='ar' ? 'ar' : 'en');
  if(btn) btn.addEventListener('click', function(){ apply(root.lang==='ar' ? 'en' : 'ar'); });

  var mBtn=document.getElementById('menuBtn'), nav=document.getElementById('siteNav');
  if(mBtn && nav){
    mBtn.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      mBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function(e){ if(e.target.tagName==='A'){ nav.classList.remove('open'); mBtn.setAttribute('aria-expanded','false'); }});
  }

  document.querySelectorAll('.js-form').forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var note=form.querySelector('.formnote');
      var name=form.name.value.trim(), email=form.email.value.trim(), msg=form.message.value.trim();
      if(!name || !email || !msg || email.indexOf('@')<1){
        note.textContent = root.lang==='ar' ? 'املأ كل الحقول ببريد صحيح.' : 'Please fill all fields with a valid email.';
        return;
      }
      var text = 'Project request from ' + name + ' (' + email + ')\n\n' + msg;
      function done(ok){
        note.textContent = ok
          ? (root.lang==='ar' ? 'تم نسخ الرسالة. أرسلها لنا عبر GitHub: github.com/J0L30' : 'Message copied. Send it to us on GitHub: github.com/J0L30')
          : (root.lang==='ar' ? 'انسخ الرسالة وأرسلها لنا عبر GitHub: github.com/J0L30' : 'Copy your message and send it to us on GitHub: github.com/J0L30');
      }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(function(){done(true);}, function(){done(false);});
      } else { done(false); }
    });
  });
})();
