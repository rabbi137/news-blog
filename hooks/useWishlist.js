"use client";

import { useCallback, useEffect, useState } from "react";
import { loadStorage, saveStorage } from "../lib/storage";

const STORAGE_KEY = "news-wishlist";

export default function useWishlist() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    setWishlist(loadStorage(STORAGE_KEY, []));
  }, []);

  const toggleWishlist = useCallback((id) => {
    setWishlist((current) => {
      const isSaved = current.includes(id);
      const next = isSaved ? current.filter((item) => item !== id) : [...current, id];
      saveStorage(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const isWishlisted = useCallback((id) => wishlist.includes(id), [wishlist]);

  return { wishlist, toggleWishlist, isWishlisted };
}
