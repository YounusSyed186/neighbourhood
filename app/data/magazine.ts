export type MagazineArticle = {
  id: string;
  slug: string;
  number: number;
  category: string;
  title: string;
  blurb: string;
  content?: string | null;
  page: number;
  pageEnd?: number | null;
  cardImage?: string | null;
  magazineImage?: string | null;
  image?: string | null;
  cover?: string | null;
};

export type MagazineIssue = {
  id?: string;
  slug: string;
  title: string;
  month: string;
  year: number;
  editionNumber?: number;
  feature: string;
  description: string;
  suburbs: string[];
  coverImage: string;
  pdfUrl?: string;
  articles: MagazineArticle[];
};
