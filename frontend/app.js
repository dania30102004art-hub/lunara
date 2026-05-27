let cart = [];

function add(name, price){
    cart.push({name, price});
    render();
}

function render(){
    let box = document.getElementById("items");
    let total = 0;

    box.innerHTML = "";

    cart.forEach((i, idx) => {
        total += i.price;
        box.innerHTML += `<div>${i.name} - ${i.price} ₽</div>`;
    });

    document.getElementById("total").innerText = total + " ₽";
}

function toggleCart(){
    document.getElementById("cart").classList.toggle("active");
}

async function checkout(){
    if(cart.length === 0){
        alert("Корзина пустая");
        return;
    }

    let total = cart.reduce((s,i)=>s+i.price,0);

    await fetch("http://localhost:3000/order", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ items: cart, total: total })
    });

    alert("Заказ отправлен в Telegram!");
    cart = [];
    render();
}