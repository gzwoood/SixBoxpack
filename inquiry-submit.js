// Direct submission is enabled only when the owner configures a receiving endpoint.
window.sendPackagingInquiry = async function(form, body, subject, whatsapp, status) {
  const config = window.sixboxpackInquiry || {};
  const buttons = [...form.querySelectorAll('button[type="submit"]')];
  const launch = url => { const a=document.createElement('a'); if(a.dataset) a.dataset.analyticsTracked='true'; a.href=url; a.target='_blank'; a.rel='noopener noreferrer'; a.click(); };
  if (whatsapp) {
    window.trackPackagingEvent?.('contact_click',{contact_method:'whatsapp',form_id:form.id});
    status.textContent='Your message is ready. Complete sending in WhatsApp.';
    launch('https://wa.me/8613533479426?text='+encodeURIComponent(body));
    return;
  }
  if (!config.endpoint) {
    status.textContent='Opening your email app. Please send the message there. If it does not open, use WhatsApp or email sixboxpack@gmail.com.';
    location.href='mailto:sixboxpack@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    return;
  }
  if (form.dataset.submitting === 'true') return;
  form.dataset.submitting = 'true';
  buttons.forEach(b=>b.disabled=true);
  status.textContent='Sending your enquiry…';
  try {
    const email=form.querySelector('input[type="email"]')?.value.trim();
    const response=await fetch(config.endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({email,message:body,_subject:subject})});
    if (!response.ok) throw new Error('Submission rejected');
    window.trackPackagingEvent?.('generate_lead',{form_id:form.id,contact_method:'form'});
    status.textContent='Your enquiry was submitted. Thank you for sharing your requirements.';
    form.reset();
  } catch(error) {
    window.trackPackagingEvent?.('inquiry_error',{form_id:form.id,error_type:'submission_failed'});
    status.textContent='Your enquiry could not be submitted. Your details are still here. Please try again, use WhatsApp or email sixboxpack@gmail.com.';
  } finally { form.dataset.submitting = 'false'; buttons.forEach(b=>b.disabled=false); }
};
