<script>
  // Imports
  import favicon from "#lib/assets/logo.png";
  import "bootstrap/dist/css/bootstrap.min.css";
  import {
    Container,
    Row,
    Col,
    Nav,
    Navbar,
  } from "@winkintel/bootstrap-svelte";

  // Time feed
  function clock() {
    const now = new Date();
    const date = now.toLocaleDateString("vi-VN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const time = now.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    return `${date} ${time}`;
  }

  // Props
  /** @type {{children: import('svelte').Snippet}} */
  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<Navbar.Root expandOnBreakpoint="lg" class="bg-body-tertiary">
  <Container isFluid={true}>
    <Navbar.Brand href="#"><img src={favicon} alt="Logo" /></Navbar.Brand>
    <Navbar.Toggler ariaLabel="Toggle navigation">
      <Navbar.TogglerIcon />
    </Navbar.Toggler>
    <Navbar.Collapse id="navbarSupportedContent">
      <Navbar.Nav class="me-auto mb-2 mb-lg-0">
        <Nav.Item>
          <Nav.Link href="/">Trang chủ</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link href="/shop">Cửa hàng</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link href="/info">Giới thiệu và liên hệ</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link href="/terms">Chính sách của cửa hàng</Nav.Link>
        </Nav.Item>
      </Navbar.Nav>
      <Navbar.Text class="me-2">{clock()}</Navbar.Text>
    </Navbar.Collapse>
  </Container>
</Navbar.Root>
<br />
{@render children()}
<br />
<footer class="text-bg-dark p-3">
  <Container class="text-center">
    <Row>
      <Col>
        <h3>HỘ KINH DOANH MINH TRÍ</h3>
        <br />
        <div
          class="d-flex flex-row align-items-center justify-content-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9"
            />
          </svg>
          <p>Giấy phép số: 066086006738</p>
        </div>
        <br />
        <div
          class="d-flex flex-row align-items-center justify-content-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"
            />
          </svg>
          <p>Chịu trách nhiệm: Đỗ Thanh Toàn</p>
        </div>
        <br />
        <div
          class="d-flex flex-row align-items-center justify-content-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              d="M20.891 2.006l.106 -.006l.13 .008l.09 .016l.123 .035l.107 .046l.1 .057l.09 .067l.082 .075l.052 .059l.082 .116l.052 .096c.047 .1 .077 .206 .09 .316l.005 .106c0 .075 -.008 .149 -.024 .22l-.035 .123l-6.532 18.077a1.55 1.55 0 0 1 -1.409 .903a1.547 1.547 0 0 1 -1.329 -.747l-.065 -.127l-3.352 -6.702l-6.67 -3.336a1.55 1.55 0 0 1 -.898 -1.259l-.006 -.149c0 -.56 .301 -1.072 .841 -1.37l.14 -.07l18.017 -6.506l.106 -.03l.108 -.018z"
            />
          </svg>
          <p>Địa chỉ: 98 Y Wang, P. Ea Kao, Đắk Lắk</p>
        </div>
        <br />
        <div
          class="d-flex flex-row align-items-center justify-content-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <path
              d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608 17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"
            />
          </svg>
          <p>Điện thoại: 0262 855 5569</p>
        </div>
        <br />
        <div
          class="d-flex flex-row align-items-center justify-content-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /><rect
              x="2"
              y="4"
              width="20"
              height="16"
              rx="2"
            />
          </svg>
          <p>Email: alovitinh.com@gmail.com</p>
        </div>
      </Col>
      <Col>
        <h3>CÁC THÔNG TIN CẦN THIẾT</h3>
        <br />
        <a
          href="/info"
          class="link-light link-underline link-underline-opacity-0"
        >
          Giới thiệu và liên hệ
        </a>
        <br />
        <a
          href="/terms"
          class="link-light link-underline link-underline-opacity-0"
        >
          Chính sách của cửa hàng
        </a>
      </Col>
      <Col>
        <h3>MẠNG XÃ HỘI</h3>
        <br />
        <a
          href="https://www.facebook.com/alovitinh/"
          class="link-light link-underline link-underline-opacity-0"
        >
          Facebook
        </a>
        <br />
        <a
          href="https://www.google.com/maps?cid=11137724441508788151&_ga=2.9265525.1760389130.1598665222-1972975750.1597305542"
          class="link-light link-underline link-underline-opacity-0"
        >
          Google Maps
        </a>
      </Col>
    </Row>
  </Container>
</footer>
