const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
        turbo: {
            root: path.resolve(__dirname),
        },
    },
};

module.exports = nextConfig;
