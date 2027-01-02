// apply page HLS player को CDN से लाता है; यहाँ सिर्फ़ उसका type है, ताकि check उसे पहचाने
declare const Hls: {
  new (config?: object): { loadSource(url: string): void; attachMedia(video: Element): void; [key: string]: unknown };
  isSupported(): boolean;
  [key: string]: unknown;
};
