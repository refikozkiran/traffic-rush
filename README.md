# 🚗 Traffic Rush: Neon Drive

A mobile-first neon racing game built with pure HTML5, CSS3, and vanilla JavaScript. No frameworks, no dependencies — just open `index.html` and play!

---

## 🎮 Oyun Özellikleri (Features)

- **Ana Menü** — Logo animasyonu, coin/gem sayacı, günlük ödül
- **Oyun Modu** — Gerçek zamanlı trafik kaçınma, hız artışı, skor sistemi
- **Nitro Sistemi** — Nitro toplayarak hızlan, ⚡ ikonları kazan
- **Yakın Geçiş** — Araçlara yakın geçince bonus puan ve çarpan kazan
- **Garaj** — 4 farklı araba, satın alma ve yükseltme sistemi
- **Görevler** — Günlük ve haftalık görevler, ödüller
- **Liderlik Tablosu** — En yüksek skorlar
- **Günlük Ödül** — Her gün coin kazan

---

## 🕹️ Kontroller

| Platform | Sol | Sağ | Nitro |
|----------|-----|-----|-------|
| Klavye | ← Sol Ok | → Sağ Ok | Space / ↑ Yukarı Ok |
| Mobil | Ekranın sol yarısına dokun | Ekranın sağ yarısına dokun | — |

---

## 🚙 Arabalar

| Araba | Tier | Fiyat | Hız | Kontrol | Nitro |
|-------|------|-------|-----|---------|-------|
| Phantom X | Efsanevî | Ücretsiz | 7.8 | 8.2 | 9.1 |
| Volt GT | Epik | 5,000 🪙 | 6.5 | 7.0 | 6.8 |
| Blaze RX | Nadir | 8,000 🪙 | 5.8 | 6.5 | 5.5 |
| Stealth X | Ortak | 12,000 🪙 | 4.5 | 5.5 | 4.0 |

---

## 📁 Dosya Yapısı

```
traffic-rush/
├── index.html          # Ana HTML dosyası
├── css/
│   └── style.css       # Tüm stiller (neon, animasyonlar, ekranlar)
├── js/
│   ├── cars.js         # Araba verileri ve canvas çizim fonksiyonları
│   ├── game.js         # Oyun motoru (fizik, render, çarpışma)
│   └── ui.js           # UI yönetimi (ekran geçişleri, garaj, görevler)
└── README.md
```

---

## 🚀 Kurulum & Çalıştırma

```bash
# Klonla
git clone https://github.com/KULLANICI_ADIN/traffic-rush.git

# Klasöre gir
cd traffic-rush

# Tarayıcıda aç (çift tıkla veya):
open index.html
```

Ya da doğrudan `index.html` dosyasını herhangi bir modern tarayıcıda açabilirsin.

> **Not:** `fonts.googleapis.com` bağlantısı için internet erişimi gereklidir. Offline kullanım için fontları yerel olarak indirip dahil edebilirsin.

---

## 🌐 GitHub Pages ile Yayınla

1. GitHub'da yeni bir repository oluştur
2. Dosyaları yükle / push et
3. **Settings → Pages → Branch: main → / (root)** seçeneğini aktif et
4. `https://KULLANICI_ADIN.github.io/traffic-rush` adresinden eriş

---

## 🛠️ Teknolojiler

- **HTML5 Canvas** — Oyun render motoru
- **CSS3** — Neon efektler, animasyonlar, responsive tasarım
- **Vanilla JavaScript** — Oyun mantığı, fizik, UI
- **Google Fonts** — Orbitron + Rajdhani
- **localStorage** — Yüksek skor ve günlük ödül kalıcılığı

---

## 📱 Mobil Uyumlu

Tüm ekranlar mobil öncelikli tasarlanmıştır. 400px max-width ile masaüstünde de düzgün görünür.

---

## 🎨 Renk Paleti

| Renk | Hex | Kullanım |
|------|-----|---------|
| Neon Blue | `#00d4ff` | Yol kenarları, nitro |
| Neon Purple | `#b44fff` | Ana renk, UI vurguları |
| Neon Pink | `#ff2d78` | Logo, butonlar |
| Neon Orange | `#ff7a00` | Gradient |
| Gold | `#f5c518` | Coin, skor |

---

## 📝 Lisans

MIT License — özgürce kullanabilir, değiştirebilir ve dağıtabilirsin.
