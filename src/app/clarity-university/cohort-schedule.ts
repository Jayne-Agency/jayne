const cohortYear = 2027;

const cohorts = [
  {
    month: 2,
    name: "February",
    status: "CLOSED",
    primer: { date: "Tuesday, February 2, 2027", time: "11:30 AM – 2:00 PM CT" },
    guidance: { date: "Monday–Thursday, February 8–11, 2027", time: "Scheduled individually" },
    webinar: { date: "Thursday, February 18, 2027", time: "12:00 PM – 1:00 PM CT" },
    workshop: { date: "Thursday, February 25, 2027", time: "11:00 AM – 1:00 PM CT" },
  },
  {
    month: 4,
    name: "April",
    status: "CLOSED",
    primer: { date: "Thursday, April 8, 2027", time: "11:00 AM – 1:30 PM CT" },
    guidance: { date: "Monday–Thursday, April 12–15, 2027", time: "Scheduled individually" },
    webinar: { date: "Tuesday, April 20, 2027", time: "11:30 AM – 12:30 PM CT" },
    workshop: { date: "Tuesday, April 27, 2027", time: "11:30 AM – 1:30 PM CT" },
  },
  {
    month: 6,
    name: "June",
    status: "OPEN",
    primer: { date: "Tuesday, June 1, 2027", time: "11:30 AM – 2:00 PM CT" },
    guidance: { date: "Monday–Thursday, June 7–10, 2027", time: "Scheduled individually" },
    webinar: { date: "Tuesday, June 15, 2027", time: "11:30 AM – 12:30 PM CT" },
    workshop: { date: "Wednesday, June 23, 2027", time: "12:00 PM – 2:00 PM CT" },
  },
];

const packages = {
  essentials: {
    guidanceTitle: "Workbook Homework + One-on-One Support",
    stripeUrl: "https://buy.stripe.com/14A14mcAhgl01uvaCx9Ve11",
  },
  plus: {
    guidanceTitle: "1-Hour Workbook Guidance",
    stripeUrl: "https://buy.stripe.com/6oU6oGdEl7Ou1uv3a59Ve12",
  },
  consultplus: {
    guidanceTitle: "2.5 Hours Brand Strategy Consulting",
    stripeUrl: "https://buy.stripe.com/cNieVc43L2ua7STbGB9Ve13",
  },
};

export function getActiveCohorts(packageName: keyof typeof packages) {
  const now = new Date();
  const { guidanceTitle, stripeUrl } = packages[packageName];

  return cohorts
    .filter((cohort) => cohortYear > now.getFullYear() || (
      cohortYear === now.getFullYear() && cohort.month >= now.getMonth() + 1
    ))
    .map((cohort) => {
      const weeks = [
        { week: 1, title: "Brand Platform Primer and Workbook Guidance Session", ...cohort.primer },
        { week: 2, title: guidanceTitle, ...cohort.guidance },
        { week: 3, title: "Live Q&A Webinar", ...cohort.webinar },
      ];

      if (packageName !== "essentials") {
        weeks.push({ week: 4, title: "Test Your Messaging Workshop", ...cohort.workshop });
      }

      return {
        month: `${cohort.name} ${cohortYear}`,
        status: cohort.status,
        stripeUrl,
        weeks,
      };
    });
}
