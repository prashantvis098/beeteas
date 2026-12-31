(() => {
'use strict';
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const menu={
  "Pizzas": [
    ["Margherita",[129,209,339],"Mozzarella and pizza sauce"],
    ["Corn O Love",[159,239,379],"Onion, capsicum, sweet corn"],
    ["Sour N Cheesy",[149,229,369],"Olive, capsicum, jalapeño"],
    ["Fresh Veggie Delight",[139,219,359],"Onion, capsicum, tomato"],
    ["Fresh Veggie Special",[149,229,369],"Onion, capsicum, tomato, mushroom"],
    ["Mushroom Appetite",[159,239,379],"Olive, sweet corn, mushroom"],
    ["Party Lover",[189,259,409],"Sweet corn, capsicum, tomato"],
    ["Mexican Passion",[209,279,429],"Sweet corn, olive, capsicum, tomato"],
    ["From the Farm",[219,299,459],"Capsicum, tomato, paneer, red paprika, korma dip"],
    ["Barbeque Paneer",[239,329,489],"Coriander, onion, green chilli, jalapeño, barbecue paneer, makhani gravy, cheese dip"],
    ["Hot N Spicy",[229,309,469],"Onion, capsicum, paneer, jalapeño, green chilli, tandoori dip, cheese dip"],
    ["Paneer Tikka Butter Masala",[219,299,459],"Onion, capsicum, exotic paneer, makhani gravy, red paprika"],
    ["Smoky Paneer",[229,309,469],"Capsicum, barbecue paneer, red paprika, tandoori dip"],
    ["Peri Peri Twist",[239,329,489],"Onion, capsicum, mushroom, paneer, olive, peri peri dip"],
    ["International Peri Peri Twist",[249,339,499],"Paneer, mushroom, sweet corn, onion, red paprika, peri peri dip"],
    ["Veggie Retreat",[259,359,519],"Olive, red paprika, tomato, paneer, capsicum, cheese dip, jalapeño dip"],
    ["Bee Tea’s Paneer",[239,329,489],"Olive, sweet corn, paneer, onion, capsicum, jalapeño dip, cheese dip"],
    ["Cheesy Lover",[249,339,499],"Onion, capsicum, paneer, mushroom, baby corn, jalapeño dip, cheese dip"],
    ["Peppy Paradise",[255,335,495],"Paneer, capsicum, red paprika, black olive, makhani sauce, cheese dip"],
    ["Burn In Hell",[279,359,509],"Jalapeño, olive, mushroom, capsicum, peri peri dip, hot garlic dip"],
    ["Paneer Bhurji Pizza",[299,389,549],"Onion, capsicum, green chilli, coriander, mashed paneer, tomato, makhani gravy, cheese dip"],
    ["Gracy Potato",[319,419,579],"Onion, green chilli, spring onion, potato pops, jalapeño, baby corn, chipotle dip, cheese dip"],
    ["Bee Tea’s Special",[359,479,619],"Black olive, mushroom, tomato, corn, jalapeño, paneer, cheese dip, jalapeño dip, extra cheese"]
  ],
  "Pizza packs & extras": [
    ["Classic Pack of 4",[489],"Four regular pizzas with one topping each. Onion, capsicum, sweet corn and olive."],
    ["Premium Pack of 4",[589],"Regular Margherita, Corn O Love, Party Lover and Hot N Spicy."],
    ["Extra Cheese",[35,45,65]],
    ["Extra Topping",[25,35,45]],
    ["Extra Topping (Paneer)",[30,40,50]],
    ["Extra Dip",[25]]
  ],
  "Pasta": [
    ["White Sauce Pasta",[179],"Creamy white sauce and vegetables"],
    ["Red Sauce Pasta",[189],"Tomato, bell pepper, onion, garlic and herbs"],
    ["Mix Sauce Pasta",[209],"Red and white sauces, tomato, bell pepper, onion, garlic and herbs"],
    ["Mexican Pasta",[219],"Penne tossed in olive oil with vegetables"],
    ["Tandoori Pasta",[249],"Creamy tandoori sauce, red paprika, bell peppers and mushrooms"],
    ["American Pasta",[229],"White sauce, onion, capsicum, mushroom, sweet corn, olive and baked mozzarella"],
    ["Italian Pasta",[239],"Red sauce, onion, capsicum, mushroom, sweet corn, olive and baked mozzarella"]
  ],
  "Garlic bread": [
    ["Cheese Garlic Bread",[119],"Mozzarella, Italian herbs and chilli flakes"],
    ["Delight Garlic Bread",[129],"Onion and capsicum"],
    ["Sweet n Spicy Garlic Bread",[139],"Sweet corn and green chilli"],
    ["Supreme Garlic Bread",[149],"Olive and jalapeño"],
    ["Paneer Tikka Garlic Bread",[159],"Paneer and red paprika"],
    ["Stuffed Garlic Bread",[219],"Olive, jalapeño, sweet corn and mozzarella"],
    ["Stuffed Paneer Tikka Garlic Bread",[239],"Paneer, red paprika, makhani gravy and mozzarella"],
    ["Deluxe Garlic Bread",[249],"Paneer, sweet corn and mozzarella"]
  ],
  "Burgers": [
    ["Veg Burger",[65]],
    ["Cheese Burger",[80]],
    ["Paneer Burger",[99]],
    ["Cheese Paneer Burger",[115]],
    ["Hawaiian Burger",[129]],
    ["Cheese Hawaiian Burger",[139]],
    ["Makhani Burger",[129]],
    ["Cheese Makhani Burger",[139]]
  ],
  "Sandwiches": [
    ["Bombay Sandwich",[99]],
    ["Cheese Bombay Sandwich",[119]],
    ["Veg Sandwich",[89]],
    ["Mayo Sandwich",[95]],
    ["Cheese Sandwich",[109]],
    ["Cheese Corn Sandwich",[119]],
    ["Paneer Tikka Sandwich",[129]],
    ["Cheese Paneer Tikka Sandwich",[139]],
    ["Tandoori Paneer Sandwich",[149]],
    ["Makhani Paneer Sandwich",[149]]
  ],
  "Maggi": [
    ["Plain Maggi",[49]],
    ["Masala Maggi",[59]],
    ["Veg Maggi",[69]],
    ["Cheese Maggi",[79]],
    ["Cheese Corn Maggi",[89]],
    ["Paneer Maggi",[99]],
    ["Cheese Paneer Maggi",[109]]
  ],
  "Fries": [
    ["Plain Fries",[69]],
    ["Peri Peri Fries",[79]],
    ["Masala Fries",[89]],
    ["Lemon n Pepper Fries",[99]],
    ["Tandoori Masala Fries",[99]],
    ["Cheese Overloaded Fries",[109]],
    ["Peri Peri Cheese Overloaded Fries",[109]]
  ],
  "Soup": [
    ["Mix Veg Soup",[119]],
    ["Hot n Sour",[129]],
    ["Creamy Tomato",[139]],
    ["Sweet Corn",[159]],
    ["Manchow Soup",[179]],
    ["Creamy Italian Mushroom",[219]]
  ],
  "Chinese": [
    ["Spring Roll",[99]],
    ["Veg Noodles",[109]],
    ["Schezwan Noodles",[139]],
    ["Chilli Garlic Noodles",[159]],
    ["Hakka Noodles",[169]],
    ["Paneer Noodles",[189]],
    ["Mexican Noodles",[219]],
    ["Veg Fried Rice",[129]],
    ["Schezwan Fried Rice",[159]],
    ["Mexican Fried Rice",[169]],
    ["Paneer Fried Rice",[189]],
    ["Chilli Potato",[119]],
    ["Honey Chilli Potato",[139]],
    ["Manchurian Dry",[169]],
    ["Manchurian Gravy",[159]],
    ["Chilli Paneer Dry",[229]],
    ["Chilli Paneer Gravy",[209]],
    ["Chilli Mushroom",[239]],
    ["Manchurian Rice",[159]],
    ["Manchurian Noodles",[149]],
    ["Chilli Paneer Rice",[199]],
    ["Chilli Mushroom Rice",[219]]
  ],
  "Indian": [
    ["Tawa Roti",[12]],
    ["Butter Tawa Roti",[15]],
    ["Laccha Paratha",[35]],
    ["Plain Rice",[109]],
    ["Jeera Rice",[129]],
    ["Jeera Aloo",[149]],
    ["Dal Makhani",[139]],
    ["Home Style Matar Paneer",[139]],
    ["Paneer Tikka Masala",[219]],
    ["Paneer Butter Masala",[239]],
    ["Kadhai Paneer",[249]],
    ["Handi Paneer",[249]],
    ["Shahi Paneer",[259]],
    ["Creamy Mushroom Masala",[299]],
    ["Paav Bhaji",[139]]
  ],
  "Momos": [
    ["Veg Momos",[79,89,99],"5 pieces"],
    ["Paneer Momos",[99,109,119],"5 pieces"],
    ["Cheese Momos",[119],"5 pieces, steamed only"],
    ["Cheese Corn Momos",[129],"5 pieces, steamed only"]
  ],
  "Shakes": [
    ["Cold Coffee",[129]],
    ["Butterscotch",[119]],
    ["Chocolate",[129]],
    ["Strawberry",[109]],
    ["Vanilla",[109]],
    ["Royal Kesar Badaam",[149]],
    ["English Toffee",[129]],
    ["Caramel Coffee",[139]],
    ["Hazelnut Coffee",[139]],
    ["Blackcurrant",[139]],
    ["Oreo",[139]],
    ["KitKat",[139]],
    ["Biscoff",[139]]
  ],
  "Beverages": [
    ["Cold Drink",[20,50]]
  ],
  "Hot beverages": [
    ["Elaichi + Adrak Chai",[35]],
    ["Masala Chai",[45]],
    ["Bee’s Tea",[45]],
    ["Hot Coffee",[59]],
    ["Hot Chocolate",[79]],
    ["Butterscotch Delight Coffee",[89]],
    ["Creme Coffee",[99]],
    ["Dark Chocolate Coffee",[99]],
    ["Irish Hazelnut Coffee",[99]],
    ["Biscoff Coffee",[99]]
  ],
  "Mocktails": [
    ["Masala Cold Drink",[59]],
    ["Fresh Lime Soda",[79]],
    ["Watermelon Twist",[79,89]],
    ["Green Apple",[79,89]],
    ["Strawberry",[79,89]],
    ["Bubblegum Blast",[79,89]],
    ["Virgin Mojito",[89,99]],
    ["Blue Lagoon",[89,99]],
    ["Blackcurrant",[99,109]],
    ["Chilli Guava",[99,109]],
    ["Kala Khatta",[99,109]],
    ["Slush",["Ask"],"Ask the cafe for flavours and pricing"]
  ],
  "Desserts": [
    ["Double Sundae",[69]],
    ["Triple Sundae",[89]],
    ["Hot Brownie with Ice Cream",[89]]
  ],
  "Extras": [
    ["Bun Maska",[39]],
    ["Chilli Garlic Potato Pops",[59]],
    ["Water Bottle",["MRP"]]
  ]
};
const entries=Object.entries(menu).flatMap(([cat,dishes])=>dishes.map(([name,prices,description=''])=>({cat,name,prices,description})));
const category=$('#category'),query=$('#search'),items=$('.items'),more=$('#more'),dialog=$('#order');
const cart=new Map();
let limit=6,selected,quantity=1,option=0;
const money=n=>typeof n==='number'?'₹'+n:n;
function make(tag,content,cls){
 const el=document.createElement(tag);el.textContent=content;
 if(cls)el.className=cls;
 if(tag==='button')el.type='button';
 return el;
}
function variants(d){
 if(d.prices.length===1)return [''];
 if(d.cat==='Momos')return ['Steamed','Fried','Tandoori Mayo'];
 if(d.cat==='Mocktails'||isColdDrink(d))return ['',''];
 return ['Regular','Medium','Large'];
}
function filterMenu(reset=true){
 if(reset)limit=6;
 const q=query.value.trim().toLowerCase().split(/\s+/);
 const results=entries.filter(d=>query.value.trim()?q.every(term=>(d.name+' '+d.cat+' '+d.description).toLowerCase().includes(term)):category.value==='All categories'||category.value===d.cat);
 $('#summary').textContent=results.length+' '+(results.length===1?'item':'items');
 controlsByDish.clear();
 items.replaceChildren(...results.slice(0,limit).map(d=>{
  const li=make('li',''),label=make('div','', 'label');
  label.append(make('b',d.name));
  if(d.description)label.append(make('small',d.description));
  if(query.value.trim()||category.value==='All categories')label.append(make('small',d.cat,'type'));
  if(isColdDrink(d)){
   const icon=make('span','','bite-photo cola');
   icon.setAttribute('aria-hidden','true');
   label.append(make('small','Choose one'));
   li.classList.add('drink-menu');
   li.append(icon,label,...drinkControls(d,false));
   return li;
  }
  const price=make('div',d.prices.map(money).join(' / '),'price');
  if(variants(d)[0])price.append(make('small',variants(d).join(' / ')));
  if(supportsExtras(d)){
   const customise=make('button','Customise','customise');
   customise.setAttribute('aria-label','Customise '+d.name);
   customise.setAttribute('aria-haspopup','dialog');
   customise.onclick=()=>choose(d);
   label.append(customise);
  }
  li.append(label,price,menuControls(d));return li;
 }));
 syncMenu();
 if(!results.length)items.append(make('li','No matches. Try a different dish or clear the search.'));
 more.hidden=results.length<=6;
 more.textContent=limit>=results.length?'Show fewer':'Show '+Math.min(8,results.length-limit)+' more';
 if(!reset&&limit===6)$('#menu').scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
}
for(const name of ['All categories',...Object.keys(menu)])category.add(new Option(name,name));
category.value='Pizzas';
category.onchange=()=>{query.value='';filterMenu()};
query.oninput=()=>{category.value=query.value?'All categories':'Pizzas';filterMenu()};
more.onclick=()=>{limit=more.textContent==='Show fewer'?6:limit+8;filterMenu(false)};
// All pizza options use the same rates as the printed cafe menu.
const pizzaSizes=['Regular · 7 inches','Medium · 10 inches','Large · 12 inches'];
const rateCard=new Map(menu['Pizza packs & extras']);
const toppings=['Corn','Onion','Capsicum','Tomato','Olive','Sweet Corn','Red Paprika','Paneer','Mushroom','Green Chilli','Jalapeño'];
const pizzaExtras=['Extra Cheese','Extra Dip',...toppings].map(name=>{
 const rate=name==='Paneer'?'Extra Topping (Paneer)':toppings.includes(name)?'Extra Topping':name;
 return {name,prices:rateCard.get(rate)};
});
const addonRate=(addon,size)=>addon.prices.length===1?addon.prices[0]:addon.prices[size];
const extraLabels=extras=>extras.map(e=>e.name+' '+money(e.amount)).join(', ');
// The menu and the cart both read the same lines. Prices always come from
// the current cafe menu, including after this tab is refreshed.
const dock=$('.cart-dock'),viewCart=$('#view-cart');
const storageKey='beeteas.cart.v1';
const controlsByDish=new Map();
const isBread=dish=>dish.cat==='Garlic bread';
const isColdDrink=dish=>dish.cat==='Beverages'&&dish.name==='Cold Drink';
const isWater=dish=>dish.cat==='Extras'&&dish.name==='Water Bottle';
// Only these two packaged items have tax-inclusive menu prices.
// Masala Cold Drink, shakes, and other prepared drinks are café items.
const includesGST=dish=>isColdDrink(dish)||isWater(dish);
const supportsExtras=dish=>dish.cat==='Pizzas'||isBread(dish);
const hasChoices=dish=>supportsExtras(dish)||dish.prices.length>1;
// Bread is a single portion. Use the regular add-on column in this preview.
function extraPrice(dish,addon,choice){
 return addonRate(addon,isBread(dish)?0:choice);
}
function makeLine(dish,option,extras,count){
 const {cat,name,prices}=dish;
 const key=JSON.stringify([cat,name,option,extras.map(e=>e.name)]);
 const suffix=isColdDrink(dish)?money(prices[option])+' each':cat==='Pizzas'?pizzaSizes[option]:variants(dish)[option]||(['Mocktails','Shakes','Soup'].includes(cat)?cat:'');
 const title=name+(suffix?' ('+suffix+')':'');
 const price=extras.reduce((sum,e)=>sum+e.amount,prices[option]);
 return {key,dish,title,price,extras,count,option};
}
function saveCart(){
 try{
  if(!cart.size){sessionStorage.removeItem(storageKey);return}
  const lines=Array.from(cart,([key,item])=>[key,item.count]);
  sessionStorage.setItem(storageKey,JSON.stringify(lines));
 }catch{} // Local HTML previews can have browser storage disabled.
}
function restoreCart(){
 try{
  const saved=JSON.parse(sessionStorage.getItem(storageKey)||'[]');
  if(!Array.isArray(saved))return;
  for(const entry of saved){
   if(!Array.isArray(entry))continue;
   const [key,count]=entry;
   if(!Number.isSafeInteger(count)||count<1||count>99||typeof key!=='string')continue;
   let parsed;
   try{parsed=JSON.parse(key)}catch{continue}
   if(!Array.isArray(parsed))continue;
   const [cat,name,option,names]=parsed;
   const dish=entries.find(d=>d.cat===cat&&d.name===name);
   if(!dish||!Number.isInteger(option)||option<0||option>=dish.prices.length||!Array.isArray(names))continue;
   const extras=supportsExtras(dish)?pizzaExtras.filter(e=>names.includes(e.name)).map(e=>({name:e.name,amount:extraPrice(dish,e,option)})):[];
   const line=makeLine(dish,option,extras,count);
   if(key===line.key)cart.set(key,line);
  }
 }catch{}
}
function commitCart(dish){
 saveCart();
 renderCart();
 if(!dialog.open){
  const total=Array.from(cart.values()).reduce((n,line)=>n+(dish===line.dish?line.count:0),0);
  $('#cart-feedback').textContent=dish.name+(total?' · '+total+' in cart':' removed from cart');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   $('#mini-price').animate([{transform:'translateY(3px)',opacity:.5},{transform:'none',opacity:1}],{duration:190});
  }
 }
}
function changeCount(item,by){
 const next=item.count+by;
 if(next>99||next<0)return;
 if(next)item.count=next;
 else cart.delete(item.key);
 commitCart(item.dish);
}
function addDish(dish){
 if(hasChoices(dish)){choose(dish);return}
 const line=makeLine(dish,0,[],1);
 const saved=cart.get(line.key);
 if(saved)changeCount(saved,1);
 else{cart.set(line.key,line);commitCart(dish)}
}
const controlsByPick=new Map();
// Each surface has an independent, initially empty selection. Only the
// selected drink's quantity is adjusted. Both prices share the usual cart.
function drinkControls(dish,quick){
 const choices=make('div','','drink-prices');
 choices.setAttribute('role','radiogroup');
 choices.setAttribute('aria-label','Choose a Cold Drink price');
 const actions=make('div','','dish-actions drink-actions');
 const add=make('button',quick?'Add +':'Add to cart','cart-add');
 const stepper=make('div','','menu-count');
 const less=make('button','−'),value=make('b',''),plus=make('button','+');
 stepper.append(less,value,plus);
 actions.append(add,stepper);
 const radios=dish.prices.map((amount,i)=>{
  const label=make('label',''),input=document.createElement('input');
  input.type='radio';input.name=quick?'quick-drink':'menu-drink';
  input.value=String(i);
  input.setAttribute('aria-label','Cold Drink '+money(amount));
  input.onchange=sync;
  label.append(input,make('b',money(amount)));
  choices.append(label);
  return input;
 });
 function selectedLine(){
  const i=radios.findIndex(r=>r.checked);
  if(i<0)return null;
  const line=makeLine(dish,i,[],1);
  return cart.get(line.key)||{...line,count:0};
 }
 function adjust(by){
  const line=selectedLine();
  if(!line)return;
  if(line.count){changeCount(line,by);return}
  if(by===1){
   line.count=1;
   cart.set(line.key,line);
   commitCart(dish);
  }
 }
 function sync(){
  const line=selectedLine(),count=line?.count||0;
  const prev=document.activeElement;
  const title=line?line.title:dish.name;
  add.disabled=!line;
  add.hidden=count>0;
  add.setAttribute('aria-label','Add '+title+' to cart');
  stepper.hidden=!count;
  value.textContent=count;
  less.setAttribute('aria-label','Remove one '+title+' from cart');
  plus.setAttribute('aria-label','Add another '+title);
  plus.disabled=count>=99;
  if(actions.contains(prev)&&(prev.disabled||prev.closest('[hidden]'))){
   (count?(plus.disabled?less:plus):add).focus({preventScroll:true});
  }
 }
 add.onclick=plus.onclick=()=>adjust(1);
 less.onclick=()=>adjust(-1);
 (quick?controlsByPick:controlsByDish).set(dish,sync);
 sync();
 return [choices,actions];
}
function menuControls(dish,quick=false){
 const box=make('div','','dish-actions');
 const add=make('button',quick?'Add +':'Add to cart','cart-add');
 const countBox=make('div','','menu-count');
 const less=make('button','−'),value=make('b',''),plus=make('button','+');
 const review=make('button','','review-variants');
 const options=hasChoices(dish);
 add.setAttribute('aria-label',(quick?'Quick add ':'Add ')+dish.name+' to cart');
 less.setAttribute('aria-label','Remove one '+dish.name+' from cart');
 plus.setAttribute('aria-label','Add another '+dish.name);
 if(options){
  add.setAttribute('aria-haspopup','dialog');
  plus.setAttribute('aria-haspopup','dialog');
 }
 review.setAttribute('aria-haspopup','dialog');
 review.onclick=quick?()=>{ $('#basket').scrollTo({top:0,behavior:'instant'});$('#lines button')?.focus({preventScroll:true}) }:showOrder;
 add.onclick=plus.onclick=()=>{
  if(quick&&hasChoices(dish)){choose(dish,null,true);return}
  addDish(dish);
 };
 countBox.append(less,value,review,plus);
 box.append(add,countBox);
 (quick?controlsByPick:controlsByDish).set(dish,lines=>{
  const former=document.activeElement,focused=box.contains(former);
  const total=lines.reduce((sum,item)=>sum+item.count,0);
  const multiple=lines.length>1;
  add.hidden=!!total;
  countBox.hidden=!total;
  less.hidden=value.hidden=multiple;
  review.hidden=!multiple;
  review.textContent=total+' in cart';
  review.setAttribute('aria-label','View cart to change '+dish.name+' options');
  value.textContent=total;
  less.onclick=()=>changeCount(lines[0],-1);
  plus.disabled=!options&&total>=99;
  if(focused&&(former.hidden||former.disabled||former.closest('[hidden]'))){
   (!total?add:plus.disabled?less:plus).focus({preventScroll:true});
  }
 });
 return box;
}
function syncMenu(){
 const byDish=new Map();
 for(const item of cart.values()){
  if(!byDish.has(item.dish))byDish.set(item.dish,[]);
  byDish.get(item.dish).push(item);
 }
 for(const group of [controlsByDish,controlsByPick]){
  for(const [dish,sync] of group)sync(byDish.get(dish)||[]);
 }
}
function syncDock(bill){
 const {count,value}=bill;
 const caption=count+(count===1?' item':' items');
 const note=caption+(bill.ask?' · Price pending':bill.bottles?' · MRP pending':'');
 $('#mini-price').textContent=value;
 $('#mini-count').textContent=note;
 viewCart.setAttribute('aria-label','View cart, '+note+', '+value);
 dock.hidden=!count;
 $('.start-order').hidden=!!count;
 const headerButton=$('header [data-order]');
 const text=headerButton.querySelector('span');
 text.textContent=count?'View cart':'Order now';
 if(count){
  headerButton.dataset.count=count>99?'99+':String(count);
  headerButton.setAttribute('aria-label','View cart, '+caption);
 }else{
  delete headerButton.dataset.count;
  headerButton.removeAttribute('aria-label');
 }
 syncMenu();
}
// Quick add-ons use the real menu, the same option picker and the same cart
// line keys. A separately ordered dip is distinct from a per-item extra.
const pickList=$('#pick-list'),pickBack=$('#pick-back'),pickNext=$('#pick-next');
function buildPicks(){
 const choices=[
  ['Beverages','Cold Drink','cola'],
  ['Pizza packs & extras','Extra Dip','dip'],
  ['Fries','Plain Fries','fries'],
  ['Garlic bread','Cheese Garlic Bread','bread']
 ];
 for(const [cat,name,art] of choices){
  const item=entries.find(d=>d.cat===cat&&d.name===name);
  if(!item)continue;
  const tile=make('li','','pick');
  const photo=make('span','','bite-photo '+art);
  photo.setAttribute('aria-hidden','true');
  tile.append(photo,make('b',name));
  if(isColdDrink(item))tile.append(...drinkControls(item,true));
  else tile.append(make('span',item.prices.map(money).join(' / '),'pick-price'),menuControls(item,true));
  pickList.append(tile);
 }
 pickList.addEventListener('scroll',updateArrows,{passive:true});
 if('ResizeObserver' in window)new ResizeObserver(updateArrows).observe(pickList);
 else window.addEventListener('resize',updateArrows);
 pickBack.onclick=()=>shiftPicks(-1);
 pickNext.onclick=()=>shiftPicks(1);
}
function updateArrows(){
 const last=pickList.scrollWidth-pickList.clientWidth;
 pickBack.disabled=pickList.scrollLeft<=1;
 pickNext.disabled=pickList.scrollLeft>=last-1;
}
function shiftPicks(direction){
 const [one,two]=pickList.children;
 if(!two)return;
 const step=two.offsetLeft-one.offsetLeft;
 pickList.scrollBy({left:direction*step,behavior:reduced.matches?'instant':'smooth'});
}

let editing=null,fromCart=false;
function openDialog(picking){
 cancel();expand(false);
 $('#choose').hidden=!picking;$('#basket').hidden=picking;
 $('#dish').hidden=!picking;$('#basket-title').hidden=picking;
 dialog.classList.toggle('picking',picking);
 dialog.classList.toggle('pizza',picking&&selected.cat==='Pizzas');
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 $('.choice-scroll').scrollTop=0;
 $('#basket').scrollTop=0;
 $('#dismiss').setAttribute('aria-label',picking&&fromCart?'Back to cart':'Close order');
 if(!picking&&cart.size){
  pickList.scrollLeft=0;updateArrows();
 }
 $('#dismiss').focus({preventScroll:true});
}
function buildAddons(){
 const boxes=[];
 for(const [id,title,options] of [['extras','Extras',pizzaExtras.slice(0,2)],['toppings','Extra toppings',pizzaExtras.slice(2)]]){
  const section=$('#'+id);
  const legend=make('legend',title);
  legend.append(make('span',id==='toppings'?'Up to '+options.length:'Optional','option-note'));
  section.append(legend);
  for(const addon of options){
   const row=make('label',''),check=document.createElement('input'),cost=make('b','');
   check.type='checkbox';check.value=addon.name;check.onchange=updateChoice;
   const icon=make('i','','veg-mark');icon.setAttribute('aria-hidden','true');
   row.append(icon,make('span',addon.name),cost,check);
   section.append(row);
   boxes.push({addon,check,cost});
  }
 }
 return boxes;
}
const addonBoxes=buildAddons();
function currentChoice(){
 const extras=[];
 let price=selected.prices[option];
 if(supportsExtras(selected)){
  for(const {addon,check,cost} of addonBoxes){
   const amount=extraPrice(selected,addon,option);
   cost.textContent='+'+money(amount);
   if(check.checked){extras.push({name:addon.name,amount});price+=amount}
  }
 }
 return {price,extras};
}
function updateChoice(){
 $('#qty').textContent=quantity;$('#less').disabled=quantity===1;$('#plus').disabled=quantity>=99;
 const {price,extras}=currentChoice();
 const line=makeLine(selected,option,extras,quantity);
 const count=quantity+(editing===line.key?0:(cart.get(line.key)?.count||0));
 const confirm=$('#confirm');
 confirm.disabled=count>99;
 confirm.textContent=count>99?'Limit of 99 per item':(editing?'Update cart':'Add to cart')+(typeof price==='number'?' · '+money(price*quantity):'');
}
function choose(d,key=null,quick=false){
 fromCart=!!key||quick;
 const saved=cart.get(key);
 selected=d;quantity=saved?.count??1;option=saved?.option??0;editing=key;
 const pizza=d.cat==='Pizzas',bread=isBread(d),cold=isColdDrink(d);
 const summary=$('#dish-summary'),photo=$('#choice-photo');
 summary.classList.toggle('with-photo',bread||cold);
 photo.hidden=!(bread||cold);
 photo.className='bite-photo '+(cold?'cola':'bread');
 $('#base-price').hidden=!bread;
 $('#base-price').textContent=bread?money(d.prices[0]):'';
 $('#dish').textContent=d.name+(pizza&&!/pizza$/i.test(d.name)?' Pizza':'');
 $('#choice-tax').hidden=includesGST(d);
 $('#detail').textContent=cold?'Choose one price.':d.description||(d.prices.length===1?money(d.prices[0]):'');
 $('#detail').hidden=!$('#detail').textContent;
 const box=$('#variants');
 const legend=make('legend',d.cat==='Momos'?'Preparation':(d.cat==='Mocktails'||cold)?'Price':'Size');
 legend.append(make('span','Required','option-note required'));
 box.replaceChildren(legend);
 box.hidden=d.prices.length<2;
 d.prices.forEach((price,i)=>{
  const lab=make('label',''),radio=document.createElement('input');
  radio.type='radio';radio.name='variant';radio.value=String(i);radio.checked=i===option;
  radio.required=true;
  radio.onchange=()=>{option=i;updateChoice()};
  lab.append(make('span',pizza?pizzaSizes[i]:variants(d)[i]||d.name),make('b',money(price)),radio);box.append(lab);
 });
 $('#dish-options').hidden=!supportsExtras(d);
 for(const {addon,check} of addonBoxes)check.checked=!!saved?.extras.some(e=>e.name===addon.name);
 updateChoice();openDialog(true);
}
$('#plus').onclick=()=>{if(quantity<99)quantity++;updateChoice()};
$('#less').onclick=()=>{quantity=Math.max(quantity-1,1);updateChoice()};
$('#confirm').onclick=()=>{
 const line=makeLine(selected,option,currentChoice().extras,quantity);
 const returnToCart=fromCart;
 const wasEditing=!!editing;
 if(editing!==line.key)line.count+=cart.get(line.key)?.count||0;
 if(line.count>99)return;
 if(wasEditing&&editing!==line.key)cart.delete(editing);
 cart.set(line.key,line);
 editing=null;
 if(!returnToCart)dialog.close();
 commitCart(selected);
 if(returnToCart)showCartPanel();
};
// Customer quote, not a tax invoice. Keep amounts in paise and round once.
// Tax already inside a listed bottle price must not be added again.
const billMoney=paise=>'₹'+(paise/100).toFixed(2);
function billAmounts(lines){
 let base=0,drinks=0,water=0,bottles=0,count=0,ask=false;
 for(const {dish,price,count:n} of lines){
  count+=n;
  if(typeof price!=='number'){
   if(isWater(dish)&&price==='MRP')bottles+=n;
   else ask=true;
   continue;
  }
  const paise=Math.round(price*100)*n;
  if(isColdDrink(dish))drinks+=paise;
  else if(isWater(dish))water+=paise;
  else base+=paise;
 }
 const tax=Math.round(base*5/100),due=base+tax+drinks+water;
 const mrp=bottles>1?bottles+' × MRP':'MRP';
 const value=[due?billMoney(due):'',bottles?mrp:''].filter(Boolean).join(' + ')||'To confirm';
 const rows=[];
 if(base)rows.push(['Food & café drinks',billMoney(base)],['GST (5% on '+money(base/100)+')',billMoney(tax)]);
 if(drinks)rows.push(['Cold drink',billMoney(drinks)]);
 if(water||bottles)rows.push(['Water bottle',water?billMoney(water):mrp]);
 const note=[bottles?'The café will confirm the printed MRP for each bottle.':'',ask?'The café will confirm the slush price separately.':''].filter(Boolean).join(' ');
 const label=ask&&due?'Priced items':'Total';
 return {base,tax,drinks,water,due,bottles,ask,count,value,rows,label,note};
}
function quoteLines(bill){
 return [...bill.rows,[bill.label,bill.value]].map(([title,amount])=>title+': '+amount);
}
const delivery=$('#delivery'),customerName=$('#customer-name'),customerAddress=$('#customer-address');
const deliveryFields=[[customerName,$('#name-error')],[customerAddress,$('#address-error')]];
let orderSummary='';
function showFieldError(field,error,invalid){
 error.hidden=!invalid;
 if(invalid){
  field.setAttribute('aria-invalid','true');
  field.setAttribute('aria-describedby',error.id);
 }else{
  field.removeAttribute('aria-invalid');
  field.removeAttribute('aria-describedby');
 }
}
for(const [field,error] of deliveryFields){
 field.addEventListener('input',()=>showFieldError(field,error,false));
}
// Keep personal details in this tab only. Build the WhatsApp draft on submit.
delivery.noValidate=true;
delivery.addEventListener('submit',event=>{
 const details=[];
 let firstInvalid;
 for(const [field,error] of deliveryFields){
  const value=field.value.trim().replace(/\s+/g,' ');
  const invalid=field.required&&!value;
  showFieldError(field,error,invalid);
  if(invalid&&!firstInvalid)firstInvalid=field;
  if(value)details.push((field===customerName?'Name: ':'Delivery address: ')+value);
 }
 if(firstInvalid){
  event.preventDefault();
  firstInvalid.focus();
  firstInvalid.scrollIntoView({block:'nearest'});
  return;
 }
 $('#order-message').value=[orderSummary,...details].join('\n');
});
function renderCart(){
 const bill=billAmounts(cart.values()),count=bill.count;
 const lines=$('#lines'),message=['Hi Bee Tea’s Cafe! I’d like to order:'];
 lines.replaceChildren();
 for(const [key,item] of cart){
  const {price,title,count:n,extras,dish}=item;

  const subtotal=typeof price==='number'?money(price*n):price==='Ask'?'Confirm price':price;
  message.push(n+' × '+title+' — '+subtotal);
  const line=make('div','','cart-line'),label=make('div',title,'cart-label'),ctrl=make('div','','counter');
  if(extras.length){
   const additions=(isBread(dish)?'Per garlic bread: ':'Per pizza: ')+extraLabels(extras);
   label.append(make('small',additions,'cart-extras'));
   message.push('  + '+additions);
  }
  const linePrice=make('div','','line-price');
  linePrice.append(make('b',subtotal));
  if(hasChoices(dish)){
   const edit=make('button','Edit','edit-pizza');
   edit.setAttribute('aria-label','Edit '+title+(extras.length?', '+extras.map(e=>e.name).join(', '):''));
   edit.onclick=()=>choose(dish,key);
   linePrice.append(edit);
  }
  label.append(linePrice);
  for(const sign of [-1,1]){
   const button=make('button',sign===1?'+':'−');
   button.setAttribute('aria-label',(sign===1?'Add one ':'Remove one ')+title+(extras.length?', '+extras.map(e=>e.name).join(', '):''));
   button.disabled=sign===1&&n>=99;
   button.onclick=()=>{
    const index=Array.from(cart.keys()).indexOf(key);
    changeCount(item,sign);
    const row=lines.children[Math.min(index,lines.children.length-1)];
    const active=row?.querySelectorAll('.counter button');
    const button=active?.[sign===1?1:0];
    (button&&!button.disabled?button:active?.[0]||$('#browse')).focus({preventScroll:true});
   };
   if(sign===1)ctrl.append(make('b',n));ctrl.append(button);
  }
  line.append(label,ctrl);lines.append(line);
 }
 $('#bill').hidden=!count;
 $('#bill-rows').replaceChildren(...bill.rows.map(([caption,value])=>{
  const row=make('div','','bill-row');
  row.append(make('span',caption),make('span',value));
  return row;
 }));
 $('#total-label').textContent=bill.label;
 $('#total').textContent=bill.value;
 $('#unpriced').hidden=!bill.note;
 $('#unpriced').textContent=bill.note;
 $('#browse').textContent=count?'Add more dishes':'Browse the menu';
 if(count){
  message.push('',...quoteLines(bill));
  if(bill.bottles)message.push('Please confirm the printed water bottle MRP and final total.');
  if(bill.ask)message.push('Please confirm the slush price and final total.');
  message.push('Please confirm availability and any delivery charges.');
 }else message[0]='Hi Bee Tea’s Cafe! I’d like to place an order. Could you help me?';
 orderSummary=message.join('\n')+'\n';
 $('#order-message').value='';
 for(const [field,error] of deliveryFields){
  field.required=!!count;
  if(!count){
   field.value='';
   showFieldError(field,error,false);
  }
 }
 delivery.classList.toggle('enquiry',!count);
 $('#quick-picks').hidden=!count;
 syncDock(bill);
 $('#basket-title em').textContent=count||dialog.open?'cart.':'order.';
 $('#cart-empty').hidden=!!count||!dialog.open;
 delivery.hidden=!count&&dialog.open;
 $('#basket p.hint').hidden=delivery.hidden;
}
function showCartPanel(){
 editing=null;fromCart=false;
 openDialog(false);
}
function showOrder(){renderCart();showCartPanel()}
viewCart.onclick=showOrder;
$$('[data-order]').forEach(b=>b.onclick=showOrder);
$$('[data-pizza]').forEach(b=>b.onclick=()=>choose(entries[0]));
$('#dismiss').onclick=()=>{if(fromCart)showCartPanel();else dialog.close()};
dialog.addEventListener('cancel',e=>{if(fromCart){e.preventDefault();showCartPanel()}});
dialog.addEventListener('close',()=>{editing=null;fromCart=false});
dialog.onclick=e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('#dismiss').click()};
$('#browse').onclick=()=>{
 dialog.close();
 const menu=$('.selection'),visible=menu.getBoundingClientRect();
 if(visible.top>window.innerHeight*.55||visible.bottom<navH+145)go(window.scrollY+visible.top-navH-16);
};
buildPicks();
restoreCart();
filterMenu();
renderCart();
const hero=$('#home'), stage=$('.stage'),header=$('header'),intro=$('.intro'),toggle=$('#toggle');
const play=$('.play'),next=$('.scroll'),steps=$$('.steps button'),controls=$('.controls'),nav=$$('nav a');
const surface=$('.surface'),red=$('.tomato'),ball=$('#dough'),shadow=$('#shadow'),sketch=$('.sketch'),dust=$$('.dust');
const plate=$('#pie'),platter=$('.platter'),sauce=$('.sauce'),mask=$('#spiral path'),pieShadow=$('.pie-shadow');
const labels=$$('.note'),notes=$('.notes'),recipe=$('.recipe');
const dark=$('.dark'),oven=$('.hearth'),glow=$('.inside div'),offer=$('.oven-copy'),outro=$('.outro'),finish=$('.finish');
const baked=$('#baked'),bakedShadow=$('.baked-shadow'),still=$('#still'),edge=$('#edge');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(x,y,k)=>x+(y-x)*k;
const range=(x,a,b)=>clamp((x-a)/(b-a)),smooth=k=>k*k*(3-2*k);
const s=(x,a,b)=>smooth(range(x,a,b)),quad=k=>4*k*(1-k);
const xy=(x,y)=>'translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)';
const scale=k=>' scale('+k.toFixed(5)+')',rotate=k=>' rotate('+k.toFixed(2)+'deg)';
const move=(n,t)=>{if(tracks)return key(n,"transform",t);if(n._pose!==t){n._pose=t;n.style.transform=t}};
const alpha=(n,o)=>{o=Math.round(o*1000)/1000;if(tracks)return key(n,"opacity",o);if(o!==n._a){n._a=o;n.style.opacity=o}};
const inert=(n,on)=>{if(!tracks&&n.inert!==on)n.inert=on};
const stops=[0,.575,.755,1];
const chapters=p=>p<.21?0:p<.679?1:p<.867?2:3;
const launch=1540, duration=9580;
let w,h,max,originX,originY,floor,diameter,disc,depth,done,navH,menuY,reviewsY,visitY,endY,narrow,view;
let target=0,position=0,chapter=-1,active=-1,lastSauce=-1;
let frame=0,previous=0,dirty=true,driver=null,arrival=1,landing=0,travel=0;

