// node_modules
import { useAuth0 } from "@auth0/auth0-react";
import PropTypes from "prop-types";
import { useContext } from "react";
// components
import { DataArea, DataItemLabel, DataItemValue, DataPanel } from "./data-area";
import { ButtonAsLink } from "./form-elements";
import SessionContext from "./session-context";
import Status from "./status";
// lib
import { loginAuthProvider } from "../lib/authentication";

/**
 * The server sends anonymous users only a few human donor fields. `lab` is required on every
 * donor and is not one of those fields, so its absence means this is the public view.
 * @param {object} donor Human donor object from the server
 * @returns {boolean} True if the server sent only the public donor fields
 */
export function isPublicDonorView(donor) {
  return !("lab" in donor);
}

/**
 * Human donor page content for users who are not signed in: the public donor fields and a prompt
 * to sign in for the full clinical record.
 */
export default function HumanDonorPublicSummary({ item }) {
  const { isAuthenticated, loginWithRedirect } = useAuth0();
  const { setAuthStageLogin } = useContext(SessionContext);

  return (
    <DataPanel>
      <DataArea>
        <DataItemLabel>Accession</DataItemLabel>
        <DataItemValue>{item.accession}</DataItemValue>
        {item.status && (
          <>
            <DataItemLabel>Status</DataItemLabel>
            <DataItemValue>
              <Status status={item.status} />
            </DataItemValue>
          </>
        )}
        {item.center_donor_id && (
          <>
            <DataItemLabel>Program Donor ID</DataItemLabel>
            <DataItemValue>{item.center_donor_id}</DataItemValue>
          </>
        )}
        {item.collections?.length > 0 && (
          <>
            <DataItemLabel>Collection</DataItemLabel>
            <DataItemValue>{item.collections.join(", ")}</DataItemValue>
          </>
        )}
      </DataArea>
      {!isAuthenticated && (
        <p className="mt-4 text-sm">
          Clinical and demographic details for this donor are available to
          signed-in users.{" "}
          <ButtonAsLink
            onClick={() => {
              loginAuthProvider(loginWithRedirect);
              setAuthStageLogin();
            }}
          >
            Sign in
          </ButtonAsLink>{" "}
          to see the full donor record.
        </p>
      )}
    </DataPanel>
  );
}

HumanDonorPublicSummary.propTypes = {
  // Human donor with only the public fields
  item: PropTypes.object.isRequired,
};
