
"use client";

import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { useParams } from "next/navigation";
import { useModulesStore } from "../../../store/modulesStore";

export default function ModuleEditor() {
  const { cid } = useParams();

  const courseId = typeof cid === "string" ? cid : "";

  const [show, setShow] = useState(false);
  const [moduleName, setModuleName] = useState("");

  const addModule = useModulesStore(
    (state) => state.addModule
  );

  const handleClose = () => setShow(false);

  const handleAddModule = () => {
    // With AI: Skip empty module names
    if (!moduleName.trim() || !courseId) return;

    addModule({
      name: moduleName.trim(),
      course: courseId,
    });

    setModuleName("");
    setShow(false);
  };

  return (
    <>
      <button
        type="button"
        id="wd-add-module-btn"
        onClick={() => setShow(true)}
        className="inline-flex items-center gap-1 rounded border border-red-600 bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
      >
        <FaPlus /> Module
      </button>

      {show && (
        <div
          id="wd-add-module-dialog"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="wd-add-module-heading"
            className="w-full max-w-md rounded-lg bg-white shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
              <h3
                id="wd-add-module-heading"
                className="m-0 text-lg font-semibold"
              >
                Add Module
              </h3>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close"
                className="text-2xl leading-none text-neutral-500"
              >
                ×
              </button>
            </div>

            <div className="px-4 py-3">
              <input
                id="wd-add-module-name"
                type="text"
                value={moduleName}
                onChange={(e) =>
                  setModuleName(e.target.value)
                }
                placeholder="Module name"
                className="w-full rounded border border-neutral-300 px-3 py-1.5"
              />
            </div>

            <div className="flex justify-end gap-2 border-t border-neutral-200 px-4 py-3">
              <button
                type="button"
                id="wd-add-module-cancel"
                onClick={handleClose}
                className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
              >
                Cancel
              </button>

              <button
                type="button"
                id="wd-add-module-submit"
                onClick={handleAddModule}
                className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
              >
                Add Module
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
