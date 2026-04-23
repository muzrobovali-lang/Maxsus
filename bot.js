const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Bot ishlayapti...");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server ${PORT} portida ishga tushdi`);
});

const { Telegraf, Markup } = require("telegraf");

// BotFather'dan olgan tokeningizni bu yerga qo'ying
const bot = new Telegraf("8692602308:AAEqF9IkFd5vRAEK2o6ac8cuEHWSbxnA4w4");

// 1. Samimiy va yurakka boradigan gaplar bazasi
const shirinSozlar = [
  "Sen mening hayotimga mazmun bergan yagona insonimsan. ✨",
  "Sening kulgung - dunyodagi eng chiroyli musiqa. 🎶❤️",
  "Har bir kuning quvonchga to'la bo'lishini xohlayman, chunki sen bunga loyiqsan. 🌹",
  "Sen bilan o'tgan har bir daqiqa men uchun bebaho xazinadir. 💎",
  "Seni uchratganim - hayotimning eng katta mukofoti. 🎁💖",
  "Qayerda bo'lsang ham, qalbim hamisha sen bilan birga. 🌍💘",
  "Sening nigohingda men o'z baxtimni ko'raman. 👀✨",
  "Sen mening nafaqat sevgilim, balki eng yaqin sirdoshimsan. 🤝❤️",
  "Seni borliging uchun shukurlar qilaman, sen mening mo'jizamsan. 🕊️⭐",
  "Sening mehring men uchun eng katta kuch. 💪💓",
  "Dunyo qanchalar g'amgin bo'lmasin, sen bilan hammasi rang-barang. 🌈",
  "Seni sevish - bu dunyodagi eng yoqimli tuyg'u. 😊💍",
  "Yuragimning har bir urishi sening ismingni aytayotgandek... 💓",
  "Sen mening orzularimdagi o'sha beg'uborimsan. 🌙☁️",
  "Hamisha yonimda bo'l, chunki sensiz dunyo bo'shliqdek tuyuladi. 🌌❤️",
  "Seni doim va doim sevedigan bir telba yigitdan seni har doim oldinda va sen bilan birga seni sevaman hayotim💖",
];

// 2. Start buyrug'i
bot.start((ctx) => {
  ctx.replyWithMarkdown(
    `Assalomu alaykum, ${ctx.from.first_name}! ❤️\n\nBu bot dunyodagi eng aziz va sevimli inson uchun maxsus yaratilgan.`,
    Markup.inlineKeyboard([
      [
        Markup.button.callback(
          "Mening aziz insonim uchun... ✨",
          "yurak_tugmasi",
        ),
      ],
    ]),
  );
});

// 3. Tugma bosilganda ishlaydigan mantiq
bot.action("yurak_tugmasi", async (ctx) => {
  try {
    // "Yurak" belgisi bilan yuklanish effekti
    await ctx.answerCbQuery("Muhabbat izhorlari tayyorlanmoqda... ❤️");

    // Gaplarni aralashtirish
    const randomMessages = shirinSozlar
      .sort(() => 0.5 - Math.random())
      .slice(0, 10);

    let messageText = "💝 **Qalbimdan chiqayotgan so'zlar:**\n\n";

    randomMessages.forEach((text, index) => {
      messageText += `${index + 1}. ${text}\n\n`;
    });

    // Siz aytgan yakuniy so'z (Chiroyli formatda)
    messageText += "──────────────\n";
    messageText += "✨ **BU HAMMASI SEN UCHUN, MENING YAGONA SEVGILIM!** ❤️👑";

    // Xabarni yuborish
    await ctx.replyWithMarkdown(messageText);

    // Tugmani qayta ko'rsatish (Yana boshqa gaplar uchun)
    await ctx.reply(
      "Yana o'qishni xohlaysizmi? 👇",
      Markup.inlineKeyboard([
        [Markup.button.callback("Yana bir bor... ✨", "yurak_tugmasi")],
      ]),
    );
  } catch (error) {
    console.error("Xatolik:", error);
  }
});

// 4. Botni ishga tushirish
bot.launch().then(() => {
  console.log("💖 Aziz insoningiz uchun bot ishga tushdi!");
});

// To'xtatish xavfsizligi
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
