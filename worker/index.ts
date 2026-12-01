/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { materialMemo } from "./material-memo";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/material-memos/seventh-grade") {
      try { return await materialMemo(request, env.DB); }
      catch { return Response.json({ error: "Memo storage unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } }); }
    }

    const seventhGradeResources: Record<string, string> = {
      "/seventh-grade": "Seventh Grade Reading",
      "/seventh-grade.html": "Seventh Grade Reading",
      "/seventh-grade-exercises": "Seventh Grade Exercises",
      "/seventh-grade-exercises.html": "Seventh Grade Exercises",
      "/seventh-grade-vocabulary": "Seventh Grade Vocabulary",
      "/seventh-grade-vocabulary.html": "Seventh Grade Vocabulary",
    };
    const resource = seventhGradeResources[url.pathname];
    if (resource && (request.method === "GET" || request.method === "HEAD")) {
      url.pathname = "/";
      url.searchParams.set("resource", resource);
      return Response.redirect(url.toString(), 307);
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
