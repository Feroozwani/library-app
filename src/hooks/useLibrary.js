import { useState } from "react";
import { allAssets } from "../data/assets";

export function useLibrary() {
  const [tab, setTab] = useState("Featured");
  const [search, setSearch] = useState("");
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [showRequest, setShowRequest] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const filteredSearch = search
    ? allAssets.filter(
        (a) =>
          a.name.toLowerCase().includes(search.toLowerCase()) ||
          a.description.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  const handleSearchChange = (val) => {
    setSearch(val);
    setShowDropdown(val.length > 0 || recentSearches.length > 0);
  };

  const handleSearchSubmit = () => {
    if (search && !recentSearches.includes(search)) {
      setRecentSearches((prev) => [search, ...prev].slice(0, 5));
    }
    setShowDropdown(false);
  };

  const clearRecentSearches = () => setRecentSearches([]);

  const selectRecentSearch = (s) => {
    setSearch(s);
    setShowDropdown(false);
  };

  const openAsset = (asset) => {
    setSelectedAsset(asset);
    setShowDropdown(false);
    setSearch("");
  };

  const closeAsset = () => setSelectedAsset(null);
  const openRequest = () => setShowRequest(true);
  const closeRequest = () => setShowRequest(false);
  const closeDropdown = () => setTimeout(() => setShowDropdown(false), 150);
  const openDropdown = () =>
    setShowDropdown(search.length > 0 || recentSearches.length > 0);

  return {
    tab,
    setTab,
    search,
    selectedAsset,
    showRequest,
    recentSearches,
    showDropdown,
    filteredSearch,
    handleSearchChange,
    handleSearchSubmit,
    clearRecentSearches,
    selectRecentSearch,
    openAsset,
    closeAsset,
    openRequest,
    closeRequest,
    closeDropdown,
    openDropdown,
  };
}
