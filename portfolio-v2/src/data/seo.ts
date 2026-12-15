export const canonicalOrigin = "https://jxck.pages.dev";
export const homeUrl = `${canonicalOrigin}/`;
export const personId = `${homeUrl}#person`;
export const websiteId = `${homeUrl}#website`;
export const github = "https://github.com/Jxck007";
export const linkedIn = "https://www.linkedin.com/in/jegadeesh-nandakumar/";
export const name = "Jegadeesh Nandakumar";
export const education = "Rajalakshmi Institute of Technology";
export const graduationYear = 2028;
export const professionalFocus = "DevOps, cloud infrastructure, and automation";
export const description =
  "Jegadeesh Nandakumar (JXCK) studies computer science at Rajalakshmi Institute of Technology and is learning DevOps, cloud infrastructure, and automation as a path toward DevSecOps.";

export function caseStudyPath(slug: string) {
  return `/work/${slug}/`;
}

export function canonicalPageUrl(pathname: string) {
  return new URL(`${pathname.replace(/\/+$/, "")}/`, canonicalOrigin).href;
}

export const aboutFocus =
  "I’m learning DevOps and cloud infrastructure, from getting a pull request into production to watching logs and metrics after a deploy. I want to get better at shipping changes safely and getting services back online when something breaks.";

export const internshipSummary =
  "During a three-month DevOps internship at Embryo One, I supported AWS EC2 production infrastructure, monitoring, and pull request previews with isolated databases.";
