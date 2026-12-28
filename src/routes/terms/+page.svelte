<script>
    import "bootstrap/dist/css/bootstrap.min.css";
    import { Container, Row, Col } from "@winkintel/bootstrap-svelte";
</script>

<h1 class="text-center">Chính sách của cửa hàng</h1>
<p class="text-center">
  Những chính sách và điều khoản của cửa hàng sẽ được liệt kê ở đây để khách hàng có thể tham khảo trước khi mua hàng.
</p>

<section>
    <Container class="text-center d-grid gap-3">
        <Row>
        <Col sizing={6}>
            <h2 class="text-center">Chính sách bảo hành</h2>
            <p>
            Cửa hàng cung cấp chính sách bảo hành cho tất cả các sản phẩm được bán ra từ nhà sản xuất và nhà phân phối mà cửa hàng hợp tác. Thời gian bảo hành sẽ được ghi rõ trên từng sản phẩm và khách hàng cần giữ lại hóa đơn mua hàng để được hưởng quyền lợi bảo hành.
            </p>
        </Col>
        <Col sizing={6}>
            <h2 class="text-center">Chính sách đổi trả</h2>
            <p>
            Khách hàng có thể đổi trả sản phẩm trong vòng 7 ngày kể từ ngày mua hàng nếu sản phẩm bị lỗi hoặc không đúng với mô tả. Sản phẩm phải còn nguyên vẹn, chưa qua sử dụng và có đầy đủ phụ kiện đi kèm mới đủ điều kiện đổi trả cho cửa hàng.
            </p>
        </Col>
        </Row>
        <Row>
        <Col sizing={6}>
            <h2 class="text-center">Chính sách vận chuyển</h2>
            <p>
            Cửa hàng cung cấp dịch vụ vận chuyển đến tận nơi cho khách hàng. Thời gian giao hàng sẽ phụ thuộc vào địa điểm và phương thức vận chuyển được lựa chọn khi đặt hàng. Khách hàng sẽ nhận được thông báo khi đơn hàng được gửi đi.
            </p>
        </Col>
        <Col sizing={6}>
            <h2 class="text-center">Chính sách thanh toán</h2>
            <p>
            Cửa hàng chấp nhận nhiều hình thức thanh toán bao gồm tiền mặt, chuyển khoản ngân hàng và các ví điện tử phổ biến. Khách hàng cần đảm bảo rằng thông tin thanh toán là chính xác để tránh các vấn đề phát sinh trong quá trình giao dịch.
            </p>
        </Col>
        </Row>
    </Container>
</section>