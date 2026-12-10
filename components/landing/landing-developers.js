// node_modules
import PropTypes from "prop-types";
// components
import { useCopyAction } from "../copy-button";
import { FOCUS_RING, SmartLink, TEXT_LINK } from "./landing-common";
import { CheckIcon, CopyIcon } from "./landing-icons";

const CURL_EXAMPLE =
  'curl "https://data.pankbase.org/search/?type=MeasurementSet&assay_term.term_name=single-cell+RNA+sequencing+assay&format=json"';

const DONOR_CURL_EXAMPLE =
  'curl "https://data.pankbase.org/human-donors/<accession>/?format=json"';

const MCP_SERVER_URL = "https://mcp.data.pankbase.org/mcp";

const CARD =
  "flex min-w-0 flex-col gap-[14px] rounded-[6px] border border-l-4 border-pkb-line border-l-pkb bg-white p-[24px]";

/**
 * Code box with a copy button. The "Copied" text sits in a polite live region so screen reader
 * users hear the confirmation.
 */
function CurlExample({ command, copyLabel }) {
  const { isCopied, initiateCopy } = useCopyAction(command);

  return (
    <div className="relative min-w-0 rounded-[8px] bg-pkb-code py-[16px] pl-[16px] pr-[56px]">
      <code className="block break-all font-mono text-[13px] leading-[1.6] text-[#e6eaf5]">
        {command}
      </code>
      <button
        type="button"
        onClick={initiateCopy}
        aria-label={copyLabel}
        className="absolute right-[10px] top-[10px] flex h-[36px] w-[36px] items-center justify-center rounded-[6px] border border-[#7a86b0] bg-[#1f2745] text-white hover:bg-pkb focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#7fd6d6]"
      >
        {isCopied ? <CheckIcon /> : <CopyIcon />}
      </button>
      <span
        aria-live="polite"
        className="absolute right-[52px] top-[19px] text-[12px] text-[#7fd6d6]"
      >
        {isCopied ? "Copied" : ""}
      </span>
    </div>
  );
}

CurlExample.propTypes = {
  // Command to show and copy
  command: PropTypes.string.isRequired,
  // Accessible name of the copy button
  copyLabel: PropTypes.string.isRequired,
};

/**
 * Developer block: links to the API, MCP server, scripts, schema and standards, two curl examples,
 * and the MCP server URL.
 */
export function LandingDevelopers() {
  return (
    <div className={CARD}>
      <h2 className="text-[22px] font-bold">For developers</h2>
      <p className="text-[15px]">
        Everything here is available through the REST API, or from your SI
        assistant through MCP.
      </p>
      <div className="flex flex-wrap gap-x-[20px] gap-y-[8px] text-[14px]">
        <SmartLink
          href="https://pankbase.github.io/pankbase-client-openapi-spec"
          className={TEXT_LINK}
        >
          API reference
        </SmartLink>
        <SmartLink
          href="https://pankbase.org/mcp-server.html"
          className={TEXT_LINK}
        >
          MCP server
        </SmartLink>
        <SmartLink
          href="https://github.com/PanKbase/PanKbase-data-library-scripts"
          className={TEXT_LINK}
        >
          Example scripts (GitHub) ↗
        </SmartLink>
        <SmartLink href="/profiles/" className={TEXT_LINK}>
          Schema
        </SmartLink>
        <SmartLink href="/standards/" className={TEXT_LINK}>
          Data standards
        </SmartLink>
      </div>
      <div className="flex min-w-0 flex-col gap-[6px]">
        <p className="text-[13px] text-pkb-muted">
          Search measurement sets by assay
        </p>
        <CurlExample command={CURL_EXAMPLE} copyLabel="Copy curl command" />
      </div>
      <div className="flex min-w-0 flex-col gap-[6px]">
        <p className="text-[13px] text-pkb-muted">
          Fetch one donor by accession
        </p>
        <CurlExample
          command={DONOR_CURL_EXAMPLE}
          copyLabel="Copy donor curl command"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-[6px]">
        <p className="text-[13px] text-pkb-muted">
          Connect an SI assistant (MCP server URL)
        </p>
        <CurlExample command={MCP_SERVER_URL} copyLabel="Copy MCP server URL" />
      </div>
    </div>
  );
}

/**
 * Documentation block.
 */
export function LandingDocumentation() {
  const docs = [
    {
      title: "User guide",
      description: "How to search, filter and download from the Data Library.",
      href: "/help/general-help/user-guide/",
    },
    {
      title: "Data standards",
      description:
        "Metadata and processing standards used across PanKbase data.",
      href: "/standards/",
    },
    {
      title: "Data Library schema",
      description: "Object types and properties behind every record.",
      href: "/profiles/",
    },
  ];
  return (
    <div className={CARD}>
      <h2 className="text-[22px] font-bold">Documentation</h2>
      <ul className="m-0 flex list-none flex-col p-0">
        {docs.map((doc) => (
          <li key={doc.title} className="border-t border-pkb-line-soft">
            <SmartLink
              href={doc.href}
              className={`group block py-[10px] no-underline ${FOCUS_RING}`}
            >
              <span className="block font-bold text-pkb group-hover:underline">
                {doc.title} →
              </span>
              <span className="block text-[14px] text-pkb-body">
                {doc.description}
              </span>
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The developer and documentation blocks side by side on wide screens, stacked on narrow ones.
 */
export function LandingDeveloperBand() {
  return (
    <section className="grid grid-cols-1 gap-[24px] min-[1000px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <LandingDevelopers />
      <LandingDocumentation />
    </section>
  );
}

/**
 * Strip pointing people who use the data to the citation and data-use policies.
 */
export function LandingCitation() {
  return (
    <section
      aria-label="Citing PanKbase data"
      className="flex flex-wrap items-center gap-x-[24px] gap-y-[8px] rounded-[8px] border border-pkb-line bg-white px-[20px] py-[16px] text-[14px]"
    >
      <span className="font-semibold">Using PanKbase data?</span>
      <SmartLink
        href="https://pankbase.org/policies.html"
        className={TEXT_LINK}
      >
        How to cite and data-use policies
      </SmartLink>
    </section>
  );
}
