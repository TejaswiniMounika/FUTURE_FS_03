let products = [
{n:"Lemon Juice",p:40,img:"images/lemon.jpg"},
{n:"Mango Shake",p:90,img:"images/mango.jpg"},
{n:"Cold Coffee",p:80,img:"images/cofee.jpg"},
{n:"Watermelon Juice",p:60,img:"images/watermelon.jpg"},
{n:"Orange Juice",p:50,img:"images/orange.jpg"},
{n:"Strawberry Shake",p:100,img:"images/strawberry.jpg"},
{n:"Chocolate Shake",p:110,img:"images/chocolate.jpg"},
{n:"Pineapple Juice",p:70,img:"images/pinapple.jpg"},
{n:"Mint Mojito",p:60,img:"images/mint.jpg"},
{n:"Blue Lagoon",p:120,img:"images/blue.jpg"}
];

let likes = JSON.parse(localStorage.getItem("likes")) || [];

function loadProducts(){
let box = document.getElementById("products");

products.forEach(p=>{
box.innerHTML += `
<div class="card">
<img src="${p.img}">
<h3>${p.n}</h3>
<p>₹${p.p}</p>

<div class="btn-row">
<button class="like" onclick="like('${p.n}')">❤️</button>
<button class="buy" onclick="buy('${p.n}')">Buy</button>
</div>

</div>`;
});
}

function like(name){
likes.push(name);
localStorage.setItem("likes", JSON.stringify(likes));
loadSaved();
}

function loadSaved(){
let list = document.getElementById("savedList");
if(!list) return;

list.innerHTML="";
likes.forEach(i=>{
list.innerHTML += `<li>${i}</li>`;
});
}

function buy(name){
alert(name + " added!");
}

function placeOrder(){
let name=document.getElementById("name").value;
let loc=document.getElementById("location").value;
let phone=document.getElementById("phone").value;

if(name==""||loc==""||phone==""){
alert("Fill all fields!");
return;
}

alert("Order placed successfully ✅");
}
function openContact(){
    document.getElementById("contactModal").style.display = "flex";
}

function closeContact(){
    document.getElementById("contactModal").style.display = "none";
}

function sendMessage(){
let n=document.getElementById("cname").value;
let e=document.getElementById("email").value;
let m=document.getElementById("msg").value;

if(n==""||e==""||m==""){
alert("Fill all fields!");
return;
}

alert("Message sent successfully 📩");
}

function goMenu(){
document.getElementById("menu").scrollIntoView();
}

function sendMessage(){

let params = {
    from_name: document.getElementById("cname").value,
    email_id: document.getElementById("cemail").value,
    message: document.getElementById("cmsg").value
};

if(!params.from_name || !params.email_id || !params.message){
    alert("Fill all fields!");
    return;
}

emailjs.send(
    "mounikatummala15",
    "template_olooy8f",
    params
)
.then(()=>{
    alert("Message sent successfully 📩");
    closeContact();
})
.catch(()=>{
    alert("Failed to send message");
});
}