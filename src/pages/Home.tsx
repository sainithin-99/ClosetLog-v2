import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Page from "../components/ui/Page";
import SectionTitle from "../components/ui/SectionTitle";

export default function Home() {
  return (
    <Page>
      <SectionTitle
        title="Welcome 👋"
        subtitle="Your digital wardrobe."
      />

      <Card>
        <h3 className="text-lg font-semibold">
          ClosetLog V2
        </h3>

        <p className="mt-2 text-neutral-500">
          Organize your clothes, create outfits,
          track laundry, and build your perfect
          wardrobe.
        </p>

        <Button className="mt-6">
          Add Your First Item
        </Button>
      </Card>
    </Page>
  );
}