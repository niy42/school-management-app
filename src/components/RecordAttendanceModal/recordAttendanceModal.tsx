import { Box, IconButton } from "@mui/material";
import { TextField } from "../../modules/shared/component/TextField";
import { Dropdown } from "../../modules/shared/component/Dropdown";
import { Close } from "@mui/icons-material";
import { Button } from "../../modules/shared/component/Button";

export const RecordAttendanceModalTeacher = ({ closeModal }: { closeModal?: () => void }) => {
  return (
    <Box
      className="min-w-[550px] bg-white rounded-xl shadow-lg p-6"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-center pt-3">
        <h3 className="!text-lg !font-semibold !p-0">Edit Attendance Record</h3>
        <IconButton onClick={closeModal}>
          <Close />
        </IconButton>
      </div>
      <hr className="mt-2 border-[#D0D5DD]" />

      {/* Body */}
      <Box className="flex flex-col gap-4 mt-5">
        {/* Date */}
        <TextField
          fullWidth
          label="Date"
          name="date"
          labelOnTop
          type="date"
          InputLabelProps={{ shrink: true }}
        />

        {/* Status */}
        <Dropdown
          options={[]}
          isForm
          textFieldProps={{
            label: "Status",
            labelOnTop: true,
          }}
        />

        {/* Time In & Time Out */}
        <div className="grid grid-cols-2 gap-3">
          <TextField
            fullWidth
            label="Time In"
            labelOnTop
            name="timeIn"
            type="time"
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            fullWidth
            label="Time Out"
            name="timeOut"
            type="time"
            labelOnTop
            InputLabelProps={{ shrink: true }}
          />
        </div>

        {/* Hours Worked */}
        <TextField
          fullWidth
          label="Hours Worked"
          name="hoursWorked"
          placeholder="Enter hours worked"
          labelOnTop
        />

        {/* Reason/Note */}
        <TextField
          fullWidth
          label="Reason/Note"
          name="reason"
          multiline
          minRows={3}
          labelOnTop
          placeholder="Add notes or reason..."
        />
      </Box>

      <hr className="mt-6 border-[#D0D5DD]" />
      <Box className="flex justify-end gap-2 pb-4 mt-3">
        <Button
          variant="outlined"
          className="!rounded-md !capitalize !bg-transparent !text-[#008080]"
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          className="!bg-teal-700 !text-white !rounded-md !capitalize hover:!bg-teal-800"
        >
          Save
        </Button>
      </Box>
    </Box>
  );
};