// Draw each spray of airborne flour once. Only its position changes during impact.
let seed=37;
const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
for(const node of dust){
 const g=node.getContext('2d');
 for(let i=0;i<470;i++){
  const t=rand(),x=115+452*t,y=235-(1-t*.85)*rand()**2*242+(rand()-.5)*57;
  const radius=.44+rand()**3*3.8;
  g.fillStyle=i%7===0?'#bd8545':'#fffff9';g.globalAlpha=.35+.65*rand();
  g.beginPath();g.arc(x,y,radius,0,Math.PI*2);g.fill();
 }
}

// A single spiral mask reveals the sauce. Its geometry is constant.
let path='M0 0';
for(let i=1;i<=270;i++){
 const a=i/270*Math.PI*6.6, r=173*i/270;
 path+='L'+(r*Math.cos(a)).toFixed(2)+' '+(r*Math.sin(a)).toFixed(2);
}
mask.setAttribute('d',path);
const length=mask.getTotalLength();
function spread(p){
 const amount=range(p,.287,.469);
 if(tracks){
  key(sauce,'opacity',s(amount,0,.04));
  key(mask,'strokeDasharray',(length*amount).toFixed(2)+'px, 6000px');
  key(mask,'strokeWidth',(36+47*s(amount,.69,1)).toFixed(2)+'px');
  return;
 }
 if(amount===lastSauce)return;
 lastSauce=amount;
 alpha(sauce,s(amount,0,.04));
 mask.setAttribute('stroke-dasharray',(length*amount).toFixed(2)+' 6000');
 mask.setAttribute('stroke-width',(36+47*s(amount,.69,1)).toFixed(2));
}

