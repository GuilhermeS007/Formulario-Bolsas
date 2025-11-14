const scriptURL = 'https://script.google.com/macros/s/AKfycbyVkF_JUjTwxC0hFbMZbvhrS0zN7uVrjuuapJqCE3B1IavQ726mRaei3JUTlTgsXbw1/exec';

const form = document.getElementById('bolsaForm');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  successMsg.style.display = 'none';

  const fd = new FormData(form);

  try {
    const res = await fetch(scriptURL, { method: 'POST', body: fd });
    const text = await res.text();

    let data;
    try { data = JSON.parse(text); } catch(err) { data = { raw: text } };

    console.log('Resposta do servidor:', res.status, data);

    if (res.ok) {
      // se o Apps Script retornou JSON {status:'success'} então ok
      if (data.status && data.status === 'success') {
        successMsg.style.display = 'block';
        form.reset();
      } else if (data.status && data.status === 'error') {
        alert('Erro do servidor: ' + (data.message || JSON.stringify(data)));
      } else {
        // resposta inesperada
        alert('Resposta inesperada do servidor. Veja o console para detalhes.');
      }
    } else {
      alert('Erro na requisição: ' + res.status + '. Veja o console para detalhes.');
    }
  } catch (err) {
    console.error('Falha fetch:', err);
    alert('Erro ao enviar. Verifique a URL do Apps Script e as permissões. Veja console.');
  }
});
