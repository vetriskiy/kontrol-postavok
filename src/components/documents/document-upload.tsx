"use client";

import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, FileText, CheckCircle, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { classifyDocument } from "@/lib/mock-data";
import { documentTypeConfig } from "@/lib/status-config";
import { useAppStore } from "@/store/app-store";
import { shipments as allShipments } from "@/lib/mock-data";
import type { Document, DocumentType } from "@/types";

interface FileWithMeta {
  file: File;
  classifiedType: DocumentType;
  shipmentId: string;
  progress: number;
  status: "queued" | "uploading" | "done" | "error";
}

export function DocumentUpload({ defaultShipmentId }: { defaultShipmentId?: string }) {
  const { addDocument, currentUser } = useAppStore();
  const [files, setFiles] = useState<FileWithMeta[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback(
    (accepted: File[]) => {
      const newFiles = accepted.map((file) => ({
        file,
        classifiedType: classifyDocument(file.name),
        shipmentId: defaultShipmentId || "",
        progress: 0,
        status: "queued" as const,
      }));
      setFiles((prev) => [...prev, ...newFiles]);
    },
    [defaultShipmentId]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "image/*": [".png", ".jpg", ".jpeg"],
      "application/vnd.ms-excel": [".xls"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
    },
    maxSize: 50 * 1024 * 1024,
  });

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateType = (idx: number, type: DocumentType) => {
    setFiles((prev) =>
      prev.map((f, i) => (i === idx ? { ...f, classifiedType: type } : f))
    );
  };

  const updateShipment = (idx: number, shipmentId: string) => {
    setFiles((prev) =>
      prev.map((f, i) => (i === idx ? { ...f, shipmentId } : f))
    );
  };

  const simulateUpload = async () => {
    if (files.some((f) => !f.shipmentId)) {
      alert("Please assign all files to a shipment.");
      return;
    }

    setIsUploading(true);
    const updated = [...files];

    for (let i = 0; i < updated.length; i++) {
      updated[i].status = "uploading";
      setFiles([...updated]);

      // Simulate progress
      for (let p = 0; p <= 100; p += 20) {
        updated[i].progress = p;
        setFiles([...updated]);
        await new Promise((r) => setTimeout(r, 100));
      }

      const shipment = allShipments.find((s) => s.id === updated[i].shipmentId);
      if (shipment) {
        const newDoc: Document = {
          id: `doc-upload-${Date.now()}-${i}`,
          shipmentId: updated[i].shipmentId,
          shipmentRef: shipment.referenceNumber,
          type: updated[i].classifiedType,
          name: `${documentTypeConfig[updated[i].classifiedType].label} - ${shipment.referenceNumber}`,
          fileName: updated[i].file.name,
          fileSize: updated[i].file.size,
          status: "pending",
          uploadedBy: currentUser.id,
          uploadedAt: new Date().toISOString(),
          aiClassified: true,
          version: 1,
        };
        addDocument(newDoc);
      }

      updated[i].status = "done";
      setFiles([...updated]);
    }

    setIsUploading(false);
    setTimeout(() => setFiles([]), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={cn(
          "relative rounded-xl border-2 border-dashed p-8 text-center transition-all cursor-pointer",
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50 hover:bg-muted/30"
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-3">
          <div
            className={cn(
              "rounded-full p-4 transition-colors",
              isDragActive ? "bg-primary/10" : "bg-muted"
            )}
          >
            <Upload
              className={cn(
                "h-8 w-8 transition-colors",
                isDragActive ? "text-primary" : "text-muted-foreground"
              )}
            />
          </div>
          <div>
            <p className="text-base font-medium">
              {isDragActive ? "Drop files here" : "Drag & drop files here"}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              or click to browse — PDF, Word, Excel, Images (max 50MB)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs text-primary font-medium">
              AI-powered document classification
            </span>
          </div>
        </div>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-3">
          {files.map((f, idx) => (
            <div
              key={idx}
              className="rounded-lg border bg-card p-3 space-y-2"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <FileText className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{f.file.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {(f.file.size / 1024 / 1024).toFixed(2)} MB
                    </div>
                  </div>
                </div>
                {f.status === "done" ? (
                  <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                ) : f.status === "uploading" ? (
                  <Loader2 className="h-5 w-5 text-primary animate-spin shrink-0" />
                ) : (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 shrink-0"
                    onClick={() => removeFile(idx)}
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>

              {f.status === "uploading" && (
                <Progress value={f.progress} className="h-1.5" />
              )}

              {f.status !== "done" && (
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">
                      <Sparkles className="h-2.5 w-2.5 inline mr-1 text-primary" />
                      Document Type (AI)
                    </label>
                    <Select
                      value={f.classifiedType}
                      onValueChange={(v) => updateType(idx, v as DocumentType)}
                    >
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(documentTypeConfig).map(([key, val]) => (
                          <SelectItem key={key} value={key} className="text-xs">
                            {val.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Shipment</label>
                    <Select
                      value={f.shipmentId}
                      onValueChange={(v) => updateShipment(idx, v)}
                    >
                      <SelectTrigger className="h-8 text-xs">
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        {allShipments.map((s) => (
                          <SelectItem key={s.id} value={s.id} className="text-xs">
                            {s.referenceNumber}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {f.status === "done" && (
                <Badge variant="success" className="text-xs">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Uploaded successfully
                </Badge>
              )}
            </div>
          ))}

          {files.some((f) => f.status !== "done") && (
            <Button
              onClick={simulateUpload}
              disabled={isUploading}
              className="w-full"
            >
              {isUploading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload {files.filter((f) => f.status === "queued").length} File(s)
                </>
              )}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
