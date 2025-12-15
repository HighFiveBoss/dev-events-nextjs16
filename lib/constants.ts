export interface DevEvent {
  title: string;
  image: string; // path under /public
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: DevEvent[] = [
  {
    title: "React Summit 2026",
    image: "/images/event1.png",
    slug: "react-summit-2026",
    location: "Amsterdam, NL",
    date: "Mar 18–19, 2026",
    time: "09:00 – 18:00",
  },
  {
    title: "JSConf EU 2026",
    image: "/images/event2.png",
    slug: "jsconf-eu-2026",
    location: "Berlin, DE",
    date: "Apr 22–24, 2026",
    time: "10:00 – 17:30",
  },
  {
    title: "Hack the North",
    image: "/images/event3.png",
    slug: "hack-the-north-2026",
    location: "Toronto, CA",
    date: "May 2–4, 2026",
    time: "18:00 – 20:00",
  },
  {
    title: "Next.js Conf",
    image: "/images/event4.png",
    slug: "nextjs-conf-2026",
    location: "Online",
    date: "Jun 10, 2026",
    time: "12:00 – 16:00 (UTC)",
  },
  {
    title: "GraphQL Galaxy",
    image: "/images/event5.png",
    slug: "graphql-galaxy-2026",
    location: "San Francisco, US",
    date: "Jul 7–8, 2026",
    time: "09:30 – 17:00",
  },
  {
    title: "DevOps Days",
    image: "/images/event6.png",
    slug: "devops-days-2026",
    location: "London, UK",
    date: "Sep 14–15, 2026",
    time: "09:00 – 17:00",
  },
];

export default events;
