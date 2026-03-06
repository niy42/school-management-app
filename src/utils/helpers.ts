export const capitalizeFirstLetter = (str: string = "") => {
  if (typeof str !== "string") return str;

  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word?.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const getHeaders = (type: "teacher" | "child" | "childInfo" | "detail") => {
  if (type === "teacher")
    return ["Name", "Time In", "Time Out", "Hours Worked", "Reason/Note", "Status", "Action"];

  if (type === "child") return ["Name", "Time In", "Time Out", "Reason/Note", "Status", "Action"];
  if (type === "childInfo")
    return ["Date", "Time In", "Time Out", "Reason/Note", "Status", "Action"];

  return ["Date", "Time In", "Time Out", "Hours Worked", "Reason/Note", "Status", "Action"];
};
