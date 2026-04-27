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
    title: "春のコースのご案内を開始しました",
    publishedAt: "2026-04-10T09:00:00.000Z",
    slug: "spring-course",
  },
  {
    id: "demo-2",
    title: "ゴールデンウィーク期間の営業日について",
    publishedAt: "2026-04-01T09:00:00.000Z",
    slug: "gw-schedule",
  },
  {
    id: "demo-3",
    title: "記念日向けペアリングのご予約受付中",
    publishedAt: "2026-03-20T09:00:00.000Z",
    slug: "anniversary-pairing",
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
