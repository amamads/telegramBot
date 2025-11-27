import { Telegraf } from "telegraf";

const bot = new Telegraf("8092344100:AAHdQ3k21K_yFbEibBMVkomuKuJSoQQXlhY");

// وقتی کاربر /start میگه
bot.start((ctx) => ctx.reply("سلام! ربات من فعال شد 😊"));

// وقتی کاربر متن میفرسته
bot.on("text", (ctx) => {
    ctx.reply(`پیام شما: ${ctx.message.text}`);
});

// ربات رو اجرا کن
bot.launch();

console.log("ربات فعال است...");
