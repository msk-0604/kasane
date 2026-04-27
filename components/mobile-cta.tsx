export function MobileCta() {
  return (
    <div className="mobile-cta">
      <a
        href="https://www.instagram.com/kasane_kobe"
        target="_blank"
        rel="noreferrer"
        data-cta="instagram-reservation"
      >
        Instagramで予約
      </a>
      <a href="tel:0789778898" data-cta="phone-call">
        電話する
      </a>
      <a
        href="https://maps.google.com/?q=兵庫県神戸市中央区三宮町1-8-1"
        target="_blank"
        rel="noreferrer"
        data-cta="google-map"
      >
        地図を見る
      </a>
    </div>
  );
}
