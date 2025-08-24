import { Suspense } from "react";
import { Product } from "../components/product";
import { Review } from "../components/review";

export default function ProductReview() {
  return (
    <>
      <h1>product review page</h1>
      <br />
      <br />
      <Suspense fallback={<p>loading...</p>}>
        <Review />
      </Suspense>
      <br />
      <br />
      <Suspense fallback={<p>loading...</p>}>
        <Product />
      </Suspense>
    </>
  );
}
