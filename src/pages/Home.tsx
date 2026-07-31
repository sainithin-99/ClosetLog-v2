import Button from "../components/ui/Button";
import Page from "../components/ui/Page";
import { addClothing } from "../features/wardrobe/repository";

export default function Home() {
  async function seed() {
    await addClothing({
      name: "Black T-Shirt",
      brand: "Nike",
      category: "T-Shirt",
      color: "Black",
      size: "M",
      favorite: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    alert("Item Added");
  }

  return (
    <Page>
      <Button onClick={seed}>
        Seed Database
      </Button>
    </Page>
  );
}