<script>
  // Bootstrap
  import "bootstrap/dist/css/bootstrap.min.css";
  import { Button, Table, Form } from "@winkintel/bootstrap-svelte";

  // SQLite feed
  let { data } = $props();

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
</script>

<h1 class="text-center">Admin form</h1>

<Table.Root>
  <Table.Head>
    <Table.Row>
      <Table.Header>#</Table.Header>
      <Table.Header>Product title</Table.Header>
      <Table.Header>Content</Table.Header>
      <Table.Header>Price</Table.Header>
      <Table.Header>Image name</Table.Header>
      <Table.Header>Category</Table.Header>
    </Table.Row>
  </Table.Head>
  <Table.Body>
    {#each data.products as product, index}
      <Table.Row>
        <Table.Header>{product.id}</Table.Header>
        <Table.Data>{product.prod_title}</Table.Data>
        <Table.Data>{product.content}</Table.Data>
        <Table.Data>{product.price.toLocaleString()} VNĐ</Table.Data>
        <Table.Data>{product.img}</Table.Data>
        <Table.Data>{product.category}</Table.Data>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>

<form
  class="row g-3"
  method="POST"
  action="?/add"
  enctype="multipart/form-data"
>
  <div class="col-12">
    <Form.InputLabel for="input_prod_title">Tên sản phẩm</Form.InputLabel>
    <Form.TextInput name="prod_title" type="text" />
  </div>
  <div class="col-12">
    <Form.InputLabel for="input_content">Nội dung</Form.InputLabel>
    <Form.TextArea aria-label="Nội dung sản phẩm" name="content" />
  </div>
  <div class="col-md-6">
    <Form.InputLabel for="input_price">Giá bán</Form.InputLabel>
    <Form.TextInput name="price" type="text" />
  </div>
  <div class="col-md-4">
    <Form.InputLabel for="input_category">Danh mục</Form.InputLabel>
    <Form.Select aria-label="Lựa chọn danh mục" name="category">
      {#each categories as [value, label]}
        <option {value}>{label}</option>
      {/each}
    </Form.Select>
  </div>
  <div class="col-md-2">
    <Form.InputLabel for="input_category">
      Số sản phẩm (tùy chọn)
    </Form.InputLabel>
    <Form.TextInput name="id" type="text" />
  </div>
  <div class="col-12">
    <Form.InputLabel for="input_img">Tên ảnh</Form.InputLabel>
    <Form.FileInput
      id="fileDefault"
      accept=".png, .jpg, image/png, image/jpeg"
      name="img"
    />
  </div>
  <div class="col-4">
    <Button colorVariant="primary" type="submit">Thêm sản phẩm</Button>
  </div>
  <div class="col-4">
    <Button colorVariant="secondary" type="submit" formaction="?/modify">
      Sửa sản phẩm
    </Button>
  </div>
  <div class="col-4">
    <Button colorVariant="danger" type="submit" formaction="?/delete">
      Xóa sản phẩm
    </Button>
  </div>
</form>
