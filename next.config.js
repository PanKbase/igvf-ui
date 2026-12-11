/**
 * Change the UI version number for each igvf-ui release.
 */
const UI_VERSION = "8.12.0";

module.exports = {
  trailingSlash: true,
  reactStrictMode: false,
  images: {
    domains: [
      "lh3.googleusercontent.com",
      "avatars.githubusercontent.com",
      "s.gravatar.com",
      "localhost",
      "hugeampkpncms.org",
    ],
  },
  serverRuntimeConfig: {
    BACKEND_URL: process.env.BACKEND_URL || "",
  },
  publicRuntimeConfig: {
    SERVER_URL: process.env.SERVER_URL || "",
    PUBLIC_BACKEND_URL:
      process.env.PUBLIC_BACKEND_URL || process.env.BACKEND_URL || "",
    UI_VERSION,
  },
  async redirects() {
    return [
      {
        source: "/profiles/graph.dot",
        destination: "/profiles/graph.svg",
        permanent: true,
      },
      // The redesigned landing page was reviewed at /test-homepage before it replaced the home page
      {
        source: "/test-homepage/featured/",
        destination: "/featured/",
        permanent: false,
      },
      {
        source: "/test-homepage/",
        destination: "/",
        permanent: false,
      },
      // The old /browse page was removed in favor of the landing page
      {
        source: "/browse/",
        destination: "/",
        permanent: false,
      },
    ];
  },
};
