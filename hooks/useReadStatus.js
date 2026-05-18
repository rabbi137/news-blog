"use client";

import { useCallback, useEffect, useState } from "react";
import { loadStorage, saveStorage } from "../lib/storage";

const STORAGE_KEY = "news-read-status";

export default function useReadStatus() {
  const [readItems, setReadItems] = useState([]);

  useEffect(() => {
    setReadItems(loadStorage(STORAGE_KEY, []));
  }, []);

  const toggleReadStatus = useCallback((id) => {
    setReadItems((current) => {
      const hasRead = current.includes(id);
      const next = hasRead ? current.filter((item) => item !== id) : [...current, id];
      saveStorage(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const isRead = useCallback((id) => readItems.includes(id), [readItems]);

  return { readItems, toggleReadStatus, isRead };
}
