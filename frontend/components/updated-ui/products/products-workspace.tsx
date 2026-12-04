// File: frontend/components/updated-ui/products/products-workspace.tsx

"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import AppBackgroundMap from "@/components/AppBackgroundMap";
import AppBrandBar from "@/components/AppBrandBar";
import AppProducts from "@/components/AppProducts";
import ActiveProductPanel from "@/components/updated-ui/active-product/active-product-panel";
import AnalysisPanel from "@/components/updated-ui/products/analysis-panel";
import SelectionReport from "@/components/updated-ui/products/selection-report";
import { useLayerEstimates } from "@/hooks/use-layer-estimates";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { products } from "@/data/main";

type WorkspaceMode = "mobile" | "tablet" | "desktop";

type TabletPanel = "products" | "details" | null;

type MobileTab = "products" | "legend" | "details";

const PRODUCTS_ROOT_STYLE =
  "flex w-full shrink-0 flex-col items-stretch gap-2 px-2 py-3";

const ACTIVE_PRODUCT_ROOT_STYLE =
  "flex h-full min-h-0 w-full flex-col justify-start items-start gap-2 py-4";

/*
 * Resolve the layout mode from the same breakpoints used by the CSS:
 *
 * mobile:  < 768px
 * tablet:  768px - 1279px
 * desktop: >= 1280px
 */
function useWorkspaceMode(): WorkspaceMode | null {
  const [mode, setMode] = useState<WorkspaceMode | null>(null);

  useEffect(() => {
    const tabletMedia = window.matchMedia("(min-width: 768px)");
    const desktopMedia = window.matchMedia("(min-width: 1280px)");

    const updateMode = () => {
      if (desktopMedia.matches) {
        setMode("desktop");
        return;
      }

      if (tabletMedia.matches) {
        setMode("tablet");
        return;
      }

      setMode("mobile");
    };

    updateMode();

    tabletMedia.addEventListener("change", updateMode);
    desktopMedia.addEventListener("change", updateMode);

    return () => {
      tabletMedia.removeEventListener("change", updateMode);
      desktopMedia.removeEventListener("change", updateMode);
    };
  }, []);

  return mode;
}

function CompactBrandBar() {
  return (
    <AppBrandBar
      src="/icons/app-logo.png"
      height={25}
      width={45}
      label="FloRA"
      rootDivStyle="flex min-h-14 items-center justify-center gap-3 px-4"
      titleStyle="text-2xl font-extralight text-white"
    />
  );
}

function DesktopBrandBar() {
  return (
    <AppBrandBar
      src="/icons/app-logo.png"
      height={25}
      width={45}
      label="FloRA"
      rootDivStyle="flex min-h-16 w-full items-center justify-center gap-4 sm:gap-6"
      titleStyle="text-2xl font-extralight text-white sm:text-3xl xl:text-4xl"
    />
  );
}

function ProductsContent({
  initialProductId,
  scrollItems = false,
}: {
  initialProductId?: string;
  scrollItems?: boolean;
}) {
  return (
    <AppProducts
      products={products}
      initialProductId={initialProductId}
      height={20}
      width={30}
      rootDivStyle={
        scrollItems
          ? `${PRODUCTS_ROOT_STYLE} h-full min-h-0 overflow-hidden`
          : PRODUCTS_ROOT_STYLE
      }
      titleStyle="w-full px-4 text-left text-lg font-semibold"
      scrollItems={scrollItems}
    />
  );
}

function ActiveProductContent({
  initialProductId,
  mobileFlow = false,
}: {
  initialProductId?: string;
  mobileFlow?: boolean;
}) {
  return (
    <ActiveProductPanel
      products={products}
      initialProductId={initialProductId}
      mobileFlow={mobileFlow}
      rootDivStyle={
        mobileFlow
          ? "flex w-full flex-col items-start gap-2 py-4 pb-8"
          : ACTIVE_PRODUCT_ROOT_STYLE
      }
    />
  );
}

function TabletActionButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        rounded-xl
        border-2
        border-[#596362]
        bg-[#0e1212e8]
        px-4
        py-2.5
        text-sm
        font-semibold
        text-white
        shadow-sm
        transition-colors
        hover:border-blue-500
        hover:text-blue-400
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-blue-500
      "
    >
      {children}
    </button>
  );
}

function MobileTabBar({
  activeTab,
  hasAnalysis,
  onSelect,
}: {
  activeTab: MobileTab | null;
  hasAnalysis: boolean;
  onSelect: (tab: MobileTab) => void;
}) {
  const tabs: Array<{
    id: MobileTab;
    label: string;
    disabled?: boolean;
  }> = [
    {
      id: "products",
      label: "Products",
    },
    {
      id: "legend",
      label: "Analysis",
      disabled: !hasAnalysis,
    },
    {
      id: "details",
      label: "Details",
    },
  ];

  return (
    <div
      className="
        flex
        w-full
        items-center
        gap-1
        rounded-2xl
        border-2
        border-[#596362]
        bg-[#0e1212e8]
        p-1
      "
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            disabled={tab.disabled}
            aria-pressed={isActive}
            onClick={() => onSelect(tab.id)}
            className={`
              min-w-0
              flex-1
              rounded-xl
              px-2
              py-2.5
              text-sm
              font-semibold
              transition-colors
              ${
                isActive
                  ? "bg-white/10 text-blue-400"
                  : "text-[#B8C1BE] hover:bg-white/5 hover:text-white"
              }
              ${
                tab.disabled
                  ? "cursor-not-allowed opacity-40 hover:bg-transparent hover:text-[#B8C1BE]"
                  : "cursor-pointer"
              }
            `}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default function ProductsWorkspace() {
  const mode = useWorkspaceMode();
  const { layers, estimates, polygon } = useLayerEstimates();
  const previousLayerIds = useRef<string[]>([]);
  const [reportSourceId, setReportSourceId] = useState<string | null>(null);

  const initialProductId = products[0]?.pdId;

  const [tabletPanel, setTabletPanel] = useState<TabletPanel>(null);

  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [mobileAnalysisExpanded, setMobileAnalysisExpanded] = useState(false);

  const [mobileTab, setMobileTab] = useState<MobileTab>("products");

  const hasAnalysis = layers.length > 0;
  const newlyAddedLayer = layers.find(
    (source) => !previousLayerIds.current.includes(source.dsId),
  );
  const reportSource =
    newlyAddedLayer ?? layers.find((source) => source.dsId === reportSourceId);
  const showAnalysis = hasAnalysis && !reportSource;

  useEffect(() => {
    const added = layers.find(
      (source) => !previousLayerIds.current.includes(source.dsId),
    );
    previousLayerIds.current = layers.map((source) => source.dsId);
    if (added) setReportSourceId(added.dsId);
    else if (
      reportSourceId &&
      !layers.some((source) => source.dsId === reportSourceId)
    ) {
      setReportSourceId(null);
    }
  }, [layers, reportSourceId]);

  const closeReport = useCallback(() => {
    setReportSourceId(null);
    if (mode === "mobile") {
      setMobileTab("legend");
      setMobileSheetOpen(true);
    } else if (mode === "tablet") {
      setTabletPanel("products");
    }
  }, [mode]);

  /*
   * Close temporary panels whenever crossing into another
   * responsive layout mode.
   */
  useEffect(() => {
    setTabletPanel(null);
    setMobileSheetOpen(false);
    setMobileAnalysisExpanded(false);
  }, [mode]);

  /*
   * If the selected web layer is removed while the mobile
   * Legend tab is active, return to Products instead of
   * leaving the user on an empty Legend view.
   */
  useEffect(() => {
    if (!hasAnalysis && mobileTab === "legend") {
      setMobileTab("products");
    }
  }, [hasAnalysis, mobileTab]);

  const openMobileTab = (tab: MobileTab) => {
    if (tab === "legend" && !hasAnalysis) {
      return;
    }

    setMobileTab(tab);
    setMobileSheetOpen(true);
  };

  return (
    <main className="products-workspace relative h-dvh w-full overflow-hidden">
      <AppBackgroundMap />
      <SelectionReport
        source={reportSource}
        estimate={reportSource ? estimates[reportSource.dsId] : undefined}
        polygon={polygon}
        onClose={closeReport}
      />

      {/* -------------------------------------------------------------- */}
      {/* DESKTOP: >= 1280px                                             */}
      {/* -------------------------------------------------------------- */}

      {mode === "desktop" && (
        <div className="pointer-events-none absolute inset-0 z-10 p-[var(--products-edge)]">
          <div className="flex h-full min-h-0 justify-between gap-4">
            {/* Left side: Brand + Products + Analysis */}
            <aside className="pointer-events-auto flex h-full min-h-0 w-[var(--products-panel-width)] flex-col gap-4 overflow-hidden">
              <div className="shrink-0">
                <DesktopBrandBar />
              </div>
              <div className="min-h-0 shrink overflow-hidden">
                <ProductsContent
                  initialProductId={initialProductId}
                  scrollItems
                />
              </div>
              {showAnalysis && (
                <div className="min-h-24 flex-1 overflow-hidden">
                  <AnalysisPanel
                    layers={layers}
                    estimates={estimates}
                    polygon={polygon}
                    dockFill
                  />
                </div>
              )}
            </aside>

            {/* Right side: Active Product */}
            <aside
              className="
                pointer-events-auto
                h-full
                min-h-0
                w-[var(--products-panel-width)]
              "
            >
              <ActiveProductContent initialProductId={initialProductId} />
            </aside>
          </div>
        </div>
      )}

      {/* -------------------------------------------------------------- */}
      {/* TABLET / SMALL LAPTOP: 768px - 1279px                          */}
      {/* -------------------------------------------------------------- */}

      {mode === "tablet" && (
        <>
          {/* Brand and Products entry point remain on the left. */}
          <div
            className="
              pointer-events-auto
              absolute
              left-[var(--products-edge)]
              top-[var(--products-edge)]
              z-20
              flex
              flex-col
              items-start
              gap-3
            "
          >
            <CompactBrandBar />

            <TabletActionButton onClick={() => setTabletPanel("products")}>
              Products
            </TabletActionButton>
          </div>

          {/* Details retains the desktop right-side relationship. */}
          <div
            className="
              pointer-events-auto
              absolute
              bottom-[var(--products-edge)]
              right-[var(--products-edge)]
              z-20
            "
          >
            <TabletActionButton onClick={() => setTabletPanel("details")}>
              Details
            </TabletActionButton>
          </div>

          {/* Left drawer: Products + Analysis */}
          <Sheet
            open={tabletPanel === "products"}
            onOpenChange={(open) => setTabletPanel(open ? "products" : null)}
          >
            <SheetContent
              side="left"
              className="
                w-[min(22rem,82vw)]
                gap-0
                border-0
                bg-[#0e1212f2]
                p-4
                pt-12
                text-white
                shadow-xl
                sm:max-w-none
                [&>button]:text-white
              "
            >
              <SheetHeader className="sr-only">
                <SheetTitle>Map products and analysis</SheetTitle>
              </SheetHeader>

              <div
                className="
                  hide-scrollbar
                  flex
                  min-h-0
                  flex-1
                  flex-col
                  gap-4
                  overflow-y-auto
                "
              >
                <ProductsContent initialProductId={initialProductId} />

                {showAnalysis && (
                  <AnalysisPanel
                    layers={layers}
                    estimates={estimates}
                    polygon={polygon}
                  />
                )}
              </div>
            </SheetContent>
          </Sheet>

          {/* Right drawer: Active Product */}
          <Sheet
            open={tabletPanel === "details"}
            onOpenChange={(open) => setTabletPanel(open ? "details" : null)}
          >
            <SheetContent
              side="right"
              className="
                w-[min(22rem,82vw)]
                gap-0
                border-0
                bg-[#0e1212f2]
                p-4
                pt-12
                text-white
                shadow-xl
                sm:max-w-none
                [&>button]:text-white
              "
            >
              <SheetHeader className="sr-only">
                <SheetTitle>Active product details</SheetTitle>
              </SheetHeader>

              <div className="min-h-0 flex-1">
                <ActiveProductContent initialProductId={initialProductId} />
              </div>
            </SheetContent>
          </Sheet>
        </>
      )}

      {/* -------------------------------------------------------------- */}
      {/* MOBILE: < 768px                                                */}
      {/* -------------------------------------------------------------- */}

      {mode === "mobile" && (
        <>
          {/* Keep the same FloRA identity in the same top-left location. */}
          <div
            className="
              pointer-events-auto
              absolute
              left-[var(--products-edge)]
              top-[var(--products-edge)]
              z-20
            "
          >
            <CompactBrandBar />
          </div>

          {/* Persistent mobile access to the same three information areas. */}
          <div
            className="
              pointer-events-none
              absolute
              inset-x-0
              bottom-[var(--products-edge)]
              z-20
              px-[var(--products-edge)]
            "
          >
            <div className="pointer-events-auto mx-auto max-w-md">
              <MobileTabBar
                activeTab={mobileSheetOpen ? mobileTab : null}
                hasAnalysis={hasAnalysis}
                onSelect={openMobileTab}
              />
            </div>
          </div>

          {/* One shared bottom sheet for Products, Analysis and Details. */}
          <Sheet
            open={mobileSheetOpen}
            onOpenChange={(open) => {
              setMobileSheetOpen(open);
              if (!open) setMobileAnalysisExpanded(false);
            }}
          >
            <SheetContent
              side="bottom"
              className={`${mobileAnalysisExpanded ? "h-dvh max-h-dvh bg-black" : "h-[72dvh] max-h-[72dvh] bg-[#0e1212f2]"} gap-3 overflow-hidden border-x-0 border-b-0 border-t-2 border-[#596362] p-3 pt-12 text-white shadow-xl sm:max-w-none [&>button]:text-white`}
            >
              <SheetHeader className="sr-only">
                <SheetTitle>FloRA map information</SheetTitle>
              </SheetHeader>

              {/* Same tabs remain visible inside the opened sheet. */}
              {!mobileAnalysisExpanded && (
                <div className="mx-auto w-full max-w-md shrink-0">
                  <MobileTabBar
                    activeTab={mobileTab}
                    hasAnalysis={hasAnalysis}
                    onSelect={setMobileTab}
                  />
                </div>
              )}

              {/* Products */}
              {mobileTab === "products" && (
                <div
                  className="
                    hide-scrollbar
                    min-h-0
                    flex-1
                    overflow-y-auto
                  "
                >
                  <ProductsContent initialProductId={initialProductId} />
                </div>
              )}

              {/* Analysis */}
              {mobileTab === "legend" && showAnalysis && (
                <div
                  className={
                    mobileAnalysisExpanded
                      ? "flex min-h-0 flex-1 overflow-hidden"
                      : "hide-scrollbar min-h-0 flex-1 overflow-y-auto"
                  }
                >
                  <AnalysisPanel
                    layers={layers}
                    estimates={estimates}
                    polygon={polygon}
                    mobileInline
                    onExpandedChange={setMobileAnalysisExpanded}
                  />
                </div>
              )}

              {/* Active Product */}
              {mobileTab === "details" && (
                <div
                  className="
      hide-scrollbar
      min-h-0
      flex-1
      overflow-y-auto
      overscroll-contain
      pb-6
    "
                >
                  <ActiveProductContent
                    initialProductId={initialProductId}
                    mobileFlow
                  />
                </div>
              )}
            </SheetContent>
          </Sheet>
        </>
      )}
    </main>
  );
}
