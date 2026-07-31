import { createBrowserRouter } from "react-router-dom";

import AppShell from "../components/layout/AppShell";
import AddClothing from "../pages/AddClothing";
import Home from "../pages/Home";
import Wardrobe from "../pages/Wardrobe";
import Outfits from "../pages/Outfits";
import Laundry from "../pages/Laundry";
import Statistics from "../pages/Statistics";
import Settings from "../pages/Settings";
import ClothingDetails from "../pages/ClothingDetails";
import EditClothing from "../pages/EditClothing";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <Home /> },
      { path: "wardrobe", element: <Wardrobe /> },
      { path: "outfits", element: <Outfits /> },
      { path: "laundry", element: <Laundry /> },
      { path: "statistics", element: <Statistics /> },
      { path: "settings", element: <Settings /> },
      {path: "wardrobe/new",element: <AddClothing />},
      {path: "wardrobe/:id",element: <ClothingDetails />},
      {path: "wardrobe/:id/edit",element: <EditClothing />,
},
    ],
  },
]);