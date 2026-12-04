const products = [
{name:"אוזניות אלחוטיות Pro",category:"אוזניות",description:"ביטול רעשים · חיי סוללה ארוכים",price:1090,store:"חנות לדוגמה",emoji:"🎧",tag:"בחירת השבוע"},
{name:"סמארטפון X החדש",category:"טלפון",description:"מצלמה מתקדמת · נפח אחסון גדול",price:2890,store:"חנות לדוגמה",emoji:"📱",tag:"פופולרי"},
{name:"מחשב נייד Air",category:"מחשב",description:"קל ודק · מתאים לעבודה וללימודים",price:3790,store:"חנות לדוגמה",emoji:"💻",tag:"שווה לבדוק"}
];
const grid=document.querySelector("#product-grid"),form=document.querySelector("#search-form"),input=document.querySelector("#search-input"),count=document.querySelector("#results-count"),empty=document.querySelector("#empty-state");
function render(items){
grid.innerHTML=items.map(p=>`<article class="product"><div class="product-top"><span class="product-emoji" aria-hidden="true">${p.emoji}</span><span class="product-tag">${p.tag}</span></div><h3>${p.name}</h3><p class="product-desc">${p.description}</p><div class="price-row"><div><div class="price-label">מחיר לדוגמה</div><div class="price">₪${p.price.toLocaleString("he-IL")}</div></div><span class="store">${p.store}</span></div></article>`).join("");
count.textContent=`${items.length} מוצרים`;empty.hidden=items.length!==0;
}
form.addEventListener("submit",e=>{e.preventDefault();const q=input.value.trim().toLocaleLowerCase("he");render(q?products.filter(p=>`${p.name} ${p.category} ${p.description}`.toLocaleLowerCase("he").includes(q)):products)});
document.querySelectorAll("[data-query]").forEach(b=>b.addEventListener("click",()=>{input.value=b.dataset.query;form.requestSubmit()}));
render(products);