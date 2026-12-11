/**
 * TEMPORARY WORKAROUND (added 2026-12-11). Remove once age and sex are correctly classified under
 * the `demographic` facet and the old differential-expression search link is no longer in use.
 *
 * Age and sex DE analysis sets moved from `de_comparison_class=clinical_trait` to
 * `de_comparison_class=demographic`, so the old shared search link that filters on clinical_trait
 * and disease_status no longer finds them. Until the platform team updates the facet mapping, send
 * that exact search to the corrected one. Any other search that uses clinical_trait is left alone.
 */

const OLD_DE_SEARCH = {
  singles: {
    type: "AnalysisSet",
    file_set_type: "principal analysis",
    annotation_category: "Differential expression",
    status: "released",
  },
  deComparisonClasses: ["clinical_trait", "disease_status"],
};

export const NEW_DE_SEARCH_PATH =
  "/search/?type=AnalysisSet&file_set_type=principal+analysis&annotation_category=Differential+expression&status=released&de_comparison_class=disease_status&de_comparison_class=demographic";

/**
 * Absolute URL of the corrected search on the host the browser asked for. Next.js middleware needs
 * an absolute redirect URL, but `req.nextUrl` carries the Next.js server's own address
 * (127.0.0.1:3000 behind nginx), so take the host from the Host header that nginx forwards. nginx
 * also talks to Next.js over plain http, so use https except on localhost, where the dev server has
 * no TLS.
 * @param {string} host Value of the request's Host header, e.g. "data.pankbase.org"
 * @returns {URL} Where to redirect
 */
export function newDeSearchUrl(host) {
  const hostname = host.split(":")[0];
  const isLocal = ["localhost", "127.0.0.1"].includes(hostname);
  return new URL(NEW_DE_SEARCH_PATH, `${isLocal ? "http" : "https"}://${host}`);
}

/**
 * Check whether a request is the old differential-expression search. Matches only when the query
 * has exactly the old parameters, in any order: each single-valued parameter once with its value,
 * and `de_comparison_class` exactly {clinical_trait, disease_status}.
 * @param {string} pathname Request path, e.g. "/search/"
 * @param {URLSearchParams} searchParams Request query parameters
 * @returns {boolean} True if the request should go to `NEW_DE_SEARCH_PATH`
 */
export function isOldDeSearch(pathname, searchParams) {
  if (pathname !== "/search/" && pathname !== "/search") {
    return false;
  }

  const expectedKeys = [
    ...Object.keys(OLD_DE_SEARCH.singles),
    "de_comparison_class",
  ].sort();
  const actualKeys = [...new Set(searchParams.keys())].sort();
  if (actualKeys.join("&") !== expectedKeys.join("&")) {
    return false;
  }

  const singlesMatch = Object.entries(OLD_DE_SEARCH.singles).every(
    ([key, value]) => {
      const values = searchParams.getAll(key);
      return values.length === 1 && values[0] === value;
    }
  );
  if (!singlesMatch) {
    return false;
  }

  const classes = searchParams.getAll("de_comparison_class").sort();
  return (
    classes.join("&") ===
    [...OLD_DE_SEARCH.deComparisonClasses].sort().join("&")
  );
}