// Grated mozzarella falls onto the sauce while the layer builds up beneath it.
const drops=[],cheese=document.querySelector('.mozzarella');
for(let i=0;i<19;i++){
 const node=document.createElement('span'),a=i*2.39996,r=Math.sqrt((i+.5)/19);
 node.className='shreds';
 node.style.cssText='left:'+(50+37*r*Math.cos(a))+'%;top:'+(50+37*r*Math.sin(a))+'%;width:'+(3.7+rand()*2.6)+'%;--tilt:'+(rand()*100-50)+'deg;--shift:'+(rand()*110-55)+'%';
 platter.append(node);
 drops.push({node,i,start:.368+i*.0073,duration:.058+rand()*.013,
  dir:(i%2?1:-1)*(86+rand()*100),turn:rand()*180});
}
function scatter(p){
 const cover=s(p,.404,.556);
 alpha(cheese,s(p,.399,.514));
 move(cheese,scale(.26+.74*cover)+rotate(-31*(1-cover)));
 for(const d of drops){
  const t=range(p,d.start,d.start+d.duration);
  if(!tracks&&d.last===t)continue;
  if(!tracks)d.last=t;
  alpha(d.node,s(t,0,.28)*(1-.84*s(t,.76,1)));
  if(!t)continue;
  const u=1-t*t,flutter=.034*Math.sin(t*6.28)*u;
  move(d.node,xy(disc*(u*Math.sin(d.i*3.8)*(narrow?.12:.19)+flutter),-disc*u*(narrow?.27:.32+.1*Math.cos(d.i*2)))+
   rotate(d.turn+d.dir*u)+scale(1+u*1.05));
 }
}

