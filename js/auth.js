// 本地演示认证适配器：没有服务器，也不提供安全边界。
const DemoAuth=(()=>{
  const usersKey='solar.demo.users.v1',sessionKey='solar.demo.session.v1';
  const read=()=>{try{return JSON.parse(localStorage.getItem(usersKey)||'{}')}catch{return {}}};
  const bytesToHex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
  async function derive(password,salt){if(!globalThis.crypto?.subtle)throw new Error('浏览器无法使用加密接口，请通过 localhost 或 HTTPS 打开。');let key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);return bytesToHex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new Uint8Array(salt.match(/../g).map(x=>parseInt(x,16))),iterations:120000,hash:'SHA-256'},key,256))}
  function validate(name,password){if(!/^[\p{L}\p{N}_-]{2,20}$/u.test(name)||['__proto__','constructor','prototype','__solar_guest__'].includes(name.toLowerCase()))throw new Error('用户名须为 2–20 位字母、数字、中文、下划线或连字符。');if(password.length<6||password.length>128)throw new Error('密码须为 6–128 个字符。')}
  async function register(name,password){name=name.trim();validate(name,password);let users=read();if(Object.hasOwn(users,name))throw new Error('这个用户名已存在，请直接登录。');let salt=bytesToHex(crypto.getRandomValues(new Uint8Array(16)));let hash=await derive(password,salt);users=read();if(Object.hasOwn(users,name))throw new Error('这个用户名已存在，请直接登录。');users[name]={salt,hash};localStorage.setItem(usersKey,JSON.stringify(users));return name}
  async function login(name,password,remember){name=name.trim();if(!name||!password)throw new Error('请填写用户名和密码。');let user=read()[name];if(!user||await derive(password,user.salt)!==user.hash)throw new Error('用户名或密码不正确。');localStorage.removeItem(sessionKey);sessionStorage.removeItem(sessionKey);(remember?localStorage:sessionStorage).setItem(sessionKey,name);return name}
  function guest(){localStorage.removeItem(sessionKey);sessionStorage.setItem(sessionKey,'__solar_guest__')}
  function current(){let name=sessionStorage.getItem(sessionKey)||localStorage.getItem(sessionKey);return name==='__solar_guest__'||name&&Object.hasOwn(read(),name)?name:null}
  function logout(){sessionStorage.removeItem(sessionKey);localStorage.removeItem(sessionKey)}
  function requireUser(){let user=current();if(!user){location.replace('about.html?next='+encodeURIComponent(location.pathname.split('/').pop()+location.search));return null}return user}
  return {register,login,guest,current,logout,requireUser};
})();
