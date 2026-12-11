/**
 * Release notes for the "What's new" strip on the Data Library landing page. The page shows the
 * `WHATS_NEW_COUNT` newest entries, sorted by `date`, so entries can be added in any order. With
 * no entries, the strip doesn't render. This list lives in code, not in a CMS or an igvfd object.
 */

export type ReleaseNote = {
  /** Month of the release, "YYYY-MM" */
  date: string;
  title: string;
  /** One line describing the release; keep it short enough to fit a compact card */
  summary: string;
  /** Where the whole card links to: an /analysis-sets/<accession>/ path or a /search/ URL */
  href: string;
};

/** Number of release notes the landing page shows. */
export const WHATS_NEW_COUNT = 3;

/** Release notes, in any order; the page sorts them. Each card links to its `href`. */
export const WHATS_NEW: ReadonlyArray<ReleaseNote> = [
  {
    date: "2026-12",
    title: "Gene programs for 10 islet cell types",
    summary:
      "iNMF gene program loadings, annotations and cell factor scores from islet scRNA-seq map v3-5.",
    href: "/search/?type=AnalysisSet&annotation_category=Gene+programs",
  },
  {
    date: "2026-10",
    title: "Gene expression associated with donor age and sex",
    summary:
      "Differential expression results testing association with donor age and sex across pancreatic cell types.",
    href: "/search/?type=AnalysisSet&annotation_category=Differential+expression&status=released&de_comparison_class=demographic",
  },
  {
    date: "2026-09",
    title: "cRE-to-gene links for 12 islet cell types",
    summary:
      "ABC-predicted links between candidate regulatory elements and their target genes, one set per cell type.",
    href: "/search/?type=AnalysisSet&annotation_type=cre_target_links",
  },
  {
    date: "2026-05",
    title: "Dynamic perifusion traits for 413 donors",
    summary:
      "Insulin and glucagon secretion measures from dynamic islet perifusion, in one table.",
    href: "/analysis-sets/PKBDS9874MXRB/",
  },
  {
    date: "2025-10",
    title: "Cell-type peaks from snATAC-seq for 12 islet cell types",
    summary:
      "Peak calls and read counts from single-nucleus ATAC-seq, one set per cell type.",
    href: "/search/?type=AnalysisSet&query=Peak+counts&file_set_type=principal+analysis",
  },
  {
    date: "2025-06",
    title: "Pancreatic islet scRNA-seq reference map",
    summary:
      "Cell type-specific gene expression from 191 scRNA-seq samples (140 donors) from HPAP, IIDP and Prodo.",
    href: "/analysis-sets/PKBDS1349YHGQ/",
  },
  {
    date: "2025-01",
    title: "Pancreatic islet snATAC-seq reference map",
    summary:
      "Cell type-specific chromatin accessibility from 97,659 cells from 41 HPAP donors.",
    href: "/analysis-sets/PKBDS0470WCHR/",
  },
];

/**
 * Format a "YYYY-MM" date as an abbreviated month and year, e.g. "Sep 2026". Done without `Date`
 * so the result can't shift with the time zone and the server and browser render the same text.
 * @param date Month in "YYYY-MM" format
 * @returns Month and year, or the input unchanged if it isn't in "YYYY-MM" format
 */
export function formatReleaseNoteDate(date: string): string {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(date);
  if (!match) {
    return date;
  }
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${months[Number(match[2]) - 1]} ${match[1]}`;
}

/**
 * Get the release notes the landing page shows: the newest `limit`, newest first. Entries from
 * the same month keep the order they have in the list.
 * @param notes Release notes in any order
 * @param limit Maximum number of notes to return
 * @returns Newest notes first
 */
export function getNewestReleaseNotes(
  notes: ReadonlyArray<ReleaseNote> = WHATS_NEW,
  limit = WHATS_NEW_COUNT
): Array<ReleaseNote> {
  // "YYYY-MM" strings sort chronologically as text. `sort` is stable, so ties keep list order.
  return [...notes]
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, limit);
}
