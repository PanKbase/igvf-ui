// components
import {
  FOCUS_RING,
  LANDING_PATH,
  SECTION_TITLE,
  SmartLink,
} from "./landing-common";
import LandingShell, { LandingBreadcrumb } from "./landing-shell";
import { ReleaseNoteGrid } from "./landing-whats-new";
// lib
import { getNewestReleaseNotes, WHATS_NEW } from "../../lib/whats-new";

/**
 * Body of the Data releases page: every release note from the What's new config, newest first,
 * including the ones that no longer fit on the landing page. Uses the same page shell as the
 * landing page.
 */
export default function ReleasesPage() {
  const notes = getNewestReleaseNotes(WHATS_NEW, WHATS_NEW.length);

  return (
    <LandingShell title="Data releases | PanKbase Data Library">
      <header className="flex flex-col gap-[20px]">
        <LandingBreadcrumb
          items={[
            { label: "Data Library", href: LANDING_PATH },
            { label: "Data releases" },
          ]}
        />
        <h1 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[48px]">
          Data releases
        </h1>
        <div className="h-[3px] w-[56px] bg-pkb" aria-hidden="true" />
        <p className="text-[16px] text-pkb-body md:text-[18px]">
          New datasets and analyses added to the PanKbase Data Library, newest
          first.
        </p>
      </header>
      <section
        aria-labelledby="all-releases"
        className="flex flex-col gap-[16px]"
      >
        <h2 id="all-releases" className={SECTION_TITLE}>
          {`All ${notes.length} releases`}
        </h2>
        <ReleaseNoteGrid notes={notes} />
      </section>
      <SmartLink
        href={LANDING_PATH}
        className={`self-start rounded-[2px] text-[14px] font-semibold !text-pkb underline-offset-2 hover:!text-pkb-dark hover:underline ${FOCUS_RING}`}
      >
        ← Back to Data Library
      </SmartLink>
    </LandingShell>
  );
}
