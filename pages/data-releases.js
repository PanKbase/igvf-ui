// components
import ReleasesPage from "../components/landing/releases-page";

/**
 * Data releases page, served at /data-releases. It lists every What's new release note, including
 * the older ones the landing page no longer shows. It needs no live data; every note comes from
 * the whats-new config.
 */
export default function DataReleases() {
  return <ReleasesPage />;
}
