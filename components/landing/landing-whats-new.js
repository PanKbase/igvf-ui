// node_modules
import PropTypes from "prop-types";
// components
import {
  FOCUS_RING,
  RELEASES_PATH,
  SectionHeading,
  SmartLink,
  TEXT_LINK,
} from "./landing-common";
// lib
import { formatReleaseNoteDate } from "../../lib/whats-new";

const releaseNotePropType = PropTypes.shape({
  date: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  summary: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
});

/**
 * Grid of release note cards. Each card is one link to the note's `href`, opening in the same tab.
 * Cards are equal height, with the date at the top and the title clamped to two lines. They sit
 * three to a row from the md breakpoint up and stack below it. Shared by the landing page's
 * What's new strip and the Data releases page.
 */
export function ReleaseNoteGrid({ notes }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-[12px] p-0 md:grid-cols-3 md:gap-[16px]">
      {notes.map((note) => (
        <li key={`${note.date}-${note.title}`} className="flex min-w-0">
          <SmartLink
            href={note.href}
            className={`group flex h-full w-full min-w-0 flex-col rounded-[8px] border border-t-[3px] border-pkb-line border-t-pkb bg-white px-[16px] py-[12px] !text-pkb-ink no-underline hover:!text-pkb-ink ${FOCUS_RING}`}
          >
            <time
              dateTime={note.date}
              className="block text-[13px] text-pkb-muted"
            >
              {formatReleaseNoteDate(note.date)}
            </time>
            <span className="mt-[2px] line-clamp-2 block text-[15px] font-semibold leading-snug text-pkb underline-offset-2 group-hover:text-pkb-dark group-hover:underline">
              {note.title}
            </span>
            <span className="mt-[4px] block text-[13px] leading-snug text-pkb-body">
              {note.summary}
            </span>
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

ReleaseNoteGrid.propTypes = {
  // Release notes to show, in display order
  notes: PropTypes.arrayOf(releaseNotePropType).isRequired,
};

/**
 * What's new: a compact strip of the newest release notes, plus a link to the Data releases page
 * with all of them. Renders nothing when there are no notes.
 */
export default function LandingWhatsNew({ notes }) {
  if (notes.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="whats-new" className="flex flex-col gap-[12px]">
      <div className="flex items-end justify-between gap-[12px]">
        <SectionHeading id="whats-new" title="What's new" />
        <SmartLink href={RELEASES_PATH} className={`text-[14px] ${TEXT_LINK}`}>
          All releases →
        </SmartLink>
      </div>
      <ReleaseNoteGrid notes={notes} />
    </section>
  );
}

LandingWhatsNew.propTypes = {
  // Release notes to show, already sorted and limited by `getNewestReleaseNotes()`
  notes: PropTypes.arrayOf(releaseNotePropType).isRequired,
};
