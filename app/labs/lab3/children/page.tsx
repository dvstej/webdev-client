import BoxDemo from "./BoxDemo";
import BoxModelDemo from "./BoxModelDemo";
import NestingOrderDemo from "./NestingOrderDemo";
import CardDemo from "./CardDemo";

export default function ChildrenPage() {
  return (
    <div>
      <h2>Composing Styles with Children</h2>

      <h3>Box Demo</h3>
      <BoxDemo />

      <h3>Box Model Demo</h3>
      <BoxModelDemo />

      <h3>Nesting Order Demo</h3>
      <NestingOrderDemo />

      <h3>Card Demo</h3>
      <CardDemo />
    </div>
  );
}