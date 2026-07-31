import { createBrowserRouter } from "react-router-dom";

import AppShell from "../components/layout/AppShell";

import Home from "../pages/Home";
import Wardrobe from "../pages/Wardrobe";
import AddClothing from "../pages/AddClothing";
import ClothingDetails from "../pages/ClothingDetails";
import EditClothing from "../pages/EditClothing";

import Outfits from "../pages/Outfits";
import CreateOutfit from "../pages/CreateOutfit";

import Laundry from "../pages/Laundry";
import Statistics from "../pages/Statistics";
import Settings from "../pages/Settings";
import OutfitDetails from "../pages/OutfitDetails";
import EditOutfit from "../pages/EditOutfit";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <Home />,
      },

      {
        path: "wardrobe",
        element: <Wardrobe />,
      },
      {
        path: "wardrobe/new",
        element: <AddClothing />,
      },
      {
        path: "wardrobe/:id",
        element: <ClothingDetails />,
      },
      {
        path: "wardrobe/:id/edit",
        element: <EditClothing />,
      },

      {
        path: "outfits",
        element: <Outfits />,
      },
      {
        path: "outfits/new",
        element: <CreateOutfit />,
      },

      {
        path: "laundry",
        element: <Laundry />,
      },
      {
        path: "statistics",
        element: <Statistics />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
      {
        path: "outfits/:id",
        element: <OutfitDetails />,
        },
        {
        path: "outfits/:id/edit",
        element: <EditOutfit />,
},
    ],
  },
]);