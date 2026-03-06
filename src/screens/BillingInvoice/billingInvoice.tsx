import { InsightCard } from "@/components/InsightCard";
import { Box, IconButton } from "@mui/material";
import PlusIcon from "@/modules/shared/assets/svgs/plus-icon.svg";
import { TextField } from "@/modules/shared/component/TextField";
import { BillingInvoiceCard } from "@/components/BillingInvoiceCard";

export const BillingInvoice = () => {
  return (
    <Box className=" p-3 space-y-6 flex flex-col ">
      <div className="grid grid-cols-4 gap-4">
        <InsightCard name="Total Amount" value="$4000" />
        <InsightCard name="Paid Amount" value="$4000" />
        <InsightCard name="Pending Amount" value="$4000" />
        <InsightCard name="Overdue Invoices" value="$4000" />
      </div>

      <div className="bg-white rounded-2xl overflow-hidden px-4 py-4 flex-1 ">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="!text-lg !font-medium">Invoices</h2>

          <div className="flex items-center gap-4">
            <div className="relative w-64">
              <TextField isSearch placeholder="Search by ID, Name, or Subject" />
            </div>
            <IconButton className="!bg-[#FEB92B]">
              <PlusIcon />
            </IconButton>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {[1, 2, 3, 4].map((_, index) => (
            <BillingInvoiceCard
              key={index}
              className={index === 1 ? "bg-[#f2f4f4]" : "bg-white"}
              invoiceNumber="INV-1024"
              classRoom="Nursery A"
              childName="Mia Rodriguez"
              issuedDate="01/01/2025"
              amountDue="$1,250.00"
              dueDate="01/01/2025"
              date="January 2025"
              time="01:10"
            />
          ))}
        </div>
      </div>
    </Box>
  );
};
