import { SearchBar } from "../components/SearchBar";
import { TabNav } from "../components/TabNav";
import { AssetGrid } from "../components/AssetGrid";
import { AssetModal } from "../components/modals/AssetModal";
import { RequestModal } from "../components/modals/RequestModal";
import { Button } from "../components/ui/Button";
import { PlusIcon } from "../components/ui/Icons";
import { useLibrary } from "../hooks/useLibrary";
import { tokens } from "../styles/tokens";

export default function LibraryPage() {
  const {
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
  } = useLibrary();

  return (
    <>
      {/* Font import */}
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <div
        style={{
          minHeight: "100vh",
          background: tokens.colors.background,
          fontFamily: tokens.fonts.body,
        }}
      >
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            padding: "40px 20px",
          }}
        >
          {/* Main card */}
          <div
            style={{
              background: tokens.colors.white,
              borderRadius: tokens.radii.xxl,
              boxShadow: tokens.shadows.card,
              overflow: "visible",
              position: "relative",
            }}
          >
            {/* Request button */}
            <div
              style={{
                position: "absolute",
                top: 16,
                right: 16,
                zIndex: 10,
              }}
            >
              <Button onClick={openRequest} style={{ padding: "9px 16px", fontSize: 13 }}>
                <PlusIcon />
                Request
              </Button>
            </div>

            {/* Header */}
            <div
              style={{
                textAlign: "center",
                padding: "40px 24px 24px",
              }}
            >
              <h1
                style={{
                  fontWeight: 700,
                  fontSize: 32,
                  color: tokens.colors.text,
                  margin: "0 0 6px",
                  fontFamily: tokens.fonts.display,
                }}
              >
                Library
              </h1>
              <p
                style={{
                  color: tokens.colors.textSubtle,
                  fontSize: 14,
                  margin: 0,
                  fontFamily: tokens.fonts.body,
                }}
              >
                Browse for assets needed to report and present analysis.
              </p>
            </div>

            {/* Search */}
            <SearchBar
              value={search}
              onChange={handleSearchChange}
              onSubmit={handleSearchSubmit}
              onFocus={openDropdown}
              onBlur={closeDropdown}
              showDropdown={showDropdown}
              recentSearches={recentSearches}
              filteredSearch={filteredSearch}
              onClearSearches={clearRecentSearches}
              onSelectRecent={selectRecentSearch}
              onSelectAsset={openAsset}
              onRequestOpen={openRequest}
            />

            {/* Tabs */}
            <TabNav activeTab={tab} onChange={setTab} />

            {/* Content */}
            <div style={{ padding: 24 }}>
              <AssetGrid
                tab={tab}
                onSelect={openAsset}
                onRequestOpen={openRequest}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {selectedAsset && (
        <AssetModal asset={selectedAsset} onClose={closeAsset} />
      )}
      {showRequest && <RequestModal onClose={closeRequest} />}
    </>
  );
}
