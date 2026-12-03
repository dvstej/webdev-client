
import HttpClient from "./HttpClient";
import Environment from "./Environment";
import PathParameters from "./PathParameters";
import QueryParameters from "./QueryParameters";
import WorkingWithRemoteObjects from "./WorkingWithRemoteObjects";
import WorkingWithRemoteArrays from "./WorkingWithRemoteArrays";

export default function Lab5() {
  return (
    <div id="wd-lab5">
      <h2>Lab 5</h2>

      <Environment />
      <hr className="my-4" />

      <PathParameters />
      <hr className="my-4" />

      <QueryParameters />
      <hr className="my-4" />

      <WorkingWithRemoteObjects />
      <hr className="my-4" />

      <WorkingWithRemoteArrays />
      <hr className="my-4" />
      <HttpClient />
    </div>
  );
}
