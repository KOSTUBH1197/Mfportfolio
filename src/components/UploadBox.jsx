// src/components/UploadBox.jsx
import { useDropzone } from "react-dropzone";

export default function UploadBox({ file, isDragActive, getRootProps, getInputProps }) {
  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-lg px-6 py-12 text-center cursor-pointer
        transition-colors duration-150
        ${isDragActive
          ? "border-gray-400 bg-gray-50"
          : "border-gray-200 hover:border-gray-400 hover:bg-gray-50"
        }
        ${file ? "border-gray-400 bg-gray-50" : ""}
      `}
    >
      <input {...getInputProps()} />

      {file ? (
        <div>
          <p className="text-sm font-medium text-gray-800">{file.name}</p>
          <p className="mt-1 text-xs text-gray-400">
            {(file.size / 1024).toFixed(1)} KB · PDF
          </p>
          <p className="mt-3 text-xs text-gray-400">
            Drop a different file to replace
          </p>
        </div>
      ) : (
        <div>
          <p className="text-sm text-gray-600">
            {isDragActive
              ? "Drop your file here"
              : "Drag & drop your statement here"}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            or click to browse
          </p>
          <p className="mt-4 text-xs text-gray-300">
            Supports: CAMS / Kfintech PDF statements
          </p>
        </div>
      )}
    </div>
  );
}
