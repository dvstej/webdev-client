export default function House() {
  const house = {
    bedrooms: 4,
    bathrooms: 2.5,
    squareFeet: 2000,

    address: {
      street: "Via Roma",
      city: "Roma",
      state: "RM",
      zip: "00100",
      country: "Italy",
    },

    owners: ["Alice", "Bob"],

    // On Your Own - Previous Section
    yearBuilt: 2020,

    // With AI - Previous Section
    garage: {
      cars: 2,
    },
  };

  // Main Exercise
  console.log(house);

  // On Your Own
  console.log(house.owners);

  // With AI
  console.log(house.address.city);

  return (
    <div id="wd-house">
      <h4>House</h4>

      <h5>bedrooms</h5>
      {house.bedrooms}

      <h5>bathrooms</h5>
      {house.bathrooms}

      {/* On Your Own - Section 3.4.12 */}
      <h5>owners</h5>
      {house.owners.join(", ")}

      {/* Previous Exercise */}
      <h5>yearBuilt</h5>
      {house.yearBuilt}

      <h5>garage cars</h5>
      {house.garage.cars}

      <h5>Number of properties</h5>
      {Object.keys(house).length}

      <h5>Data</h5>
      <pre>{JSON.stringify(house, null, 2)}</pre>

      <hr />
    </div>
  );
}