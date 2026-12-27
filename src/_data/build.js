// Changes with every build. Added to the stylesheet addresses so that browsers
// never pair a new page with an old, remembered stylesheet.
export default () => Date.now().toString(36);
