import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Landing } from "./pages/Landing";
import { TransitionDashboard } from "./pages/TransitionDashboard";
import { VoiceGateway } from "./pages/VoiceGateway";
import { EquipmentRental } from "./pages/EquipmentRental";
import { AutomatedVault } from "./pages/AutomatedVault";
import { LocalTips } from "./pages/LocalTips";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { path: "dashboard", Component: TransitionDashboard },
      { path: "farmer", Component: VoiceGateway },
      { path: "equipment", Component: EquipmentRental },
      { path: "vault", Component: AutomatedVault },
      { path: "tips", Component: LocalTips },
    ],
  },
]);