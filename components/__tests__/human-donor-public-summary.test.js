import { render, screen } from "@testing-library/react";
import { useAuth0 } from "@auth0/auth0-react";
import HumanDonorPublicSummary, {
  isPublicDonorView,
} from "../human-donor-public-summary";
import SessionContext from "../session-context";

jest.mock("@auth0/auth0-react", () => ({
  useAuth0: jest.fn(),
}));

const publicDonor = {
  "@id": "/human-donors/PKBDO6190OSXB/",
  "@type": ["HumanDonor", "Donor", "Item"],
  accession: "PKBDO6190OSXB",
  center_donor_id: "SAMN08786556",
  collections: ["IIDP"],
  status: "released",
};

function renderSummary() {
  return render(
    <SessionContext.Provider value={{ setAuthStageLogin: jest.fn() }}>
      <HumanDonorPublicSummary item={publicDonor} />
    </SessionContext.Provider>
  );
}

describe("Test isPublicDonorView", () => {
  it("detects the public donor fields", () => {
    expect(isPublicDonorView(publicDonor)).toBe(true);
    expect(
      isPublicDonorView({ ...publicDonor, lab: "/labs/joyce-niland/" })
    ).toBe(false);
  });
});

describe("Test HumanDonorPublicSummary", () => {
  it("shows the public fields and a sign-in prompt to anonymous users", () => {
    useAuth0.mockReturnValue({
      isAuthenticated: false,
      loginWithRedirect: jest.fn(),
    });
    renderSummary();
    expect(screen.getByText("PKBDO6190OSXB")).toBeInTheDocument();
    expect(screen.getByText("SAMN08786556")).toBeInTheDocument();
    expect(screen.getByText("IIDP")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
  });

  it("does not show the sign-in prompt to signed-in users", () => {
    useAuth0.mockReturnValue({
      isAuthenticated: true,
      loginWithRedirect: jest.fn(),
    });
    renderSummary();
    expect(screen.queryByRole("button", { name: "Sign in" })).toBeNull();
  });
});
