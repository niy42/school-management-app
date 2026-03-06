"use client";

import { Box, Grid, MenuItem, IconButton } from "@mui/material";
import { TextField } from "@/modules/shared/component/TextField";
import { User, PlusIcon, Trash2 } from "lucide-react";
import { useState, ChangeEvent } from "react";
import { Button } from "../../../../shared/component/Button/WPButton";
import Trash from "@/modules/shared/assets/svgs/trashIcon-red.svg";

interface ParentData {
  id: string;
  selectedImage: string | null;
  title?: string;
  firstName?: string;
  lastName?: string;
  relationship?: string;
  phone?: string;
  email?: string;
  address?: string;
  notes?: string;
}

export const ChildParentForm = () => {
  const guardian = [
    "Mother",
    "Father",
    "Aunty",
    "Uncle",
    "Step Mother",
    "Step Father",
    "Grandmother",
    "Grandfather",
    "Foster Parent",
  ];

  const [parents, setParents] = useState<ParentData[]>([
    { id: crypto.randomUUID(), selectedImage: null },
  ]);

  // Handle file/image upload for each parent
  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>, id: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setParents((prev) =>
        prev.map((p) => (p.id === id ? { ...p, selectedImage: reader.result as string } : p)),
      );
    };
    reader.readAsDataURL(file);
  };

  // Add new parent
  const handleAddParent = () => {
    setParents((prev) => [...prev, { id: crypto.randomUUID(), selectedImage: null }]);
  };

  // Delete parent
  const handleDeleteParent = (id: string) => {
    setParents((prev) => prev.filter((p) => p.id !== id));
  };

  // Handle field change
  const handleChange = (id: string, field: keyof ParentData, value: string) => {
    setParents((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  return (
    <form className="bg-white shadow-sm rounded-b-xl border border-t-0 border-[#E5E7EB] p-8 space-y-8">
      <div className="flex items-start justify-between mb-6 border-b border-primary-border pb-4">
        <div>
          <h3 className="text-lg font-semibold text-[#101828] mb-1">
            Parents/Guardian Informations
          </h3>
          <p className="text-sm text-[#667085]">Basic information about your child.</p>
        </div>
        <Button
          type="button"
          onClick={handleAddParent}
          className="text-right flex items-center gap-2 !bg-transparent"
        >
          <div className="border-2 border-primary-text rounded">
            <PlusIcon className="w-3 h-3 text-primary-text" />
          </div>
          <p className="text-sm !text-primary-text">Add new parent/guardian</p>
        </Button>
      </div>

      {parents.map((parent, index) => (
        <div key={parent.id} className="border border-[#E5E7EB] rounded-xl p-6 mb-8 relative">
          {parents.length > 1 && (
            <div className="w-full flex justify-between">
              <p className="text-primary-gray font-bold">Parent {index + 1}</p>
              <IconButton onClick={() => handleDeleteParent(parent.id)}>
                <Trash />
              </IconButton>
            </div>
          )}

          <Grid container spacing={3}>
            {/* Upload Section */}
            <Grid item xs={12}>
              <div className="mb-4 border-b border-primary-border pb-4 flex gap-4">
                <input
                  type="file"
                  id={`upload-${parent.id}`}
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e, parent.id)}
                />
                <label htmlFor={`upload-${parent.id}`} className="cursor-pointer">
                  <div className="w-20 h-20 rounded-xl border-2 border-[#E5E7EB] flex items-center justify-center bg-[#F9FAFB] hover:bg-[#F3F4F6] transition-colors">
                    {parent.selectedImage ? (
                      <img
                        src={parent.selectedImage}
                        alt="Profile"
                        className="w-full h-full rounded-xl object-cover"
                      />
                    ) : (
                      <User className="w-8 h-8 text-[#98A2B3]" />
                    )}
                  </div>
                </label>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={`upload-${parent.id}`}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-[#D0D5DD] rounded-lg text-sm font-medium text-[#344054] bg-white hover:bg-[#F9FAFB] cursor-pointer transition-colors"
                  >
                    Upload
                  </label>
                  <p className="text-xs text-[#667085]">Max 10 MB files are allowed</p>
                </div>
              </div>
            </Grid>

            <Grid item xs={12} sm={2}>
              <TextField
                select
                labelOnTop
                label="Title"
                placeholder="Select title"
                value={parent.title || ""}
                onChange={(e) => handleChange(parent.id, "title", e.target.value)}
              >
                {["Miss", "Mrs", "Mr"].map((title) => (
                  <MenuItem key={title} value={title}>
                    {title}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} sm={5}>
              <TextField
                labelOnTop
                label="First name"
                placeholder="Enter first name"
                value={parent.firstName || ""}
                onChange={(e) => handleChange(parent.id, "firstName", e.target.value)}
              />
            </Grid>

            <Grid item xs={12} sm={5}>
              <TextField
                labelOnTop
                label="Last name"
                placeholder="Enter last name"
                value={parent.lastName || ""}
                onChange={(e) => handleChange(parent.id, "lastName", e.target.value)}
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <TextField
                select
                labelOnTop
                label="Relationship"
                placeholder="Select relationship"
                value={parent.relationship || ""}
                onChange={(e) => handleChange(parent.id, "relationship", e.target.value)}
              >
                {guardian.map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} sm={4}>
              <TextField
                labelOnTop
                label="Phone Number"
                placeholder="Enter phone number"
                value={parent.phone || ""}
                onChange={(e) => handleChange(parent.id, "phone", e.target.value)}
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <TextField
                labelOnTop
                label="Email Address"
                placeholder="Enter email address"
                value={parent.email || ""}
                onChange={(e) => handleChange(parent.id, "email", e.target.value)}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                labelOnTop
                label="Address"
                placeholder="Enter full address"
                value={parent.address || ""}
                onChange={(e) => handleChange(parent.id, "address", e.target.value)}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                labelOnTop
                multiline
                rows={3}
                label="Notes"
                placeholder="Enter brief description..."
                value={parent.notes || ""}
                onChange={(e) => handleChange(parent.id, "notes", e.target.value)}
              />
            </Grid>
          </Grid>
        </div>
      ))}
    </form>
  );
};
