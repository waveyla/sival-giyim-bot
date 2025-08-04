# 🤖 Sival Giyim Mağazaları Telegram Bot

## 🚀 Render.com Deploy Rehberi

### 1. GitHub Repository Oluştur
```bash
cd telegram-bot-standalone
git init
git add .
git commit -m "Sival Giyim Telegram Bot - Initial"
git remote add origin https://github.com/serkser2/sival-giyim-bot.git
git push -u origin main
```

### 2. Render.com'da Deploy
1. [render.com](https://render.com) → **serkser2@gmail.com** ile giriş
2. **New Web Service**
3. GitHub repo bağla: `sival-giyim-bot`
4. Ayarlar:
   ```
   Name: sival-giyim-telegram-bot
   Environment: Node
   Build Command: npm install
   Start Command: npm start
   ```

### 3. Environment Variable Ekle
```
TELEGRAM_BOT_TOKEN = 7501296718:AAGF1JGs8oaSipcMjxyNg6C_Z6XEgacAVWU
```

## ⚙️ Bot Özellikleri

### 🌙 Çalışma Saatleri
- **Aktif:** 08:00 - 02:00
- **Bakım:** 02:00 - 08:00 (otomatik mesaj)

### 🔐 Güvenlik
- Sadece kayıtlı çalışanlar kullanabilir
- Chat ID kontrolü
- Yetkisiz erişim engelleme

### 📋 Komutlar
- `/start` - Bot'u başlat
- `/help` - Yardım menüsü
- `/info` - Mağaza bilgileri
- `/contact` - İletişim

## 📊 Monitoring
- Health Check: `https://your-app.onrender.com/health`
- Real-time logs Render dashboard'da

## 💰 Maliyet
- **750 saat/ay ücretsiz** (18 saat/gün = tamamen ücretsiz)
- Sonraki kullanım: $7/ay

## 🔧 Güncelleme
```bash
git add .
git commit -m "Bot güncelleme"
git push origin main
```
Render otomatik deploy eder.