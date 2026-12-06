/* MoreSecond static portfolio demonstration.
   Uses sample items from original repository images. No backend, authentication or payments.
   Browser localStorage stores demonstration cart data only. */
(() => {
 'use strict';
 const inPages = location.pathname.includes('/pages/');
 const base = inPages ? '../' : '';
 const products = [
  {id:1,name:'Pre-loved Fashion Item',price:35,category:'Wears',image:'img1.jpg'},
  {id:2,name:'Fashion Accessory',price:24,category:'Wears',image:'img2.jpg'},
  {id:3,name:'Everyday Clothing',price:45,category:'Wears',image:'img3.jpg'},
  {id:4,name:'Electronics Sample',price:95,category:'Electronics',image:'img4.jpg'},
  {id:5,name:'Electronics Accessory',price:28,category:'Electronics',image:'img5.jpg'},
  {id:6,name:'Living Collection Item',price:52,category:'Living',image:'img6.jpg'},
  {id:7,name:'Home Collection Item',price:42,category:'Living',image:'img7.jpg'},
  {id:8,name:'Luxury Collection Item',price:125,category:'Luxury',image:'img8.jpg'},
  {id:9,name:'Designer Collection Item',price:150,category:'Luxury',image:'img9.jpg'},
  {id:10,name:'Pre-loved Collection Item',price:30,category:'Wears',image:'img10.jpg'},
  {id:11,name:'Everyday Collection Item',price:40,category:'Living',image:'img11.jpg'},
  {id:12,name:'Electronics Collection Item',price:65,category:'Electronics',image:'img12.jpg'}
 ];
 const key='moresecond-demo-cart-v1';
 const money = v => '$'+Number(v).toFixed(2);
 const img = p => base+'assets/images/'+p.image;
 const getCart = () => {try {return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}};
 const saveCart = c => {try{localStorage.setItem(key,JSON.stringify(c))}catch{alert('Browser storage unavailable.')}};
 const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const banner=document.createElement('div');banner.className='demo-banner';banner.setAttribute('role','status');
 banner.textContent='Portfolio demo · Sample product data · Cart stored in this browser · No real accounts, orders or payments';
 document.body.prepend(banner);
 const login=document.querySelector('#loginBtn');
 if(login){login.removeAttribute('data-bs-toggle');login.removeAttribute('data-bs-target');login.onclick=()=>alert('Demo only: account authentication is not available.');}
 document.querySelectorAll('#loginModal,#registeModal').forEach(el=>el.remove());
 const updateCount=()=>{let n=Object.values(getCart()).reduce((a,b)=>a+Number(b),0);let b=document.querySelector('#cartBtn');if(b){b.setAttribute('aria-label',`Cart, ${n} items`);let old=b.querySelector('.demo-count');if(old)old.remove();let span=document.createElement('span');span.className='demo-count badge bg-secondary ms-2';span.textContent=n;b.append(span)}};
 const card=p=>`<div class="col mb-4"><div class="card demo-card"><img class="card-img-top demo-card-img" src="${img(p)}" alt="${esc(p.name)}" loading="lazy"><div class="card-body"><h3 class="h6">${esc(p.name)}</h3><p class="mb-2">${money(p.price)}</p><span class="small text-muted">Sample item · ${esc(p.category)}</span></div><div class="card-footer bg-transparent"><button class="btn btn-outline-dark btn-sm" data-add="${p.id}">Add to demo cart</button></div></div></div>`;
 const pathname=location.pathname;
 const isCart=pathname.endsWith('shopping_cart.html');
 const isItem=pathname.endsWith('item.html');
 const isAccount=pathname.endsWith('account.html');
 const category=pathname.includes('shop_Wears')?'Wears':pathname.includes('shop_Electronics')?'Electronics':pathname.includes('shop_Living')?'Living':pathname.includes('shop_Luxury')?'Luxury':null;
 const listContainer=document.querySelector('.commodity') || document.querySelector('#itemCard');
 function renderList(){
  const target=document.querySelector('.commodity') || document.querySelector('#itemCard');
  if(!target)return;
  let arr=products.filter(p=>!category||p.category===category);
  const query=document.querySelector('#searchInput')?.value?.trim().toLowerCase();
  if(query)arr=arr.filter(p=>p.name.toLowerCase().includes(query)||p.category.toLowerCase().includes(query));
  const low=Number(document.querySelector('#lowRange')?.value||0), high=Number(document.querySelector('#highRange')?.value||Infinity);
  arr=arr.filter(p=>p.price>=low&&p.price<=high);
  target.innerHTML=arr.length?arr.map(card).join(''):'<p>No matching sample products.</p>';
  const count=document.querySelector('#itemCount');if(count)count.textContent=arr.length+' sample products';
 }
 if(listContainer){renderList();document.querySelector('#index_searchInput')?.addEventListener('click',renderList);document.querySelector('#searchBtn')?.addEventListener('click',renderList);}
 function renderCart(){
  const target=document.querySelector('#cart-items');if(!target)return;
  const cart=getCart();const items=products.filter(p=>cart[p.id]>0);
  target.innerHTML=items.length?items.map(p=>`<div class="demo-cart-row"><img src="${img(p)}" alt="${esc(p.name)}"><div class="flex-grow-1"><strong>${esc(p.name)}</strong><div>${money(p.price)} each</div></div><label>Qty <input aria-label="Quantity for ${esc(p.name)}" type="number" min="1" max="99" value="${cart[p.id]}" data-qty="${p.id}"></label><button class="btn btn-outline-danger btn-sm" data-remove="${p.id}">Remove</button></div>`).join(''):'<p class="p-3">Your demo cart is empty. <a href="shop_All.html">Browse sample products</a>.</p>';
  const total=items.reduce((a,p)=>a+p.price*cart[p.id],0);
  let summary=document.querySelector('#demo-summary');if(!summary){summary=document.createElement('div');summary.id='demo-summary';document.querySelector('.cart-totals')?.prepend(summary)}
  summary.innerHTML=`<h3 class="h5">Demo subtotal: ${money(total)}</h3><p class="small">No shipping, payment or real checkout is processed.</p>`;
  updateCount();
 }
 if(isCart){renderCart();document.querySelector('.proceedToCheckout')?.addEventListener('click',()=>alert('Demo checkout only. No order or payment will be processed.'));}
 if(isItem){const p=products[0];let image=document.querySelector('#productImg');if(image)image.src=img(p);let name=document.querySelector('#productName');if(name)name.textContent=p.name;let price=document.querySelector('#productPrice');if(price)price.textContent=money(p.price);}
 if(isAccount){const main=document.querySelector('main')||document.querySelector('.container');if(main){const msg=document.createElement('div');msg.className='alert alert-info my-3';msg.textContent='Account features are unavailable in this static portfolio demo.';main.prepend(msg)}}
 document.addEventListener('click',e=>{
  const add=e.target.closest('[data-add]');if(add){const id=add.dataset.add;const cart=getCart();cart[id]=(Number(cart[id])||0)+1;saveCart(cart);updateCount();add.textContent='Added ✓';setTimeout(()=>{if(add.isConnected)add.textContent='Add to demo cart'},800);return}
  const remove=e.target.closest('[data-remove]');if(remove){const cart=getCart();delete cart[remove.dataset.remove];saveCart(cart);renderCart();return}
 });
 document.addEventListener('change',e=>{if(e.target.matches('[data-qty]')){const cart=getCart();cart[e.target.dataset.qty]=Math.max(1,Math.min(99,Number(e.target.value)||1));saveCart(cart);renderCart()}});
 updateCount();
})();