// Layout reads live here, outside the animation loop.
function measure(){
 const oldMax=max,oldW=w,oldH=h;
 w=stage.clientWidth;view=stage.clientHeight;h=$('.warmup').clientHeight;
 max=Math.max(1,hero.offsetHeight-view);
 originX=ball.offsetLeft;originY=ball.offsetTop;floor=shadow.offsetTop;diameter=ball.offsetWidth;
 disc=plate.offsetWidth;depth=oven.offsetHeight;done=baked.offsetWidth;
 navH=header.offsetHeight;menuY=$('#menu').offsetTop;visitY=$('#visit').offsetTop;reviewsY=$('#reviews').offsetTop;
 endY=document.documentElement.scrollHeight-view;
 narrow=w<761&&!(h<=600&&w>=h);
 travel=Math.max(h,view);
 target=clamp(window.scrollY/max);
 if(!oldMax)position=target;
 if(oldMax&&(w!==oldW||h!==oldH)){stopNative();if(driver)cancel();}
 for(const d of drops)d.last=null;
 dirty=true;wake();
}
function dough(p){
 const leave=s(p,.172,.204),fly=range(p,.035,.269),roll=smooth(fly);
 const a=range(arrival,0,.57),b=range(arrival,.57,.81),c=range(arrival,.81,1);
 const bump=(.116*quad(b)+.025*quad(c))*diameter;
 const press=.11*Math.sin(range(arrival,.57,.664)*Math.PI)+.045*Math.sin(range(arrival,.81,.887)*Math.PI);
 const rest=floor-diameter*.35;
 const settle=mix(originY,rest,a*a)-bump+press*diameter*.28;
 const liftX=mix(originX,.5*w,roll)+Math.sin(Math.PI*fly)*w*(narrow?.05:.032);
 const liftY=mix(settle,h*.702,roll)-quad(fly)*h*(narrow?.143:.227);
 const x=liftX,y=liftY;
 const rise=s(p,.142,.253);
 alpha(ball,1-leave);
 if(leave<1){
  move(ball,xy(x-originX,y-originY)+rotate(-16*(1-a)-182*roll)+
   ' scale('+(1+press+.09*rise).toFixed(4)+','+(1-press-.22*rise).toFixed(4)+')');
 }
 const height=clamp((rest-settle)/(diameter*.2)+quad(fly));
 alpha(shadow,(.95-.61*height)*(1-s(p,.06,.165)));
 move(shadow,xy((x-originX)*.68,-h*.32*roll)+scale(.87+.22*height));
 const puff=range(arrival,.57,1);
 dust.forEach((node,i)=>{
  alpha(node,Math.sin(Math.PI*puff**.7)*.9*(1-s(p,0,.06)));
  if(puff>0&&puff<1)move(node,xy(0,diameter*(-.10*quad(puff)+.04*puff))+scale(.39+(i?.59:.67)*(1-(1-puff)**2)));
 });
 alpha(sketch,s(arrival,.58,.98)*(1-s(p,0,.069)));
 move(sketch,xy(0,(1-arrival)*-18-36*fly));
 return [x,y];
}
function makePizza(p,x,y,up){
 const begin=s(p,.17,.201),flatten=s(p,.175,.308);
 alpha(plate,begin*(1-s(p,.685,.74)));
 if(!begin||p>=.74)return;
 const size=mix(diameter*.9,disc,flatten);
 const dy=y-h*(.152*s(p,.259,.438)+(narrow?0:.096*s(p,.195,.285)*(1-s(p,.285,.424))))-up;
 move(plate,xy(x,dy)+scale(size/disc));
 const spin=-76*(1-flatten)+14*s(p,.285,.589)+9*s(p,.60,.76);
 const tilt=50*(1-flatten);
 move(platter,'perspective(1100px) rotateX('+tilt.toFixed(2)+'deg)'+rotate(spin));
 move(pieShadow,'scaleY('+(1-.35*(1-flatten)).toFixed(4)+')');
 spread(p);scatter(p);
}
function ovenScene(p,up,exit){
 const show=s(p,.653,.741),out=s(p,.77,.923);
 const line=travel-up;
 move(dark,xy(0,line-exit));
 alpha(oven,show*(1-s(p,.81,.882)));
 move(oven,xy(0,line-exit+depth*.29*(1-show))+scale(.82+.18*show));
 alpha(glow,.49+.17*Math.sin(p*374)+.11*Math.sin(p*557));
 const offered=s(p,.676,.729)*(1-s(p,.773,.819));
 alpha(offer,offered);inert(offer,offered<.72);
 const final=s(p,.809,.962);
 alpha(finish,s(p,.805,.921));move(finish,xy(0,(1-final)*h*.335));
 alpha(outro,s(p,.842,.926));move(outro,xy(0,(1-final)*h*.203));
 inert(outro,final<.82);
 const bakedIn=s(p,.68,.731);
 alpha(baked,bakedIn);
 if(!bakedIn)return;
 const pull=s(p,.758,.864),turn=s(p,.801,.963),arc=quad(out);
 const ovenWidth=depth*3.15;
 const size=mix(ovenWidth*(.515+.104*show),done,turn)*(1+.15*arc);
 const y=mix(line-exit*.21+depth*.008,h*.376,s(p,.773,.966))+.128*h*quad(pull)-.038*h*arc;
 move(baked,xy(.5*w,y)+scale(size/done));
 const tilt=81-51*turn;
 const top=s(p,.809,.867);
 alpha(edge,1-s(top,.38,1));alpha(still,s(top,0,.75));
 move(edge,'scaleY('+(1+1.2*top).toFixed(4)+')');
 move(still,'perspective(1300px) rotateX('+tilt.toFixed(3)+'deg)'+rotate(12*(turn-1)));
 move(bakedShadow,xy(0,done*(.012+.053*arc))+' scaleY('+(Math.cos(tilt*Math.PI/180)*.95).toFixed(4)+')');
 alpha(bakedShadow,.4+.6*turn);
}
function draw(p){
 const split=s(p,.009,.235),up=travel*.626*s(p,.59,.766);
 const exit=h*.69*s(p,.774,.945);
 move(surface,xy(0,-travel*split));
 move(intro,xy(0,-travel*(narrow?s(p,.041,.206):split)));
 inert(intro,split>.56);
 move(red,xy(0,travel*(1-split)-up));
 const [x,y]=p<.27?dough(p):[w*.5,h*.702];
 if(p>=.27){for(const n of [ball,...dust,shadow,sketch])alpha(n,0)}
 // Fade in the safe space below the header, before the base rises into it.
 const recede=s(p,.252,narrow?.341:.305);
 alpha(recipe,(1-recede)*(narrow?s(p,.153,.195):s(p,.074,.156)));
 move(recipe,xy(0,travel*(1-split)*(narrow?.78:1)-recede*h*.016-up));
 alpha(notes,1-s(p,.656,.732));
 move(notes,xy(0,(1-s(p,.236,.433))*h*.23-up));
 labels.forEach((node,i)=>{
  const t=s(p,[.286,.34,.411,.493][i],[.358,.423,.483,.56][i]);
  alpha(node,t);move(node,xy((1-t)*24*(i%2?1:-1),0));
 });
 makePizza(p,x,y,up);
 ovenScene(p,up,exit);
 if(!tracks)buttons(p);
}
function buttons(p){
 const current=chapters(p);
 if(current!==chapter||dirty){
  chapter=current;
  steps.forEach((el,i)=>{if(i===current)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
  next.lastElementChild.textContent=chapter===3?'See menu':'Scroll to bake';
 }
 controls.classList.toggle('inverse',p>.054&&p<.864);
}


// The same poses power both native keyframe playback and interactive scrolling.
// Compile just the changing ranges for each layer. During playback the browser
// interpolates them even when the page is busy and a JS callback arrives late.
let tracks=null,offset=0,animations=[];
function key(node,prop,value){
 let lane=tracks.get(node);
 if(!lane){lane={};tracks.set(node,lane)}
 const frames=lane[prop]||(lane[prop]=[]);
 const n=frames.length;
 if(n>1&&frames[n-1][prop]===value&&frames[n-2][prop]===value)frames[n-1].offset=offset;
 else frames.push({offset,[prop]:value});
}
function stopNative(){
 for(const anim of animations)anim.cancel();
 animations=[];dirty=true;
}
function nativePlay(m){
 stopNative();
 if(!stage.animate||reduced.matches)return;
 const oldArrival=arrival;
 const introOnly=!m,land=m?m.land:0,from=m?m.from:0;
 const lead=(1-land)*launch,ms=lead+(introOnly?0:(1-from)*duration);
 const samples=Math.max(2,Math.ceil(ms/32));
 tracks=new Map();
 try{
  for(let i=0;i<=samples;i++){
   offset=i/samples;
   const time=offset*ms;
   arrival=clamp(land+time/launch);
   if(introOnly)dough(0);
   else draw(clamp(from+Math.max(0,time-lead)/duration));
  }
  for(const [node,lane] of tracks){
   for(const [prop,frames] of Object.entries(lane)){
    const first=frames[0],last=frames[frames.length-1];
    if(frames.length<3&&first[prop]===last[prop]&&node!==mask){
     const current=prop==='transform'?node._pose:node._a;
     if(current===last[prop])continue;
    }
    if(first.offset>0)frames.unshift({...first,offset:0});
    if(last.offset<1)frames.push({...last,offset:1});
    const a=node.animate(frames,{duration:ms,fill:'both',easing:'linear'});
    animations.push(a);
   }
  }
  // The document timeline can still hold the previous frame's timestamp
  // during a slow first paint. Start every layer together after setup.
  const epoch=performance.now();
  for(const a of animations)a.startTime=epoch;
  if(m)m.time=epoch;
  else landing=epoch;
 }catch{
  // Older browsers use the exact same poses via requestAnimationFrame.
  stopNative();
 }finally{
  tracks=null;arrival=oldArrival;
 }
}
function syncButtons(p){
 inert(intro,s(p,.009,.235)>.56);
 inert(offer,s(p,.676,.729)*(1-s(p,.773,.819))<.72);
 inert(outro,s(p,.809,.962)<.82);
 buttons(p);
}

// One clock drives the dough, ingredients, oven and card. Native scroll supplies a
// target, so a coarse mouse wheel or a quick finger lift never skips a whole pose.
function wake(){if(!frame&&!document.hidden)frame=requestAnimationFrame(tick)}
function playerState(){
 const playing=driver?.kind==='play';
 play.classList.toggle('on',playing);
 const text=playing?'Pause story':position>=.998?'Replay story':'Play story';
 if(play.lastElementChild.textContent!==text)play.lastElementChild.textContent=text;
}
function cancel(){
 if(!driver)return;
 if(driver.kind==='play'&&driver.time){
  const dt=Math.max(0,performance.now()-driver.time);
  arrival=clamp(driver.land+dt/launch);
  position=clamp(driver.from+Math.max(0,dt-(1-driver.land)*launch)/duration);
 }
 stopNative();
 driver=null;target=position;window.scrollTo({top:position*max,behavior:'instant'});playerState();wake();
}
function tick(t){
 frame=0;
 const dt=previous?Math.max(1,t-previous):16;
 previous=t;
 const prior=position,priorArrival=arrival;
 let y=window.scrollY;
 if(driver){
  const m=driver;
  if(!m.time)m.time=t;
  // Anchor to a monotonic clock so a late frame cannot slow down the entire story.
  const elapsed=Math.max(0,t-m.time);
  if(m.kind==='play'){
   arrival=clamp(m.land+elapsed/launch);
   target=position=clamp(m.from+Math.max(0,elapsed-(1-m.land)*launch)/duration);
   if(position===1)driver=null;
  }else{
   const f=clamp(elapsed/m.ms);
   target=position=mix(m.from,m.to,smooth(f));
   if(f===1)driver=null;
  }
  y=position*max;
  // Synchronise the physical page at the end or on interruption. The stage
  // already fills the viewport, so playback needs no scroll or layout work.
  if(!driver){stopNative();window.scrollTo({top:y,behavior:'instant'})}
 }else{
  if(landing){arrival=clamp(Math.max(arrival,(t-landing)/launch,range(position,0,.108)));if(arrival===1){landing=0;stopNative()}}
  // Use real frame time and finish within half a scroll pixel, even after
  // a long frame. Reversing the wheel should not leave the sauce drifting.
  const remaining=(target-position)*Math.exp(-dt/(narrow?64:76));
  position=reduced.matches||Math.abs(remaining)*max<.45?target:target-remaining;
 }
 const section=y+h*.44>=visitY||y>=endY-2?3:y+h*.38>=reviewsY?2:y+h*.41>=menuY?1:0;
 if(section!==active){
  active=section;
  nav.forEach((el,i)=>{if(i===section)el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')});
 }
 if(dirty||position!==prior||priorArrival!==arrival){
  if(animations.length&&driver)syncButtons(position);
  else draw(reduced.matches&&driver?.kind!=='play'?stops[chapters(position)]:position);
  dirty=false;
 }
 playerState();
 if(driver||landing||position!==target)wake();else previous=0;
}
function go(y){
 cancel();stopNative();arrival=1;landing=0;
 window.scrollTo({top:Math.max(0,y),behavior:reduced.matches?'instant':'smooth'});
}
function jump(to){
 cancel();stopNative();arrival=1;landing=0;
 if(reduced.matches){go(to*max);return}
 driver={kind:'navigate',time:0,from:position,to,ms:480+Math.abs(to-position)*1870};
 wake();
}
function expand(open){
 header.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));
}
toggle.onclick=()=>expand(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))expand(false)});
steps.forEach((n,i)=>n.onclick=()=>jump(stops[i]));
next.onclick=()=>{
 const to=stops.find(v=>v>position+.017);
 if(chapter===3||to===undefined)go(menuY-navH+1);else jump(to);
};
play.onclick=()=>{
 if(driver?.kind==='play'){cancel();return}
 // The compositor can finish the drop before the next JS frame runs.
 if(landing)arrival=clamp(Math.max(arrival,(performance.now()-landing)/launch));
 const replay=position>=.998;
 const from=replay?0:position;
 const land=replay?0:arrival;
 driver={kind:'play',time:0,from,land};
 landing=0;nativePlay(driver);dirty=true;playerState();wake();
};
for(const a of $$('a[href^="#"]')){
 const section=$(a.getAttribute('href'));if(!section)continue;
 a.addEventListener('click',e=>{
  e.preventDefault();expand(false);go(section.offsetTop-navH+1);
  section.setAttribute('tabindex','-1');section.focus({preventScroll:true});
 });
}
for(const ev of ['wheel','touchstart','pointerdown']){
 addEventListener(ev,e=>{if(ev==='wheel'||!play.contains(e.target))cancel()},{passive:true});
}
addEventListener('keydown',e=>{
 if(e.key==='Escape'){cancel();expand(false)}
 if(['PageDown','PageUp','End','Home','ArrowUp','ArrowDown',' '].includes(e.key)&&!(e.key===' '&&e.target===play))cancel();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel();else{dirty=true;wake()}});
