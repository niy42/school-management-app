import { Button } from "@/modules/shared/component/Button";
import { NotificationManagement } from "@/components/NotificationManagement";
import { TextField } from "@/modules/shared/component/TextField";
import { Box, ButtonBase, Typography } from "@mui/material";
import CameraIcon from "@/modules/shared/assets/svgs/camera-icon.svg";

export function ProfilePage() {
  return (
    <Box className="flex gap-4 h-full">
      <Box>
        <Box className="bg-white w-[250px] px-4 py-3 rounded-md">
          <div>
            <Typography className="!text-base !font-medium">Profile Picture</Typography>
            <p className="text-sm font-light">Update your profile photo</p>
          </div>

          <Box className="flex items-center flex-col justify-center gap-4 mt-6">
            <Box className="h-[70px] w-[70px] rounded-full bg-[#e5e9e9] flex items-center justify-center">
              SJ
            </Box>

            <Button className="flex items-center !gap-2">
              <CameraIcon />
              <span>Change Photo</span>
            </Button>
          </Box>
        </Box>
      </Box>

      <Box className="bg-white flex-1 px-4 py-3 rounded-md overflow-y-auto">
        <div>
          <Typography className="!text-base !font-medium">Personal Information</Typography>
          <p className="text-sm font-light">Your basic personal details</p>
        </div>

        <Box className="mt-6 flex flex-col gap-4">
          <Box className="flex gap-4">
            <TextField label="First Name" labelOnTop />
            <TextField label="Last Name" labelOnTop />
          </Box>
          <Box className="flex gap-4">
            <TextField label="Email" labelOnTop />
            <TextField label="Phone Number" labelOnTop />
          </Box>
          <TextField label="Address" labelOnTop />
          <TextField label="Bio" labelOnTop />

          <div className="my-6">
            <Typography className="!text-base !font-medium">Work Information</Typography>
            <p className="text-sm font-light">Your role and department details</p>
          </div>
          <TextField label="Job Title" labelOnTop />

          <div className="my-6">
            <Typography className="!text-base !font-medium">Certification</Typography>
            <p className="text-sm font-light">Your professional certifications and training</p>
          </div>

          <Box className="flex gap-4">
            <TextField label="Name" labelOnTop />
            <TextField label="Relationship" labelOnTop />
          </Box>
          <TextField label="Phone" labelOnTop />
          <div className="my-6">
            <Typography className="!text-base !font-medium">Preferences</Typography>
            <p className="text-sm font-light">Customize your experience</p>
          </div>
          <NotificationManagement
            title="Email Notifications"
            description="Receive updates via email"
          />
          <NotificationManagement
            title="Push Notifications"
            description="Receive browser notifications"
          />
          <NotificationManagement
            title="Dark Mode"
            description="Use dark theme for better visibility"
          />
          <div className="my-6">
            <Typography className="!text-base !font-medium">Password & Security</Typography>
            <p className="text-sm font-light">Manage your account security</p>
          </div>
          <Box className="flex gap-4">
            <ButtonBase className="!flex-1 !h-10 !border !rounded-md !flex !items-center !justify-start !px-6">
              Change password
            </ButtonBase>
            <ButtonBase className="!flex-1 !h-10 !border !rounded-md !flex !items-center !justify-start !px-6">
              Enable Two-Factor Authentication
            </ButtonBase>
          </Box>
        </Box>
        <Box className="my-10 flex items-center justify-center">
          <ButtonBase className="!px-6 !py-1 !rounded-full !bg-[#F7F8FA]">Edit Profile</ButtonBase>
        </Box>
      </Box>
    </Box>
  );
}
