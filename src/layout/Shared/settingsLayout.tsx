"use client";

import { SETTINGS_ROUTES_OPTIONS } from "@/constants";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { Box, Tab, Tabs, Typography } from "@mui/material";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { FC, ReactNode, useState } from "react";

interface SettingsLayoutProps {
  children: ReactNode;
}

interface TabPanelProps {
  children?: React.ReactNode;
  value: DashboardRoutes | string;
}

interface LinkTabProps {
  label?: string;
  href: string;
  selected?: boolean;
}

const SettingsLayout: FC<SettingsLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();

  const [value, setValue] = useState<DashboardRoutes>(DashboardRoutes.profileSettings);

  function CustomTabPanel(props: TabPanelProps) {
    const { children, value, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== pathname}
        id={`simple-tabpanel-${pathname}`}
        aria-labelledby={`simple-tab-${pathname}`}
        {...other}
      >
        {value === pathname && <Box sx={{ p: 3 }}>{children}</Box>}
      </div>
    );
  }

  function samePageLinkNavigation(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 || // ignore everything but left-click
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    ) {
      return false;
    }
    return true;
  }

  function LinkTab(props: LinkTabProps) {
    const { href, label } = props;
    return (
      <Link
        href={href}
        className={`text-sm! p-3 ${href === pathname ? "text-[#008080]! font-medium  border-b border-solid border-[#008080]" : "text-[#475467]! font-normal"}`}
      >
        {label}
      </Link>
    );
  }

  const handleChange = (event: React.SyntheticEvent, newValue: DashboardRoutes) => {
    // event.type can be equal to focus with selectionFollowsFocus.
    if (
      event.type !== "click" ||
      (event.type === "click" &&
        samePageLinkNavigation(event as React.MouseEvent<HTMLAnchorElement, MouseEvent>))
    ) {
      router.push(newValue);
      setValue(newValue);
    }
  };

  return (
    <Box className="p-6 flex flex-col gap-2">
      <Typography className="!text-2xl !font-semibold">Settings</Typography>
      <Box sx={{ width: "100%" }}>
        <Box>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="settings nav tabs"
            role="navigation"
            // className="border-b border-solid border-[#E4E7EC] pb-0! w-full h-full"
            sx={{
              "& .MuiTabs-indicator": {
                display: "none",
              },
              "& .MuiTabs-list": {
                borderBottom: "1px solid #E4E7EC",
              },
            }}
          >
            {SETTINGS_ROUTES_OPTIONS.map(({ label, href }) => (
              <LinkTab label={label} href={href} key={href} />
            ))}
          </Tabs>
        </Box>
        <Box className="pt-3">{children}</Box>
      </Box>
    </Box>
  );
};

export default SettingsLayout;
