import Page from "../components/ui/Page";
import SectionTitle from "../components/ui/SectionTitle";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function Home() {
  return (
    <Page>
      <SectionTitle
        title="Welcome 👋"
        subtitle="ClosetLog Version 2"
      />

      <Card>
        <p className="mb-4">
          Your wardrobe journey starts here.
        </p>

        <Button>Get Started</Button>
      </Card>
    </Page>
  );
}