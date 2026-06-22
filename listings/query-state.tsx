"use client";

import type { ReactNode } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { LoadingState } from "@/components/shared/loading-state";

interface QueryStateProps {
  isLoading: boolean;
  isError: boolean;
  isEmpty?: boolean;
  errorMessage?: string;
  children: ReactNode;
}

export function QueryState({
  isLoading,
  isError,
  isEmpty = false,
  errorMessage,
  children,
}: QueryStateProps) {
  if (isLoading) {
    return <LoadingState />;
  }

  if (isError) {
    return <ErrorState message={errorMessage} />;
  }

  if (isEmpty) {
    return <EmptyState />;
  }

  return <>{children}</>;
}
