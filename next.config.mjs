/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media-v2.lunatalk.co.kr',
      },
      {
        protocol: 'https',
        hostname: 'dev-api.lunatalk.co.kr',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: 'admin.lunatalk.co.kr',
      },
    ],

    // 상품 사진은 올리고 나면 바뀌지 않는다. 기본값 4시간이라 같은 그림을 하루 몇 번씩
    // 다시 만들고 있었다. 오래 들고 있으면 그만큼 변환이 줄어든다.
    minimumCacheTTL: 2678400, // 31일

    // 썸네일은 화면에서 400px 남짓인데 3840px 짜리까지 만들고 있었다.
    // 실제로 쓰는 구간만 남긴다.
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [256, 384],

    // 품질을 하나로 고정한다. 값이 여러 개면 같은 그림이 값마다 따로 만들어진다.
    qualities: [75],
  },
};

export default nextConfig;
