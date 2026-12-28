<script>
  // Photos
  import slide_1 from "#lib/assets/Homepage/39914692_1948672915438953_4779705778997035008_n21.jpg";
  import slide_2 from "#lib/assets/Homepage/camera-ezviz-ngoi-nha-thong-minh-cuoc-song-thong-minh-001_1.jpg";
  import slide_3 from "#lib/assets/Homepage/hikvision-solution-banner.jpg";
  import info_1 from "#lib/assets/Homepage/486377554_1100003612148022_1891576501097001961_n.jpg";
  import info_2 from "#lib/assets/Homepage/486297747_1101897171958666_6437806446933954316_n.jpg";
  import info_3 from "#lib/assets/Homepage/485299494_1096269005854816_4284041954315776053_n.jpg";

  // Bootstrap
  import "bootstrap/dist/css/bootstrap.min.css";
  import {
    Container,
    Row,
    Col,
    Carousel,
    Button,
  } from "@winkintel/bootstrap-svelte";
</script>

<h1 class="text-center">Chào mừng tới Alo Vi tính</h1>
<p class="text-center">
  Cửa hàng máy tính và camera giám sát uy tín nhất ở phường Ea Kao
</p>
<br />
<Carousel.Root animation="slide" ride="carousel">
  <Carousel.Indicators>
    <Carousel.IndicatorButton ariaLabel="Slide 1" />
    <Carousel.IndicatorButton ariaLabel="Slide 2" />
    <Carousel.IndicatorButton ariaLabel="Slide 3" />
  </Carousel.Indicators>
  <Carousel.Inner>
    <Carousel.Item isActive={true}>
      <img src={slide_1} class="d-block w-100" alt="Slide 1" />
    </Carousel.Item>
    <Carousel.Item>
      <img src={slide_2} class="d-block w-100" alt="Slide 2" />
    </Carousel.Item>
    <Carousel.Item>
      <img src={slide_3} class="d-block w-100" alt="Slide 3" />
    </Carousel.Item>
  </Carousel.Inner>
  <Carousel.ControlPrev />
  <Carousel.ControlNext />
</Carousel.Root>
<br />
<section>
  <Container class="text-center d-grid gap-3">
    <Row>
      <Col sizing={8} class = "my-auto">
        <h2 class="text-center">Mua bán và lắp đặt camera giám sát</h2>
        <p>
          Alo Vi tính là cửa hàng mua bán và lắp đặt camera giám sát uy tín nhất
          ở phường Ea Kao, cung cấp nhiều loại camera chất lượng cao với giá cả
          cạnh tranh cho mọi nhu cầu. Từ Hikvision, Dahua tới TP-Link và Cisco,
          cửa hàng mang đến giải pháp an ninh toàn diện cho mọi không gian.
        </p>
      </Col>
      <Col sizing={4}>
        <img src={info_1} class="img-fluid" alt="Info 1" />
      </Col>
    </Row>
    <Row>
      <Col sizing={4}>
        <img src={info_2} class="img-fluid" alt="Info 2" />
      </Col>
      <Col sizing={8} class = "my-auto">
        <h2 class="text-center">Mua bán và sửa chữa máy tính</h2>
        <p>
          Tại Alo Vi tính, chúng tôi cung cấp dịch vụ mua bán và sửa chữa máy
          tính nhanh chóng và hiệu quả, từ nâng cấp sang sửa chữa bộ phận quan
          trọng. Các nhân viên giàu kinh nghiệm sẽ hỗ trợ khách hàng trong suốt
          quá trình mua bán và sửa chữa máy tính, đảm bảo cho chất lượng sản
          phẩm hàng đầu.
        </p>
      </Col>
    </Row>
    <Row>
      <Col sizing={8} class = "my-auto">
        <h2 class="text-center">Mua bán và bảo trì phụ kiện máy tính</h2>
        <p>
          Bên cạnh đó, Alo Vi tính còn cung cấp dịch vụ mua bán phụ kiện máy
          tính cần thiết, từ bàn phím, loa, chuột tới màn hình, máy in và cáp
          mạng. Đội ngũ bán hàng tận tâm của cửa hàng sẽ giúp đỡ khách hàng
          trong thời gian mua hàng để khách hàng an tâm với những phụ kiện quan
          trọng.
        </p>
      </Col>
      <Col sizing={4}>
        <img src={info_3} class="img-fluid" alt="Info 3" />
      </Col>
    </Row>
    <Row>
      <Col sizing={12}>
        <h2 class="text-center">Nếu bạn muốn mua hàng?</h2>
        <p>
          Hãy vào cửa hàng của chúng tôi để mua những thiết bị bạn cần.
        </p>
        <Button colorVariant="primary" href="/shop">Tới cửa hàng</Button>
        <br />
      </Col>
    </Row>
  </Container>
</section>
