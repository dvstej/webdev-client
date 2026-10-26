export default function BooleanVariables() {
  let numberVariable = 123,
    floatingPointNumber = 234.345;

  let true1 = true,
    false1 = false;

  let false2 = true1 && false1;
  let true2 = true1 || false1;
  let true3 = !false2;
  let true4 = numberVariable === 123;
  let true5 = floatingPointNumber !== 321.432;
  let false3 = numberVariable < 100;

  // On Your Own
  const myUniversity = "Northeastern University";
  const myComparison = myUniversity === "Northeastern University";

  // Console experiment: == versus ===
  console.log('"123" == 123:', "123" == (123 as unknown as string));
  console.log('"123" === 123:', "123" === (123 as unknown as string));

  // With AI
  const true6 = numberVariable !== 0;

  return (
    <div id="wd-boolean-variables">
      <h4>Boolean Variables</h4>

      true1 = {true1 + ""} <br />
      false1 = {false1 + ""} <br />
      false2 = {false2 + ""} <br />
      true2 = {true2 + ""} <br />
      true3 = {true3 + ""} <br />
      true4 = {true4 + ""} <br />
      true5 = {true5 + ""} <br />
      false3 = {false3 + ""} <br />

      <h5>On Your Own</h5>
      myComparison = {myComparison + ""} <br />

      <h5>With AI</h5>
      true6 = {true6 + ""}

      <hr />
    </div>
  );
}