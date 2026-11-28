import { graphql, useStaticQuery } from "gatsby";

export const useSiteMetadata = () => {
  const data = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          description
          image
          siteUrl
          title
          twitterUsername
        }
      }
      allSanitySiteSettings {
        nodes {
          keywords
          title
          statusAvailablity
          statusMessage
          contactEmail
          author {
            github
            instagram
            twitter
            linkedin
            name
          }
          socialImage {
            asset {
              gatsbyImageData(fit: FILLMAX, placeholder: BLURRED)
            }
          }
          description
        }
      }
    }
  `);
  const { siteMetadata } = data.site;
  const sanity = data.allSanitySiteSettings.nodes[0];

  const siteSettings = {
    title: sanity.title ?? siteMetadata.title,
    description: sanity.description?.trim() ?? siteMetadata.description,
    image: siteMetadata.image,
    sanityImg: sanity.socialImage,
    siteUrl: siteMetadata.siteUrl,
    keywords: sanity.keywords,
    twitterUsername: siteMetadata.twitterUsername,
    statusAvailablity: sanity.statusAvailablity,
    statusMessage: sanity.statusMessage,
    contactEmail: sanity.contactEmail,
    author: sanity.author,
  };

  return siteSettings;
};
