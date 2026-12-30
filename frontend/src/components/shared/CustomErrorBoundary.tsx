"use client";

import { catchError, type ErrorInfo } from "next/error";
import ErrorBox from "@/components/shared/ErrorBox";

function CustomErrorBoundary(props: { title: string }, { retry }: ErrorInfo) {
  return (
    <ErrorBox
      title={props.title}
      description="We couldn't load this. Please try again."
      onRetry={retry}
    />
  );
}

export default catchError(CustomErrorBoundary);
