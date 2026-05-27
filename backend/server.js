const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());

const BOT_TOKEN = "8795838798:AAGFkEH5dejknW8Y8PHrQAlmEx51S8vfWm0";
const CHAT_ID = "6659300271";

app.post("/order", async (req, res) => {
    const { items, total, name, phone, address } = req.body;

    let message = "🛒 НОВЫЙ ЗАКАЗ\n\n";
    message += `👤 Имя: ${name}\n`;
    message += `📞 Телефон: ${phone}\n`;
    message += `📦 Адрес: ${address}\n\n`;
    message += "🛍 Товары:\n";

    items.forEach(i => {
        message += `• ${i.name} — ${i.price} ₽\n`;
    });

    message += `\n💰 ИТОГО: ${total} ₽`;

    await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text: message })
    });

    res.json({ ok: true });
});

app.listen(3000, () => {
    console.log("Backend running on http://localhost:3000");
});