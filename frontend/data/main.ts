import { Product } from "@/types/main";

export const products: Product[] = [
  {
    pdId: "product_fsm",
    pdLabel: "Flood Susceptibility Mapping",
    isPdLogoIcon: true,
    pdlogoUrl: "/icons/white-map.png",
    pdLegendCategories: [],
    pdDescription:
      "Flooding is one of the most destructive natural hazards worldwide, causing significant economic losses and posing serious risks to human life and infrastructure. Florida is particularly vulnerable due to its low elevation, extensive coastline, and frequent hurricane activity. Developing accurate, scalable, and interpretable flood susceptibility maps is therefore essential for effective risk management and spatial planning. \n\
    In this study, a deep learning–based framework was developed to generate statewide flood susceptibility maps for Florida using fourteen geospatial conditioning factors representing terrain, hydrological, climatic, and land-cover characteristics. A baseline convolutional neural network (CNN) and a ResNet-50–based U-Net segmentation model were implemented using multi-layer raster tiles. Unlike approaches that rely solely on historical flood inventories, the proposed framework learns the underlying relationships between environmental factors and flood occurrence, enabling spatial generalization beyond previously observed events. \n\
    Model performance was evaluated using multiclass receiver operating characteristic (ROC) analysis and confusion matrices. The ResNet-50 U-Net architecture outperformed the baseline CNN, achieving a micro-average AUC of approximately 0.857 across three susceptibility classes. The resulting susceptibility map identifies high-risk zones primarily along coastal regions, drainage networks, and low-lying terrains across Florida. \n\
    To enhance model transparency, SHapley Additive exPlanations (SHAP) were integrated to quantify the contribution of individual conditioning factors. The explainability analysis identified drainage density, rainfall, slope, and topographic wetness index (TWI) as the dominant drivers of flood susceptibility. \n\
    By combining high predictive performance with model interpretability, this study presents a robust and scalable framework for flood susceptibility assessment. The proposed approach advances beyond inventory-based mapping and provides valuable support for flood risk management, spatial planning, and climate adaptation in Florida and other flood-prone regions.",
    pdMetadata: [
      {
        mdId: "product_fsm_md_study_region",
        mdLabel: "Study Region",
        mdValue: "Statewide Florida, USA",
      },
      {
        mdId: "product_fsm_md_output",
        mdLabel: "Output",
        mdValue: "Three-class flood susceptibility map: low, moderate, high",
      },
      {
        mdId: "product_fsm_md_spatial_resolution",
        mdLabel: "Spatial resolution",
        mdValue: "30 m x 30 m",
      },
      {
        mdId: "product_fsm_md_tile_size",
        mdLabel: "Tile size",
        mdValue: "128 x 128 pixels; each tile covers 3.84 km x 3.84 km",
      },
      {
        mdId: "product_fsm_md_modeling_type",
        mdLabel: "Modeling type",
        mdValue:
          "Multi-class semantic segmentation / pixel-wise classification",
      },
      {
        mdId: "product_fsm_md_primary_data_sources",
        mdLabel: "Primary data sources",
        mdValue:
          "Florida Geographic Data Library (FGDL) for most predictor layers; FEMA historical flood records for flood inventory labels",
      },
      {
        mdId: "product_fsm_md_raster_format",
        mdLabel: "Raster format",
        mdValue:
          "GeoTIFF, harmonized, aligned, clipped to Florida, and resampled to a common grid",
      },
      {
        mdId: "product_fsm_md_missing_labels",
        mdLabel: "Missing labels",
        mdValue: "Excluded through a masking / ignore-index mechanism",
      },
    ],
    pdDisplaySources: [
      {
        dsId: "pds_fsm_input_params",
        dsLabel: "Input Parameters",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_fip_water",
            dsLabel: "Water",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Water_Input",
          },
          {
            dsId: "pds_fip_upland_forest",
            dsLabel: "Upland",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Upland_Forest_Input",
          },
          {
            dsId: "pds_fip_drainage",
            dsLabel: "Soil Drainage",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Soil_Drainage_Input",
          },
          {
            dsId: "pds_fip_topography",
            dsLabel: "Topography",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Topography_FSM_Input",
          },
          {
            dsId: "pds_fip_tiffagri",
            dsLabel: "Agriculture",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Agriculture_FSM_Input",
          },
          {
            dsId: "pds_fip_rangeland",
            dsLabel: "Rangeland",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Rangeland_Input",
          },
          {
            dsId: "pds_fip_rainfall",
            dsLabel: "Rainfall",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Rainfall_FSM_Input_tif",
          },
          {
            dsId: "pds_fip_soil_texture",
            dsLabel: "Soil Texture",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Soil_Texture_Input",
          },
          {
            dsId: "pds_fip_twi",
            dsLabel: "TWI (Topographic Wetness Index)",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "TWI_FSM_Input",
          },
          {
            dsId: "pds_fip_wetland",
            dsLabel: "Wetland",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Wetland_Input",
          },
          {
            dsId: "pds_fip_slope",
            dsLabel: "Slope",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Slope_FSM_Input",
          },
          // Pending
          {
            dsId: "pds_fip_urban",
            dsLabel: "Urban",
            dsDescription: "",
            dsType: "raster",
            dsCategroical: false,
            dsUrl: "",
            fileName: "Urban_cog.tif",
          },
        ],
      },
      {
        dsId: "pds_fsm_flood_inventory_map",
        dsLabel: "Flood Inventory Map",
        dsDescription: "",
        dsType: "weblayer",
        dsCategroical: true,
        dsUrl:
          "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
        fileName: "FSM_Inventory",
      },
    ],
  },
  {
    pdId: "product_drastic",
    pdLabel: "Drastic",
    isPdLogoIcon: true,
    pdlogoUrl: "/icons/yellow-map.png",
    pdLegendCategories: [],
    pdDescription:
      "Groundwater serves as a critical resource for billions globally, supplying drinking water, agriculture, and ecosystems, yet it faces escalating threats from overuse, pollution, and urbanization. In the United States, Florida is particularly susceptible due to its shallow Surficial Aquifer System (SAS), porous karst geology, and exposure to septic systems, fertilizers, and climate-driven events like hurricanes. Groundwater vulnerability maps are essential for pinpointing high-risk zones and informing region-specific mitigation. \n\
   Although deep learning models, such as convolutional neural networks (CNNs) and U-Net architectures, have advanced mapping precision over conventional methods by discerning intricate spatial relationships, their opaque nature often erodes trust and hinders implementation. Here, we introduce a hybrid methodology merging CNN and U-Net models with the SHapley Additive exPlanations (SHAP) framework to yield interpretable vulnerability maps. Conducted across Florida, this analysis incorporates seven DRASTIC geospatial parameters, including depth to water, net recharge, aquifer media, soil media, topography, vadose zone impact, and hydraulic conductivity. \n\
   Model efficacy was evaluated via the area under the receiver operating characteristic curve (AUROC), achieving 88.52% for the CNN and 89.16% for the U-Net, indicating good discriminative performance. SHAP interpretations identified depth to water and topography as paramount factors, with shallow water tables markedly elevating predicted vulnerability. \n\
   To our knowledge, this is among the first statewide applications in Florida to integrate U-Net with SHAP for interpretable groundwater vulnerability assessment. These results highlight the potential of explainable AI to boost model clarity, build stakeholder assurance, and direct focused strategies for safeguarding aquifers in at-risk coastal environments.",
    pdMetadata: [
      {
        mdId: "product_drastic_md_study_region",
        mdLabel: "Study Region",
        mdValue: "Statewide Florida, USA — Surficial Aquifer System (SAS)",
      },
      {
        mdId: "product_drastic_md_output",
        mdLabel: "Output",
        mdValue:
          "Three-class nitrate-vulnerability map: less vulnerable, vulnerable, more vulnerable",
      },
      {
        mdId: "product_drastic_md_spatial_resolution",
        mdLabel: "Spatial resolution",
        mdValue: "10 m x 10 m",
      },
      {
        mdId: "product_drastic_md_input_layers",
        mdLabel: "Input layers",
        mdValue:
          "Seven DRASTIC layers: depth to water, net recharge, aquifer media, soil media, topography/slope, vadose-zone impact, and hydraulic conductivity",
      },
      {
        mdId: "product_drastic_md_modeling_type",
        mdLabel: "Modeling type",
        mdValue:
          "Binary pixel-wise semantic segmentation for nitrate vulnerability; probabilities were later grouped into three vulnerability classes",
      },
      {
        mdId: "product_drastic_md_models",
        mdLabel: "Models evaluated",
        mdValue:
          "Baseline 2D CNN and a modified U-Net encoder-decoder with skip connections",
      },
      {
        mdId: "product_drastic_md_primary_data_sources",
        mdLabel: "Primary data sources",
        mdValue:
          "Florida Geographic Data Library (FGDL) for DRASTIC layers; Florida Aquifer Vulnerability Assessment (FAVA) nitrate inventory data for model labels",
      },
      {
        mdId: "product_drastic_md_raster_format",
        mdLabel: "Raster format",
        mdValue:
          "GeoTIFF, co-registered, reprojected to a common coordinate system, and resampled to a 10 m grid",
      },
      {
        mdId: "product_drastic_md_missing_values",
        mdLabel: "Missing input values",
        mdValue:
          "Filled using linear interpolation to maintain raster continuity before model training",
      },
      {
        mdId: "product_drastic_md_data_split",
        mdLabel: "Data split",
        mdValue:
          "70% training, 15% validation, and 15% testing, using fixed random seeds for reproducibility",
      },
      {
        mdId: "product_drastic_md_model_performance",
        mdLabel: "Model performance",
        mdValue: "U-Net AUROC: 0.8916; CNN AUROC: 0.8852",
      },
      {
        mdId: "product_drastic_md_explainability",
        mdLabel: "Explainability",
        mdValue:
          "SHAP global and local feature attribution; depth to water and topography were the dominant influences",
      },
    ],
    pdDisplaySources: [
      {
        dsId: "pds_drastic_input_params",
        dsLabel: "Input Parameters",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_dip_depth_to_water",
            dsLabel: "Depth to Water",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Depth_to_Water_Drastic_Input",
          },
          {
            dsId: "pds_dip_net_recharge",
            dsLabel: "Net Recharge",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Net_Recharge_Drastic_Input",
          },
          {
            dsId: "pds_dip_topogrpahy",
            dsLabel: "Topography",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Topography",
          },
          {
            dsId: "pds_dip_hydraulic_conductivity",
            dsLabel: "Hydraulic Conductivity",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Hydraulic_Conductivity_Drastic_Input",
          },
          // Pending
          {
            dsId: "pds_dip_aquifer media",
            dsLabel: "Aquifer Media",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Aquifer_Media_Drastic_Input",
          },
          {
            dsId: "pds_dip_soil media",
            dsLabel: "Soil Media",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Soil_Media_Drastic_Input",
          },
          {
            dsId: "pds_dip_vadose_zone",
            dsLabel: "Vadose Zone",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "Vadose_Zone_Drastic_Input",
          },
        ],
      },
      // {
      //   dsId: "pds_fsm_output",
      //   dsLabel: "Output",
      //   dsDescription: "",
      //   dsType: "list",
      //   subList: [
      //     {
      //       dsId: "pds_fsm",
      //       dsLabel: "Drastic Inventory Map",
      //       dsDescription: "",
      //       dsType: "raster",
      //       dsUrl: "",
      //       fileName: "Flood_inventory_map_cog.tif",
      //     },
      //   ],
      // },
    ],
  },
  {
    pdId: "product_red_tide",
    pdLabel: "Red Tide",
    isPdLogoIcon: true,
    pdlogoUrl: "/icons/red-map.png",
    pdLegendCategories: [],
    pdDescription:
      "Red tides, caused by Karenia brevis, are type of harmful algal blooms (HABs) characterized by rapid, uncontrolled growth and production of neurotoxin called brevetoxin. Florida's coastal system is highly susceptible to red tide blooms due to favorable environmental conditions, often amplified by human-driven nutrient runoff. \n\
    Timely detection and forecasting are critical for effective monitoring and mitigation plans for public health and safety. Our study aimed at integrating remote sensing and deep learning with in-situ data to forecast one-day to 1-week ahead red-tide blooms using past 10 days data across the entire Florida coastal region. \n\
    Seven ocean color features along with sea surface temperature (SST) were extracted from MODIS that followed pre-processing steps including feature selection, masking, reprojection, mosaicking, and depth-based normalization. \n\
    To learn spatial patterns associated with bloom formation, three deep-learning models: ResNet-34, ResNet-50 and CNN-ConvLSTM, based on DeepLabV3 were selected. These models combined remote sensing data with spatiotemporally distributed in-situ K. brevis cell counts. \n\
    A chronological split was performed where data spanning from 2002 to 2022 were used for training, and the model performance was evaluated on a held-out test set (2023-2025) using pixel-wise classification metrics. For each bloom class, precision, recall, and F1 scores were calculated. \n\
    The CNN-ConvLSTM model demonstrated strong predictive performance (Precision = 0.60, Recall = 0.51, F1 score= 0.55) for 1-week forecast, outperforming the ResNet-based models. Results demonstrated robust model performance despite spatial heterogeneity and large geographic extent, highlighting the effectiveness of the proposed approach.  \n\
    The framework shows strong potential as a forecasting-oriented decision support tool for monitoring and managing HABs in Florida's coastal environments. ",
    pdMetadata: [
      {
        mdId: "product_rt_md_study_region",
        mdLabel: "Study Region",
        mdValue: "Statewide Florida Coastal Region, USA",
      },
      {
        mdId: "product_rt_md_input_params",
        mdLabel: "Input Parameters",
        mdValue:
          "Ocean Color Features -> Normalized Fluorescence line height (nFLH), Remote Sensing Reflectance (Rrs488, Rrs469, Rrs443), Diffuse attenuation coefficient at 490 nm (Kd490), Photosynthetically available radiation (par), Chlorophyll concentration (chlora), Sea Surface Temperature (SST). ",
      },
      {
        mdId: "product_rt_md_output",
        mdLabel: "Output",
        mdValue:
          "Binary class: 1-day-ahead to 1-week-ahead Forecasted Red Tide Map: Non-Bloom (<50,000 cells L⁻¹), Bloom (≥50,000 cells L⁻¹)",
      },
      {
        mdId: "product_rt_md_spatial_resolution",
        mdLabel: "Spatial resolution",
        mdValue: "1 km x 1 km",
      },
      {
        mdId: "product_rt_md_tensor_size",
        mdLabel: "Spatiotemporal Tensor Size",
        mdValue: "10x10x730x771 per sample",
      },
      {
        mdId: "product_rt_md_modeling_type",
        mdLabel: "Modeling type",
        mdValue:
          "Deep Learning models based on DeepLabV3/ pixel-wise classification",
      },
      {
        mdId: "product_rt_md_primary_data_sources",
        mdLabel: "Primary data sources",
        mdValue:
          "NASA's Earthdata, National Centers for Environmental Information (NCEI), Florida Fish and Wildlife Conservation Commission",
      },
      {
        mdId: "product_rt_md_raster_format",
        mdLabel: "Raster format",
        mdValue:
          "GeoTIFF, reprojected, masked, clipped to Florida, depth and zone-based normalized and resampled to a common grid",
      },
      {
        mdId: "product_rt_md_missing_labels",
        mdLabel: "Missing labels",
        mdValue: "Excluded through a masking / ignore-index mechanism",
      },
    ],
    pdDisplaySources: [
      {
        dsId: "pds_rt_02192023",
        dsLabel: "02192023",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_rt_02192023_input_params",
            dsLabel: "Input Parameters",
            dsDescription: "",
            dsType: "list",
            dsCategroical: false,
            subList: [
              {
                dsId: "pds_rt_02192023_nFLH",
                dsLabel: "Normalized Fluorescence line height (nFLH)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02192023_chlora",
                dsLabel: "Chlorophyll concentration (chlora)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02192023_par",
                dsLabel: "Photosynthetically available radiation (par)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02192023_Kd490",
                dsLabel: "Diffuse attenuation coefficient at 490 nm (Kd490)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02192023_Rrs",
                dsLabel: "Remote Sensing Reflectance",
                dsDescription: "",
                dsType: "list",
                dsCategroical: false,
                subList: [
                  {
                    dsId: "pds_02192023_Rrs443",
                    dsLabel: "Rrs443",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02192023_Rrs469",
                    dsLabel: "Rrs469",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02192023_Rrs488",
                    dsLabel: "Rrs488",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                ],
              },
            ],
          },
          {
            dsId: "pds_rt_02192023_Output",
            dsLabel: "Output",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl: "",
            fileName: "",
          },
        ],
      },
      {
        dsId: "pds_rt_02202023",
        dsLabel: "02202023",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_rt_02202023_input_params",
            dsLabel: "Input Parameters",
            dsDescription: "",
            dsType: "list",
            dsCategroical: false,
            subList: [
              {
                dsId: "pds_rt_02202023_nFLH",
                dsLabel: "Normalized Fluorescence line height (nFLH)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02202023_chlora",
                dsLabel: "Chlorophyll concentration (chlora)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02202023_par",
                dsLabel: "Photosynthetically available radiation (par)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02202023_Kd490",
                dsLabel: "Diffuse attenuation coefficient at 490 nm (Kd490)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02202023_Rrs",
                dsLabel: "Remote Sensing Reflectance",
                dsDescription: "",
                dsType: "list",
                dsCategroical: false,
                subList: [
                  {
                    dsId: "pds_02202023_Rrs443",
                    dsLabel: "Rrs443",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02202023_Rrs469",
                    dsLabel: "Rrs469",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02202023_Rrs488",
                    dsLabel: "Rrs488",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                ],
              },
            ],
          },
          {
            dsId: "pds_rt_02202023_Output",
            dsLabel: "Output",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl: "",
            fileName: "",
          },
        ],
      },
      {
        dsId: "pds_rt_02212023",
        dsLabel: "02212023",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_rt_02212023_input_params",
            dsLabel: "Input Parameters",
            dsDescription: "",
            dsType: "list",
            dsCategroical: false,
            subList: [
              {
                dsId: "pds_rt_02212023_nFLH",
                dsLabel: "Normalized Fluorescence line height (nFLH)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02212023_chlora",
                dsLabel: "Chlorophyll concentration (chlora)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02212023_par",
                dsLabel: "Photosynthetically available radiation (par)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02212023_Kd490",
                dsLabel: "Diffuse attenuation coefficient at 490 nm (Kd490)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02212023_Rrs",
                dsLabel: "Remote Sensing Reflectance",
                dsDescription: "",
                dsType: "list",
                dsCategroical: false,
                subList: [
                  {
                    dsId: "pds_02212023_Rrs443",
                    dsLabel: "Rrs443",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02212023_Rrs469",
                    dsLabel: "Rrs469",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02212023_Rrs488",
                    dsLabel: "Rrs488",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                ],
              },
            ],
          },
          {
            dsId: "pds_rt_02212023_Output",
            dsLabel: "Output",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl:
              "https://tiles.arcgis.com/tiles/LBbVDC0hKPAnLRpO/arcgis/rest/services",
            fileName: "bin_pred_h1_d1_20230221",
          },
        ],
      },
      {
        dsId: "pds_rt_02222023",
        dsLabel: "02222023",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_rt_02222023_input_params",
            dsLabel: "Input Parameters",
            dsDescription: "",
            dsType: "list",
            dsCategroical: false,
            subList: [
              {
                dsId: "pds_rt_02222023_nFLH",
                dsLabel: "Normalized Fluorescence line height (nFLH)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02222023_chlora",
                dsLabel: "Chlorophyll concentration (chlora)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02222023_par",
                dsLabel: "Photosynthetically available radiation (par)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02222023_Kd490",
                dsLabel: "Diffuse attenuation coefficient at 490 nm (Kd490)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02222023_Rrs",
                dsLabel: "Remote Sensing Reflectance",
                dsDescription: "",
                dsType: "list",
                dsCategroical: false,
                subList: [
                  {
                    dsId: "pds_02222023_Rrs443",
                    dsLabel: "Rrs443",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02222023_Rrs469",
                    dsLabel: "Rrs469",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02222023_Rrs488",
                    dsLabel: "Rrs488",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                ],
              },
            ],
          },
          {
            dsId: "pds_rt_02222023_Output",
            dsLabel: "Output",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl: "",
            fileName: "",
          },
        ],
      },
      {
        dsId: "pds_rt_02232023",
        dsLabel: "02232023",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_rt_02232023_input_params",
            dsLabel: "Input Parameters",
            dsDescription: "",
            dsType: "list",
            dsCategroical: false,
            subList: [
              {
                dsId: "pds_rt_02232023_nFLH",
                dsLabel: "Normalized Fluorescence line height (nFLH)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02232023_chlora",
                dsLabel: "Chlorophyll concentration (chlora)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02232023_par",
                dsLabel: "Photosynthetically available radiation (par)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02232023_Kd490",
                dsLabel: "Diffuse attenuation coefficient at 490 nm (Kd490)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02232023_Rrs",
                dsLabel: "Remote Sensing Reflectance",
                dsDescription: "",
                dsType: "list",
                dsCategroical: false,
                subList: [
                  {
                    dsId: "pds_02232023_Rrs443",
                    dsLabel: "Rrs443",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02232023_Rrs469",
                    dsLabel: "Rrs469",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02232023_Rrs488",
                    dsLabel: "Rrs488",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                ],
              },
            ],
          },
          {
            dsId: "pds_rt_02232023_Output",
            dsLabel: "Output",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: true,
            dsUrl: "",
            fileName: "",
          },
        ],
      },
      {
        dsId: "pds_rt_02242023",
        dsLabel: "02242023",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_rt_02242023_input_params",
            dsLabel: "Input Parameters",
            dsDescription: "",
            dsType: "list",
            dsCategroical: false,
            subList: [
              {
                dsId: "pds_rt_02242023_nFLH",
                dsLabel: "Normalized Fluorescence line height (nFLH)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02242023_chlora",
                dsLabel: "Chlorophyll concentration (chlora)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02242023_par",
                dsLabel: "Photosynthetically available radiation (par)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02242023_Kd490",
                dsLabel: "Diffuse attenuation coefficient at 490 nm (Kd490)",
                dsDescription: "",
                dsType: "weblayer",
                dsCategroical: false,
                dsUrl: "",
                fileName: "",
              },
              {
                dsId: "pds_rt_02242023_Rrs",
                dsLabel: "Remote Sensing Reflectance",
                dsDescription: "",
                dsType: "list",
                dsCategroical: false,
                subList: [
                  {
                    dsId: "pds_02242023_Rrs443",
                    dsLabel: "Rrs443",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02242023_Rrs469",
                    dsLabel: "Rrs469",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                  {
                    dsId: "pds_02242023_Rrs488",
                    dsLabel: "Rrs488",
                    dsDescription: "",
                    dsType: "weblayer",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "",
                  },
                ],
              },
            ],
          },
          {
            dsId: "pds_rt_02242023_Output",
            dsLabel: "Output",
            dsDescription: "",
            dsType: "weblayer",
            dsCategroical: false,
            dsUrl: "",
            fileName: "",
          },
        ],
      },
    ],
  },
  {
    pdId: "product_swgw",
    pdLabel: "Surface Water Discharge / Ground Water Level",
    isPdLogoIcon: true,
    pdlogoUrl: "/icons/blue-map.png",
    pdLegendCategories: [],
    pdDescription: "",
    pdMetadata: [],
    pdDisplaySources: [
      {
        dsId: "pds_station_wise_historical_data",
        dsLabel: "Station Wise Historical Data",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_1GW_300740084293001",
            dsLabel: "1GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1KB9NAAMLeKZ1hTJQqn8jRvRXkEzaTDiP/view?usp=drive_link",
          },
          {
            dsId: "pds_2GW_291100082010003",
            dsLabel: "2GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1LGDD5DPtX0PsTg0hTCmtVA9ufGR1D5kV/view?usp=drive_link",
          },
          {
            dsId: "pds_3GW_284551082345301",
            dsLabel: "3GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1bkIKlvb9ZiAJbkgHQIBM-DPuS5xcJ8k3/view?usp=drive_link",
          },
          {
            dsId: "pds_4GW_283249081053201",
            dsLabel: "4GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1T2O9GpZhleoaCYg_aQgYkh5uprOLLIP0/view?usp=drive_link",
          },
          {
            dsId: "pds_5GW_282623081153801",
            dsLabel: "5GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1fbAEC2NBL2FHO2Z0N8I1QK0sg7L9CfM-/view?usp=drive_link",
          },
          {
            dsId: "pds_6GW_282202081384601",
            dsLabel: "6GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1aau2TiXv1PuidECy0hfreIWKgJ-2eLKr/view?usp=drive_link",
          },
          {
            dsId: "pds_7GW_281714081093001",
            dsLabel: "7GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1PA2JKEMNH0bh7BD9yFkwPRaMIZ-CE0oZ/view?usp=sharing",
          },
          {
            dsId: "pds_8GW_281558082264601",
            dsLabel: "8GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1jK5ZQd0jdfbNIVAsXpphsDN3WKq3U-Nm/view?usp=sharing",
          },
          {
            dsId: "pds_9GW_275843082474201",
            dsLabel: "9GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1UC-nXJJEtbmrhYASTx0m4xzt_Hoc6XwZ/view?usp=sharing",
          },
          {
            dsId: "pds_10GW_273156081451401",
            dsLabel: "10GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1WqlAlwnQxohnR9oJNkpBvUfGyRJSp1qV/view?usp=sharing",
          },
          {
            dsId: "pds_11GW_272655080401601",
            dsLabel: "11GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1AqesiMCAhqvjHdZioGWiOR9fSDkB8MBo/view?usp=sharing",
          },
          {
            dsId: "pds_12GW_272504081120101",
            dsLabel: "12GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1wXph-HwX6C-P8BrBNNzWgAx85GHk2Gkj/view?usp=sharing",
          },
          {
            dsId: "pds_13GW_272427080240201",
            dsLabel: "13GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1PfZB7XYAe5jMaZTeG4r9m5ff0nhHKGtz/view?usp=sharing",
          },
          {
            dsId: "pds_14GW_271618080245801",
            dsLabel: "14GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1Ix6b87Wk94ROFcS02mfNPLvuCAZeeFrU/view?usp=sharing",
          },
          {
            dsId: "pds_15GW_271413080311201",
            dsLabel: "15GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1OjFuyMQRGuV4CpEkZXtVkGH__ET5zzb0/view?usp=sharing",
          },
          {
            dsId: "pds_16GW_270835080105801",
            dsLabel: "16GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1bb2CZF9Aoc3SKaYu0-kiOEz6eu3x1h-x/view?usp=sharing",
          },
          {
            dsId: "pds_17GW_270609080163401",
            dsLabel: "17GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/14n1L_QoRFwiiCI-dIFL1efcNW_Cr44Vm/view?usp=sharing",
          },
          {
            dsId: "pds_18GW_270157081203101",
            dsLabel: "18GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/196qoRzA7pHDAIN6tsjAjfbvI6fkAs1EV/view?usp=sharing",
          },
          {
            dsId: "pds_19GW_270137082235301",
            dsLabel: "19GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1ZuLozcR6ewnLa31EE3mf6HXiF50i-B_n/view?usp=sharing",
          },
          {
            dsId: "pds_20GW_270124080280202",
            dsLabel: "20GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1zkp1by7W3bkKrj21RcDaaLyT_d8LExT_/view?usp=sharing",
          },
          {
            dsId: "pds_21GW_265812080053901",
            dsLabel: "21GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1Eum3oFG5FC8ccPlR0mRlmbfzpo3gZtEI/view?usp=sharing",
          },
          {
            dsId: "pds_22GW_265725080141801",
            dsLabel: "22GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1KM3iPrtVY64fAwuBUOsmdSK24SL3pqGf/view?usp=sharing",
          },
          {
            dsId: "pds_23GW_265633080203001",
            dsLabel: "23GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1N0X9ith_9sUmfVlJOFe4l6En1MI4ROO6/view?usp=sharing",
          },
          {
            dsId: "pds_24GW_265138082002201",
            dsLabel: "24GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/11E0w0OanFXybSf_M7ewoIsijCaPxXa_3/view?usp=sharing",
          },
          {
            dsId: "pds_25GW_264941081321301",
            dsLabel: "25GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1D3tzPOnGxTb7eHs0dRFBg5d7MxiInJrd/view?usp=sharing",
          },
          {
            dsId: "pds_26GW_264755081460802",
            dsLabel: "26GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1Te2dhLXGpXbFMX2CTaWRAnBt-GP3Sanc/view?usp=sharing",
          },
          {
            dsId: "pds_27GW_264235081310602",
            dsLabel: "27GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/135iHXatySPd3Thi2YXt5qwduaSQeAAIk/view?usp=sharing",
          },
          {
            dsId: "pds_28GW_264235081310601",
            dsLabel: "28GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1RKwX_5fpJI5mHV7zW419FnzGCkI0h7qd/view?usp=sharing",
          },
          {
            dsId: "pds_29GW_264123080053801",
            dsLabel: "29GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1FRYaph63NHQ2bRO28fFqO30Zg0Lf4Kqi/view?usp=sharing",
          },
          {
            dsId: "pds_30GW_263532081592201",
            dsLabel: "30GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1f1HATSDq_LXGHiX_NOry3X1xa-orCS2o/view?usp=sharing",
          },
          {
            dsId: "pds_31GW_263440082022001",
            dsLabel: "31GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1A-j3RED4Frm64RRvXlbJknqCcx6L5q0s/view?usp=sharing",
          },
          {
            dsId: "pds_32GW_263335081394301",
            dsLabel: "32GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1US4GpwWDDbq4sfNwmZyoSuOZQmyaOwxr/view?usp=sharing",
          },
          {
            dsId: "pds_33GW_263323081522401",
            dsLabel: "33GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1sB2nJKDwL7qcnpB2Svmdp9Dt1uvZfgJa/view?usp=sharing",
          },
          {
            dsId: "pds_34GW_263041081433103",
            dsLabel: "34GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1rLsiX67Avx9eXxnChLI_llfgimNm4U01/view?usp=sharing",
          },
          {
            dsId: "pds_35GW_263041081433102",
            dsLabel: "35GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/15hLNoO2Kw-Uef8XRZiFwZX7pcD5y_-VV/view?usp=sharing",
          },
          {
            dsId: "pds_36GW_263035081073501",
            dsLabel: "36GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/11ARjdn77bny0Q1tJ90uWMQfAtCJNU1PW/view?usp=sharing",
          },
          {
            dsId: "pds_37GW_262724081260701",
            dsLabel: "37GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1qfv-sO6LBd2ngFtqDF0ER1pmGD5L951r/view?usp=sharing",
          },
          {
            dsId: "pds_38GW_262711081413701",
            dsLabel: "38GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1CAOvoGtiI-2PzdEW7RXSDQVf17EhH9uP/view?usp=sharing",
          },
          {
            dsId: "pds_39GW_262703081340201",
            dsLabel: "39GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1zn8oCpU8QG8awcfkcieXcl1Zm1OzKpJM/view?usp=sharing",
          },
          {
            dsId: "pds_40GW_252425080320001",
            dsLabel: "40GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1reDUw6dNeqTp9tUv4ucYOu23e00gNWl_/view?usp=sharing",
          },
          {
            dsId: "pds_41GW_252115080293701",
            dsLabel: "41GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1TIh1D7yegdxAbjSuEsJXmcmN0GVgB5v1/view?usp=sharing",
          },
          {
            dsId: "pds_42GW_251922080340701",
            dsLabel: "42GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1DUl7ienMfp8DVBoQHanA_0wOkqBeyPyR/view?usp=sharing",
          },
          {
            dsId: "pds_43GW_274812081190301",
            dsLabel: "43GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1niPe9c2-U46S_RSpppW9uazFYJ8cJKQd/view?usp=sharing",
          },
          {
            dsId: "pds_44GW_272313080182701",
            dsLabel: "44GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1-WcapTLyZKhW_rC745iwlxorQD4e_8BY/view?usp=sharing",
          },
          {
            dsId: "pds_45GW_282434081283102",
            dsLabel: "45GW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://drive.google.com/file/d/1K0-afC9POmJPtLk6_f5V1GtqtdTuMkTI/view?usp=drive_link",
          },
        ],
      },
      {
        dsId: "pds_ai_model_results",
        dsLabel: "AI Model Results",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_1SW_2228500",
            dsLabel: "1SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1906801698#gid=1906801698",
          },
          {
            dsId: "pds_2SW_2231000",
            dsLabel: "2SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1515519539#gid=1515519539",
          },
          {
            dsId: "pds_3SW_2231291",
            dsLabel: "3SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=867625297#gid=867625297",
          },
          {
            dsId: "pds_4SW_2232000",
            dsLabel: "4SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=531153350#gid=531153350",
          },
          {
            dsId: "pds_5SW_2232500",
            dsLabel: "5SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1642410471#gid=1642410471",
          },
          {
            dsId: "pds_6SW_2234435",
            dsLabel: "6SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=318225688#gid=318225688",
          },
          {
            dsId: "pds_7SW_2235000",
            dsLabel: "7SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=675679849#gid=675679849",
          },
          {
            dsId: "pds_8SW_2246000",
            dsLabel: "8SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=273350603#gid=273350603",
          },
          {
            dsId: "pds_9SW_2253000",
            dsLabel: "9SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1062528300#gid=1062528300",
          },
          {
            dsId: "pds_10SW_2257000",
            dsLabel: "10SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1799101364#gid=1799101364",
          },
          {
            dsId: "pds_11SW_2270500",
            dsLabel: "11SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1937814917#gid=1937814917",
          },
          {
            dsId: "pds_12SW_2277600",
            dsLabel: "12SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=105056228#gid=105056228",
          },
          {
            dsId: "pds_13SW_2288800",
            dsLabel: "13SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1824768827#gid=1824768827",
          },
          {
            dsId: "pds_14SW_2291597",
            dsLabel: "14SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1616660107#gid=1616660107",
          },
          {
            dsId: "pds_15SW_2292900",
            dsLabel: "15SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=251554678#gid=251554678",
          },
          {
            dsId: "pds_16SW_2293230",
            dsLabel: "16SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1717945774#gid=1717945774",
          },
          {
            dsId: "pds_17SW_2297100",
            dsLabel: "17SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=530133154#gid=530133154",
          },
          {
            dsId: "pds_18SW_2298880",
            dsLabel: "18SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=851351010#gid=851351010",
          },
          {
            dsId: "pds_19SW_2299950",
            dsLabel: "19SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1558749876#gid=1558749876",
          },
          {
            dsId: "pds_20SW_2301500",
            dsLabel: "20SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=69021748#gid=69021748",
          },
          {
            dsId: "pds_21SW_2310947",
            dsLabel: "21SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=948859219#gid=948859219",
          },
          {
            dsId: "pds_22SW_2312000",
            dsLabel: "22SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=768714374#gid=768714374",
          },
          {
            dsId: "pds_23SW_2312500",
            dsLabel: "23SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=842895277#gid=842895277",
          },
          {
            dsId: "pds_24SW_2312600",
            dsLabel: "24SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=728020690#gid=728020690",
          },
          {
            dsId: "pds_25SW_2312700",
            dsLabel: "25SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=813430426#gid=813430426",
          },
          {
            dsId: "pds_26SW_2315500",
            dsLabel: "26SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=89807819#gid=89807819",
          },
          {
            dsId: "pds_27SW_2317620",
            dsLabel: "27SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=534457149#gid=534457149",
          },
          {
            dsId: "pds_28SW_2320700",
            dsLabel: "28SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1013847649#gid=1013847649",
          },
          {
            dsId: "pds_29SW_2322800",
            dsLabel: "29SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1464424369#gid=1464424369",
          },
          {
            dsId: "pds_30SW_2323500",
            dsLabel: "30SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1032374228#gid=1032374228",
          },
          {
            dsId: "pds_31SW_2323592",
            dsLabel: "31SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1815043599#gid=1815043599",
          },
          {
            dsId: "pds_32SW_2326000",
            dsLabel: "32SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=781424453#gid=781424453",
          },
          {
            dsId: "pds_33SW_2326900",
            dsLabel: "33SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=2007822284#gid=2007822284",
          },
          {
            dsId: "pds_34SW_2328522",
            dsLabel: "34SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=147389939#gid=147389939",
          },
          {
            dsId: "pds_35SW_2330100",
            dsLabel: "35SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=772428805#gid=772428805",
          },
          {
            dsId: "pds_36SW_2358000",
            dsLabel: "36SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=2145169837#gid=2145169837",
          },
          {
            dsId: "pds_37SW_2358789",
            dsLabel: "37SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=990389826#gid=990389826",
          },
          {
            dsId: "pds_38SW_2359000",
            dsLabel: "38SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=266652375#gid=266652375",
          },
          {
            dsId: "pds_39SW_2359500",
            dsLabel: "39SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=732952519#gid=732952519",
          },
          {
            dsId: "pds_40SW_2365769",
            dsLabel: "40SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=435821411#gid=435821411",
          },
          {
            dsId: "pds_41SW_2366000",
            dsLabel: "41SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=1699569042#gid=1699569042",
          },
          {
            dsId: "pds_42SW_2366500",
            dsLabel: "42SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=917198444#gid=917198444",
          },
          {
            dsId: "pds_43SW_2368000",
            dsLabel: "43SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=132486408#gid=132486408",
          },
          {
            dsId: "pds_44SW_2370000",
            dsLabel: "44SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=222182653#gid=222182653",
          },
          {
            dsId: "pds_45SW_2376293",
            dsLabel: "45SW",
            dsDescription: "",
            dsType: "excel",
            dsCategroical: false,
            dsUrl:
              "https://docs.google.com/spreadsheets/d/12YBEzp7ATUU1bZmmRutQHDCPm5bkVBpt/edit?gid=830245369#gid=830245369",
          },
        ],
      },
    ],
  },
  {
    pdId: "product_bmp",
    pdLabel: "BMP Modeling Study",
    isPdLogoIcon: true,
    pdlogoUrl: "/icons/green-map.png",
    pdLegendCategories: [],
    pdDescription: "",
    pdMetadata: [],
    pdDisplaySources: [
      {
        dsId: "pds_study_area",
        dsLabel: "Study Area",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_boundary",
            dsLabel: "Boundary",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "boundary.geojson",
          },
          {
            dsId: "pds_buck_island_boundary",
            dsLabel: "Buck Island Boundary",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "buck_island_boundary.geojson",
          },
        ],
      },
      {
        dsId: "pds_wells",
        dsLabel: "Wells",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_pumping",
            dsLabel: "Pumping",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "pumping.geojson",
          },
          {
            dsId: "pds_observation",
            dsLabel: "Observation",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "observation.geojson",
          },
          {
            dsId: "pds_water_quality",
            dsLabel: "Water Quality",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "water_quality.geojson",
          },
        ],
      },
      {
        dsId: "pds_maps",
        dsLabel: "Maps",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_topography",
            dsLabel: "Topography",
            dsDescription: "",
            dsType: "raster",
            dsCategroical: false,
            dsUrl: "",
            fileName: "topography",
          },
          {
            dsId: "pds_river",
            dsLabel: "River",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "river.geojson",
          },
          {
            dsId: "pds_k",
            dsLabel: "K",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "k.geojson",
          },
          {
            dsId: "pds_bedrock",
            dsLabel: "Bedrock (Raster)",
            dsDescription: "",
            dsType: "raster",
            dsCategroical: false,
            dsUrl: "",
            fileName: "bedrock",
          },
          {
            dsId: "pds_initial_starting_head",
            dsLabel: "Initial Starting Head",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "initial_starting_head.geojson",
          },
        ],
      },
      {
        dsId: "pds_model_setup",
        dsLabel: "Model Setup",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_boundary_condition",
            dsLabel: "Boundary Condition",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "boundary_condition.geojson",
          },
          {
            dsId: "pds_grid",
            dsLabel: "GRID",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "grid.geojson",
          },
          {
            dsId: "pds_inflow",
            dsLabel: "Inflow",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "inflow.geojson",
          },
          {
            dsId: "pds_outflow",
            dsLabel: "Outflow",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            dsUrl: "",
            fileName: "outflow.geojson",
          },
        ],
      },
      {
        dsId: "pds_model_results",
        dsLabel: "Model Results",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_gw_elevation_steady_state",
            dsLabel: "Groundwater Elevation - Steady State",
            dsDescription: "",
            dsType: "list",
            dsCategroical: false,
            subList: [
              {
                dsId: "pds_gwess_outline",
                dsLabel: "Outline",
                dsDescription: "",
                dsType: "geojson",
                dsCategroical: false,
                dsUrl: "",
                fileName: "steadystate.geojson",
              },
              {
                dsId: "pds_calibration",
                dsLabel: "Calibration",
                dsDescription: "",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/175ex1CvdwvZDivJEmDpACAjtiv7vtdti/edit?usp=sharing&ouid=100448471119553937842&rtpof=true&sd=true",
              },
              {
                dsId: "pds_validation",
                dsLabel: "Validation",
                dsDescription: "",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/1q9kC2yq43Ny3kaW-aI0KIB-kyNHTSdrj/edit?usp=sharing&ouid=100448471119553937842&rtpof=true&sd=true",
              },
            ],
          },
          {
            dsId: "pds_gw_elevation_transient",
            dsLabel: "Groundwater Elevation - Transient",
            dsDescription: "",
            dsType: "list",
            dsCategroical: false,
            subList: [
              {
                dsId: "pds_transient_outline",
                dsLabel: "Outline",
                dsDescription: "",
                dsType: "geojson",
                dsCategroical: false,
                dsUrl: "",
                fileName: "transient.geojson",
              },
              {
                dsId: "pds_transient",
                dsLabel: "Transient",
                dsDescription: "",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/1RS4yEa7PnYqwsS5O_hrACBUn8Xs9K6N4/edit?usp=sharing&ouid=100448471119553937842&rtpof=true&sd=true",
              },
            ],
          },
          {
            dsId: "pds_water_quality",
            dsLabel: "Water Quality",
            dsDescription: "",
            dsType: "list",
            dsCategroical: false,
            subList: [
              {
                dsId: "pds_wq_sw1",
                dsLabel: "SW1",
                dsDescription: "High nitrate levels (6-7 mg/L)",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/16i-uDK0-SW074rWMMyy2JFHV5VxTQkJ8/edit#gid=80388670",
              },
              {
                dsId: "pds_wq_sw2",
                dsLabel: "SW2",
                dsDescription: "High nitrate levels (4-7 mg/L)",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/16i-uDK0-SW074rWMMyy2JFHV5VxTQkJ8/edit#gid=1395270900",
              },
              {
                dsId: "pds_wq_sw4",
                dsLabel: "SW4",
                dsDescription: "Low nitrate levels",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/16i-uDK0-SW074rWMMyy2JFHV5VxTQkJ8/edit#gid=45723149",
              },
              {
                dsId: "pds_wq_sw5",
                dsLabel: "SW5",
                dsDescription: "Very low nitrate levels",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/16i-uDK0-SW074rWMMyy2JFHV5VxTQkJ8/edit#gid=1738159344",
              },
              {
                dsId: "pds_wq_sw6",
                dsLabel: "SW6",
                dsDescription: "Low nitrate levels",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/16i-uDK0-SW074rWMMyy2JFHV5VxTQkJ8/edit#gid=1101431023",
              },
              {
                dsId: "pds_wq_sw7",
                dsLabel: "SW7",
                dsDescription: "Very Low nitrate levels",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/16i-uDK0-SW074rWMMyy2JFHV5VxTQkJ8/edit#gid=1996146960",
              },
              {
                dsId: "pds_wq_sw8",
                dsLabel: "SW8",
                dsDescription: "Very Low nitrate levels",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/16i-uDK0-SW074rWMMyy2JFHV5VxTQkJ8/edit#gid=835797608",
              },
              {
                dsId: "pds_wq_sw9",
                dsLabel: "SW9",
                dsDescription: "Very Low nitrate levels",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/16i-uDK0-SW074rWMMyy2JFHV5VxTQkJ8/edit#gid=512927320",
              },
              {
                dsId: "pds_wq_sw10",
                dsLabel: "SW10",
                dsDescription: "Very Low nitrate levels",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/16i-uDK0-SW074rWMMyy2JFHV5VxTQkJ8/edit#gid=196383291",
              },
              {
                dsId: "pds_wq_grove",
                dsLabel: "Grove",
                dsDescription: "Very Low nitrate levels",
                dsType: "excel",
                dsCategroical: false,
                dsUrl:
                  "https://docs.google.com/spreadsheets/d/16i-uDK0-SW074rWMMyy2JFHV5VxTQkJ8/edit#gid=1066857637",
              },
            ],
          },
        ],
      },
      {
        dsId: "pds_scenarios",
        dsLabel: "Scenarios",
        dsDescription: "",
        dsType: "list",
        dsCategroical: false,
        subList: [
          {
            dsId: "pds_exisisting_condition",
            dsLabel: "Existing Condition",
            dsDescription: "",
            dsType: "list",
            dsCategroical: false,
            subList: [
              {
                dsId: "pds_ec_irrigation",
                dsLabel: "Irrigation",
                dsDescription: "",
                dsType: "geojson",
                dsCategroical: false,
                dsUrl: "",
                fileName: "irrigation.geojson",
              },
              {
                dsId: "pds_ec_fertilization",
                dsLabel: "Fertilization",
                dsDescription: "",
                dsType: "list",
                dsCategroical: false,
                subList: [
                  {
                    dsId: "pds_ec_fertilization_pasture",
                    dsLabel: "Pasture",
                    dsDescription: "",
                    dsType: "geojson",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "fertpast.geojson",
                  },
                  {
                    dsId: "pds_ec_fertilization_nodes",
                    dsLabel: "Nodes",
                    dsDescription: "",
                    dsType: "geojson",
                    dsCategroical: false,
                    dsUrl: "",
                    fileName: "nodes.geojson",
                  },
                ],
              },
              {
                dsId: "pds_ec_results",
                dsLabel: "Results (N)",
                dsDescription: "",
                dsType: "list",
                dsCategroical: false,
                subList: [
                  {
                    dsId: "pds_ec_results_smel",
                    dsLabel: "South Marsh East Lykes",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=349485447#gid=349485447",
                  },
                  {
                    dsId: "pds_ec_results_w6",
                    dsLabel: "W6",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=963640838#gid=963640838",
                  },
                  {
                    dsId: "pds_ec_results_smc",
                    dsLabel: "South Marsh Center",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=166517616#gid=166517616",
                  },
                  {
                    dsId: "pds_ec_results_smw",
                    dsLabel: "South Marsh West",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=1872081315#gid=1872081315",
                  },
                  {
                    dsId: "pds_ec_results_770_east",
                    dsLabel: "770 East",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=561784198#gid=561784198",
                  },
                  {
                    dsId: "pds_ec_results_wmc",
                    dsLabel: "West Marsh Center",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=568891967#gid=568891967",
                  },
                  {
                    dsId: "pds_ec_results_wms",
                    dsLabel: "West Marsh South",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=752529518#gid=752529518",
                  },
                  {
                    dsId: "pds_stf",
                    dsLabel: "Stargrass Field",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=712630543#gid=712630543",
                  },
                  {
                    dsId: "pds_ec_results_wmn",
                    dsLabel: "West Marsh North",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=1765172736#gid=1765172736",
                  },
                  {
                    dsId: "pds_ec_results_tw",
                    dsLabel: "Tropical West",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=117893368#gid=117893368",
                  },
                  {
                    dsId: "pds_ec_results_bfn",
                    dsLabel: "Bull Field North",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=2035059955#gid=2035059955",
                  },
                  {
                    dsId: "pds_ec_results_euc",
                    dsLabel: "Eucalyptus",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=641990813#gid=641990813",
                  },
                  {
                    dsId: "pds_ec_results_tes",
                    dsLabel: "Tropical East South",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=1925285281#gid=1925285281",
                  },
                  {
                    dsId: "pds_ec_results_skn",
                    dsLabel: "South Kuhn",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=989782872#gid=989782872",
                  },
                  {
                    dsId: "pds_ec_results_wrp_emn",
                    dsLabel: "WRP East Marsh North",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=1796455500#gid=1796455500",
                  },
                  {
                    dsId: "pds_ec_results_shop_field",
                    dsLabel: "Shop Field",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=32693183#gid=32693183",
                  },
                  {
                    dsId: "pds_ec_results_ems",
                    dsLabel: "East Marsh South",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=1807020016#gid=1807020016",
                  },
                  {
                    dsId: "pds_ec_results_grove",
                    dsLabel: "Grove",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=565410006#gid=565410006",
                  },
                  {
                    dsId: "pds_ec_results_800_acres_1",
                    dsLabel: "800 Acres #1",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=656741039#gid=656741039",
                  },
                  {
                    dsId: "pds_ec_results_s5",
                    dsLabel: "S5",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=1345317116#gid=1345317116",
                  },
                  {
                    dsId: "pds_ec_results_ceiling_3",
                    dsLabel: "Ceiling #3",
                    dsDescription: "",
                    dsType: "excel",
                    dsCategroical: false,
                    dsUrl:
                      "https://docs.google.com/spreadsheets/d/1mcsevtWNJWn7JdMHo7gjxzOnefCkhNNY/edit?gid=471606032#gid=471606032",
                  },
                ],
              },
            ],
          },
          {
            dsId: "pds_fertilizer_management",
            dsLabel: "Fertilizer Management",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            fileName: "N-OBS.json",
            dsUrl: "",
          },
          {
            dsId: "pds_irrigation_management",
            dsLabel: "Irrigation Management",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            fileName: "",
            dsUrl: "",
          },
          {
            dsId: "pds_pasture_management",
            dsLabel: "Pasture Management",
            dsDescription: "",
            dsType: "geojson",
            dsCategroical: false,
            fileName: "",
            dsUrl: "",
          },
        ],
      },
    ],
  },
];
