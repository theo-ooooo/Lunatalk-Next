"use client";

import { ErrorBoundary, type FallbackProps } from "react-error-boundary";
import { Error } from "./Error";

interface QueryErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

// react-error-boundary 6.1부터 error가 unknown이라 status/message를 안전하게 꺼낸다
function readError(error: unknown): { status?: number; message: string } {
  if (error && typeof error === "object") {
    const e = error as { status?: unknown; message?: unknown };
    return {
      status: typeof e.status === "number" ? e.status : undefined,
      message: typeof e.message === "string" ? e.message : "",
    };
  }
  return { message: typeof error === "string" ? error : "" };
}

function isAuthError(error: unknown): boolean {
  const { status, message } = readError(error);
  return (status === 401 || status === 403) && message.includes("인증");
}

function ErrorFallback({ error }: FallbackProps) {
  // 401/403 에러인 경우 로그인 페이지로 리다이렉트
  if (typeof window !== "undefined" && isAuthError(error)) {
    return (
      <Error
        message="로그인이 필요합니다."
        actionLabel="로그인하기"
        actionHref="/login"
      />
    );
  }

  return (
    <Error
      message={readError(error).message || "정보를 불러오는 중 오류가 발생했습니다."}
      actionLabel="홈으로 돌아가기"
      actionHref="/"
    />
  );
}

export function QueryErrorBoundary({
  children,
  fallback,
}: QueryErrorBoundaryProps) {
  return (
    <ErrorBoundary
      FallbackComponent={fallback ? () => <>{fallback}</> : ErrorFallback}
      onError={(error) => {
        console.error("QueryErrorBoundary caught an error:", error);
        // 401/403 에러인 경우 로그인 페이지로 리다이렉트
        if (typeof window !== "undefined" && isAuthError(error)) {
          setTimeout(() => {
            window.location.href = "/login";
          }, 100);
        }
      }}
    >
      {children}
    </ErrorBoundary>
  );
}
