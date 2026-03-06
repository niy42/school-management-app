"use client";

import React, { useState } from "react";
import { Modal, Box } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import SearchIcon from "@mui/icons-material/Search";
import { ReusableInput } from "../../modules/shared/component/CustomInputField";
import useSearchMenu from "./hook/useSearchMenu";
import { TextField } from "../../modules/shared/component/TextField";

interface SearchMenuProps {
  open?: boolean;
  onClose?: () => void;
}

const SearchMenu: React.FC<SearchMenuProps> = ({ open, onClose }) => {
  const [searchText, setSearchText] = useState("");
  const { searchMenuItems } = useSearchMenu();
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  };
  return (
    // <Modal
    //   open={open}
    //   onClose={onClose}
    //   disableAutoFocus
    //   disableEnforceFocus
    //   aria-labelledby="search-menu"
    //   sx={{
    //     display: 'flex',
    //     alignItems: 'flex-start',
    //     justifyContent: 'flex-start',
    //     paddingLeft: 35,
    //     paddingTop: 2,
    //   }}
    // >
    <Box
      className=" !bg-transparent rounded-xl font-sans !max-w-lg !w-[480px]"
      // sx={{
      //   mt: 6,
      //   outline: 'none !important',
      //   border: '1px solid #e5e7eb !important',
      // }}
    >
      <div className="flex justify-between items-center p-3">
        <h2 className="text-lg !font-medium text-gray-800">Search menu</h2>
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            // onClose();
          }}
          className="text-gray-600 hover:text-gray-800 transition-colors cursor-pointer !-space-x-2"
          type="button"
        >
          <CloseIcon fontSize="inherit" />
        </button>
      </div>

      <div className="px-3 space-y-3 !text-text-tertiary/70">
        <ReusableInput
          variant="search"
          value={searchText}
          onChange={handleSearchChange}
          startAdornment={<SearchIcon fontSize="medium" />}
          inputClassName="flex !text-text-tertiary placeholder:!text-text-tertiary/70"
          showDefaultAdornment={false}
          sx={{
            borderRadius: "12px",
            cursor: "text",
            "::placeholder": "#001F1F",
          }}
          placeholder="Search parents, staff or children"
          className="placeholder:!text-text-tertiary/70 !text-text-tertiary/70 "
        />
      </div>

      <div className="p-3 !text-sm space-y-2">
        <div className="text-table-text font-medium ">Quick Actions</div>
        <div className="grid grid-cols-2 gap-3">
          {searchMenuItems?.map((action, idx) => (
            <button
              key={idx}
              className="flex justify-between items-center px-2.5 py-3  !text-sm cursor-pointer border border-gray-200 rounded-lg text-text-tertiary/70 hover:bg-gray-50 transition-colors"
            >
              <span>{action}</span>
              <ChevronRightIcon className="text-gray-400" fontSize="small" />
            </button>
          ))}
        </div>
      </div>
    </Box>
    // </Modal>
  );
};

export default SearchMenu;
