<script>
  // Data loading
  let { data } = $props();

  // Bootstrap
  import "bootstrap/dist/css/bootstrap.min.css";
  import { Card, Button } from "@winkintel/bootstrap-svelte";

  // Image loader
  const images = import.meta.glob(
    "#lib/assets/Shop/*.{png,jpg,jpeg,webp,avif,gif,svg}",
    { eager: true, query: "?url", import: "default" },
  );

  const naming_images = Object.fromEntries(
    Object.entries(images).map(([path, url]) => [path.split("/").pop(), url]),
  );
</script>

<h1 class="text-center">Chi tiết sản phẩm</h1>
<br />
<Card.Root class="w-18rem">
  <div class="row g-0">
    <div class="col-md-4">
        <Card.Img
            position="top"
            src={naming_images[data.product.img]}
            alt={data.product.prod_title}
        />
    </div>
    <div class="col-md-8">
        <Card.Body>
            <Card.Subtitle class="mb-2 text-body-secondary">Danh mục: {data.product.category}</Card.Subtitle>
            <Card.Title>{data.product.prod_title}</Card.Title>
            <Card.Text>{data.product.content}</Card.Text>
            <Card.Text>Giá: {data.product.price.toLocaleString()} VNĐ</Card.Text>
            <Button colorVariant="primary">Liên hệ mua hàng</Button>
        </Card.Body>
    </div>
  </div>
</Card.Root>
