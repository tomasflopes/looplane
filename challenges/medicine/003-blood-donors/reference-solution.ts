function compatible(donor: string, patient: string) {
  const donorGroup = donor.slice(0, -1);
  const patientGroup = patient.slice(0, -1);
  const groupOk =
    donorGroup === "O" || donorGroup === patientGroup || patientGroup === "AB";
  const rhOk = donor.endsWith("-") || patient.endsWith("+");
  return groupOk && rhOk;
}

export function solve(value: unknown) {
  const { patient, donors } = value as { patient: string; donors: string[] };
  return String(donors.filter((donor) => compatible(donor, patient)).length);
}
