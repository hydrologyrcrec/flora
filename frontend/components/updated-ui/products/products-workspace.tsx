// File: frontend/components/updated-ui/products/products-workspace.tsx

"use client";

import { useEffect, useState } from "react";

import AppBackgroundMap from "@/components/AppBackgroundMap";
import AppBrandBar from "@/components/AppBrandBar";
import AppProducts from "@/components/AppProducts";
import ActiveProductPanel from "@/components/updated-ui/active-product/active-product-panel";
import ArcGisLegend from "@/components/updated-ui/products/arcgis-legend";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { products } from "@/data/main";
import { useMapSourceStore } from "@/stores/map-source-store";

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

function ProductsContent({ initialProductId }: { initialProductId?: string }) {
  return (
    <AppProducts
      products={products}
      initialProductId={initialProductId}
      height={20}
      width={30}
      rootDivStyle={PRODUCTS_ROOT_STYLE}
      titleStyle="w-full px-4 text-left text-lg font-semibold"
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
  hasLegend,
  onSelect,
}: {
  activeTab: MobileTab | null;
  hasLegend: boolean;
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
      label: "Legend",
      disabled: !hasLegend,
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

  const initialProductId = products[0]?.pdId;

  const [tabletPanel, setTabletPanel] = useState<TabletPanel>(null);

  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const [mobileTab, setMobileTab] = useState<MobileTab>("products");

  const hasLegend = useMapSourceStore((state) =>
    Object.values(state.selectedSources).some(
      (source) => source.dsType === "weblayer",
    ),
  );

  /*
   * Close temporary panels whenever crossing into another
   * responsive layout mode.
   */
  useEffect(() => {
    setTabletPanel(null);
    setMobileSheetOpen(false);
  }, [mode]);

  /*
   * If the selected web layer is removed while the mobile
   * Legend tab is active, return to Products instead of
   * leaving the user on an empty Legend view.
   */
  useEffect(() => {
    if (!hasLegend && mobileTab === "legend") {
      setMobileTab("products");
    }
  }, [hasLegend, mobileTab]);

  const openMobileTab = (tab: MobileTab) => {
    if (tab === "legend" && !hasLegend) {
      return;
    }

    setMobileTab(tab);
    setMobileSheetOpen(true);
  };

  return (
    <main className="products-workspace relative h-dvh w-full overflow-hidden">
      <AppBackgroundMap />

      {/* -------------------------------------------------------------- */}
      {/* DESKTOP: >= 1280px                                             */}
      {/* -------------------------------------------------------------- */}

      {mode === "desktop" && (
        <div className="pointer-events-none absolute inset-0 z-10 p-[var(--products-edge)]">
          <div className="flex h-full min-h-0 justify-between gap-4">
            {/* Left side: Brand + Products + Legend */}
            <aside
              className="
                hide-scrollbar
                pointer-events-auto
                flex
                max-h-full
                w-[var(--products-panel-width)]
                self-start
                flex-col
                gap-4
                overflow-y-auto
              "
            >
              <DesktopBrandBar />

              <ProductsContent initialProductId={initialProductId} />

              <ArcGisLegend />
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

          {/* Left drawer: Products + Legend */}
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
                <SheetTitle>Map products and legend</SheetTitle>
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

                <ArcGisLegend />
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
          {/* Keep the same Flora identity in the same top-left location. */}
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
                hasLegend={hasLegend}
                onSelect={openMobileTab}
              />
            </div>
          </div>

          {/* One shared bottom sheet for Products, Legend and Details. */}
          <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
            <SheetContent
              side="bottom"
              className="
    h-[72dvh]
    max-h-[72dvh]
    overflow-hidden
    gap-3
    border-x-0
    border-b-0
    border-t-2
    border-[#596362]
    bg-[#0e1212f2]
    p-3
    pt-12
    text-white
    shadow-xl
    sm:max-w-none
    [&>button]:text-white
  "
            >
              <SheetHeader className="sr-only">
                <SheetTitle>Flora map information</SheetTitle>
              </SheetHeader>

              {/* Same tabs remain visible inside the opened sheet. */}
              <div className="mx-auto w-full max-w-md shrink-0">
                <MobileTabBar
                  activeTab={mobileTab}
                  hasLegend={hasLegend}
                  onSelect={setMobileTab}
                />
              </div>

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

              {/* Legend */}
              {mobileTab === "legend" && hasLegend && (
                <div
                  className="
                    hide-scrollbar
                    min-h-0
                    flex-1
                    overflow-y-auto
                  "
                >
                  <ArcGisLegend />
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
