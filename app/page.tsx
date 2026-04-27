import Image from "next/image";
import { Header } from "@/components/header";
import { MobileCta } from "@/components/mobile-cta";
import { ScrollAnimations } from "@/components/scroll-animations";
import { getNews } from "@/lib/news";

const menuPhotos = [
  "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1400&q=80",
];

const interiorPhotos = [
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1400&q=80",
];

const sceneItems = [
  { title: "ふたりの夜に", text: "会話が自然と深まる、静かなテーブル席。" },
  { title: "記念日の余韻に", text: "節目の日を、凛とした一皿で整える時間。" },
  { title: "大切な会食に", text: "落ち着きのある空間で、丁寧に向き合うひととき。" },
];

const reservePoints = [
  "予約はInstagram DMまたはお電話で受付",
  "電話予約はディナー帯（17:00〜21:00）のみ対応",
  "カウンター席でお一人さまのご来店も歓迎",
];

function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(dateString));
}

export default async function Home() {
  const newsList = await getNews();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "洋麺店 KASANe",
    description:
      "和風出汁の香りを重ねたスープ系パスタが看板の洋麺店。三宮駅徒歩1分でランチとディナーをゆったり楽しめます。",
    servesCuisine: ["洋食", "パスタ", "和風パスタ"],
    address: {
      "@type": "PostalAddress",
      addressRegion: "兵庫県",
      addressLocality: "神戸市",
      streetAddress: "中央区三宮町1-8-1 さんプラザB1F",
    },
    telephone: "078-977-8898",
    url: "https://kasane-kobe-demo.vercel.app",
    areaServed: "神戸",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 4.2,
      reviewCount: 1,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "11:00",
        closes: "16:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "17:00",
        closes: "21:00",
      },
    ],
    sameAs: ["https://www.instagram.com/kasane_kobe"],
  };

  return (
    <>
      <ScrollAnimations />
      <div className="opening-veil" aria-hidden="true" />
      <Header />
      <main id="top">
        <div className="ambient-layer" aria-hidden="true" />
        <section className="opening">
          <div className="opening-logo serif">kasane</div>
        </section>

        <section className="hero container" data-animate>
          <div className="hero-copy">
            <p className="eyebrow">kobe / quiet dining</p>
            <h1>和風出汁が重なる、湯気まで美しい一皿。</h1>
            <p>
              三宮駅徒歩1分、洋麺店 KASANe。
              <br />
              ランチもディナーも、静かに整う時間を。
            </p>
            <p className="hero-note">和モダン / 余白 / 静けさ</p>
            <p className="hero-rating">Google評価 4.2 ・ 三宮駅 徒歩1分</p>
            <div className="hero-cta" id="reserve">
              <a href="https://www.instagram.com/kasane_kobe" target="_blank" rel="noreferrer">
                ご予約はこちら
              </a>
              <a href="#access">店舗情報を見る</a>
            </div>
          </div>
          <div className="hero-image-wrap">
            <Image
              src={menuPhotos[0]}
              alt="kasaneの一皿"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 48vw"
              className="hero-image"
            />
          </div>
        </section>

        <section className="concept container" data-animate>
          <p className="section-title">Concept</p>
          <h2 className="serif">
            出汁の香り、湯気、麺の食感。
            <br />
            ひとくちごとに、余韻が重なる。
          </h2>
          <p>
            洋麺店 KASANe は、和風出汁の繊細さをベースにしたスープ系パスタが主役。
            派手ではなく、丁寧に惹き込むおいしさを目指しています。
          </p>
        </section>

        <section className="menu container" data-animate>
          <p className="section-title">Cuisine</p>
          <div className="photo-grid">
            {menuPhotos.map((photo, index) => (
              <article className="photo-card" key={photo}>
                <div className="photo-image-wrap">
                  <Image
                    src={photo}
                    alt={`料理写真 ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <p>{["湯気立つスープパスタ", "和風出汁の香り", "余韻を残す一皿"][index]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="interior container" data-animate>
          <p className="section-title">Space</p>
          <div className="interior-layout">
            <div className="interior-text">
              <h2 className="serif">カウンターで、ひとり時間も心地よく。</h2>
              <p>
                三宮の中心にありながら、店内は落ち着いた空気感。
                お一人さまでも、会話を楽しむ二人でも、無理なく過ごせる空間です。
              </p>
            </div>
            <div className="interior-photos">
              {interiorPhotos.map((photo, index) => (
                <div key={photo} className="interior-photo-wrap">
                  <Image
                    src={photo}
                    alt={`店内写真 ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="scenes container" data-animate>
          <p className="section-title">Scene</p>
          <div className="scene-grid">
            {sceneItems.map((scene) => (
              <article key={scene.title}>
                <h3 className="serif">{scene.title}</h3>
                <p>{scene.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="reserve container" data-animate>
          <p className="section-title">Reservation</p>
          <div className="reserve-layout">
            <div>
              <h2 className="serif">静かに過ごす夜を、先に整える。</h2>
              <ul>
                {reservePoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="reserve-actions">
              <a href="https://www.instagram.com/kasane_kobe" target="_blank" rel="noreferrer">
                Instagramで予約する
              </a>
              <a href="tel:078-000-0000">電話で予約する</a>
            </div>
          </div>
        </section>

        <section className="news container" data-animate>
          <p className="section-title">News</p>
          <ul>
            {newsList.map((item) => (
              <li key={item.id}>
                <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
                <a href={`#news-${item.slug}`}>{item.title}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="access container" id="access" data-animate>
          <p className="section-title">Access</p>
          <div className="access-layout">
            <div>
              <p className="shop-name serif">洋麺店 KASANe</p>
              <p>〒650-0021 兵庫県神戸市中央区三宮町1-8-1 さんプラザB1F</p>
              <p>TEL 078-977-8898</p>
              <p>11:00〜16:00（ランチ） / 17:00〜21:00（ディナー）</p>
              <p>定休日 正月</p>
            </div>
            <a href="https://maps.google.com/?q=兵庫県神戸市中央区三宮町1-8-1" target="_blank" rel="noreferrer">
              Google Mapで見る
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 洋麺店 KASANe</p>
          <a href="https://www.instagram.com/kasane_kobe" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </footer>

      <MobileCta />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
