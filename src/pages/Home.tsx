import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  Plus,
  Shirt,
} from "lucide-react";

import Page from "../components/ui/Page";
import Card from "../components/ui/Card";

import DashboardHero from "../components/home/DashboardHero";

import { useWardrobe } from "../features/wardrobe/hooks";

export default function Home() {
  const navigate = useNavigate();
  const { items } = useWardrobe();

  const stats = useMemo(() => {
    return {
      total: items.length,
      favorites: items.filter((item) => item.favorite).length,
    };
  }, [items]);

  const recentItems = useMemo(() => {
    return [...items].slice(0, 5);
  }, [items]);

  return (
    <Page>
      <div className="space-y-8">

        <DashboardHero />

        {/* Statistics */}

        <div className="grid grid-cols-2 gap-4">

          <StatCard
            icon={<Shirt size={24} />}
            title="Total Clothes"
            value={stats.total}
          />

          <StatCard
            icon={<Heart size={24} />}
            title="Favorites"
            value={stats.favorites}
          />

        </div>

        {/* Quick Actions */}

        <div>

          <h2 className="mb-4 text-xl font-bold">
            Quick Actions
          </h2>

          <div className="grid grid-cols-2 gap-4">

            <ActionCard
              title="Add Clothing"
              subtitle="Capture new item"
              icon={<Plus size={26} />}
              onClick={() => navigate("/wardrobe/new")}
            />

            <ActionCard
              title="Wardrobe"
              subtitle="Browse collection"
              icon={<Shirt size={26} />}
              onClick={() => navigate("/wardrobe")}
            />

          </div>

        </div>

        {/* Recent */}

        <div>

          <h2 className="mb-4 text-xl font-bold">
            Recently Added
          </h2>

          {recentItems.length === 0 ? (

            <Card className="p-6">

              <p className="text-neutral-500">
                Your wardrobe is empty.
              </p>

            </Card>

          ) : (

            <div className="space-y-3">

              {recentItems.map((item) => (

                <Card
                  key={item.id}
                  className="flex items-center gap-4 p-4"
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

interface ActionCardProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onClick: () => void;
}

function ActionCard({
  title,
  subtitle,
  icon,
  onClick,
}: ActionCardProps) {
  return (
    <Card
      onClick={onClick}
      className="cursor-pointer p-5 transition-all duration-300 active:scale-95"
    >

      <div className="flex flex-col gap-6">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          {icon}
        </div>

        <div>

          <h3 className="text-lg font-semibold">
            {title}
          </h3>

          <p className="mt-1 text-sm text-neutral-500">
            {subtitle}
          </p>

        </div>

      </div>

    </Card>
  );
}