import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  Shirt,
  Sparkles,
  Plus,
} from "lucide-react";

import Page from "../components/ui/Page";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

import DashboardHero from "../components/home/DashboardHero";
import InsightCard from "../components/home/InsightCard";

import { useWardrobe } from "../features/wardrobe/hooks";

export default function Home() {
  const navigate = useNavigate();
  const { items } = useWardrobe();

  const stats = useMemo(() => {
    return {
      total: items.length,
      favorites: items.filter((item) => item.favorite).length,
      brands: new Set(items.map((item) => item.brand)).size,
    };
  }, [items]);

  const recentItems = useMemo(() => {
    return [...items].slice(0, 3);
  }, [items]);

  return (
    <Page>
      <div className="space-y-8">
        <DashboardHero />

        <div className="grid grid-cols-2 gap-4">
          <StatCard
            icon={<Shirt size={24} />}
            title="Items"
            value={stats.total}
          />

          <StatCard
            icon={<Heart size={24} />}
            title="Favorites"
            value={stats.favorites}
          />

          <StatCard
            icon={<Sparkles size={24} />}
            title="Brands"
            value={stats.brands}
          />

          <Card className="flex items-center justify-center">
            <button
              onClick={() => navigate("/wardrobe/new")}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-white transition active:scale-95"
            >
              <Plus size={24} />
            </button>
          </Card>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InsightCard
            title="Wardrobe Status"
            value={
              stats.total > 0
                ? "Looking Good"
                : "Getting Started"
            }
          />

          <InsightCard
            title="Unique Brands"
            value={`${stats.brands}`}
          />
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold">
            Quick Actions
          </h2>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">
                  Add Clothing
                </h3>

                <p className="text-sm text-neutral-500">
                  Add a new wardrobe item.
                </p>
              </div>

              <Button
                onClick={() => navigate("/wardrobe/new")}
              >
                <ArrowRight size={18} />
              </Button>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">
                  View Wardrobe
                </h3>

                <p className="text-sm text-neutral-500">
                  Browse your collection.
                </p>
              </div>

              <Button
                onClick={() => navigate("/wardrobe")}
              >
                <ArrowRight size={18} />
              </Button>
            </div>
          </Card>
        </div>

        <div>
          <h2 className="mb-4 text-xl font-bold">
            Recent Items
          </h2>

          {recentItems.length === 0 ? (
            <Card>
              <p className="text-neutral-500">
                No clothing added yet.
              </p>
            </Card>
          ) : (
            <div className="space-y-3">
              {recentItems.map((item) => (
                <Card
                  key={item.id}
                  className="flex items-center gap-4"
                >
                  <div className="h-16 w-16 overflow-hidden rounded-2xl bg-neutral-100">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-3xl">
                        👕
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold">
                      {item.name}
                    </h3>

                    <p className="text-sm text-neutral-500">
                      {item.brand}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </Page>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: number;
}

function StatCard({
  icon,
  title,
  value,
}: StatCardProps) {
  return (
    <Card className="p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between">
        <div className="rounded-2xl bg-neutral-100 p-3">
          {icon}
        </div>

        <span className="text-3xl font-bold">
          {value}
        </span>
      </div>

      <p className="mt-5 text-sm font-medium text-neutral-500">
        {title}
      </p>
    </Card>
  );
}