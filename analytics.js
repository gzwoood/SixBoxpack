(() => {
  // Keep local previews and drafts out of production reports.
  if (!['sixboxpack.com','www.sixboxpack.com'].includes(location.hostname)) return;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments);};
  gtag('js',new Date());
  gtag('config','G-0P5D4368DQ',{
    send_page_view:true,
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
  document.addEventListener('click',event=>{
    const link=event.target.closest?.('a[href]');if(!link)return;
    const href=link.getAttribute('href');
    const channel=href.startsWith('https://wa.me/')?'whatsapp':href.startsWith('mailto:')?'email':href.startsWith('tel:')?'phone':null;
    if(channel)window.trackPackagingEvent('contact_click',{contact_method:channel});
  });
})();
