// Entrada na app: login, criacao de conta com convite e leitura dos dados. A chave abaixo e publica; quem protege os dados sao as regras da base de dados.
{const U='https://xostmlgcjafptwhmonju.supabase.co',K='sb_publishable_HmBVRaN4QgO6EtnO_tNrbg_xQni7Sdn',db=supabase.createClient(U,K),$=i=>document.getElementById(i),mail=u=>u.trim().toLowerCase()+'@app.gd-sesimbra.invalid';
let novo=false;
const ver=x=>{for(const k of ['entrada','espera','app'])$(k).hidden=k!=x},erro=t=>$('em').textContent=t;
const modo=n=>{novo=n;$('fe').classList.toggle('novo',n);$('et').textContent=n?'Cria a tua conta':'Entra com a tua conta';$('eb').textContent=n?'Criar conta':'Entrar';$('eo').textContent=n?'Já tenho conta':'Tenho um convite';$('ec').required=$('er').required=n;$('es').autocomplete=n?'new-password':'current-password';erro('')};
const abrir=async()=>{ver('espera');const [a,b,c]=await Promise.all([db.from('jogadores').select('dados').order('ordem'),db.from('jogos').select('dados').order('data'),db.from('definicoes').select('chave,valor')]),pf=await db.from('perfis').select('papel,jogador_id').maybeSingle();
if(a.error||b.error||c.error||pf.error)throw Error('dados');
if(!a.data.length||!b.data.length){$('espera').innerHTML='A tua conta ainda não tem acesso a nenhum separador.<br><br><button id="s2" style="padding:0 22px">Sair</button>';$('s2').onclick=sair;return}
const P=a.data.map(x=>x.dados),J=b.data.map(x=>x.dados).sort((x,y)=>(x.d+x.h).localeCompare(y.d+y.h)),V=Object.fromEntries(c.data.map(x=>[x.chave,x.valor]));
const f=await db.storage.from('fotos').createSignedUrls(P.map(p=>p.id+'.webp'),43200),F={};for(const x of f.data||[])if(x.signedUrl)F[x.path.replace('.webp','')]=x.signedUrl;
ver('app');iniciarApp({db,url:U,key:K,papel:pf.data?.papel,eu:pf.data?.jogador_id,P,J,F,S:V.semanas,data:V.data_zerozero})};
const sair=async()=>{try{localStorage.removeItem('lembretes');const s=await (await navigator.serviceWorker?.getRegistration())?.pushManager?.getSubscription();if(s){await db.from('notificacoes').delete().eq('endpoint',s.endpoint);await s.unsubscribe()}}catch{}await db.auth.signOut({scope:'local'});location.reload()};
const falha=()=>{ver('espera');$('espera').innerHTML='Não consegui carregar os dados. Verifica a ligação à internet.<br><br><button id="s1" style="padding:0 22px">Tentar outra vez</button>';$('s1').onclick=()=>location.reload()};
$('eo').onclick=()=>modo(!novo);$('sair').onclick=sair;
$('fe').onsubmit=async e=>{e.preventDefault();const u=$('eu').value,s=$('es').value;erro('');
if(novo){if(!/^[a-z0-9][a-z0-9._-]{2,29}$/i.test(u.trim()))return erro('O nome de utilizador só pode ter letras sem acentos, números, ponto ou hífen, e pelo menos 3 caracteres.');if(s.length<10)return erro('A palavra-passe precisa de pelo menos 10 caracteres.');if(s!=$('er').value)return erro('As duas palavras-passe não são iguais.')}
$('eb').disabled=true;let entrou=false;
try{if(novo){const r=await fetch(U+'/functions/v1/criar-conta',{method:'POST',headers:{'Content-Type':'application/json',apikey:K},body:JSON.stringify({utilizador:u,senha:s,convite:$('ec').value})}),j=await r.json().catch(()=>({}));
if(!r.ok)return erro({convite:'Este convite não é válido ou já foi usado.',existe:'Esse nome de utilizador já existe. Escolhe outro.',senha:'Escolhe uma palavra-passe mais forte, com pelo menos 10 caracteres.',utilizador:'Esse nome de utilizador não é válido.'}[j.erro]||'Não foi possível criar a conta. Tenta outra vez.')}
const {error}=await db.auth.signInWithPassword({email:mail(u),password:s});
if(error)return erro(error.code=='invalid_credentials'?'Nome de utilizador ou palavra-passe errados.':'Não foi possível entrar. Tenta outra vez daqui a pouco.');entrou=true;$('fe').reset()}catch{return erro('Sem ligação à internet. Tenta outra vez.')}finally{$('eb').disabled=false}
if(entrou)abrir().catch(falha)};
db.auth.getSession().then(({data})=>data.session?abrir().catch(falha):ver('entrada')).catch(()=>ver('entrada'))}
