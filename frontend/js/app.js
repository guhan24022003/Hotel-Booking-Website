const hotels = [
  {id:1,name:"Green Valley Grand",city:"Ooty",rating:4.8,price:2850,tag:"Nature Stay",facilities:["Wi-Fi","Breakfast","Parking"],image:"https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85"},
  {id:2,name:"Royal Heritage House",city:"Thanjavur",rating:4.7,price:3400,tag:"Heritage",facilities:["Wi-Fi","Restaurant","AC"],image:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85"},
  {id:3,name:"Marina Crown",city:"Chennai",rating:4.6,price:5200,tag:"City Hotel",facilities:["Wi-Fi","Pool","Gym"],image:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85"},
  {id:4,name:"Lakeview Retreat",city:"Kodaikanal",rating:4.9,price:4600,tag:"Premium",facilities:["Wi-Fi","Breakfast","View"],image:"https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=85"},
  {id:5,name:"Temple City Comforts",city:"Madurai",rating:4.5,price:2450,tag:"Popular",facilities:["Wi-Fi","Parking","AC"],image:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85"},
  {id:6,name:"Cauvery Grand",city:"Salem",rating:4.7,price:3100,tag:"Business",facilities:["Wi-Fi","Breakfast","AC"],image:"https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85"}
];

function renderHotels(list=hotels){
  const price=document.getElementById("priceFilter").value;
  const rating=document.getElementById("ratingFilter").value;
  let filtered=list.filter(h=>{
    const p=price==="all" || (price==="low"&&h.price<3000) || (price==="mid"&&h.price>=3000&&h.price<=5000) || (price==="high"&&h.price>5000);
    const r=rating==="all" || h.rating>=Number(rating);
    return p&&r;
  });
  document.getElementById("hotelGrid").innerHTML=filtered.map(h=>`
    <article class="hotel-card">
      <div class="hotel-img" style="background-image:url('${h.image}')"><span class="tag">${h.tag}</span></div>
      <div class="hotel-body">
        <div class="hotel-title"><h3>${h.name}</h3><span class="rating">★ ${h.rating}</span></div>
        <p class="location">${h.city}, Tamil Nadu</p>
        <div class="facilities">${h.facilities.map(f=>`<span class="facility">${f}</span>`).join("")}</div>
        <div class="hotel-bottom">
          <div class="price"><strong>₹${h.price.toLocaleString()}</strong> <small>/ night</small></div>
          <button class="book-btn" onclick="bookHotel(${h.id})">Book now</button>
        </div>
      </div>
    </article>`).join("") || `<p>No stays found. Try another filter.</p>`;
}

function chooseCity(city){
  document.getElementById("city").value=city;
  searchHotels();
  document.getElementById("hotels").scrollIntoView({behavior:"smooth"});
}

function searchHotels(){
  const city=document.getElementById("city").value;
  const list=city ? hotels.filter(h=>h.city===city) : hotels;
  renderHotels(list);
}

function bookHotel(id){
  const h=hotels.find(x=>x.id===id);
  document.getElementById("modalContent").innerHTML=`
    <p class="eyebrow" style="color:#1e6b57">BOOK YOUR STAY</p>
    <h2>${h.name}</h2>
    <p>${h.city}, Tamil Nadu • ₹${h.price.toLocaleString()} / night</p>
    <div class="form-row">
      <input id="guestName" placeholder="Full name">
      <input id="guestEmail" type="email" placeholder="Email address">
      <input id="guestPhone" placeholder="Mobile number">
    </div>
    <button class="book-btn" onclick="confirmBooking('${h.name}')">Confirm booking</button>`;
  document.getElementById("modal").classList.remove("hidden");
}

function confirmBooking(hotel){
  const name=document.getElementById("guestName").value.trim();
  const email=document.getElementById("guestEmail").value.trim();
  if(!name||!email){alert("Please enter your name and email.");return;}
  const booking={hotel,name,email,date:new Date().toLocaleDateString("en-IN")};
  localStorage.setItem("lastBooking",JSON.stringify(booking));
  document.getElementById("modalContent").innerHTML=`<p class="eyebrow" style="color:#1e6b57">BOOKING CONFIRMED</p><h2>You're all set, ${name}.</h2><p>Your demo booking for <strong>${hotel}</strong> has been saved locally on this browser.</p><button class="book-btn" onclick="closeModal()">Done</button>`;
}
function openLogin(){
  document.getElementById("modalContent").innerHTML=`<p class="eyebrow" style="color:#1e6b57">WELCOME BACK</p><h2>Login</h2><p>Demo login screen for the portfolio project.</p><div class="form-row"><input type="email" placeholder="Email"><input type="password" placeholder="Password"></div><button class="book-btn" onclick="closeModal()">Continue</button>`;
  document.getElementById("modal").classList.remove("hidden");
}
function closeModal(){document.getElementById("modal").classList.add("hidden")}
document.getElementById("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
renderHotels();
