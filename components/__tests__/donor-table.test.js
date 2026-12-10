import { render, screen } from "@testing-library/react";
import DonorTable from "../donor-table";

const donors = [
  {
    "@id": "/human-donors/PKBDO6190OSXB/",
    "@type": ["HumanDonor", "Donor", "Item"],
    accession: "PKBDO6190OSXB",
    center_donor_id: "SAMN08786556",
    collections: ["IIDP", "Prodo"],
    status: "released",
  },
];

describe("Test DonorTable", () => {
  it("shows only the public donor columns when asked", () => {
    render(<DonorTable donors={donors} isPublicFieldsOnly />);

    const headers = screen
      .getAllByRole("columnheader")
      .map((header) => header.textContent);
    expect(headers).toEqual(["Accession", "Program Donor ID", "Collection"]);
    expect(screen.getByText("PKBDO6190OSXB")).toBeInTheDocument();
    expect(screen.getByText("SAMN08786556")).toBeInTheDocument();
    expect(screen.getByText("IIDP, Prodo")).toBeInTheDocument();
  });

  it("keeps the clinical columns by default", () => {
    render(<DonorTable donors={donors} />);

    const headers = screen
      .getAllByRole("columnheader")
      .map((header) => header.textContent);
    expect(headers).toContain("Diabetes Status");
    expect(headers).not.toContain("Program Donor ID");
  });
});
