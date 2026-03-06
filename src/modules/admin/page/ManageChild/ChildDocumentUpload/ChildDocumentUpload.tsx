import { Box, Typography } from "@mui/material";
import { Button } from "../../../../shared/component/Button";
import CloudIcon from "@/modules/shared/assets/svgs/cloudIcon.svg";
import { useCallback, useState } from "react";

export const ChildDocumentUpload = () => {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFileName(e.dataTransfer.files[0].name);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };
  return (
    <form className="bg-white shadow-sm rounded-b-xl border border-t-0 border-[#E5E7EB] p-8 space-y-8 w-full">
      <div className="flex items-start justify-between mb-6 border-b border-primary-border pb-4">
        <div>
          <h3 className="text-lg font-semibold text-[#101828] mb-1">
            Parents/Guardian Informations
          </h3>
          <p className="text-sm text-[#667085]">Basic information about your child.</p>
        </div>
      </div>
      <div className="w-full">
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-8 transition-colors 
          ${dragActive ? "border-primary bg-gray-50" : "border-gray-300 bg-white"}`}
        >
          <label
            htmlFor="file-upload"
            className="flex flex-col items-center justify-center text-center cursor-pointer"
          >
            <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full mb-3">
              <CloudIcon />
            </div>
            <p className="text-sm text-gray-600">
              <span className="text-primary-text font-medium">Click to upload</span> or drag and
              drop
            </p>
            <p className="text-xs text-gray-400 mt-1">SVG, PNG, JPG (max. 800×400px)</p>
          </label>

          <input
            id="file-upload"
            type="file"
            accept=".png, .jpg, .jpeg, .svg"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex items-center my-3 w-full">
            <div className="border-t border-gray-200 w-full"></div>
            <span className="text-xs text-gray-400 px-2">OR</span>
            <div className="border-t border-gray-200 w-full"></div>
          </div>

          <Button
            variant="contained"
            isRounded={false}
            className="px-5 !w-48 py-2.5"
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              backgroundColor: "#008080",
              height: "40px",
              whiteSpace: "nowrap",
            }}
            // className="inline-flex items-center justify-center px-4 py-2 bg-primary text-black rounded-md text-sm font-medium cursor-pointer hover:bg-primary/90 transition"
          >
            Browse Files
          </Button>

          {fileName && (
            <p className="text-sm text-gray-500 mt-3">
              Selected: <span className="font-medium">{fileName}</span>
            </p>
          )}
        </div>
      </div>
    </form>
  );
};
