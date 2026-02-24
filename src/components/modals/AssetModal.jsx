import { ModalShell } from "./ModalShell";
import { KPIModal } from "./KPIModal";
import { LayoutModal } from "./LayoutModal";
import { StoryboardModal } from "./StoryboardModal";
import { DataVizModal } from "./DataVizModal";

const MODAL_MAP = {
  KPI: KPIModal,
  Layout: LayoutModal,
  Storyboard: StoryboardModal,
  "Data Viz": DataVizModal,
};

export function AssetModal({ asset, onClose }) {
  if (!asset) return null;

  const Content = MODAL_MAP[asset.type] || KPIModal;

  return (
    <ModalShell asset={asset} onClose={onClose}>
      <Content asset={asset} />
    </ModalShell>
  );
}
