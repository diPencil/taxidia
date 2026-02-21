"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LegacyHotelRoute({
  params,
}: {
  params: { hotelId: string };
}) {
  const router = useRouter();

  useEffect(() => {
    if (params?.hotelId) {
      router.replace(`/hotel/${params.hotelId}`);
    } else {
      router.replace("/search");
    }
  }, [params?.hotelId, router]);

  return null;
}

