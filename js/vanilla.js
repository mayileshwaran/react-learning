// Condensed Vanilla JS module per handbook day: [theory, syntax, steps, js, expected]
(function(){
const A="const app = document.querySelector('#app');\n";
const E="const staff = [{id:1,name:'Asha',dept:'IT',pay:50},{id:2,name:'Ravi',dept:'HR',pay:40},{id:3,name:'Meena',dept:'IT',pay:60}];\n";
window.VANILLA=[
["A page is HTML for structure, CSS for style and JS for behaviour. No build tool is needed.","`text ${value}`","Declare name and role|Put them in a template string|Assign it to app.innerHTML",`const name='Asha Rao', role='Junior Developer';
app.innerHTML=\`<h1>\${name}</h1><p>\${role}</p>\`;`,"A heading Asha Rao with the role below it."],
["Templates show dynamic data; a ternary shows content conditionally.","cond ? a : b","Create a user object|Render it with a condition|Set online to false and run again",`const u={name:'Ravi',online:true};
app.innerHTML=\`<h2>\${u.name}</h2><p>\${u.online?'Online':'Offline'}</p>\`;`,"Ravi, then Online."],
["A component is a function that returns markup. Compose small ones into a page.","const Part = () => `<div></div>`","Write Nav, Side and Foot|Join them|Add a Main section",`const Nav=()=>'<nav>Navbar</nav>', Side=()=>'<aside>Sidebar</aside>', Foot=()=>'<footer>Footer</footer>';
app.innerHTML=Nav()+Side()+'<main>Dashboard</main>'+Foot();`,"Navbar, Sidebar, Dashboard and Footer in order."],
["Function parameters act as props. Destructuring and defaults keep them safe.","({name, role='Staff'}) => …","Write a Card function|Give role a default|Render two employees",`const Card=({name,role='Staff'})=>\`<p><b>\${name}</b>: \${role}</p>\`;
app.innerHTML=Card({name:'Asha',role:'Developer'})+Card({name:'Ravi'});`,"Asha: Developer and Ravi: Staff."],
["State is data that changes; call render() after every change.","state = next; render();","Keep a count and a task list|Add, update and delete tasks|Re-render after each action",`let count=0, tasks=['Learn DOM'];
function render(){app.innerHTML=\`<button id="c">Count \${count}</button> <button id="a">Add task</button><ul>\${tasks.map((t,i)=>\`<li>\${t} <button data-u="\${i}">Update</button> <button data-d="\${i}">Delete</button></li>\`).join('')}</ul>\`;}
app.onclick=e=>{const d=e.target.dataset;if(e.target.id==='c')count++;if(e.target.id==='a')tasks.push('Task '+(tasks.length+1));if(d.u)tasks[d.u]+=' ✓';if(d.d)tasks.splice(d.d,1);render();};
render();`,"The count rises; tasks can be added, ticked and deleted."],
["Events run functions on user actions; a flag decides which section shows.","el.addEventListener('click', fn)","Create a login button|Toggle a flag on click|Show the dashboard when true",`let logged=false;
function render(){app.innerHTML=\`<button id="b">\${logged?'Logout':'Login'}</button>\${logged?'<h2>Dashboard</h2>':'<p>Please log in</p>'}\`;document.querySelector('#b').addEventListener('click',()=>{logged=!logged;render();});}
render();`,"Login swaps the message for Dashboard."],
["map() builds rows, filter() selects them, and a stable id identifies each one.","list.filter(fn).map(fn).join('')","Filter IT staff|Map to table rows|Add data-id to each row",E+`app.innerHTML='<table>'+staff.filter(s=>s.dept==='IT').map(s=>\`<tr data-id="\${s.id}"><td>\${s.name}</td><td>\${s.dept}</td></tr>\`).join('')+'</table>';`,"A table with Asha and Meena."],
["Load data after the page renders and show a loading state first.","const r = await fetch(url)","Show Loading|Await the data|Render names or an error",`app.textContent='Loading…';
(async()=>{try{const r=await fetch('data:application/json,["Asha","Ravi"]');app.textContent=(await r.json()).join(', ');}catch{app.textContent='Failed';}})();`,"Loading…, then Asha, Ravi."],
["Timers and listeners keep running until you remove them.","clearInterval(id); removeEventListener()","Start a timer|Listen for resize|Stop both with one button",`let n=0;app.innerHTML='<p>0</p><button>Stop</button>';
const size=()=>console.log(innerWidth), id=setInterval(()=>app.querySelector('p').textContent=++n,1000);
addEventListener('resize',size);
app.querySelector('button').onclick=()=>{clearInterval(id);removeEventListener('resize',size);};`,"A counter ticks each second until Stop."],
["A controlled form keeps its values in an object updated on input.","form.oninput = e => data[e.target.name] = e.target.value","Build name and email inputs|Sync them to data|Show the data on submit",`const data={};app.innerHTML='<form><input name="name" placeholder="Name"><input name="email" placeholder="Email"><button>Register</button></form><p></p>';
const f=app.querySelector('form');f.oninput=e=>data[e.target.name]=e.target.value;
f.onsubmit=e=>{e.preventDefault();app.querySelector('p').textContent=JSON.stringify(data);};`,"Submitting shows the typed values as JSON."],
["Validate on submit and show a message for each invalid field.","/^\\S+@\\S+\\.\\S+$/.test(value)","Require a name|Check email and 10-digit phone|List the errors",`app.innerHTML='<form novalidate><input id="n" placeholder="Name"><input id="m" placeholder="Email"><input id="p" placeholder="Phone"><button>Check</button></form><p></p>';
app.querySelector('form').onsubmit=e=>{e.preventDefault();const err=[];if(!n.value.trim())err.push('Name required');if(!/^\\S+@\\S+\\.\\S+$/.test(m.value))err.push('Bad email');if(!/^\\d{10}$/.test(p.value))err.push('Phone needs 10 digits');app.querySelector('p').textContent=err.join(', ')||'Valid';};`,"Errors for bad input, otherwise Valid."],
["A router maps a path to a view; route parameters carry an id.","const [page,id] = path.split('/')","Define list and detail views|Pass the id in the path|Add Back navigation",E+`function go(path){const [page,id]=path.split('/');app.innerHTML=page==='emp'?\`<h2>\${staff.find(s=>s.id==id).name}</h2><button data-go="list">Back</button>\`:page==='list'?staff.map(s=>\`<button data-go="emp/\${s.id}">\${s.name}</button>\`).join(''):'<h2>Dashboard</h2><button data-go="list">Employees</button>';}
app.onclick=e=>e.target.dataset.go&&go(e.target.dataset.go);go('home');`,"Dashboard, then the list, then one employee."],
["REST uses GET to read, POST to create, PUT to replace and DELETE to remove.","fetch(url, {method, headers, body: JSON.stringify(x)})","Send all four requests|Log each status|Note this test API does not save changes",`const u='https://jsonplaceholder.typicode.com/users';
(async()=>{for(const [method,path] of [['GET','/1'],['POST',''],['PUT','/1'],['DELETE','/1']]){const r=await fetch(u+path,{method,headers:{'Content-Type':'application/json'},body:/P/.test(method)?'{"name":"Asha"}':undefined});app.innerHTML+=\`<p>\${method}: \${r.status}</p>\`;}})();`,"GET 200, POST 201, PUT 200, DELETE 200 (needs internet)."],
["Wrap fetch like Axios to throw on errors; share context through one object.","if (!r.ok) throw new Error(r.status)","Write an api helper|Read a shared theme object|Show loading and error states",`const context={theme:'teal'};
const api=async url=>{const r=await fetch(url);if(!r.ok)throw Error(r.status);return r.json();};
app.textContent='Loading…';app.style.color=context.theme;
api('data:application/json,{"name":"Asha"}').then(d=>app.textContent=d.name).catch(e=>app.textContent='Error '+e.message);`,"Asha in teal."],
["Keep a DOM reference to focus or read an element directly.","const ref = document.querySelector('input'); ref.focus()","Add an input|Focus it on load|Clear and refocus on click",`app.innerHTML='<input placeholder="Search"><button>Clear</button>';
const ref=app.querySelector('input');ref.focus();
app.querySelector('button').onclick=()=>{ref.value='';ref.focus();};`,"Clear empties the box and keeps the cursor in it."],
["A custom hook becomes a reusable function for loading or storing values.","const useStore = key => ({get, set})","Write useStore|Write useFetch|Use both",`const useStore=k=>{let v;return{get:()=>{try{return localStorage[k]}catch{return v}},set:x=>{v=x;try{localStorage[k]=x}catch{}}}};
const useFetch=u=>fetch(u).then(r=>r.json());
const s=useStore('name');s.set('Asha');
useFetch('data:application/json,{"ok":true}').then(d=>app.textContent=s.get()+' '+d.ok);`,"Asha true."],
["CRUD creates, reads, updates and deletes records in one list.","list.push / map / filter","Render employees|Add and rename with prompt-free input|Delete by id",E+`let list=[...staff];
function render(){app.innerHTML='<input placeholder="Name"><button data-add>Add</button>'+list.map(s=>\`<p>\${s.name} <button data-e="\${s.id}">Rename to input</button> <button data-x="\${s.id}">Delete</button></p>\`).join('');}
app.onclick=e=>{const d=e.target.dataset;if(e.target.tagName!=='BUTTON')return;const v=app.querySelector('input').value.trim();if('add' in d&&v)list.push({id:Date.now(),name:v});if(d.e&&v)list=list.map(s=>s.id==d.e?{...s,name:v}:s);if(d.x)list=list.filter(s=>s.id!=d.x);render();};render();`,"Records can be added, renamed and deleted."],
["Derive the visible rows from search text, department and sort order.","[...list].sort((a,b) => a.pay - b.pay)","Add search and filter|Add sorting|Re-render on input",E+`app.innerHTML='<input placeholder="Search"><select><option value="">All</option><option>IT</option><option>HR</option></select><button>Sort by pay</button><ul></ul>';
let sorted=false;const q=app.querySelector('input'),d=app.querySelector('select');
function render(){let r=staff.filter(s=>s.name.toLowerCase().includes(q.value.toLowerCase())&&(!d.value||s.dept===d.value));if(sorted)r.sort((a,b)=>a.pay-b.pay);app.querySelector('ul').innerHTML=r.map(s=>\`<li>\${s.name} \${s.pay}</li>\`).join('');}
q.oninput=d.onchange=render;app.querySelector('button').onclick=()=>{sorted=true;render();};render();`,"The list narrows and sorts as you choose."],
["Guard screens by login and role. Real security must be enforced by the server.","if (!user) return login()","Model a user with a role|Protect the admin screen|Test each role",`let user=null;
function render(){app.innerHTML='<button data-r="admin">Admin</button><button data-r="staff">Staff</button><button data-r="">Logout</button>'+(!user?'<p>Login required</p>':user==='admin'?'<p>Admin panel</p>':'<p>Access denied</p>');}
app.onclick=e=>{if('r' in e.target.dataset){user=e.target.dataset.r;render();}};render();`,"Only Admin sees Admin panel."],
["Compose flexible components by passing content as an argument.","Card({title, children})","Write Card|Write Button|Nest them",`const Button=t=>\`<button>\${t}</button>\`;
const Card=({title,children})=>\`<section><h3>\${title}</h3>\${children}</section>\`;
app.innerHTML=Card({title:'Profile',children:Button('Edit')})+Card({title:'Team',children:'<p>3 members</p>'});`,"Two cards with different content."],
["An error boundary becomes try/catch around rendering, with a fallback.","try { render() } catch (e) { fallback(e) }","Write safe()|Render a broken part|Read the console",`const safe=fn=>{try{return fn()}catch(e){console.error(e);return '<p>Something went wrong</p>'}};
app.innerHTML=safe(()=>'<h2>Works</h2>')+safe(()=>null.name);`,"Works, then the fallback message."],
["Separate data, services and views. In a project, put each in its own ES module.","export / import","Write a data layer|Write a view|Connect them in main",`const service={list:()=>['Asha','Ravi']};
const view=names=>'<ul>'+names.map(n=>\`<li>\${n}</li>\`).join('')+'</ul>';
const main=()=>app.innerHTML=view(service.list());main();`,"A two-item list."],
["Protected calls send a token header; the server checks authorization.","headers: {Authorization: `Bearer ${token}`}","Build a request helper|Attach the token|Handle a missing token",`const request=(url,token)=>{if(!token)throw Error('401 Unauthorized');return{url,headers:{Authorization:'Bearer '+token}};};
try{app.textContent=JSON.stringify(request('/api/staff','demo'));request('/api/staff');}catch(e){app.innerHTML+='<p>'+e.message+'</p>';}`,"The request object, then 401 Unauthorized."],
["Django REST and Laravel return JSON in different shapes; normalise it in one place.","const rows = json.results ?? json.data","Handle a Django list|Handle a Laravel list|Render both",`const rows=j=>j.results??j.data??j;
const django={count:1,results:[{name:'Asha'}]}, laravel={data:[{name:'Ravi'}]};
app.textContent=[django,laravel].flatMap(rows).map(r=>r.name).join(', ');`,"Asha, Ravi."],
["A store with a reducer changes global state through actions.","state = reducer(state, action)","Write a reducer|Dispatch actions|Re-render",`let state=0;const reducer=(s,a)=>a==='inc'?s+1:a==='reset'?0:s;
const dispatch=a=>{state=reducer(state,a);app.innerHTML=\`<p>\${state}</p><button data-a="inc">+</button><button data-a="reset">Reset</button>\`;};
app.onclick=e=>e.target.dataset.a&&dispatch(e.target.dataset.a);dispatch();`,"The number increases and resets."],
["Pagination slices data; the native dialog element provides a modal.","list.slice((page-1)*size, page*size)","Show two rows per page|Open details in a dialog|Add a form inside",E+`let page=1;app.innerHTML='<ul></ul><button id="nx">Next page</button><dialog><form method="dialog"><p></p><input placeholder="Note"><button>Close</button></form></dialog>';
const render=()=>app.querySelector('ul').innerHTML=staff.slice((page-1)*2,page*2).map(s=>\`<li><button data-n="\${s.name}">\${s.name}</button></li>\`).join('');
app.onclick=e=>{if(e.target.id==='nx'){page=page%2+1;render();}if(e.target.dataset.n){app.querySelector('dialog p').textContent=e.target.dataset.n;app.querySelector('dialog').showModal();}};render();`,"Two pages; clicking a name opens a dialog."],
["Use flexible grids, labels and semantic elements so everyone can use the page.","grid-template-columns: repeat(auto-fit, minmax(140px,1fr))","Make a responsive grid|Label the input|Resize the preview",`app.innerHTML='<label>Search <input></label><main style="display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(140px,1fr))"><article>One</article><article>Two</article><article>Three</article></main>';`,"Cards reflow with the width."],
["A test calls code and compares the result with what you expect.","assert(actual === expected)","Write test()|Test a function|Add a failing case and fix it",`const add=(a,b)=>a+b;
const test=(name,ok)=>app.innerHTML+=\`<p>\${ok?'PASS':'FAIL'} \${name}</p>\`;
test('adds',add(2,3)===5);test('negatives',add(-1,1)===0);`,"Two PASS lines."],
["A static site deploys directly. Commit, push, then enable GitHub Pages.","git add . && git commit -m msg && git push","Complete the checklist here|Push your project|Enable Pages in Settings",`const steps=['git init','git add .','git commit -m "first"','git push','Enable Pages'];
app.innerHTML=steps.map(s=>\`<label><input type="checkbox"> \${s}</label><br>\`).join('');`,"A five-step deployment checklist."],
["Capstone: combine form, list, search and delete into an Employee Management System.","state → render → events","Run the starter|Add edit, validation and sorting|Present your project",E+`let list=[...staff];app.innerHTML='<form><input name="n" placeholder="New employee" required><button>Add</button></form><input id="q" placeholder="Search"><ul></ul>';
const q=app.querySelector('#q'),f=app.querySelector('form');
const render=()=>app.querySelector('ul').innerHTML=list.filter(s=>s.name.toLowerCase().includes(q.value.toLowerCase())).map(s=>\`<li>\${s.name} <button data-x="\${s.id}">Delete</button></li>\`).join('');
f.onsubmit=e=>{e.preventDefault();list.push({id:Date.now(),name:f.n.value});f.reset();render();};
q.oninput=render;app.onclick=e=>{if(e.target.dataset.x){list=list.filter(s=>s.id!=e.target.dataset.x);render();}};render();`,"Employees can be added, searched and deleted."]
].map(([theory,syntax,steps,js,expected])=>({theory,syntax,steps:steps.split('|'),html:'<div id="app"></div>',css:'body{font-family:system-ui;padding:12px}',js:A+js,expected}));
})();
