export default function OptionalChaining() {
  const house = {
    bedrooms: 3,
    bathrooms: 2,
    address: {
      city: "Boston",
      state: "MA",
    },
  };

  const garage = (house as { garage?: { cars: number } }).garage;

  const zip = (
    house.address as { city: string; state: string; zip?: string }
  ).zip;

  return (
    <div id="wd-optional-chaining">
      <h3>Optional Chaining</h3>

      <p>City: {house.address?.city}</p>

      {/* On Your Own */}
      <p>
        house.garage?.cars ?? 0 = {garage?.cars ?? 0}
      </p>

      {/* With AI */}
      <p>
        house.address?.zip ?? "unknown" = {zip ?? "unknown"}
      </p>
    </div>
  );
}