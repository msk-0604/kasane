import { cmsClient } from "@/lib/microcms";

export type NewsItem = {
  id: string;
  title: string;
  publishedAt: string;
  slug: string;
};

type MicroCmsNews = {
  id: string;
  title: string;
  publishedAt: string;
  slug?: string;
};

const demoNews: NewsItem[] = [
  {
    id: "demo-1",
    title: "本日の営業について（通常営業）",
    publishedAt: "2026-04-10T09:00:00.000Z",
    slug: "today-open",
  },
  {
    id: "demo-2",
    title: "ディナー帯のご予約はお電話でも受付中",
    publishedAt: "2026-04-01T09:00:00.000Z",
    slug: "dinner-phone-reserve",
  },
  {
    id: "demo-3",
    title: "Instagramで最新メニュー情報を更新しています",
    publishedAt: "2026-03-20T09:00:00.000Z",
    slug: "instagram-updates",
  },
];

export async function getNews(): Promise<NewsItem[]> {
  if (!cmsClient) {
    return demoNews;
  }

  const endpoint = process.env.MICROCMS_NEWS_ENDPOINT ?? "news";

  try {
    const response = await cmsClient.getList<MicroCmsNews>({
      endpoint,
      queries: {
        limit: 3,
        orders: "-publishedAt",
      },
      customRequestInit: {
        next: {
          revalidate: 300,
        },
      },
    });

    if (!response.contents.length) {
      return demoNews;
    }

    return response.contents.map((item) => ({
      id: item.id,
      title: item.title,
      publishedAt: item.publishedAt,
      slug: item.slug ?? item.id,
    }));
  } catch {
    return demoNews;
  }
}
