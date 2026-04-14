import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  // 调整采样率以减少事件量
  tracesSampleRate: 0.1,
  // 仅在生产环境启用
  enabled: process.env.NODE_ENV === "production",
});
