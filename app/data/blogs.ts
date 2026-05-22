export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  tag?: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "surry-hills-coffee-trail",
    title: "The Surry Hills coffee trail: 9 cafés worth crossing town for",
    excerpt:
      "From single-origin pour-overs to a flat white that locals queue around the block for — a slow walk through Surry Hills' caffeine corridor.",
    category: "Eats",
    author: "Maya Chen",
    date: "28 Apr 2026",
    readTime: "6 min",
    featured: true,
    tag: "Featured",
  },
  {
    slug: "marrickville-makers-rising",
    title: "Marrickville makers: the warehouse generation rewriting the inner west",
    excerpt:
      "Meet the ceramicists, brewers and bike-builders quietly turning old industrial sheds into Sydney's most interesting workshops.",
    category: "Community",
    author: "Tom Whitford",
    date: "24 Apr 2026",
    readTime: "8 min",
    featured: true,
    tag: "Special",
  },
  {
    slug: "best-playgrounds-autumn",
    title: "10 Sydney playgrounds that come alive in autumn",
    excerpt:
      "Crunchy leaves, low sun, no sunscreen wars. Our pick of the parks worth packing the scooter for this season.",
    category: "Family",
    author: "Priya Naidu",
    date: "20 Apr 2026",
    readTime: "5 min",
    featured: true,
    tag: "Featured",
  },
  {
    slug: "tradies-finding-good-ones",
    title: "How to actually find a good tradie (without three weeks of group chats)",
    excerpt:
      "A working guide to vetting sparkies, plumbers and chippies — what to ask, what to pay, and what the red flags really look like.",
    category: "Home",
    author: "Editorial",
    date: "18 Apr 2026",
    readTime: "7 min",
  },
  {
    slug: "weekend-markets-shortlist",
    title: "The weekend markets shortlist — six worth setting an alarm for",
    excerpt:
      "From Carriageworks produce to a sleeper night market in the south — where the regulars actually shop.",
    category: "Markets",
    author: "Jess Holloway",
    date: "15 Apr 2026",
    readTime: "5 min",
  },
  {
    slug: "neighbourhood-quiet-charities",
    title: "The quiet charities doing the loudest work in our neighbourhood",
    excerpt:
      "Five small local causes you've probably never heard of — and the simplest ways to help this month.",
    category: "Charities",
    author: "Editorial",
    date: "12 Apr 2026",
    readTime: "6 min",
    tag: "Special",
  },
  {
    slug: "renting-with-kids",
    title: "Renting with kids in Sydney: a survival field guide",
    excerpt:
      "Inspections, schools, scooter storage, and the politics of communal courtyards. A very honest playbook.",
    category: "Property",
    author: "Hannah Reid",
    date: "8 Apr 2026",
    readTime: "9 min",
  },
  {
    slug: "wellness-without-the-noise",
    title: "Wellness without the noise: 6 local studios that just get on with it",
    excerpt:
      "No neon, no nonsense — just well-run rooms with teachers who know their craft.",
    category: "Wellness",
    author: "Editorial",
    date: "4 Apr 2026",
    readTime: "5 min",
  },
  {
    slug: "may-events-cheatsheet",
    title: "Your May cheatsheet: 14 things on across the neighbourhood",
    excerpt:
      "Jazz nights, kids' workshops, a long-table dinner and one very strange puppet show. Plan the month in five minutes.",
    category: "Events",
    author: "Editorial",
    date: "1 Apr 2026",
    readTime: "4 min",
  },
];
