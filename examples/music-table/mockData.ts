import { atom } from "jotai";

export interface MusicMeta {
  id: string;
  songName: string;
  artist: string;
  album: string;
  duration: number; // 秒数
}

// Jotai atoms for state management
export const selectedMusicAtom = atom<string[]>([]);
export const favoritesMapAtom = atom<Record<string, boolean>>({});

// 模拟的音乐数据
const mockSongs = [
  { songName: "青花瓷", artist: "周杰伦", album: "我很忙", duration: 237 },
  { songName: "七里香", artist: "周杰伦", album: "七里香", duration: 300 },
  { songName: "稻香", artist: "周杰伦", album: "魔杰座", duration: 223 },
  { songName: "晴天", artist: "周杰伦", album: "叶惠美", duration: 269 },
  { songName: "花台", artist: "周杰伦", album: "依然范特西", duration: 258 },
  { songName: "夜曲", artist: "周杰伦", album: "十一月的萧邦", duration: 218 },
  {
    songName: "匆匆那年",
    artist: "王菲",
    album: "匆匆那年电影原声",
    duration: 249,
  },
  { songName: "红豆", artist: "王菲", album: "唱游", duration: 282 },
  { songName: "传奇", artist: "王菲", album: "寓言", duration: 234 },
  { songName: "因为爱情", artist: "陈奕迅/王菲", album: "将爱", duration: 262 },
  { songName: "十年", artist: "陈奕迅", album: "黑·白·灰", duration: 289 },
  { songName: "浮夸", artist: "陈奕迅", album: "U87", duration: 258 },
  { songName: "好久不见", artist: "陈奕迅", album: "认了吧", duration: 233 },
  { songName: "淘汰", artist: "陈奕迅", album: "认了吧", duration: 274 },
  { songName: "爱情转移", artist: "陈奕迅", album: "认了吧", duration: 288 },
  { songName: "演员", artist: "薛之谦", album: "绅士", duration: 267 },
  {
    songName: "认真的雪",
    artist: "薛之谦",
    album: "深深爱过你",
    duration: 283,
  },
  { songName: "丑八怪", artist: "薛之谦", album: "意外", duration: 256 },
  {
    songName: "年轮",
    artist: "张碧晨",
    album: "花千骨影视原声带",
    duration: 318,
  },
  {
    songName: "凉凉",
    artist: "张碧晨/杨宗纬",
    album: "三生三世十里桃花影视原声",
    duration: 340,
  },
  { songName: "光年之外", artist: "邓紫棋", album: "新的心跳", duration: 301 },
  { songName: "泡沫", artist: "邓紫棋", album: "Xposed", duration: 247 },
  { songName: "喜欢你", artist: "邓紫棋", album: "喜欢你", duration: 235 },
  { songName: "再见", artist: "邓紫棋", album: "18", duration: 284 },
  { songName: "画心", artist: "张靓颖", album: "画心", duration: 259 },
  {
    songName: "我的歌声里",
    artist: "曲婉婷",
    album: "Everything In The World",
    duration: 292,
  },
  { songName: "如果有来生", artist: "谭维维", album: "耳界", duration: 240 },
  {
    songName: "突然好想你",
    artist: "五月天",
    album: "后青春期的诗",
    duration: 313,
  },
  {
    songName: "倔强",
    artist: "五月天",
    album: "神的孩子都在跳舞",
    duration: 253,
  },
  { songName: "干杯", artist: "五月天", album: "时光机", duration: 238 },
  { songName: "成都", artist: "赵雷", album: "无法长大", duration: 327 },
  { songName: "南方姑娘", artist: "赵雷", album: "赵小雷", duration: 316 },
  { songName: "理想", artist: "赵雷", album: "赵小雷", duration: 292 },
  {
    songName: "刚好遇见你",
    artist: "李玉刚",
    album: "刚好遇见你",
    duration: 279,
  },
  {
    songName: "告白气球",
    artist: "周杰伦",
    album: "周杰伦的床边故事",
    duration: 209,
  },
  { songName: "等你下课", artist: "周杰伦", album: "等你下课", duration: 269 },
  { songName: "说好不哭", artist: "周杰伦", album: "说好不哭", duration: 236 },
  { songName: "Mojito", artist: "周杰伦", album: "Mojito", duration: 188 },
  {
    songName: "最伟大的作品",
    artist: "周杰伦",
    album: "最伟大的作品",
    duration: 237,
  },
  { songName: "可不可以", artist: "张紫豪", album: "可不可以", duration: 276 },
  { songName: "后来", artist: "刘若英", album: "我等你", duration: 270 },
  {
    songName: "为你我受冷风吹",
    artist: "林忆莲",
    album: "Love, Sandy",
    duration: 268,
  },
  { songName: "勇气", artist: "梁静茹", album: "勇气", duration: 267 },
  { songName: "宁夏", artist: "梁静茹", album: "燕尾蝶", duration: 272 },
  { songName: "小情歌", artist: "苏打绿", album: "小宇宙", duration: 265 },
  {
    songName: "无与伦比的美丽",
    artist: "苏打绿",
    album: "无与伦比的美丽",
    duration: 289,
  },
  {
    songName: "漂洋过海来看你",
    artist: "刘明湘",
    album: "漂洋过海来看你",
    duration: 284,
  },
  {
    songName: "起风了",
    artist: "买辣椒也用券",
    album: "起风了",
    duration: 326,
  },
  { songName: "海阔天空", artist: "Beyond", album: "乐与怒", duration: 325 },
  { songName: "真的爱你", artist: "Beyond", album: "Beyond IV", duration: 258 },
];

// Mock data generator
const generateMockMusicMeta = (index: number): MusicMeta => {
  const song = mockSongs[index % mockSongs.length];
  const id = `music_${index.toString().padStart(4, "0")}`;

  return {
    id,
    ...song,
  };
};

// Mock searchMeta function
export const mockSearchMeta = async (
  idList: string[],
): Promise<MusicMeta[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Generate mock data based on idList
  return idList.map((id, index) => {
    const musicIndex = parseInt(id.replace("music_", "")) || index;
    return generateMockMusicMeta(musicIndex);
  });
};

// Generate a list of mock IDs
export const generateMockIdList = (count: number): string[] => {
  return Array.from(
    { length: count },
    (_, i) => `music_${i.toString().padStart(4, "0")}`,
  );
};

// Mock favorites map (some songs are favorited)
export const generateMockFavoritesMap = (
  idList: string[],
): Record<string, boolean> => {
  const map: Record<string, boolean> = {};
  idList.forEach((id, index) => {
    // Every 4th item is favorited
    map[id] = index % 4 === 0;
  });
  return map;
};

// Format duration from seconds to mm:ss
export const formatDuration = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes}:${secs.toString().padStart(2, "0")}`;
};
