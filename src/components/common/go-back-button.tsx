"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GoBackButton() {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <Button type="button" variant="secondary" size="lg" onClick={handleBack}>
      <ArrowLeft className="h-4 w-4" />
      Go back
    </Button>
  );
}
