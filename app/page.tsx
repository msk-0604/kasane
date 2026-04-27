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

const trustPoints = [
  "三宮駅徒歩1分",
  "Google評価 4.2",
  "ランチ・ディナー対応",
  "Instagram予約対応",
];

const reservePoints = [
  "予約はInstagram DMまたはお電話で受付",
  "電話予約はディナー帯（17:00〜21:00）のみ対応",
  "ランチは混雑しやすいため早めの来店がおすすめ",
  "迷ったらInstagramから気軽にお問い合わせ可能",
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
    url: "https://kasane-mu.vercel.app/",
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
            <h1>
              三宮駅徒歩1分。
              <br />
              和風出汁で味わう、生パスタ専門店。
            </h1>
            <p>
              湯気まで美しい、出汁が重なる一皿を。
            </p>
            <p className="hero-note">和モダン / 余白 / 静けさ</p>
            <ul className="hero-facts">
              <li>三宮駅徒歩1分</li>
              <li>Google評価4.2</li>
              <li>11:00〜16:00 / 17:00〜21:00</li>
            </ul>
            <div className="hero-cta" id="reserve">
              <a
                href="https://www.instagram.com/kasane_kobe"
                target="_blank"
                rel="noreferrer"
                data-cta="instagram"
              >
                Instagramで予約
              </a>
              <a href="tel:0789778898" data-cta="phone">
                電話する
              </a>
              <a
                href="https://maps.google.com/?q=兵庫県神戸市中央区三宮町1-8-1"
                target="_blank"
                rel="noreferrer"
                data-cta="map"
              >
                地図を見る
              </a>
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

        <section className="trust container" data-animate>
          <p className="section-title">Reason</p>
          <div className="trust-grid">
            {trustPoints.map((point) => (
              <article key={point}>
                <p className="serif">{point}</p>
              </article>
            ))}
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
              <a
                href="https://www.instagram.com/kasane_kobe"
                target="_blank"
                rel="noreferrer"
                data-cta="instagram"
              >
                Instagramで予約する
              </a>
              <a href="tel:0789778898" data-cta="phone">
                電話する
              </a>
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
          <a
            className="news-instagram-link"
            href="https://www.instagram.com/kasane_kobe"
            target="_blank"
            rel="noreferrer"
            data-cta="instagram"
          >
            Instagramを見る
          </a>
        </section>

        <section className="instagram-promo container" data-animate>
          <p>最新情報はInstagramで更新中</p>
          <a
            href="https://www.instagram.com/kasane_kobe"
            target="_blank"
            rel="noreferrer"
            data-cta="instagram"
          >
            Instagramを見る
          </a>
        </section>

        <section className="access container" id="access" data-animate>
          <p className="section-title">Access</p>
          <div className="access-layout">
            <div>
              <p className="shop-name serif">洋麺店 KASANe</p>
              <p>〒650-0021 兵庫県神戸市中央区三宮町1-8-1 さんプラザB1F</p>
              <p>三宮駅 徒歩1分 / さんプラザB1F</p>
              <p>雨の日でもアクセスしやすい立地です。</p>
              <p>
                TEL{" "}
                <a href="tel:0789778898" className="inline-link" data-cta="phone">
                  078-977-8898
                </a>
              </p>
              <p>11:00〜16:00（ランチ） / 17:00〜21:00（ディナー）</p>
              <p>定休日 正月</p>
            </div>
            <a
              className="access-map-button"
              href="https://maps.google.com/?q=兵庫県神戸市中央区三宮町1-8-1"
              target="_blank"
              rel="noreferrer"
              data-cta="map"
            >
              Google Mapで見る
            </a>
            <a className="access-phone-button" href="tel:0789778898" data-cta="phone">
              電話する
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 洋麺店 KASANe</p>
          <a
            href="https://www.instagram.com/kasane_kobe"
            target="_blank"
            rel="noreferrer"
            data-cta="instagram"
          >
            最新情報はInstagramで更新中 / Instagramを見る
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