addEventListener('scroll',()=>{
 if(driver)return;
 target=clamp(window.scrollY/max);
 if(landing&&target>.002&&animations.length)stopNative();
 if(target>.005&&arrival<1&&!landing){landing=performance.now()-arrival*launch}
 wake();
},{passive:true});
addEventListener('resize',measure,{passive:true});
document.fonts.ready.then(measure);
// Keep the heading below the sticky header when a shared review link opens.
// The menu above the reviews can change height as its fonts finish loading.
if(location.hash==='#reviews'&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
 const intent=new AbortController();
 for(const type of ['wheel','pointerdown','touchstart','keydown']){
   addEventListener(type,()=>intent.abort(),{passive:true,once:true,signal:intent.signal});
 }
 addEventListener('load',()=>document.fonts.ready.then(()=>requestAnimationFrame(()=>{
   if(!intent.signal.aborted&&location.hash==='#reviews'){
     const offset=$('#reviews').getBoundingClientRect().top-header.getBoundingClientRect().bottom;
     if(Math.abs(offset)>1)window.scrollBy({top:offset,behavior:'instant'});
   }
   intent.abort();
 })),{once:true});
}
if('ResizeObserver' in window){const sizes=new ResizeObserver(measure);sizes.observe($('#menu'));sizes.observe($('#reviews'))}
for(const image of document.querySelectorAll('.stage img'))if(image!==ball)image.decode().catch(()=>{});
reduced.addEventListener('change',()=>{cancel();stopNative();arrival=1;landing=0;measure()});
measure();
if(!reduced.matches&&position===0){
 arrival=0;
 ball.decode().catch(()=>{}).then(()=>{
  if(driver||arrival>0||landing||reduced.matches)return;
  if(!position&&!target){landing=performance.now();nativePlay(null);wake()}
  else{arrival=1;dirty=true;wake()}
 });
}
})();

