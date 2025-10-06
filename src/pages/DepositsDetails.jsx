import { useParams } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import depositProducts from "../data/depositProducts";
import DepositOverview from "../components/DepositOverview";

export default function DepositsDetails() {
  const { productId } = useParams();
  const product = depositProducts.find(
    (item) => item.link === `deposits/${productId}`
  );

  if (!product) return <p>Product not found</p>;

  return (
    <main>
      <PageTitle
        title={product.title}
        currentPage={product.title}
      />
      <div className="container">
        <DepositOverview details={{ ...product.details, title: product.title }} />
      </div>
    </main>
  );
}
