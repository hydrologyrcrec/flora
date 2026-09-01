"use client";

import type { Dispatch, SetStateAction } from "react";
import {
  ChartNoAxesCombined,
  Database,
  LandPlot,
  Layers,
  LocateFixed,
  MapPinned,
  Cable,
} from "lucide-react";

import { useStationContext } from "@/app/contexts/StationContext";
import LeafletMapWithCOG from "@/components/LeafletMapWithCog1";
import {
  Sidebar,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { fsmTiffFiles, swGwList } from "@/data/layer";

import { bmpHeaders } from "./DataLayout";
import {
  handleMapPointClick,
  renderCheckboxes,
  renderNestedStructure,
  renderSwGwCheckboxes,
  renderTiffCheckboxes,
} from "./LayerRenderers";
import SidebarCollapsibleSection from "./SidebarCollapsibleSection";
import StationList from "./StationList";
import SWStationList from "./SwStationList";

declare global {
  interface Window {
    handleWaterQualityPointClick?: (
      pointName: string,
      setSelectedWaterQualityPoint: Dispatch<
        SetStateAction<WaterQualityPointKeys>
      >,
    ) => void;
  }
}

export function AppSidebar() {
  const { state, dispatch, mapStateVars } = useStationContext();
  const visibleTiff = mapStateVars.visibleTiff;

  // Preserve the existing map-to-sidebar integration.
  if (typeof window !== "undefined") {
    window.handleWaterQualityPointClick = handleMapPointClick;
  }

  return (
    <SidebarProvider className="fixed right-0 top-[60px] z-30 h-[200vh] w-[380px] hide-scrollbar overflow-scroll bg-white">
      {visibleTiff && (
        <div className="fixed left-0 top-[60px] z-10 h-screen w-full">
          <LeafletMapWithCOG file={visibleTiff} />
        </div>
      )}

      <Sidebar
        side="right"
        className="fixed right-0 top-[60px] w-[380px] hide-scrollbar overflow-scroll bg-white pb-18"
      >
        <SidebarMenu className="h-[100vh] hide-scrollbar overflow-scroll bg-white pt-4">
          <SidebarCollapsibleSection
            open={state.drawState}
            onOpenChange={(open) =>
              dispatch({
                type: "TOGGLE_DRAW_STATE",
                payload: open,
              })
            }
            icon={<LandPlot className="h-4 w-4" />}
            title={
              <span className="flex flex-col items-start justify-center">
                <span>Surface Water Discharge /</span>
                <span>Ground Water Level</span>
              </span>
            }
            indentContent
            contentClassName="max-h-screen hide-scrollbar overflow-scroll"
          >
            <SidebarMenu>
              <SidebarCollapsibleSection
                itemVariant="sub-item"
                open={state.dataDisplayState}
                onOpenChange={(open) =>
                  dispatch({
                    type: "TOGGLE_DATA_STATE",
                    payload: open,
                  })
                }
                icon={<Database className="h-4 w-4" />}
                title={<span className="text-sm">Florida Stations (Data)</span>}
                indentContent
                contentClassName="h-fit max-h-[50vh] hide-scrollbar overflow-scroll"
              >
                <StationList />
              </SidebarCollapsibleSection>

              <SidebarCollapsibleSection
                itemVariant="sub-item"
                open={state.resultsParentDisplayState}
                onOpenChange={(open) =>
                  dispatch({
                    type: "TOGGLE_RESULTS_PARENT_STATE",
                    payload: open,
                  })
                }
                icon={<ChartNoAxesCombined className="h-4 w-4" />}
                title={<span className="text-sm">AI Model (Results)</span>}
                contentClassName="max-h-screen hide-scrollbar overflow-scroll"
              >
                <SidebarMenuSub>
                  <SidebarCollapsibleSection
                    itemVariant="sub-item"
                    open={state.resultsDisplayState.c1}
                    onOpenChange={(open) =>
                      dispatch({
                        type: "TOGGLE_RESULTS_STATE",
                        payload: {
                          ...state.resultsDisplayState,
                          c1: open,
                        },
                      })
                    }
                    title={
                      <span className="text-sm">1. NBEATS Model (SW)</span>
                    }
                    indentContent
                    contentClassName="h-fit max-h-[50vh] hide-scrollbar overflow-scroll"
                  >
                    <SWStationList />
                  </SidebarCollapsibleSection>

                  <SidebarCollapsibleSection
                    itemVariant="sub-item"
                    open={state.resultsDisplayState.c2}
                    onOpenChange={(open) =>
                      dispatch({
                        type: "TOGGLE_RESULTS_STATE",
                        payload: {
                          ...state.resultsDisplayState,
                          c2: open,
                        },
                      })
                    }
                    title={<span className="text-sm">2. NHITS Model (GW)</span>}
                    indentContent
                    contentClassName="max-h-screen hide-scrollbar overflow-scroll"
                  >
                    <p className="pt-2 text-sm text-neutral-500">Coming Soon</p>
                  </SidebarCollapsibleSection>

                  <SidebarCollapsibleSection
                    itemVariant="sub-item"
                    open={state.resultsDisplayState.c3}
                    onOpenChange={(open) =>
                      dispatch({
                        type: "TOGGLE_RESULTS_STATE",
                        payload: {
                          ...state.resultsDisplayState,
                          c3: open,
                        },
                      })
                    }
                    title={
                      <span className="text-sm">3. Best Model Performance</span>
                    }
                    indentContent
                    contentClassName="max-h-screen hide-scrollbar overflow-scroll"
                  >
                    {renderSwGwCheckboxes(swGwList)}
                  </SidebarCollapsibleSection>
                </SidebarMenuSub>
              </SidebarCollapsibleSection>
            </SidebarMenu>
          </SidebarCollapsibleSection>

          <SidebarCollapsibleSection
            title="AI-Driven Risk Assessment Maps"
            icon={<LocateFixed className="h-4 w-4" />}
          >
            <SidebarMenu>
              <SidebarMenuSub>
                <SidebarCollapsibleSection
                  title={
                    <span className="text-sm">
                      Flood Susceptibility Mapping
                    </span>
                  }
                  icon={<MapPinned className="h-4 w-4" />}
                  triggerClassName="text-md"
                >
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuSub>
                        <SidebarCollapsibleSection
                          itemVariant="sub-item"
                          title={
                            <span className="text-sm">Input Parameters</span>
                          }
                          icon={<Cable className="h-4 w-4" />}
                          indentContent
                          triggerClassName="pt-2"
                          contentClassName="max-h-screen hide-scrollbar overflow-scroll pt-2"
                        >
                          {renderTiffCheckboxes(fsmTiffFiles)}
                        </SidebarCollapsibleSection>
                      </SidebarMenuSub>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarCollapsibleSection>
              </SidebarMenuSub>
            </SidebarMenu>
          </SidebarCollapsibleSection>

          <SidebarCollapsibleSection
            title="BMP Modeling Study"
            icon={<Layers className="h-4 w-4" />}
            contentClassName="mb-20"
          >
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuSub>
                  {bmpHeaders.map(({ title, data, icon }) => (
                    <SidebarCollapsibleSection
                      key={title}
                      itemVariant="none"
                      title={<span className="text-sm">{title}</span>}
                      icon={icon}
                      indentContent
                      triggerClassName="text-sm"
                    >
                      {title === "Model Results" || title === "Scenarios"
                        ? renderNestedStructure(data)
                        : renderCheckboxes(data)}
                    </SidebarCollapsibleSection>
                  ))}
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarCollapsibleSection>
        </SidebarMenu>
      </Sidebar>
    </SidebarProvider>
  );
}
