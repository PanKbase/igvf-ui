// node modules
import { DocumentArrowDownIcon } from "@heroicons/react/24/outline";
import PropTypes from "prop-types";
// components
import { ButtonLink } from "../form-elements";
import { Tooltip, TooltipRef, useTooltip } from "../tooltip";
// lib
import { API_URL } from "../../lib/constants";
import QueryString from "../../lib/query-string";
import { splitPathAndQueryString } from "../../lib/query-utils";

/**
 * Display the button to download the current report as a TSV file.
 */
export default function DownloadTSV({ searchUri }) {
  const { queryString } = splitPathAndQueryString(searchUri);

  // The TSV always contains all results, so drop the pagination parameters; the server rejects
  // `from` combined with its forced `limit=all`.
  const query = new QueryString(queryString);
  query.deleteKeyValue("from").deleteKeyValue("limit");
  const link = `${API_URL}/multireport.tsv?${query.format()}`;
  const tooltipAttr = useTooltip("download-tsv");

  return (
    <>
      <TooltipRef tooltipAttr={tooltipAttr}>
        <div>
          <ButtonLink
            href={link}
            label="Download report as TSV"
            type="secondary"
            size="md"
            className="h-full"
          >
            <div className="flex items-center gap-1">
              <DocumentArrowDownIcon className="h-4 w-4" strokeWidth={2} />
              <span>Download metadata as TSV</span>
            </div>
          </ButtonLink>
        </div>
      </TooltipRef>
      <Tooltip tooltipAttr={tooltipAttr}>
        Download the report as a TSV file. Use the Columns button to customize
        which fields are included in the export.
      </Tooltip>
    </>
  );
}

DownloadTSV.propTypes = {
  // Search-results path and query string
  searchUri: PropTypes.string.isRequired,
};
