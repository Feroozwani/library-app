import { useState } from "react";

export function useFavorite(initialState = false) {
  const [favorited, setFavorited] = useState(initialState);
  const toggle = () => setFavorited((f) => !f);
  return { favorited, toggle };
}
