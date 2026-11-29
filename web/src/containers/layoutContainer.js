import { useState, useCallback } from "react";
import Layout from "../components/layout";
import GlobalStyle from "../components/globalStyle";
import { useSiteMetadata } from "../hooks/use-site-metadata";

function LayoutContainer(props) {
  const [showNav, setShowNav] = useState(false);

  const handleShowNav = useCallback(() => {
    setShowNav(true);
  }, []);
  const handleHideNav = useCallback(() => {
    setShowNav(false);
  }, []);

  const { title, statusAvailablity, statusMessage, contactEmail, author } = useSiteMetadata();

  return (
    <>
      <GlobalStyle />
      <Layout
        {...props}
        showNav={showNav}
        authorStatus={{
          statusAvailablity,
          statusMessage,
          contactEmail,
        }}
        siteTitle={title}
        onHideNav={handleHideNav}
        onShowNav={handleShowNav}
        author={author}
      />
    </>
  );
}

export default LayoutContainer;
