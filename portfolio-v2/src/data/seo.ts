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
  "Jegadeesh Nandakumar (JXCK), Computer Science engineering student at Rajalakshmi Institute of Technology focused on DevOps, cloud infrastructure, and automation, progressing toward DevSecOps.";

export function caseStudyPath(slug: string) {
  return `/work/${slug}/`;
}

export function canonicalPageUrl(pathname: string) {
  return new URL(`${pathname.replace(/\/+$/, "")}/`, canonicalOrigin).href;
}

export const internshipSummary =
  "During a three-month DevOps internship at Embryo One, I supported AWS EC2 production infrastructure, worked with GitHub Actions and production monitoring, and helped maintain pull request previews with isolated databases. I also worked with security scanning as part of CI.";

export const homeLabSummary =
  "For IGRIS Cinema, my self-hosted Linux home lab, I set up media services on an Android device and added checks for disk space and temperature.";

export const careerDirection =
  "I’m working toward DevSecOps by learning to bring security checks into the release process.";
