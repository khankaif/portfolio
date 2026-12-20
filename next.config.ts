import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
    // WebGPU shaders import as typed modules (vgpu).
    turbopack: { rules: { "*.wgsl": { loaders: ["@vgpu/wgsl/loader-webpack"], as: "*.js" } } },
    devIndicators: false,
    async redirects() {
        return [
            // Retired case studies. Keep in step with SLUGS in lib/projects.ts:
            // a slug listed here will 307 even though its page is generated.
            ...["jewelry-qc-platform", "cad-portal"].map((slug) => ({
                source: `/works/${slug}`,
                destination: "/works",
                permanent: false,
            })),
            {
                source: "/projects/:slug*",
                destination: "/works/:slug*",
                permanent: true,
            },
            {
                source: "/projects",
                destination: "/works",
                permanent: true,
            },
            {
                source: "/work",
                destination: "/works",
                permanent: true,
            },
        ];
    },
};

// Plugins by name so Turbopack can serialise them. remark-gfm = tables.
export default createMDX({ options: { remarkPlugins: [["remark-gfm"]] } })(nextConfig);