// Featured Google reviews. An extra review on the left and two on the right
// allow the track to cross either edge without scrolling back through the list.
(() => {
 const section=document.getElementById('reviews');
 const viewport=section.querySelector('.review-window');
 const track=section.querySelector('.guest-notes');
 const slides=Array.from(track.children), count=slides.length;
 if(count<2)return;
 const controls=section.querySelector('.review-controls');
 const group=controls.querySelector('.review-dots'),cycle=controls.querySelector('.review-cycle');
 const status=section.querySelector('.review-announcement');
 const compact=matchMedia('(max-width:760px)');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const wrap=n=>(n%count+count)%count;
 let index=0,width=0,visible=false,hover=false,playing=!reduce.matches;
 let timer,settleTimer,sliding=false,queued=null,drag=null,suppressClick=false,lastWheel=0;
 const dots=slides.map((s,i)=>{
   const b=document.createElement('button');
   b.type='button';b.setAttribute('aria-controls',track.id);
   b.setAttribute('aria-label','Show review by '+s.querySelector('b').textContent);
   b.addEventListener('click',()=>show(i,true));
   group.appendChild(b);return b;
 });
 track.prepend(slides[count-1].cloneNode(true));
 track.append(slides[0].cloneNode(true),slides[1].cloneNode(true));
 const cards=Array.from(track.children);
 controls.hidden=false;viewport.classList.add('enabled');
 function paint(n,offset=0,animate=false){
   track.style.transition=animate&&!reduce.matches?'transform 650ms cubic-bezier(.22,.7,.2,1)':'none';
   track.style.transform='translate3d('+(-(n+1)*width+offset)+'px,0,0)';
 }
 function sync(){
   const first=wrap(index);
   dots.forEach((d,i)=>d.setAttribute('aria-current',String(first===i)));
   cards.forEach((c,i)=>{
     const off=i<first+1||i>first+(compact.matches?1:2);
     c.inert=off;c.setAttribute('aria-hidden',String(off));
   });
   cycle.classList.toggle('stopped',!playing);
   cycle.setAttribute('aria-label',playing?'Pause automatic reviews':'Play automatic reviews');
 }
 function schedule(){
   clearTimeout(timer);
   if(!playing||!visible||hover||drag||sliding||document.hidden||(viewport.contains(document.activeElement)&&document.activeElement!==viewport)||document.querySelector('dialog[open]'))return;
   timer=setTimeout(()=>show(index+1,false),5000);
 }
 function finish(){
   clearTimeout(settleTimer);sliding=false;index=wrap(index);
   paint(index);sync();
   if(queued!==null){
     const next=queued;queued=null;
     requestAnimationFrame(()=>show(next,true));
   }else schedule();
 }
 function show(to,manual,returning=false){
   if(sliding){queued=wrap(to);return}
   clearTimeout(timer);
   if(to===index&&!returning){schedule();return}
   if(to===count-1&&index===0)to=-1;
   else if(to===0&&index===count-1)to=count;
   if(viewport.contains(document.activeElement)&&document.activeElement!==viewport)
     viewport.focus({preventScroll:true});
   index=to;sliding=true;
   paint(to,0,true);sync();
   if(manual&&!returning)status.textContent='Review '+(wrap(index)+1)+' of '+count+'. '+slides[wrap(index)].querySelector('b').textContent;
   if(reduce.matches)finish();else settleTimer=setTimeout(finish,730);
 }
 track.addEventListener('transitionend',e=>{if(e.target===track&&e.propertyName==='transform'&&sliding)finish()});
 const step=delta=>show((queued??wrap(index))+delta,true);
 controls.querySelector('.review-prev').onclick=()=>step(-1);
 controls.querySelector('.review-next').onclick=()=>step(1);
 cycle.onclick=()=>{playing=!playing;sync();schedule()};
 viewport.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule()}});
 viewport.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hover=false;schedule()}});
 viewport.addEventListener('focusin',e=>{if(e.target!==viewport)schedule()});
 viewport.addEventListener('focusout',()=>requestAnimationFrame(schedule));
 section.addEventListener('keydown',e=>{
   if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
   e.preventDefault();step(e.key==='ArrowLeft'?-1:1);
 });
 // Leave vertical page panning to the browser, including diagonal touch gestures.
 viewport.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||sliding||e.target.closest('a'))return;
   suppressClick=false;clearTimeout(timer);
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,start:performance.now(),moving:false};
 });
 viewport.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.moving){
     if(Math.max(Math.abs(dx),Math.abs(dy))<6)return;
     if(Math.abs(dx)<=Math.abs(dy)){drag=null;schedule();return}
     viewport.setPointerCapture(e.pointerId);
     viewport.classList.add('dragging');drag.moving=true;
   }
   drag.dx=Math.max(-width,Math.min(width,dx));
   if(!reduce.matches)paint(index,drag.dx);
 });
 function release(e){
   if(!drag||e.pointerId!==drag.id)return;
   const d=drag;drag=null;viewport.classList.remove('dragging');
   if(viewport.hasPointerCapture(d.id))viewport.releasePointerCapture(d.id);
   if(!d.moving){schedule();return}
   suppressClick=true;
   const dist=Math.abs(d.dx),speed=dist/Math.max(1,performance.now()-d.start);
   if(e.type==='pointerup'&&(dist>Math.min(70,width*.16)||(dist>16&&speed>.38)))step(d.dx<0?1:-1);
   else show(index,false,true);
   setTimeout(()=>suppressClick=false,230);
 }
 window.addEventListener('pointerup',release);
 window.addEventListener('pointercancel',release);
 viewport.addEventListener('click',e=>{if(suppressClick)e.preventDefault()},true);
 viewport.addEventListener('wheel',e=>{
   const amount=e.shiftKey&&!e.deltaX?e.deltaY:e.deltaX;
   if(!amount||(!e.shiftKey&&Math.abs(e.deltaY)>=Math.abs(amount)))return;
   e.preventDefault();const now=performance.now();
   if(!sliding&&now-lastWheel>260&&Math.abs(amount)>3)step(amount>0?1:-1);
   lastWheel=now;
 },{passive:false});
 function resize(){
   const next=track.getBoundingClientRect().width/(compact.matches?1:2);
   if(!next||Math.abs(next-width)<.01)return;
   width=next;queued=null;finish();
 }
 resize();
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(viewport);
 else window.addEventListener('resize',resize);
 compact.addEventListener('change',resize);
 reduce.addEventListener('change',()=>{playing=!reduce.matches;sync();schedule()});
 document.addEventListener('visibilitychange',schedule);
 document.querySelector('dialog')?.addEventListener('close',schedule);
 if('IntersectionObserver' in window){
   new IntersectionObserver(([entry])=>{visible=entry.isIntersecting&&entry.intersectionRatio>=.35;schedule()},{threshold:[0,.35]}).observe(viewport);
 }else{visible=true;schedule()}
})();
