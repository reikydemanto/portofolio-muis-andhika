import { defineQuery } from "next-sanity";

const VIDEO_FIELDS = `
  _id,
  judulVideo,
  urlYouTube,
  kategori,
  thumbnail{
    asset->{_id, url}
  },
  deskripsi,
  tanggalPublikasi,
  featured
`;

export const VIDEO_HOMEPAGE_QUERY = defineQuery(/* groq */ `{
  "featuredVideo": *[
    _type == "videoYouTube" && featured == true
  ]|order(tanggalPublikasi desc, _createdAt desc)[0]{
    ${VIDEO_FIELDS}
  },
  "latestVideos": *[
    _type == "videoYouTube"
  ]|order(tanggalPublikasi desc, _createdAt desc)[0...3]{
    ${VIDEO_FIELDS}
  },
  "total": count(*[_type == "videoYouTube"])
}`);

export const ALL_VIDEOS_QUERY = defineQuery(/* groq */ `*[
  _type == "videoYouTube"
]|order(tanggalPublikasi desc, _createdAt desc){
  ${VIDEO_FIELDS}
}`);

export type VideoYouTube = {
  _id: string;
  judulVideo: string | null;
  urlYouTube: string | null;
  kategori: string | null;
  thumbnail: {
    asset: {
      _id: string | null;
      url: string | null;
    } | null;
  } | null;
  deskripsi: string | null;
  tanggalPublikasi: string | null;
  featured: boolean | null;
};

export type HomepageVideoData = {
  featuredVideo: VideoYouTube | null;
  latestVideos: VideoYouTube[];
  total: number;
};
