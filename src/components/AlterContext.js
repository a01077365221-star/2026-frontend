import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AlterContext = createContext({
  goodsCount: 0,
  setGoodsCount: () => {},
  fruitsCount: 0,
  setFruitsCount: () => {},
  bookStoreCount: 0,
  setBookStoreCount: () => {},
});

const getListLength = (payload) => {
  if (Array.isArray(payload)) return payload.length;
  if (Array.isArray(payload?.data)) return payload.data.length;
  return 0;
};

export function AlterProvider({ children }) {
  const [goodsCount, setGoodsCount] = useState(0);
  const [fruitsCount, setFruitsCount] = useState(0);
  const [bookStoreCount, setBookStoreCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    axios
      .get('https://web-frontend2026-my849prl77b6981b.sel3.cloudtype.app/goods', { signal: controller.signal })
      .then((res) => setGoodsCount(getListLength(res.data)))
      .catch((err) => {
        if (axios.isCancel(err)) return;
        console.error('상품 개수 조회 실패:', err);
        setGoodsCount(0);
      });

    axios
      .get('https://web-frontend2026-my849prl77b6981b.sel3.cloudtype.app/fruits', { signal: controller.signal })
      .then((res) => setFruitsCount(getListLength(res.data)))
      .catch((err) => {
        if (axios.isCancel(err)) return;
        console.error('과일 개수 조회 실패:', err);
        setFruitsCount(0);
      });

    axios
      .get('https://web-frontend2026-my849prl77b6981b.sel3.cloudtype.app/bookstore', { signal: controller.signal })
      .then((res) => setBookStoreCount(getListLength(res.data)))
      .catch((err) => {
        if (axios.isCancel(err)) return;
        console.error('서점 개수 조회 실패:', err);
        setBookStoreCount(0);
      });

    return () => controller.abort();
  }, []);

  return (
    <AlterContext.Provider
      value={{
        goodsCount,
        setGoodsCount,
        fruitsCount,
        setFruitsCount,
        bookStoreCount,
        setBookStoreCount,
      }}
    >
      {children}
    </AlterContext.Provider>
  );
}

export default AlterContext;