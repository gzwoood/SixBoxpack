document.getElementById('contact-inquiry').addEventListener('submit',e=>{e.preventDefault();const value=id=>document.getElementById(id).value.trim();const type=value('inquiry-type');const body=['Hello sixboxpack,','','Inquiry: '+type,'Name: '+value('inquiry-name'),'Email: '+value('inquiry-email'),'Company: '+value('inquiry-company'),'Phone: '+value('inquiry-phone'),'Project: '+value('inquiry-product'),'','Message:',value('inquiry-message')].join('\n');window.sendPackagingInquiry(e.currentTarget,body,'sixboxpack inquiry: '+type,e.submitter?.value==='whatsapp',document.getElementById('inquiry-status'));});

// Carry only the selected product name into the enquiry; never interpret it as HTML.
(() => {
  const product = new URLSearchParams(location.search).get('product');
  const field = document.getElementById('inquiry-product');
  if (!product || !field || field.value.trim()) return;
  const name = product.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 250);
  if (!name) return;
  field.value = name;
  const notice = document.createElement('p');
  notice.className = 'selected-product-note';
  notice.textContent = 'Enquiring about: ' + name + '. You can edit the product details below.';
  field.closest('form').prepend(notice);
})();
