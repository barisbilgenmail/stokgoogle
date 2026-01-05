# Firebase Studio

Bu, Firebase Studio'da oluşturulmuş bir NextJS başlangıç projesidir.

Başlamak için `src/app/page.tsx` dosyasına göz atabilirsiniz.

## Bu projeyi yerel bilgisayarınıza nasıl indirirsiniz?

Bu projeyi yerel bilgisayarınızda çalıştırmak için Git ve GitHub gibi bir servisi kullanmanız gerekecektir.

### Adım 1: GitHub'da yeni bir repository oluşturun

1.  [GitHub](https://github.com) adresine gidin ve yeni, boş bir repository (kod deposu) oluşturun. Repository'yi bir README veya başka bir dosya ile **başlatmayın**.
2.  Repository URL'sini kopyalayın (şuna benzer bir şey olacaktır: `https://github.com/kullanici-adiniz/repository-adiniz.git`).

### Adım 2: Kodunuzu Firebase Studio'dan GitHub'a gönderin (Push)

Firebase Studio'daki terminali açın ve aşağıdaki komutları sırayla çalıştırın. `<SİZİN_REPOSITORY_URL'NİZ>` kısmını GitHub'dan kopyaladığınız URL ile değiştirin.

```bash
# Yeni bir Git repository'si başlat
git init -b main

# Tüm dosyalarınızı Git takibine ekleyin
git add .

# İlk commit'inizi oluşturun
git commit -m "Firebase Studio'dan ilk commit"

# GitHub repository'nizi remote origin olarak ekleyin
git remote add origin <SİZİN_REPOSITORY_URL'NİZ>

# Kodunuzu GitHub'a gönderin
git push -u origin main
```

### Adım 3: Projeyi yerel bilgisayarınıza klonlayın (Clone)

Şimdi, kendi bilgisayarınızda bir terminal açın ve aşağıdaki komutu çalıştırın. Bu, projeyi yeni bir klasöre indirecektir.

```bash
git clone <SİZİN_REPOSITORY_URL'NİZ>
```

### Adım 4: Bağımlılıkları kurun ve projeyi çalıştırın

Yeni proje klasörünüze gidin ve gerekli paketleri kurun.

```bash
cd <repository-adiniz>
npm install
npm run dev
```

İşte bu kadar! Uygulama artık yerel makinenizde çalışıyor olmalı.
