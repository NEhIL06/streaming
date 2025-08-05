"use client";
import React , { useState} from "react";
import {IKUpload} from "imagekitio-react";
import {Loader2} from "lucide-react"
//import { IKUploadProps } from "imagekitio-react/dist/types/components/IKUpload/props";
import { UploadResponse } from "imagekit-javascript/dist/src/interfaces";
import { SyntheticEvent } from "react";

interface FileUploadProps {
    onSuccess: (responce:UploadResponse ) => void;
    onProgress?: (Progess:number) => void; // ? because it can be optional
    fileType? : "image" | "video";
}

export default function FileUpload({
    onSuccess,
    onProgress,
    fileType = "image",
  }: FileUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
  
    const onError = (err: Error | SyntheticEvent<HTMLInputElement, Event>) => {
        let errorMessage = "An error occurred during upload";
    
        // Check if err is an Error object
        if (err instanceof Error) {
          errorMessage = err.message || errorMessage;
        } else {
          // Handle as SyntheticEvent (DOM-related error)
          errorMessage = "File input error occurred";
        }
    
        setError(errorMessage);
        setUploading(false);
      };
  
    const handleSuccess = (responce: UploadResponse) => {
      setUploading(false);
      setError(null);
      onSuccess(responce);
    };
  
    const handleStartUpload = () => {
      setUploading(true);
      setError(null);
    };
    
    const handleProgress = (evt: ProgressEvent) => {
      if (evt.lengthComputable && onProgress) {
        const percentComplete = (evt.loaded / evt.total) * 100;
        onProgress(Math.round(percentComplete));
      }
    };
    
    const validateFile = (file: File) => {
      if (fileType === "video") {
        if (!file.type.startsWith("video/")) {
          setError("Please upload a valid video file");
          return false;
        }
        if (file.size > 100 * 1024 * 1024) {
          setError("Video size must be less than 100MB");
          return false;
        }
      } else {
        const validTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!validTypes.includes(file.type)) {
          setError("Please upload a valid image file (JPEG, PNG, or WebP)");
          return false;
        }
        if (file.size > 5 * 1024 * 1024) {
          setError("File size must be less than 5MB");
          return false;
        }
      }
      return true;
    };
  
    return (
      <div className="space-y-2">
        <IKUpload
          fileName={fileType === "video" ? "video" : "image"}
          onError={onError}
          onSuccess={handleSuccess}
          onUploadStart={handleStartUpload}
          onUploadProgress={handleProgress}
          accept={fileType === "video" ? "video/*" : "image/*"}
          className="file-input file-input-bordered w-full"
          validateFile={validateFile}
          useUniqueFileName={true}
          folder={fileType === "video" ? "/videos" : "/images"}
        />
  
        {uploading && (
          <div className="flex items-center gap-2 text-sm text-primary">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Uploading...</span>
          </div>
        )}
  
        {error && <div className="text-error text-sm">{error}</div>}
      </div>
    );
  }