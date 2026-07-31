import { useParams } from "react-router-dom";
import Page from "../components/ui/Page";

export default function OutfitDetails() {
  const { id } = useParams();

  return (
    <Page>
      <h1 className="text-3xl font-bold">
        Outfit #{id}
      </h1>

      <p className="mt-4 text-neutral-500">
        Outfit details coming soon...
      </p>
    </Page>
  );
}