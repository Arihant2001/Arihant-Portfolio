import { groq } from "next-sanity";

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings"][0]{
  fullName,
  heroTagline,
  heroRole,
  section1Eyebrow,
  section1Heading,
  section1Body,
  section2Eyebrow,
  section2Heading,
  section2Body,
  experiences[]{
    company,
    employmentType,
    totalDuration,
    description,
    roles[]{
      title,
      period,
      award,
      description,
      skills,
      isCurrent
    }
  },
  credentials,
  skillCategories[]{
    category,
    skills
  },
  profiles[]{
    platform,
    title,
    url,
    visible
  },
  workSectionSubtitle,
  footerHeading,
  footerDescription,
  email,
  phoneNumber,
  linkedinUrl,
  githubUrl,
  leetcodeUrl,
  codechefUrl,
  gfgUrl,
  hackerrankUrl,
  "resumeUrl": coalesce(resumeFile.asset->url, resumeUrl),
  showGithub,
  showLinkedIn,
  showEmail,
  showPhone,
  showLeetCode,
  showCodeChef,
  showGfg,
  showHackerRank,
  showResume,
  profileOrder,
  connectOrder,
  floatingIcons
}`;

export const PROJECTS_QUERY = groq`*[_type == "project" && visible != false] | order(orderRank){
  "id": _id,
  title,
  subtitle,
  org,
  timeline,
  liveUrl,
  "image": coverImage.asset->url,
  description,
  "highlights": coalesce(highlights, []),
  "tags": coalesce(tags, [])
}`;
