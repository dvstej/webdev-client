export default function JsonStringify() {
  // Main Exercise
  const squares = [1, 4, 16, 25, 36];

  // On Your Own
  const myCourse = {
    course: "CS5610",
    credits: 4,
  };

  // With AI
  const sampleCourse = {
    course: "RS102",
    modules: 3,
  };

  // Pretty-printing requirement
  const student = {
    name: "Sai Teja",
    university: "Northeastern University",
    course: {
      code: "CS5610",
      credits: 4,
    },
    skills: ["JavaScript", "React", "Next.js"],
  };

  return (
    <div id="wd-json-stringify">
      <h3>JSON Stringify</h3>

      squares = {JSON.stringify(squares)} <br />

      myCourse = {JSON.stringify(myCourse)} <br />

      sampleCourse = {JSON.stringify(sampleCourse)} <br />

      <h4>JSON Pretty Printing</h4>

      <pre>{JSON.stringify(student, null, 2)}</pre>

      <hr />
    </div>
  );
}