"use client";

import { Button } from "@/modules/shared/component/Button";
import { ButtonIcon } from "@/modules/shared/component/ButtonIcon";
import Image from "next/image";
import LeftIcon from "@/modules/shared/assets/images/chevronBack.png";
import ThrashIcon from "@/modules/shared/assets/svgs/trash.svg";
import PreviewIcon from "@/modules/shared/assets/svgs/click.svg";
import MainContent from "./MainContent";
import { useRouter } from "next/navigation";

const CreateTourPage = () => {
  const router = useRouter();

  const handleNavigateBack = () => {
    router.back();
  };
  const handlePreviewRoute = () => {
    router.push("/admin/admission/tours/create/preview");
  };
  return (
    <main className="min-h-screen p-5 mb-3 space-y-6">
      <div className="flex items-center justify-between gap-5 py-1">
        <div className="flex items-center gap-3">
          <ButtonIcon
            onClick={handleNavigateBack}
            className="rounded-full border! border-brandColor-active/20! !p- flex items-center justify-center"
          >
            <Image src={LeftIcon} alt="back icon" />
          </ButtonIcon>
          <h1 className="text-2xl font-semibold">Create Tour Event</h1>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-5">
            <button aria-label="Preview" onClick={handlePreviewRoute} className="cursor-pointer">
              <PreviewIcon />
            </button>
            <div>
              <ThrashIcon />
            </div>
          </div>
          <Button className="px-8! rounded-lg!">Save</Button>
        </div>
      </div>

      <section className="h-max bg-white rounded-xl border border-[#008080]/20 ">
        <MainContent />
      </section>
    </main>
  );
};

export default CreateTourPage;
