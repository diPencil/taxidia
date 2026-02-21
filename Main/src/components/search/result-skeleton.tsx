"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

interface ResultSkeletonProps {
  variant?: "hotel";
}

export function ResultSkeleton({ variant = "hotel" }: ResultSkeletonProps) {
  if (variant !== "hotel") {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0.6 }}
      animate={{ opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 1.4, repeat: Infinity }}
    >
      <Card className="overflow-hidden p-1">
        <div className="flex flex-col md:flex-row">
          <div className="relative h-44 w-full md:h-48 md:w-2/5">
            <Skeleton className="h-full w-full rounded-none" />
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
              <Skeleton className="h-2 w-2 rounded-full" />
              <Skeleton className="h-2 w-2 rounded-full" />
              <Skeleton className="h-2 w-2 rounded-full" />
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-4 p-4">
            <div className="space-y-2">
              <Skeleton className="h-5 w-3/4" />
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-4 w-32" />
              </div>
              <Skeleton className="h-9 w-28 rounded-md" />
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
