import React, { useState, useEffect } from "react";
import {
  Box,
  IconButton,
  Checkbox,
  Typography,
  Tooltip,
  Card,
  CardContent,
  Chip,
  Stack,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import EmptyText from "./EmptyText";
import {
  selectedMusicAtom,
  favoritesMapAtom,
  type MusicMeta,
  mockSearchMeta,
  formatDuration,
} from "./mockData";
import { useAtomValue, useAtom } from "jotai";

interface Props {
  data: string[];
}

export const MusicTable: React.FC<Props> = ({ data }) => {
  const favoritesMap = useAtomValue(favoritesMapAtom);
  const [selected, setSelected] = useAtom(selectedMusicAtom);
  const [page, setPage] = useState(0);
  const rowsPerPage = 20;
  const [paginatedList, setPaginatedList] = useState<MusicMeta[]>([]);
  const [loading, setLoading] = useState(false);

  // 查询当前页的 metadata
  useEffect(() => {
    const fetchPageData = async () => {
      if (data.length === 0) {
        setPaginatedList([]);
        return;
      }

      setLoading(true);
      try {
        const startIndex = page * rowsPerPage;
        const endIndex = Math.min(startIndex + rowsPerPage, data.length);
        const currentPageIdList = data.slice(startIndex, endIndex);

        const metadata = await mockSearchMeta(currentPageIdList);
        setPaginatedList(metadata);
      } catch (error) {
        console.error("Failed to fetch metadata:", error);
        setPaginatedList([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPageData();
  }, [page, data, rowsPerPage]);

  useEffect(() => {
    setPage(0);
  }, [data]);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePlay = (id: string, songName: string) => {
    alert(`播放: ${songName}`);
  };

  const handleToggleFavorite = (id: string, songName: string) => {
    alert(`切换收藏: ${songName}`);
  };

  const isSelected = (id: string) => selected.indexOf(id) !== -1;

  const handleSelect = (id: string) => {
    const selectedIndex = selected.indexOf(id);
    let newSelected: string[] = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1),
      );
    }
    setSelected(newSelected);
  };

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const newSelecteds = paginatedList.map((n) => n.id);
      setSelected([...new Set([...selected, ...newSelecteds])]);
      return;
    }
    // 取消选择当前页的所有项
    const currentPageIds = paginatedList.map((n) => n.id);
    setSelected(selected.filter((id) => !currentPageIds.includes(id)));
  };

  return data.length ? (
    <Box>
      <Typography
        variant="h6"
        sx={{
          mb: 3,
          fontWeight: 700,
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        歌曲列表
      </Typography>

      {/* 表头 */}
      <Card
        sx={{
          borderRadius: 2,
          border: "1px solid rgba(145, 158, 171, 0.2)",
          mb: 2,
          backgroundColor: "rgba(102, 126, 234, 0.05)",
        }}
      >
        <CardContent sx={{ py: 1.5, px: 3 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 3,
            }}
          >
            <Checkbox
              color="primary"
              indeterminate={
                paginatedList.some((item) => selected.includes(item.id)) &&
                !paginatedList.every((item) => selected.includes(item.id))
              }
              checked={
                paginatedList.length > 0 &&
                paginatedList.every((item) => selected.includes(item.id))
              }
              onChange={handleSelectAll}
            />

            <Box sx={{ flex: "1 1 30%", minWidth: 0 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                歌曲名
              </Typography>
            </Box>

            <Box sx={{ flex: "0 0 auto", width: 180 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                歌手
              </Typography>
            </Box>

            <Box sx={{ flex: "0 0 auto", width: 200 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                专辑
              </Typography>
            </Box>

            <Box sx={{ flex: "0 0 auto", width: 80 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                时长
              </Typography>
            </Box>

            <Box sx={{ flex: "0 0 auto", width: 100 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                操作
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* 数据列表 */}
      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            py: 8,
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <Stack spacing={2}>
          {paginatedList.map((item) => {
            const isItemSelected = isSelected(item.id);
            const isFavorite = favoritesMap[item.id];
            return (
              <Card
                key={item.id}
                sx={{
                  borderRadius: 2,
                  border: isItemSelected
                    ? "2px solid"
                    : "1px solid rgba(145, 158, 171, 0.12)",
                  borderColor: isItemSelected ? "primary.main" : "transparent",
                  transition: "all 0.2s ease",
                  boxShadow: isItemSelected
                    ? "0 4px 16px rgba(102, 126, 234, 0.2)"
                    : "0 1px 4px rgba(145, 158, 171, 0.08)",
                  "&:hover": {
                    boxShadow: "0 4px 16px rgba(102, 126, 234, 0.15)",
                    transform: "translateX(4px)",
                  },
                }}
              >
                <CardContent sx={{ py: 2, px: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 3,
                    }}
                  >
                    <Checkbox
                      color="primary"
                      checked={isItemSelected}
                      onChange={() => handleSelect(item.id)}
                    />

                    <Box sx={{ flex: "1 1 30%", minWidth: 0 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 600,
                          wordBreak: "break-word",
                          overflowWrap: "break-word",
                        }}
                      >
                        {item.songName}
                      </Typography>
                    </Box>

                    <Box sx={{ flex: "0 0 auto", width: 180 }}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ fontSize: "0.875rem" }}
                      >
                        {item.artist}
                      </Typography>
                    </Box>

                    <Box sx={{ flex: "0 0 auto", width: 200 }}>
                      <Chip
                        label={item.album}
                        size="small"
                        sx={{
                          height: 24,
                          fontWeight: 600,
                          background:
                            "linear-gradient(135deg, #667eea15 0%, #764ba215 100%)",
                          maxWidth: "100%",
                        }}
                      />
                    </Box>

                    <Box sx={{ flex: "0 0 auto", width: 80 }}>
                      <Chip
                        label={formatDuration(item.duration)}
                        size="small"
                        color="primary"
                        variant="outlined"
                        sx={{ height: 24, fontWeight: 600 }}
                      />
                    </Box>

                    <Box
                      sx={{
                        flex: "0 0 auto",
                        width: 100,
                        display: "flex",
                        gap: 1,
                      }}
                    >
                      <Tooltip title="播放" placement="top">
                        <IconButton
                          size="small"
                          onClick={() => handlePlay(item.id, item.songName)}
                          sx={{
                            border: "1px solid",
                            borderColor: "primary.main",
                            color: "primary.main",
                            "&:hover": {
                              backgroundColor: "primary.main",
                              color: "white",
                            },
                          }}
                        >
                          <PlayArrowIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip
                        title={isFavorite ? "取消收藏" : "收藏"}
                        placement="top"
                      >
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleToggleFavorite(item.id, item.songName)
                          }
                          sx={{
                            border: "1px solid",
                            borderColor: isFavorite
                              ? "error.main"
                              : "secondary.main",
                            color: isFavorite ? "error.main" : "secondary.main",
                            "&:hover": {
                              backgroundColor: isFavorite
                                ? "error.main"
                                : "secondary.main",
                              color: "white",
                            },
                          }}
                        >
                          {isFavorite ? (
                            <FavoriteIcon fontSize="small" />
                          ) : (
                            <FavoriteBorderIcon fontSize="small" />
                          )}
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}

      {/* 分页控件 */}
      <Card
        sx={{
          mt: 3,
          borderRadius: 2,
          border: "1px solid rgba(145, 158, 171, 0.2)",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <TablePagination
          component="div"
          count={data.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[50]}
          labelRowsPerPage="每页显示："
          labelDisplayedRows={({ from, to, count }) =>
            `${from}-${to} / 共 ${count} 首`
          }
          sx={{
            "& .MuiTablePagination-toolbar": {
              paddingLeft: 2,
            },
            "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
              {
                fontWeight: 500,
              },
          }}
        />
      </Card>
    </Box>
  ) : (
    <EmptyText text="暂无歌曲" />
  );
};
