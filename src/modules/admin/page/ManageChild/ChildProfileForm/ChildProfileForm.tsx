import { Box, Typography } from "@mui/material";
import { TextField } from "../../../../shared/component/TextField";

export const ChildProfileForm = () => {
  return (
    <Box className="p-4 bg-white">
      <Box className="w-[150px] h-[150px] bg-[#f2f4f4] rounded-md"></Box>

      <Box className="flex flex-col gap-5 mt-5">
        <Box className="flex gap-4">
          <TextField label="First Name" labelOnTop variant="filled" />
          <TextField label="Last Name" labelOnTop variant="filled" />
        </Box>
        <Box className="flex gap-4">
          <TextField label="Middle Name" labelOnTop variant="filled" />
          <TextField label="Date of Birth" labelOnTop variant="filled" />
        </Box>
        <TextField label="Date of Enrollment" labelOnTop variant="filled" />
        <TextField label="Address" placeholder="Enter full address" labelOnTop variant="filled" />
        <Box className="flex gap-4">
          <TextField label="Student ID" labelOnTop variant="filled" />
          <TextField label="Classroom Assignment" labelOnTop variant="filled" />
        </Box>

        <Box>
          <Typography>Schedule</Typography>
          <Box className="p-5 bg-[#f2f4f4] rounded-md mt-1"></Box>
        </Box>

        <div>
          <Typography className="!text-base !font-medium">Medical Information</Typography>
          <p className="text-sm font-light">Your role and department details</p>
        </div>

        <Box className="flex gap-4">
          <TextField label="Allergies" labelOnTop variant="filled" />
          <TextField label="Medication" labelOnTop variant="filled" />
        </Box>
        <Box className="flex gap-4">
          <TextField label="Food Preferences" labelOnTop variant="filled" />
          <TextField label="Diet Restrictions" labelOnTop variant="filled" />
        </Box>
        <TextField label="Other Preferences/Notes" labelOnTop variant="filled" />

        <div>
          <Typography className="!text-base !font-medium">Emergency Contact</Typography>
        </div>
        <Box className="flex gap-4">
          <TextField label="Full Name" labelOnTop variant="filled" />
          <TextField label="Relationship" labelOnTop variant="filled" />
        </Box>
        <Box className="flex gap-4">
          <TextField label="Phone Number" labelOnTop variant="filled" />
          <TextField label="Email" labelOnTop variant="filled" />
        </Box>
        <TextField label="Address" labelOnTop variant="filled" />

        <div>
          <Typography className="!text-base !font-medium">Doctor Information</Typography>
        </div>
        <Box className="flex gap-4">
          <TextField label="Doctor Name" labelOnTop variant="filled" />
          <TextField label="Hospital/Clinic" labelOnTop variant="filled" />
        </Box>
        <Box className="flex gap-4">
          <TextField label="Phone Number" labelOnTop variant="filled" />
          <TextField label="Email" labelOnTop variant="filled" />
        </Box>
      </Box>
    </Box>
  );
};
