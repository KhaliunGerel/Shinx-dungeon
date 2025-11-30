/* eslint-disable react-refresh/only-export-components */
import { ShoppingBag, Hammer, Package, Skull } from "lucide-react";
import { useGameContext } from "../../context/app.contexts";

// Village NPCs
export const villagePOIs = [
  { x: 100, y: 150, type: "shop", label: "Shop", icon: ShoppingBag },
  { x: -100, y: 150, type: "blacksmith", label: "Blacksmith", icon: Hammer },
  { x: 0, y: 100, type: "nftshop", label: "NFT Shop", icon: Package },
  { x: 0, y: 400, type: "dungeon", label: "Dungeon", icon: Skull },
];

const Village = () => {
  const { gameWidth } = useGameContext();

  return (
    <>
      {/* Village POIs */}
      {villagePOIs.map((poi, i) => (
        <div
          key={i}
          className="absolute w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center border-2 border-gray-500"
          style={{
            left: gameWidth / 2 - poi.x - 24,
            right: poi.x,
            top: poi.y - 24,
          }}
        >
          <poi.icon className="w-6 h-6 text-white" />
        </div>
      ))}
    </>
  );
};

export default Village;
