export const posts = [
  {
    id: 1,
    slug: 'react-18-ozellikleri',
    title: 'React 18 Yeni Özellikleri',
    excerpt: 'React 18 ile gelen Concurrent Rendering, Automatic Batching ve Suspense gibi güçlü özelliklere göz atıyoruz.',
    content: `React 18, performans ve kullanıcı deneyimini önemli ölçüde artıran önemli güncellemeler getiriyor.

## Concurrent Rendering
Concurrent Rendering sayesinde React, güncellemeleri önceliklendirebilir ve uzun süren render işlemlerini kesintiye uğratmadan devam edebilir. Bu, daha akıcı bir arayüz sağlar.

## Automatic Batching
Önceki sürümlerde yalnızca React event handler'larında batching yapılıyordu. React 18 ile promises, setTimeout ve native event handler'lar da otomatik olarak batch edilir.

## Suspense
Suspense artık sadece React.lazy ile değil, veri yükleme senaryolarında da kullanılabilir. Bu, loading durumlarını daha temiz bir şekilde yönetmenizi sağlar.

\`\`\`jsx
import { Suspense } from 'react'
function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Dashboard />
    </Suspense>
  )
}
\`\`\`

React 18'i projelerinize entegre etmek için \`npm install react@18 react-dom@18\` komutunu kullanabilirsiniz.`,
    category: 'React',
    date: '2024-02-15',
    readTime: '5 dk',
  },
  {
    id: 2,
    slug: 'javascript-clean-code',
    title: 'JavaScript\'te Clean Code Prensipleri',
    excerpt: 'Okunabilir ve sürdürülebilir kod yazmak için uygulayabileceğiniz pratik öneriler.',
    content: `Temiz kod yazmak sadece bir tercih değil, profesyonel yazılım geliştirmenin temelidir.

## İsimlendirme
- Değişken ve fonksiyon isimleri açıklayıcı olmalı
- \`getUserById\` yerine \`fetchUserById\` gibi fiil + isim kullanın
- Boolean değişkenler \`is\`, \`has\`, \`should\` ile başlasın

## Fonksiyonlar
- Tek bir iş yapmalı (Single Responsibility)
- Parametre sayısı az tutulmalı (ideal: 3 ve altı)
- Gereksiz yorumlar yerine kendini açıklayan kod yazın

## Hata Yönetimi
Try-catch bloklarını doğru kullanın. Hataları bastırmak yerine anlamlı hata mesajları döndürün.

\`\`\`javascript
async function fetchUser(id) {
  if (!id) throw new Error('User ID is required')
  const response = await api.get(\`/users/\${id}\`)
  return response.data
}
\`\`\`

Bu prensipleri takip etmek, kod tabanınızı gelecekte değerli kılacaktır.`,
    category: 'JavaScript',
    date: '2024-02-10',
    readTime: '4 dk',
  },
  {
    id: 3,
    slug: 'vite-nedir',
    title: 'Vite: Modern Frontend Build Aracı',
    excerpt: 'Vite\'ın neden Create React App\'e alternatif olarak tercih edildiğini ve nasıl kullanılacağını inceliyoruz.',
    content: `Vite, Evan You tarafından geliştirilen ve giderek popülerleşen bir build aracıdır.

## Neden Vite?
- **Hızlı başlangıç**: ESM tabanlı geliştirme sunucusu sayesinde saniyeler içinde ayağa kalkar
- **Anında HMR**: Değişiklikler tarayıcıda neredeyse anında yansır
- **Production build**: Rollup ile optimize edilmiş çıktı üretir

## Kurulum
\`\`\`bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
\`\`\`

## Yapılandırma
vite.config.js dosyasında plugin ekleyebilir, path alias tanımlayabilirsiniz:

\`\`\`javascript
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') }
  }
})
\`\`\`

Vite, özellikle React, Vue ve Svelte projeleri için mükemmel bir tercih.`,
    category: 'Araçlar',
    date: '2024-02-05',
    readTime: '6 dk',
  },
]
