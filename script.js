// --- FOTO E NOME EDITÁVEIS ---
function mudarFoto(event) {
  const arquivo = event.target.files[0];
  if (arquivo) {
    const leitor = new FileReader();
    leitor.onload = function(e) {
      const img = document.getElementById('imagemPerfil');
      img.src = e.target.result;
      img.style.display = 'block';
      document.getElementById('textoFoto').style.display = 'none';
      localStorage.setItem('fotoBoxFriends', e.target.result);
    };
    leitor.readAsDataURL(arquivo);
  }
}

function editarNome() {
  const novoNome = prompt('Digite seu nome:');
  if (novoNome && novoNome.trim() !== '') {
    document.getElementById('nomeUsuario').innerText = novoNome + ' ✎';
    localStorage.setItem('nomeBoxFriends', novoNome);
  }
}

// --- FEED ---
function alternarFeed() {
  const area = document.getElementById('areaFeed');
  area.style.display = area.style.display === 'none' ? 'block' : 'none';
}

function publicarFeed() {
  const input = document.getElementById('textoPost');
  if (input.value.trim() === '') return;

  const nome = localStorage.getItem('nomeBoxFriends') || 'Você';
  const lista = document.getElementById('listaFeed');
  const item = document.createElement('div');
  item.className = 'post-item';
  item.innerHTML = `<strong>${nome}:</strong> ${input.value}`;
  lista.prepend(item);
  input.value = '';
}

// --- CADASTRO E CHAT ESTILO WHATSAPP ---
function clicarNamoro() {
  const usuarioCadastrado = localStorage.getItem('usuarioChatNamoro');

  if (usuarioCadastrado) {
    document.getElementById('telaCadastro').style.display = 'none';
    document.getElementById('chatNamoro').style.display = 'block';
    document.getElementById('tituloChatUsuario').innerText = '💬 Chat Namoro (' + usuarioCadastrado + ')';
  } else {
    document.getElementById('chatNamoro').style.display = 'none';
    document.getElementById('telaCadastro').style.display = 'block';
  }
}

function realizarCadastro() {
  const nome = document.getElementById('cadNome').value.trim();
  const contato = document.getElementById('cadContato').value.trim();
  const senha = document.getElementById('cadSenha').value.trim();

  if (nome === '' || contato === '' || senha === '') {
    alert('Preencha todos os campos para se cadastrar!');
    return;
  }

  localStorage.setItem('usuarioChatNamoro', nome);
  document.getElementById('nomeUsuario').innerText = nome + ' ✎';
  localStorage.setItem('nomeBoxFriends', nome);

  document.getElementById('telaCadastro').style.display = 'none';
  document.getElementById('chatNamoro').style.display = 'block';
  document.getElementById('tituloChatUsuario').innerText = '💬 Chat Namoro (' + nome + ')';
}

function fecharAreaNamoro() {
  document.getElementById('telaCadastro').style.display = 'none';
  document.getElementById('chatNamoro').style.display = 'none';
}

function clicarAmizade() {
  return;
}

function enviarMensagem() {
  const input = document.getElementById('textoChat');
  if (input.value.trim() === '') return;

  const caixa = document.getElementById('mensagensChat');
  const msg = document.createElement('div');
  msg.className = 'msg-enviada';
  msg.innerText = input.value;
  caixa.appendChild(msg);
  caixa.scrollTop = caixa.scrollHeight;
  input.value = '';
}

function enviarComEnter(event) {
  if (event.key === 'Enter') {
    enviarMensagem();
  }
}

// --- PLAYER DO YOUTUBE ---
function carregarYoutube() {
  const url = document.getElementById('linkYoutube').value.trim();
  if (url === '') return;

  let videoId = '';
  if (url.includes('v=')) {
    videoId = url.split('v=')[1].split('&')[0];
  } else if (url.includes('youtu.be/')) {
    videoId = url.split('youtu.be/')[1].split('?')[0];
  } else if (url.includes('shorts/')) {
    videoId = url.split('shorts/')[1].split('?')[0];
  }

  if (videoId !== '') {
    const iframe = document.getElementById('iframeYoutube');
    iframe.src = `https://youtube.com{videoId}?autoplay=1`;
    document.getElementById('playerYoutubeContainer').style.display = 'block';
  } else {
    alert('Cole um link válido do YouTube!');
  }
}

// --- CARREGAR DADOS SALVOS AO ABRIR ---
window.onload = function() {
  const nomeSalvo = localStorage.getItem('nomeBoxFriends');
  if (nomeSalvo) {
    document.getElementById('nomeUsuario').innerText = nomeSalvo + ' ✎';
  }
  const fotoSalva = localStorage.getItem('fotoBoxFriends');
  if (fotoSalva) {
    const img = document.getElementById('imagemPerfil');
    img.src = fotoSalva;
    img.style.display = 'block';
    document.getElementById('textoFoto').style.display = 'none';
  }
};