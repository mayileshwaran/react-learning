// Supabase auth + cloud sync. localStorage is only the offline cache.
(function(){
const S=window.TrackerStorage, C=window.SUPABASE_CONFIG||{}, OWNER='tracker_owner';
const box=document.createElement('div'); box.className='auth-box';
document.querySelector('#sidebar').insertBefore(box,document.querySelector('.sidebar-spacer'));
if(!C.url||!C.anonKey||!window.supabase){box.textContent='Cloud sync is off: '+(window.supabase?'add your keys in js/config.js':'Supabase did not load');return;}
const db=window.supabase.createClient(C.url,C.anonKey); let user=null,timer,chain=Promise.resolve();
const say=t=>{const e=box.querySelector('small'); if(e)e.textContent=t;};
async function doSync(){
  if(!user)return;
  const {data,error}=await db.from('progress').select('state').eq('user_id',user.id).maybeSingle();
  if(error)return say('Sync failed: '+error.message);
  const local=S.loadState(), remote=data&&data.state; let pulled=false;
  if(remote) for(const [k,r] of Object.entries(remote.chapters||{})){
    if((r.updatedAt||0)>(local.chapters[k]?.updatedAt||0)){local.chapters[k]=r;pulled=true;}
  }
  if(pulled)S.saveState(local,true);
  const res=await db.from('progress').upsert({user_id:user.id,state:local,updated_at:new Date().toISOString()});
  say(res.error?'Sync failed: '+res.error.message:'Synced '+new Date().toLocaleTimeString());
  if(pulled)location.reload();
}
const sync=()=>chain=chain.then(doSync).catch(()=>say('Offline. Will retry.'));
addEventListener('tracker:saved',()=>{clearTimeout(timer);timer=setTimeout(sync,800);});
addEventListener('online',sync);
document.addEventListener('visibilitychange',sync);
function draw(){
  if(user){box.innerHTML='<div></div><small></small><button class="btn btn-sm btn-outline">Sign out</button>';box.firstChild.textContent=user.email;
    box.querySelector('button').onclick=async()=>{await sync();await db.auth.signOut();localStorage.removeItem(S.STORAGE_KEY);localStorage.removeItem(OWNER);location.reload();};}
  else{box.innerHTML='<form><input type="email" placeholder="Email" required><input type="password" placeholder="Password" minlength="6" required><button class="btn btn-sm btn-primary" value="in">Sign in</button> <button class="btn btn-sm btn-outline" value="up">Sign up</button></form><small>Sign in to sync progress</small>';
    box.querySelector('form').onsubmit=async e=>{e.preventDefault();const [m,p]=e.target.querySelectorAll('input'),cred={email:m.value,password:p.value};
      const up=e.submitter?.value==='up';
      const {data,error}=up?await db.auth.signUp({...cred,options:{emailRedirectTo:location.href.split('#')[0]}}):await db.auth.signInWithPassword(cred);
      say(error?error.message:up&&!data.session?'Check your email to confirm.':'Signed in');};}
}
db.auth.onAuthStateChange((_,session)=>{
  const next=session?.user||null; if(box.firstChild&&next?.id===user?.id)return;
  user=next;
  if(user){const owner=localStorage.getItem(OWNER); if(owner&&owner!==user.id)localStorage.removeItem(S.STORAGE_KEY); localStorage.setItem(OWNER,user.id);}
  draw(); setTimeout(sync,0);
});
})();
