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
  workSectionSubtitle,
  footerHeading,
  footerDescription,
  email,
  linkedinUrl,
  githubUrl
}`;

export const PROJECTS_QUERY = groq`*[_type == "project"] | order(order asc){
  "id": _id,
  number,
  title,
  subtitle,
  org,
  liveUrl,
  "image": coverImage.asset->url,
  description,
  highlights,
  tags,
  impact
}`;
