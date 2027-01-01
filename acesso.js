// "Ask for access" shows the address to write to. The app's own address is never on this site.
(function () {
  var MAIL = 'birdfieldring@gmail.com';
  var pt = /^pt/.test(document.documentElement.lang);
  var words = pt
    ? { title: 'O acesso é a pedido', text: 'Envia um email a pedir acesso para', ask: 'Enviar email', subject: 'Pedido de acesso ao FieldRing', have: 'Já tenho acesso', help: 'ajuda.html', close: 'Fechar' }
    : { title: 'Access is by request', text: 'Send an email asking for access to', ask: 'Send email', subject: 'Access to FieldRing', have: 'I already have access', help: 'help.html', close: 'Close' };
  var box = document.createElement('dialog');
  if (!box.showModal) return; // an old browser: the links just open the email
  box.className = 'acesso';
  box.setAttribute('aria-labelledby', 'acesso-titulo');
  box.innerHTML = '<h2 id="acesso-titulo"></h2><p><span></span> <strong></strong></p><div class="botoes"><a class="botao cheio"></a><a class="botao"></a></div><button type="button" class="fechar">×</button>';
  box.querySelector('h2').textContent = words.title;
  box.querySelector('span').textContent = words.text;
  box.querySelector('strong').textContent = MAIL;
  var links = box.querySelectorAll('a');
  links[0].textContent = words.ask;
  links[0].href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(words.subject);
  links[1].textContent = words.have;
  links[1].href = words.help;
  var close = box.querySelector('button');
  close.setAttribute('aria-label', words.close);
  close.addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (event) { if (event.target === box) box.close(); });
  document.querySelectorAll('a[data-acesso]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      box.showModal();
    });
  });
  document.body.append(box);
})();
