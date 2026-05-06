// Sample "latest Google review" snippets keyed by listing id.
// Used to surface social proof in the listing card / table popover.

export interface LatestReview {
  author: string;
  rating: number;
  date: string;
  text: string;
}

export const LATEST_REVIEWS: Record<string, LatestReview> = {
  "south-coast-plumbing": {
    author: "Jess M.",
    rating: 5,
    date: "1 week ago",
    text: "Came out within an hour for a burst pipe. Clean, quick and the price matched the quote exactly.",
  },
  "bay-plumb-and-gas": {
    author: "Daniel R.",
    rating: 5,
    date: "3 days ago",
    text: "Honest and upfront — gave me a fixed quote before starting and stuck to it. Highly recommend.",
  },
  "drainmaster-eastside": {
    author: "Priya S.",
    rating: 4,
    date: "2 weeks ago",
    text: "Cleared a stubborn blockage and used the camera so I could actually see what was going on. Great service.",
  },
  "headland-electric": {
    author: "Tom K.",
    rating: 5,
    date: "5 days ago",
    text: "Installed our EV charger and tidied the switchboard. Friendly, on time, no surprises on the invoice.",
  },
  "sparks-coastal": {
    author: "Megan L.",
    rating: 5,
    date: "2 weeks ago",
    text: "Quick smoke alarm replacements across the whole house. Quote was fixed and fair.",
  },
  "phillip-bay-electrics": {
    author: "Aaron P.",
    rating: 4,
    date: "1 month ago",
    text: "Lovely lighting design help and a free safety check thrown in. Would book again.",
  },
  "bay-paint-co": {
    author: "Sophie T.",
    rating: 5,
    date: "1 week ago",
    text: "Beautiful finish on our weatherboards. The colour consult made all the difference.",
  },
  "eastside-painters": {
    author: "Liam W.",
    rating: 5,
    date: "3 weeks ago",
    text: "Painstaking heritage work on our hallway — couldn't be happier.",
  },
  "headland-carpentry": {
    author: "Nina H.",
    rating: 5,
    date: "4 days ago",
    text: "Built our deck on time and on budget. Detailed quote made the whole process easy.",
  },
  "fix-it-handy": {
    author: "Ben C.",
    rating: 4,
    date: "2 weeks ago",
    text: "Knocked out a long list of small jobs in an afternoon. Hourly rate was clearly listed up front.",
  },
  "coastline-builders": {
    author: "Rachel D.",
    rating: 5,
    date: "1 month ago",
    text: "Full reno delivered ahead of schedule. The detailed quote gave us real confidence.",
  },
  "odd-jobs-eastside": {
    author: "Marcus G.",
    rating: 4,
    date: "3 weeks ago",
    text: "Mounted a heavy mirror and a few shelves. Friendly and quick.",
  },
  "salt-air-landscapes": {
    author: "Ella V.",
    rating: 5,
    date: "1 week ago",
    text: "Transformed our backyard with coastal natives and irrigation. Stuck to the fixed quote exactly.",
  },
  "tree-team-east": {
    author: "Hugo B.",
    rating: 5,
    date: "2 weeks ago",
    text: "Removed a tricky gum near the powerlines safely. Tidied up beautifully.",
  },
  "blue-water-pools": {
    author: "Karen F.",
    rating: 5,
    date: "5 days ago",
    text: "Reliable weekly service and fair upfront pricing on a pump replacement.",
  },
  "bayside-cleaners": {
    author: "Olivia J.",
    rating: 5,
    date: "1 week ago",
    text: "End-of-lease clean was spotless — got my full bond back.",
  },
  "fresh-step-carpets": {
    author: "Sam O.",
    rating: 4,
    date: "2 weeks ago",
    text: "Old stains came out better than I expected. Fixed quote, no upsell.",
  },
  "east-locks-locksmith": {
    author: "Henry A.",
    rating: 5,
    date: "4 days ago",
    text: "Locked out at 11pm — arrived in 25 minutes and charged exactly what was quoted.",
  },
  "coastal-removals": {
    author: "Tara N.",
    rating: 4,
    date: "3 weeks ago",
    text: "Smooth local move, careful with the furniture, transparent hourly rate.",
  },
};

export const getLatestReview = (id: string): LatestReview | undefined =>
  LATEST_REVIEWS[id];
