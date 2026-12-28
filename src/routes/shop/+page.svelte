<script>
  // Bootstrap
  import "bootstrap/dist/css/bootstrap.min.css";
  import {
    Container,
    Row,
    Col,
    Button,
    Card,
    Form,
  } from "@winkintel/bootstrap-svelte";

  // SQLite feed
  let { data } = $props();

  // Images
  const images = import.meta.glob(
    "#lib/assets/Shop/*.{png,jpg,jpeg,webp,avif,gif,svg}",
    { eager: true, query: "?url", import: "default" },
  );

  const naming_images = Object.fromEntries(
    Object.entries(images).map(([path, url]) => [path.split("/").pop(), url]),
  );

  // Form data
  const categories = [
    ["all", "Tất cả"],
    ["Camera WiFi", "Camera giám sát WiFi"],
    ["Camera IP", "Camera giám sát IP"],
    ["Camera HD-TVI", "Camera giám sát HD-TVI"],
    ["DVR", "Đầu ghi hình"],
    ["PC", "Máy tính bàn"],
    ["Laptop", "Laptop"],
    ["Printer", "Máy in"],
    ["Accessory", "Phụ kiện"],
  ];

  const sort_options = [
    ["price-asc", "Giá: Thấp đến cao"],
    ["price-desc", "Giá: Cao đến thấp"],
    ["name-asc", "Tên: A-Z"],
    ["name-desc", "Tên: Z-A"],
  ];
</script>

<h1 class="text-center">Cửa hàng</h1>
<p class="text-center">
  Nơi mua bán những thiết bị liên quan tới máy tính và camera giám sát cho những
  nhu cầu cần thiết.
</p>

<form class="row g-3 mx-auto" method="GET">
  <div class="col-md-6">
    <Form.HelperText>Danh mục</Form.HelperText>
    <Form.Select aria-label="Lựa chọn danh mục" name="category">
      {#each categories as [value, label]}
        <option {value} selected={data.category === value}>{label}</option>
      {/each}
    </Form.Select>
  </div>
  <div class="col-md-5">
    <Form.HelperText>Sắp xếp</Form.HelperText>
    <Form.Select aria-label="Lựa chọn sắp xếp" name="sort">
      <option selected>Sắp xếp theo</option>
      {#each sort_options as [value, label]}
        <option {value} selected={data.sort_by === value}>{label}</option>
      {/each}
    </Form.Select>
  </div>
  <div class="col-md-1 d-flex align-items-end">
    <Button colorVariant="primary" type="submit">Lọc</Button>
  </div>
</form>
<br />
<Container class="text-center">
  <Row cols={4}>
    {#each data.products as product}
      <Col>
        <Card.Root class="w-18rem">
          <Card.Img
            position="top"
            src={naming_images[product.img]}
            alt={product.prod_title}
          />
          <Card.Body>
            <Card.Title>{product.prod_title}</Card.Title>
            <Card.Subtitle class="mb-2 text-body-secondary">
              Danh mục: {product.category}
            </Card.Subtitle>
            <Card.Text>{product.content}</Card.Text>
            <Card.Text>Giá: {product.price.toLocaleString()} VNĐ</Card.Text>
            <Card.Link href={`/shop/${product.prod_title}`}>Chi tiết</Card.Link>
            <Button colorVariant="primary">Liên hệ mua hàng</Button>
          </Card.Body>
        </Card.Root>
      </Col>
    {:else}
      <p class="text-center">Không có sản phẩm nào phù hợp với lựa chọn của bạn.</p>
    {/each}
  </Row>
</Container>
