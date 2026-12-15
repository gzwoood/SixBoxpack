(() => {
  // Keep local previews and drafts out of production reports.
  if (!['sixboxpack.com','www.sixboxpack.com'].includes(location.hostname)) return;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments);};
  gtag('js',new Date());
  // Only controlled campaign labels enter analytics. Never pass the full query.
  const campaign = {};
  if (location.search) {
    const query = new URLSearchParams(location.search);
    for (const [tag,key] of [['source','source'],['medium','medium'],['campaign','name'],['content','content']]) {
      const label = query.get('utm_'+tag);
      if (label && /^[a-z][a-z0-9_-]{0,59}$/i.test(label)) campaign['campaign_'+key] = label;
    }
  }
  gtag('config','G-0P5D4368DQ',{
    send_page_view:true, ...campaign,
    page_location:location.origin+location.pathname,
    page_referrer:document.referrer ? document.referrer.split('?')[0].split('#')[0] : '',
    allow_google_signals:false,
    allow_ad_personalization_signals:false
  });
  const script=document.createElement('script');
  script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id=G-0P5D4368DQ';
  document.head.appendChild(script);
  window.trackPackagingEvent=(name,parameters={})=>{
    gtag('event',name,{page_path:location.pathname,...parameters});
  };
  const started=new WeakSet();
  document.addEventListener('input',event=>{
    const form=event.target.closest?.('form');
    if(!form || !['brief','contact-inquiry','footer-quote-form'].includes(form.id) || started.has(form))return;
    started.add(form);window.trackPackagingEvent('quote_start',{form_id:form.id});
  });
  document.addEventListener('click',event=>{
    const link=event.target.closest?.('a[href]');if(!link)return;
    const href=link.getAttribute('href');
    const channel=href.startsWith('https://wa.me/')?'whatsapp':href.startsWith('mailto:')?'email':href.startsWith('tel:')?'phone':null;
    if(channel && !link.dataset.analyticsTracked)window.trackPackagingEvent('contact_click',{contact_method:channel});
    const entry = link.dataset.quote || (link.classList.contains('product-quote-link') ? 'product_card' :
      href.includes('#contact-inquiry') || href==='#brief' || href==='#footer-quote-form' ? 'page_cta' : '');
    if(entry) window.trackPackagingEvent('quote_click',{link_type:entry});
  });
})();
