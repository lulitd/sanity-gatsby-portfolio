import { Link } from "gatsby";

const ThemedLink = ({ to, children, variant, sx, ...rest }) => {
  return (
    <Link to={to} {...rest} sx={{ variant: `buttons.${variant}`, ...sx }}>
      {children}
    </Link>
  );
};

export default ThemedLink;
