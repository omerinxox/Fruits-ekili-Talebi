const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// ❗❗ WEBHOOKUNU BURAYA YAPIŞTIR ❗❗
const WEBHOOK_URL = "https://discord.com/api/webhooks/1440781222568661085/aeSIq64U2ZRlkM7z5ChtGWTIx3IG7Ztev8b6NRpX-ZH1QwU4_ScgOmkn4bvrgmZxLHRm";

app.post("/send", async (req, res) => {
    const { robloxUser, discordUser, giftCode, fruits } = req.body;

    const message = {
        content: "**Yeni Blox Fruits Perm Meyve Talebi**",
        embeds: [
            {
                title: "Gönderilen Bilgiler",
                color: 0x00aaff,
                fields: [
                    { name: "Roblox Kullanıcı Adı", value: robloxUser || "—" },
                    { name: "Discord Kullanıcı Adı", value: discordUser || "—" },
                    { name: "Gift Kodu", value: giftCode || "—" },
                    { name: "İstenen Meyveler", value: fruits?.join(", ") || "—" }
                ],
                timestamp: new Date()
            }
        ]
    };

    try {
        await axios.post(WEBHOOK_URL, message);
        res.json({ success: true });
    } catch (error) {
        console.error(error);
        res.json({ success: false });
    }
});

app.listen(3000, () => console.log("Sunucu çalışıyor: http://localhost:3000"));
