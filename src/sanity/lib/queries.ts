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
  githubUrl,
  instagramUrl,
  showGithub,
  showLinkedIn,
  showInstagram,
  showEmail
}`;

export const PROJECTS_QUERY = groq`*[_type == "project"] | order(orderRank){
  "id": _id,
  title,
  subtitle,
  org,
  timeline,
  liveUrl,
  description,
  highlights,
  tags
}`;
