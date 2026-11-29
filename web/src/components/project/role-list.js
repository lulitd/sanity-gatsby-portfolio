import { Box, Grid, Link, Heading, Paragraph } from "theme-ui";
import { desaturate } from "@theme-ui/color";
import Icon from "../icon";

const ConditionalWrapper = ({ condition, wrapper, children }) =>
  condition ? wrapper(children) : children;

export default function RoleList(props) {
  const { items, title, style } = props;

  let largeColumnCount = 3;

  if (items.length < 3) largeColumnCount = items.length;
  else if (items.length === 4) largeColumnCount = 2;

  const mediumColumnCount = Math.min(items.length, 2);

  return (
    <Box sx={style}>
      <Heading
        as="h3"
        variant="contentSubHeading"
        sx={{
          color: "primary",
        }}
      >
        {title}
      </Heading>
      <Grid
        gap={[2, 3, 4]}
        columns={[1, mediumColumnCount, largeColumnCount]}
        as="ul"
        sx={{
          listStylePosition: "inside",
          listStyle: "none",
          padding: 0,
        }}
      >
        {items.map((item) => {
          let link =
            item.person.website ||
            item.person.linkedin ||
            item.person.github ||
            item.person.twitter ||
            item.person.instagram;
          if (item.person.name === "Lalaine Ulit-Destajo") link = "";

          return (
            <Box
              as="li"
              key={item._key}
              variant="buttons.outlineBtn"
              sx={{
                textAlign: "center",
                alignContent: "center",
                "&:hover,&:focus": {
                  color: link ? "third" : desaturate("third", 1),
                },
              }}
            >
              <ConditionalWrapper
                condition={link}
                wrapper={(children) => (
                  <Link
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: "currentColor",
                      "&:hover,&:focus": {
                        textDecoration: "none",
                        color: "currentColor",
                      },
                    }}
                  >
                    {children}
                  </Link>
                )}
              >
                <Box>
                  <Paragraph
                    sx={{
                      fontSize: 1,
                      fontFamily: "heading",
                      fontWeight: "600",
                      letterSpacing: "2px",
                    }}
                  >
                    {(item.person && item.person.name) || <em>Missing name</em>}
                    {link && (
                      <span color="body">
                        <Icon sx={{ mx: 1 }} />
                      </span>
                    )}
                  </Paragraph>
                  {item.roles && (
                    <Paragraph
                      sx={{
                        fontFamily: "body",
                        fontWeight: "400",
                        fontSize: 0,
                      }}
                    >
                      {item.roles.join(" + ")}
                    </Paragraph>
                  )}
                </Box>
              </ConditionalWrapper>
            </Box>
          );
        })}
      </Grid>
    </Box>
  );
}
