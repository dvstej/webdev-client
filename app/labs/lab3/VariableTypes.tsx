export default function VariableTypes() {
  let numberVariable = 123;
  let floatingPointNumber = 234.345;
  let stringVariable = "Hello World!";
  let booleanVariable = true;

  let isNumber = typeof numberVariable;
  let isString = typeof stringVariable;
  let isBoolean = typeof booleanVariable;

  // On Your Own
  let myUniversity = "Northeastern University";
  let myGraduationYear = 2026;

  let isUniversityString = typeof myUniversity;
  let isGraduationYearNumber = typeof myGraduationYear;

  // With AI
  let sampleCount = 42;
  let sampleLabel = "Lab 3";

  let isSampleCount = typeof sampleCount;
  let isSampleLabel = typeof sampleLabel;

  return (
    <div id="wd-variable-types">
      <h4>Variables Types</h4>

      numberVariable = {numberVariable} <br />
      floatingPointNumber = {floatingPointNumber} <br />
      stringVariable = {stringVariable} <br />
      booleanVariable = {booleanVariable + ""} <br />
      isNumber = {isNumber} <br />
      isString = {isString} <br />
      isBoolean = {isBoolean} <br />

      {/* On Your Own */}
      <h5>On Your Own</h5>

      myUniversity = {myUniversity} <br />
      isUniversityString = {isUniversityString} <br />

      myGraduationYear = {myGraduationYear} <br />
      isGraduationYearNumber = {isGraduationYearNumber} <br />

      {/* With AI */}
      <h5>With AI</h5>

      sampleCount = {sampleCount} <br />
      isSampleCount = {isSampleCount} <br />

      sampleLabel = {sampleLabel} <br />
      isSampleLabel = {isSampleLabel}

      <hr />
    </div>
  );
}