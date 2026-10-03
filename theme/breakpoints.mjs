// Site breakpoints (min-widths). Panda turns each into style conditions, e.g. for `tablet`:
//   tablet            → @media (min-width: 668px)
//   tabletOnly        → tablet up to (but not including) desktop
//   tabletDown        → below tablet
//   tabletToWidescreen → tablet up to (but not including) widescreen
export const breakpoints = {
  mobile: "200px",
  mobileLarge: "470px",
  tablet: "668px",
  desktop: "824px",
  widescreen: "1700px",
};
