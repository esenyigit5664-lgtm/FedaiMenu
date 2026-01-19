# Fedai App

Bu proje, Electron, React ve Vite kullanılarak oluşturulmuş modern bir masaüstü uygulamasıdır.

## Kurulum

Projeyi çalıştırmak için bilgisayarınızda [Node.js](https://nodejs.org/) kurulu olmalıdır.

1.  Bağımlılıkları yükleyin:
    ```bash
    npm install
    ```

## Geliştirme Modunda Çalıştırma

Uygulamayı geliştirme modunda çalıştırmak için:

```bash
npm run electron:dev
```

## EXE Olarak Derleme (Build)

Uygulamayı dağıtılabilir bir .exe dosyasına dönüştürmek için:

```bash
npm run electron:build
```
Derlenen dosya `dist-electron` klasöründe oluşacaktır.

## Görselleri Ayarlama

Uygulamanın tam olarak istediğiniz gibi görünmesi için kendi görsellerinizi eklemelisiniz:

1.  **Arka Plan Resmi**: `public/` klasörü içine `background.jpg` adında bir resim dosyası koyun. Bu resim giriş ekranında arka plan olarak kullanılacaktır.
2.  **Logo**: İsterseniz `src/components/LoginScreen.jsx` ve `src/components/Dashboard.jsx` dosyalarındaki logo kısımlarını kendi logonuzla değiştirebilirsiniz.

## Özellikler

*   **Giriş Sistemi**: Key (Anahtar) tabanlı giriş sistemi. (Varsayılan Keyler: `FEDAI-123`, `ADMIN-KEY`, `TEST-KEY`)
*   **Modern Arayüz**: HTML/CSS/Tailwind ile tasarlanmış şık arayüz.
*   **Dashboard**: CodingLab benzeri yan menü ve içerik alanı.
*   **Key Yönetimi**: Keyleri yönetebileceğiniz panel (Demo verisi ile gelir).
