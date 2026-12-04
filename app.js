import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC6LznpRF6jiqCpt0eBhILGqsSj4lzSymg",
  authDomain: "planning-with-ai-840c6.firebaseapp.com",
  projectId: "planning-with-ai-840c6",
  storageBucket: "planning-with-ai-840c6.firebasestorage.app",
  messagingSenderId: "196123897703",
  appId: "1:196123897703:web:949f9c55d8c986b13f89c2"
};

const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

const authGate = document.querySelector("#auth-gate");
const signInButton = document.querySelector("#google-signin");
const authError = document.querySelector("#auth-error");
const userSession = document.querySelector("#user-session");
const userName = document.querySelector("#user-name");
const signOutButton = document.querySelector("#sign-out");

signInButton.addEventListener("click", async () => {
  signInButton.disabled = true;
  authError.hidden = true;
  try {
    await signInWithPopup(auth, provider);
  } catch (error) {
    console.error("Google sign-in failed:", error);
    authError.textContent = error.code === "auth/unauthorized-domain"
      ? "הדומיין של האתר עדיין לא אושר ב-Firebase. נצטרך להוסיף אותו בהגדרות."
      : "לא הצלחנו להתחבר כרגע. נסו שוב.";
    authError.hidden = false;
  } finally {
    signInButton.disabled = false;
  }
});

signOutButton.addEventListener("click", () => signOut(auth));

onAuthStateChanged(auth, user => {
  const signedIn = Boolean(user);
  authGate.hidden = signedIn;
  userSession.hidden = !signedIn;
  if (user) userName.textContent = user.displayName || user.email || "מחובר";
});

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
