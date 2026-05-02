"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Image from "next/image";
import { X, Upload, ImageIcon } from "lucide-react";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import LoadingOverlay from "@/components/LoadingOverlay";

// Form validation schema
const formSchema = z.object({
  pdfFile: z
    .instanceof(File, { message: "Please upload a PDF file" })
    .refine((file) => file.type === "application/pdf", {
      message: "Only PDF files are allowed",
    })
    .refine((file) => file.size <= 50 * 1024 * 1024, {
      message: "PDF file must be less than 50MB",
    }),
  coverImage: z
    .instanceof(File)
    .refine((file) => file.type.startsWith("image/"), {
      message: "Only image files are allowed",
    })
    .optional()
    .nullable(),
  title: z.string().min(1, { message: "Title is required" }),
  authorName: z.string().min(1, { message: "Author name is required" }),
  voice: z.enum(["dave", "daniel", "chris", "rachel", "sarah"], {
    required_error: "Please select a voice",
  }),
});

type FormValues = z.infer<typeof formSchema>;

const voiceOptions = {
  male: [
    {
      id: "dave",
      name: "Dave",
      description: "Young male, British-Essex, casual & conversational",
    },
    {
      id: "daniel",
      name: "Daniel",
      description: "Middle-aged male, British, authoritative but warm",
    },
    {
      id: "chris",
      name: "Chris",
      description: "Male, casual & easy-going",
    },
  ],
  female: [
    {
      id: "rachel",
      name: "Rachel",
      description: "Young female, American, calm & clear",
    },
    {
      id: "sarah",
      name: "Sarah",
      description: "Young female, American, soft & approachable",
    },
  ],
};

export default function AddBookForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pdfFileName, setPdfFileName] = useState<string | null>(null);
  const [coverFileName, setCoverFileName] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      authorName: "",
      voice: "rachel",
      coverImage: null,
    },
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      // TODO: Implement actual submission logic
      console.log("Form data:", data);
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate API call
      // Handle success
    } catch (error) {
      console.error("Error submitting form:", error);
      // Handle error
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {isSubmitting && <LoadingOverlay message="Processing your book..." />}
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="new-book-wrapper">
          <div className="space-y-8">
            {/* PDF File Upload */}
            <FormField
              control={form.control}
              name="pdfFile"
              render={({ field: { onChange, value, ...field } }) => (
                <FormItem>
                  <FormLabel>Book PDF File</FormLabel>
                  <FormControl>
                    <div className="upload-dropzone relative">
                      <input
                        type="file"
                        accept=".pdf"
                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            onChange(file);
                            setPdfFileName(file.name);
                          }
                        }}
                        {...field}
                      />
                      {pdfFileName ? (
                        <div className="flex flex-col items-center gap-2">
                          <div className="flex items-center gap-2">
                            <span className="upload-dropzone-text text-[#3D485E]">
                              {pdfFileName}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onChange(undefined);
                                setPdfFileName(null);
                              }}
                              className="upload-dropzone-remove"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="upload-dropzone-hint">
                            Click to change file
                          </span>
                        </div>
                      ) : (
                        <>
                          <Upload className="upload-dropzone-icon" />
                          <div className="flex flex-col items-center gap-1">
                            <span className="upload-dropzone-text text-[#3D485E]">
                              Click to upload PDF
                            </span>
                            <span className="upload-dropzone-hint">
                              PDF file (max 50MB)
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Cover Image Upload */}
            <FormField
              control={form.control}
              name="coverImage"
              render={({ field: { onChange, value, ...field } }) => (
                <FormItem>
                  <FormLabel>Cover Image (Optional)</FormLabel>
                  <FormControl>
                    <div className="upload-dropzone relative">
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            onChange(file);
                            setCoverFileName(file.name);
                          }
                        }}
                        {...field}
                      />
                      {coverFileName ? (
                        <div className="flex flex-col items-center gap-2">
                          <div className="flex items-center gap-2">
                            <span className="upload-dropzone-text text-[#3D485E]">
                              {coverFileName}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onChange(null);
                                setCoverFileName(null);
                              }}
                              className="upload-dropzone-remove"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="upload-dropzone-hint">
                            Click to change file
                          </span>
                        </div>
                      ) : (
                        <>
                          <ImageIcon className="upload-dropzone-icon" />
                          <div className="flex flex-col items-center gap-1">
                            <span className="upload-dropzone-text text-[#3D485E]">
                              Click to upload cover image
                            </span>
                            <span className="upload-dropzone-hint">
                              Leave empty to auto-generate from PDF
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Title */}
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <input
                      type="text"
                      placeholder="ex: Rich Dad Poor Dad"
                      className="form-input"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Author Name */}
            <FormField
              control={form.control}
              name="authorName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Author Name</FormLabel>
                  <FormControl>
                    <input
                      type="text"
                      placeholder="ex: Robert Kiyosaki"
                      className="form-input"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Choose Assistant Voice */}
            <FormField
              control={form.control}
              name="voice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Choose Assistant Voice</FormLabel>
                  <FormControl>
                    <div className="space-y-6">
                      {/* Male Voices */}
                      <div className="space-y-3">
                        <span className="text-base font-medium text-[#3D485E] block">
                          Male Voices
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {voiceOptions.male.map((voice) => (
                            <div
                              key={voice.id}
                              onClick={() => field.onChange(voice.id)}
                              className={`voice-selector-option ${
                                field.value === voice.id
                                  ? "voice-selector-option-selected"
                                  : "voice-selector-option-default"
                              }`}
                            >
                              <div className="flex flex-col gap-2 w-full">
                                <div className="flex items-center gap-2">
                                  <div className="w-[18px] h-[18px] rounded-full border border-[#3D485E] flex items-center justify-center flex-shrink-0">
                                    {field.value === voice.id && (
                                      <div className="w-2.5 h-2.5 rounded-full bg-[#663820]" />
                                    )}
                                  </div>
                                  <span className="font-semibold text-base text-[#3D485E]">
                                    {voice.name}
                                  </span>
                                </div>
                                <p className="text-[13px] text-[#777777] ml-[26px]">
                                  {voice.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Female Voices */}
                      <div className="space-y-3">
                        <span className="text-base font-medium text-[#3D485E] block">
                          Female Voices
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {voiceOptions.female.map((voice) => (
                            <div
                              key={voice.id}
                              onClick={() => field.onChange(voice.id)}
                              className={`voice-selector-option ${
                                field.value === voice.id
                                  ? "voice-selector-option-selected"
                                  : "voice-selector-option-default"
                              }`}
                            >
                              <div className="flex flex-col gap-2 w-full">
                                <div className="flex items-center gap-2">
                                  <div className="w-[18px] h-[18px] rounded-full border border-[#3D485E] flex items-center justify-center flex-shrink-0">
                                    {field.value === voice.id && (
                                      <div className="w-2.5 h-2.5 rounded-full bg-[#663820]" />
                                    )}
                                  </div>
                                  <span className="font-semibold text-base text-[#3D485E]">
                                    {voice.name}
                                  </span>
                                </div>
                                <p className="text-[13px] text-[#777777] ml-[26px]">
                                  {voice.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="form-btn disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Begin Synthesis
            </button>
          </div>
        </form>
      </Form>
    </>
  );
}
