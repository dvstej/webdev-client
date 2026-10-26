export default function NullUndefined() {
  const nullValue = null;
  const undefinedValue = undefined;

  // On Your Own
  const defaultValue = nullValue ?? "default";

  // With AI
  const looseComparison = (null as unknown) == undefined;
  const strictComparison = (null as unknown) === undefined;

  return (
    <div id="wd-null-undefined">
      <h4>Null vs Undefined</h4>

      nullValue = {String(nullValue)} <br />
      undefinedValue = {String(undefinedValue)} <br />
      typeof nullValue = {typeof nullValue} <br />
      typeof undefinedValue = {typeof undefinedValue} <br />
      String(null) = {String(null)} <br />
      String(undefined) = {String(undefined)} <br />

      {/* On Your Own */}
      nullValue ?? "default" = {defaultValue} <br />

      {/* With AI */}
      null == undefined = {String(looseComparison)} <br />
      null === undefined = {String(strictComparison)}

      <hr />
    </div>
  );
}