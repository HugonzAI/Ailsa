"use strict";
const catalog=[
{id:"d1",name:"The Column Dress",category:"Dresses",price:79,color:"Oat",fill:"#a9987f",bg:"#e5dacf",shape:"dress"},
{id:"t1",name:"The Soft Shirt",category:"Tops",price:59,color:"Chalk",fill:"#f6efe1",bg:"#d6c7b6",shape:"top"},
{id:"k1",name:"The Everyday Knit",category:"Knitwear",price:69,color:"Mocha",fill:"#8a6c58",bg:"#e9e0d6",shape:"top"},
{id:"b1",name:"The Wide Leg Trouser",category:"Bottoms",price:75,color:"Ink",fill:"#45413c",bg:"#dcd5ca",shape:"pants"},
{id:"d2",name:"The Weekend Dress",category:"Dresses",price:89,color:"Olive",fill:"#747960",bg:"#dcd8c8",shape:"dress"},
{id:"t2",name:"The Relaxed Blouse",category:"Tops",price:55,color:"Rose",fill:"#bd9189",bg:"#ecded6",shape:"top"},
{id:"k2",name:"The Soft Cardigan",category:"Knitwear",price:85,color:"Cream",fill:"#e8dbc4",bg:"#bfb1a1",shape:"top"},
{id:"b2",name:"The Tailored Trouser",category:"Bottoms",price:79,color:"Stone",fill:"#a69b89",bg:"#e9e0d5",shape:"pants"}];
const paths={dress:"M92 35 75 43 62 110 78 116 87 88 89 131 58 250 182 250 151 131 153 88 162 116 178 110 165 43 148 35 120 60Z",top:"M89 40 55 52 26 135 54 147 72 100 76 209 164 209 168 100 186 147 214 135 185 52 151 40 120 63Z",pants:"M80 35H160L176 250H126L120 99 114 250H64Z"};
const $=id=>document.getElementById(id),sizes=["XS","S","M","L","XL"],cats=["All","Dresses","Tops","Knitwear","Bottoms"],find=id=>catalog.find(p=>p.id===id),money=n=>new Intl.NumberFormat("en-NZ",{style:"currency",currency:"NZD"}).format(n);
let category="All",bag=[],timer;
try{let v=JSON.parse(localStorage.getItem("ailsa-preview-bag")||"[]");if(Array.isArray(v))bag=v.filter(x=>x&&find(x.id)&&sizes.includes(x.size)&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=20).slice(0,40);}catch{}
function render(){let q=$("search").value.trim().toLowerCase(),list=catalog.filter(p=>(category==="All"||p.category===category)&&[p.name,p.color,p.category].join(" ").toLowerCase().includes(q));if($("sort").value==="low")list.sort((a,b)=>a.price-b.price);if($("sort").value==="high")list.sort((a,b)=>b.price-a.price);
$("results").textContent=list.length+" sample styles";
$("products").innerHTML=list.map(p=>'<article class="product"><div class="photo" style="--bg:'+p.bg+'"><svg viewBox="0 0 240 280" role="img" aria-label="Concept illustration: '+p.name+'"><ellipse cx="120" cy="260" rx="78" ry="7" fill="#31271d" opacity=".09"/><path d="'+paths[p.shape]+'" fill="'+p.fill+'" stroke="#4b4036" stroke-opacity=".45" stroke-width="1.4"/></svg><small>CONCEPT / '+p.color.toUpperCase()+'</small></div><h3>'+p.name+'</h3><p>'+p.category+' · '+p.color+'</p><strong>'+money(p.price)+'</strong><div class="controls"><select id="size-'+p.id+'" aria-label="Size for '+p.name+'"><option value="">Size</option>'+sizes.map(s=>'<option>'+s+'</option>').join("")+'</select><button data-add="'+p.id+'">Add to bag</button></div></article>').join("")||"<p>No matching styles.</p>";
document.querySelectorAll("#tabs button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===category)));}
function update(){let count=0,total=0;$("items").innerHTML=bag.map((x,i)=>{const p=find(x.id);count+=x.qty;total+=x.qty*p.price;return '<div class="item"><strong>'+p.name+'</strong><p>'+p.color+' / '+x.size+' · '+money(p.price)+'</p><button data-index="'+i+'" data-delta="-1" aria-label="Decrease quantity">−</button>'+x.qty+' <button data-index="'+i+'" data-delta="1" aria-label="Increase quantity">+</button><button data-index="'+i+'" data-remove="1">Remove</button></div>';}).join("")||"<p>Your bag is empty.</p>";$("count").textContent=count;$("total").textContent=money(total);try{localStorage.setItem("ailsa-preview-bag",JSON.stringify(bag));}catch{}}
function notify(msg){$("notice").textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$("notice").textContent="",2500);}
$("tabs").innerHTML=cats.map(c=>'<button data-filter="'+c+'" aria-pressed="false">'+c+'</button>').join("");
document.querySelectorAll("[data-filter]").forEach(el=>el.addEventListener("click",()=>{category=el.dataset.filter;render();}));
$("search").addEventListener("input",render);$("sort").addEventListener("change",render);
$("products").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;let id=b.dataset.add,size=$("size-"+id).value;if(!sizes.includes(size)){$("size-"+id).focus();notify("Please select a size.");return;}let x=bag.find(v=>v.id===id&&v.size===size);if(x){if(x.qty>=20)return;x.qty++;}else{if(bag.length>=40)return;bag.push({id,size,qty:1});}update();notify("Added to your bag.");});
$("items").addEventListener("click",e=>{let b=e.target.closest("[data-index]");if(!b)return;let i=Number(b.dataset.index),x=bag[i];if(!x)return;if(b.dataset.remove)bag.splice(i,1);else{ x.qty=Math.min(20,x.qty+Number(b.dataset.delta));if(x.qty<=0)bag.splice(i,1);}update();});
$("open").addEventListener("click",()=>$("bag").showModal());$("close").addEventListener("click",()=>$("bag").close());render();update();