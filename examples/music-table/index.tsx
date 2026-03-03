import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  Box,
  Button,
  ButtonGroup,
} from "@mui/material";
import { Provider } from "jotai";
import { MusicTable } from "./MusicTable";
import {
  generateMockIdList,
  generateMockFavoritesMap,
  favoritesMapAtom,
} from "./mockData";
import { useSetAtom } from "jotai";

const App = () => {
  const [dataSize, setDataSize] = useState(20);
  const setFavoritesMap = useSetAtom(favoritesMapAtom);

  const handleDataSizeChange = (size: number) => {
    setDataSize(size);
    const idList = generateMockIdList(size);
    const favoritesMap = generateMockFavoritesMap(idList);
    setFavoritesMap(favoritesMap);
  };

  // Generate initial data
  const idList = generateMockIdList(dataSize);

  // Initialize favorites map
  React.useEffect(() => {
    const favoritesMap = generateMockFavoritesMap(idList);
    setFavoritesMap(favoritesMap);
  }, [dataSize, setFavoritesMap, idList]);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 3, display: "flex", justifyContent: "center", gap: 2 }}>
        <ButtonGroup variant="outlined">
          <Button
            onClick={() => handleDataSizeChange(20)}
            variant={dataSize === 20 ? "contained" : "outlined"}
          >
            20首歌
          </Button>
          <Button
            onClick={() => handleDataSizeChange(50)}
            variant={dataSize === 50 ? "contained" : "outlined"}
          >
            50首歌
          </Button>
          <Button
            onClick={() => handleDataSizeChange(100)}
            variant={dataSize === 100 ? "contained" : "outlined"}
          >
            100首歌
          </Button>
          <Button
            onClick={() => handleDataSizeChange(200)}
            variant={dataSize === 200 ? "contained" : "outlined"}
          >
            200首歌
          </Button>
        </ButtonGroup>
      </Box>
      <MusicTable data={idList} />
    </Container>
  );
};

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <CssBaseline />
    <Provider>
      <App />
    </Provider>
  </React.StrictMode>,
);
