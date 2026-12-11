import {
  isOldDeSearch,
  NEW_DE_SEARCH_PATH,
  newDeSearchUrl,
} from "../temporary-redirects";

const OLD_QUERY =
  "type=AnalysisSet&file_set_type=principal+analysis&annotation_category=Differential+expression&status=released&de_comparison_class=clinical_trait&de_comparison_class=disease_status";

function matches(pathname, query) {
  return isOldDeSearch(pathname, new URLSearchParams(query));
}

describe("isOldDeSearch (temporary DE search redirect)", () => {
  it("matches the old URL", () => {
    expect(matches("/search/", OLD_QUERY)).toBe(true);
  });

  it("matches the same parameters in any order and with %20 instead of +", () => {
    expect(
      matches(
        "/search/",
        "de_comparison_class=disease_status&status=released&annotation_category=Differential%20expression&de_comparison_class=clinical_trait&file_set_type=principal%20analysis&type=AnalysisSet"
      )
    ).toBe(true);
  });

  it("matches /search without the trailing slash", () => {
    expect(matches("/search", OLD_QUERY)).toBe(true);
  });

  it("leaves other clinical_trait searches alone", () => {
    // Different filter set
    expect(
      matches(
        "/search/",
        "type=AnalysisSet&de_comparison_class=clinical_trait&cell_type=beta"
      )
    ).toBe(false);
    // clinical_trait on its own
    expect(
      matches(
        "/search/",
        OLD_QUERY.replace("&de_comparison_class=disease_status", "")
      )
    ).toBe(false);
    // An extra filter on top of the old set
    expect(matches("/search/", `${OLD_QUERY}&cell_type=beta`)).toBe(false);
    // A third de_comparison_class value
    expect(
      matches("/search/", `${OLD_QUERY}&de_comparison_class=demographic`)
    ).toBe(false);
    // A repeated value instead of disease_status
    expect(
      matches(
        "/search/",
        OLD_QUERY.replace(
          "de_comparison_class=disease_status",
          "de_comparison_class=clinical_trait"
        )
      )
    ).toBe(false);
    // A repeated single-valued parameter
    expect(matches("/search/", `${OLD_QUERY}&status=released`)).toBe(false);
    // A different status
    expect(
      matches("/search/", OLD_QUERY.replace("status=released", "status=*"))
    ).toBe(false);
  });

  it("only applies to the search page", () => {
    expect(matches("/multireport/", OLD_QUERY)).toBe(false);
    expect(matches("/search/extra/", OLD_QUERY)).toBe(false);
  });

  it("doesn't match the new URL, so the redirect can't loop", () => {
    const newQuery = NEW_DE_SEARCH_PATH.split("?")[1];
    expect(matches("/search/", newQuery)).toBe(false);
  });
});

describe("newDeSearchUrl", () => {
  it("uses https on the host the browser asked for", () => {
    expect(newDeSearchUrl("data.pankbase.org").href).toBe(
      `https://data.pankbase.org${NEW_DE_SEARCH_PATH}`
    );
  });

  it("keeps http and the port on localhost", () => {
    expect(newDeSearchUrl("localhost:3000").href).toBe(
      `http://localhost:3000${NEW_DE_SEARCH_PATH}`
    );
  });
});
