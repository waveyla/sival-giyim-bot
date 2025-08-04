const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const path = require('path');

// Bot çalışma saatleri kontrolü
const isWorkingHours = () => {
  const now = new Date();
  const hour = now.getHours();
  // 02:00-08:00 arası çalışmayacak (Türkiye saatiyle)
  return !(hour >= 2 && hour < 8);
};

// Environment'dan bot token al
const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error('❌ TELEGRAM_BOT_TOKEN environment variable gerekli!');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

// Çalışan verileri (basit JSON)
let employees = [
  {
    id: 1,
    name: "Admin User",
    telegram_chat_id: "YOUR_CHAT_ID_HERE",
    department: "Yönetim",
    position: "Mağaza Müdürü",
    is_admin: true
  }
];

// Yetkili kullanıcı kontrolü
const isAuthorizedUser = (chatId) => {
  return employees.some(e => e.telegram_chat_id === chatId.toString());
};

// Ana mesaj handler
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  
  // Çalışma saatleri kontrolü
  if (!isWorkingHours()) {
    bot.sendMessage(chatId, 
      '🌙 *Bakım Modu*\n\n' +
      'Bot şu anda bakım modunda (02:00-08:00 arası).\n' +
      'Lütfen 08:00\'dan sonra tekrar deneyin.',
      { parse_mode: 'Markdown' }
    );
    return;
  }
  
  // Komutları atla
  if (msg.text && msg.text.startsWith('/')) return;
  
  // Yetkisiz kullanıcıları reddet
  const employee = employees.find(e => e.telegram_chat_id === chatId.toString());
  if (!employee) {
    bot.sendMessage(chatId, 
      `⛔ *Yetkisiz Erişim*\n\n` +
      `Bu bot sadece Sival Giyim Mağazaları çalışanları için kullanılabilir.\n\n` +
      `Chat ID'niz: \`${chatId}\`\n` +
      `Bu ID'yi yöneticinize bildirerek sisteme giriş yapabilirsiniz.`,
      { parse_mode: 'Markdown' }
    );
    return;
  }
});

// /start komutu
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  
  // Çalışma saatleri kontrolü
  if (!isWorkingHours()) {
    bot.sendMessage(chatId, 
      '🌙 *Bakım Modu*\n\n' +
      'Bot şu anda bakım modunda (02:00-08:00 arası).\n' +
      'Lütfen 08:00\'dan sonra tekrar deneyin.',
      { parse_mode: 'Markdown' }
    );
    return;
  }
  
  const employee = employees.find(e => e.telegram_chat_id === chatId.toString());
  
  if (!employee) {
    bot.sendMessage(chatId, 
      `⛔ *Yetkisiz Erişim*\n\n` +
      `Bu bot sadece Sival Giyim Mağazaları çalışanları için kullanılabilir.\n\n` +
      `Chat ID'niz: \`${chatId}\`\n` +
      `Bu ID'yi yöneticinize bildirerek sisteme giriş yapabilirsiniz.`,
      { parse_mode: 'Markdown' }
    );
    return;
  }
  
  bot.sendMessage(chatId, 
    `🎉 *Hoş Geldiniz ${employee.name}!*\n\n` +
    `Sival Giyim Mağazaları Telegram Bot'una hoş geldiniz.\n\n` +
    `📍 Departmanınız: ${employee.department}\n` +
    `💼 Pozisyonunuz: ${employee.position}\n\n` +
    `Komutlar:\n` +
    `/help - Yardım menüsü\n` +
    `/info - Mağaza bilgileri\n` +
    `/contact - İletişim`,
    { parse_mode: 'Markdown' }
  );
});

// /help komutu
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  
  if (!isWorkingHours()) {
    bot.sendMessage(chatId, '🌙 Bot bakım modunda (02:00-08:00 arası).');
    return;
  }
  
  if (!isAuthorizedUser(chatId)) {
    bot.sendMessage(chatId, '⛔ Bu bot sadece Sival Giyim Mağazaları çalışanları için kullanılabilir.');
    return;
  }
  
  bot.sendMessage(chatId,
    `📋 *Yardım Menüsü*\n\n` +
    `🔸 /start - Bot'u başlat\n` +
    `🔸 /help - Bu yardım menüsü\n` +
    `🔸 /info - Mağaza bilgileri\n` +
    `🔸 /contact - İletişim bilgileri\n\n` +
    `💬 *Diğer İşlemler:*\n` +
    `• Mesaj göndererek destek alabilirsiniz\n` +
    `• Chat ID'nizi öğrenmek için herhangi bir mesaj gönderin`,
    { parse_mode: 'Markdown' }
  );
});

// /info komutu
bot.onText(/\/info/, (msg) => {
  const chatId = msg.chat.id;
  
  if (!isWorkingHours()) {
    bot.sendMessage(chatId, '🌙 Bot bakım modunda (02:00-08:00 arası).');
    return;
  }
  
  if (!isAuthorizedUser(chatId)) {
    bot.sendMessage(chatId, '⛔ Bu bot sadece Sival Giyim Mağazaları çalışanları için kullanılabilir.');
    return;
  }
  
  bot.sendMessage(chatId,
    `🏪 *Sival Giyim Mağazaları*\n\n` +
    `📍 **Mağaza Bilgileri:**\n` +
    `• Çalışma Saatleri: 09:30 - 21:00\n` +
    `• Mola Süresi: 40 dakika\n` +
    `• Vardiya Sistemi: Sabah/Akşam\n\n` +
    `🤖 **Bot Bilgileri:**\n` +
    `• Çalışma Saatleri: 08:00 - 02:00\n` +
    `• Bakım Saatleri: 02:00 - 08:00\n` +
    `• Durum: Aktif`,
    { parse_mode: 'Markdown' }
  );
});

// /contact komutu
bot.onText(/\/contact/, (msg) => {
  const chatId = msg.chat.id;
  
  if (!isWorkingHours()) {
    bot.sendMessage(chatId, '🌙 Bot bakım modunda (02:00-08:00 arası).');
    return;
  }
  
  if (!isAuthorizedUser(chatId)) {
    bot.sendMessage(chatId, '⛔ Bu bot sadece Sival Giyim Mağazaları çalışanları için kullanılabilir.');
    return;
  }
  
  bot.sendMessage(chatId,
    `📞 *İletişim Bilgileri*\n\n` +
    `🏪 **Sival Giyim Mağazaları**\n\n` +
    `📧 Email: serkser2@gmail.com\n` +
    `🤖 Bot Desteği: Bu chat üzerinden\n\n` +
    `💡 **Teknik Destek:**\n` +
    `• Chat ID sorunları\n` +
    `• Bot erişim sorunları\n` +
    `• Sistem entegrasyonu`,
    { parse_mode: 'Markdown' }
  );
});

// Health check endpoint (web server olmadan basit bir ping)
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Sival Giyim Telegram Bot',
    working_hours: isWorkingHours() ? 'Active' : 'Maintenance Mode'
  });
});

app.listen(PORT, () => {
  console.log(`
🤖 Sival Giyim Mağazaları Telegram Bot
📡 Health endpoint: http://localhost:${PORT}/health
🔧 Bot Status: ${isWorkingHours() ? 'Active' : 'Maintenance Mode'}
⏰ Working Hours: 08:00 - 02:00 (Maintenance: 02:00 - 08:00)
  `);
});

console.log('🤖 Sival Giyim Telegram Bot başlatıldı!');