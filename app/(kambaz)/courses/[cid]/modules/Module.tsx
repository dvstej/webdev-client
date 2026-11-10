
"use client";

import {
  useModulesStore,
  type CourseModule,
} from "../../../store/modulesStore";

import ModuleControlButtons from "./ModuleControlButtons";
import Lesson from "./Lesson";

export default function Module({
  module,
}: {
  module: CourseModule;
}) {
  const updateModule = useModulesStore(
    (state) => state.updateModule
  );

  return (
    <li className="mb-3 overflow-hidden rounded border border-neutral-200">
      <div className="flex items-center justify-between gap-3 bg-neutral-100 px-4 py-3">
        <div className="min-w-0 flex-1 font-semibold">
          {module.editing ? (
            <input
              className="w-1/2 rounded border border-neutral-300 px-2 py-1 text-base"
              value={module.name}
              onChange={(e) =>
                updateModule({
                  ...module,
                  name: e.target.value,
                })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  updateModule({
                    ...module,
                    editing: false,
                  });
                }
              }}
            />
          ) : (
            module.name
          )}
        </div>

        <ModuleControlButtons
          moduleId={module._id}
        />
      </div>

      <ul className="m-0 list-none p-0">
        {module.lessons?.map((lesson) => (
          <Lesson
            key={lesson._id}
            title={lesson.name}
          />
        ))}
      </ul>
    </li>
  );
}
