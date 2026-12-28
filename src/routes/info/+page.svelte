<script>
  // Bootstrap
  import "bootstrap/dist/css/bootstrap.min.css";
  import { Container, Row, Col } from "@winkintel/bootstrap-svelte";

  // Images
  import info_1 from "#lib/assets/Info/giai-phap-camera-cho-gia-dinh_1432025275.jpg";
  import info_2 from "#lib/assets/Info/485361016_2181613145588575_2608426222120261033_n.jpg";
  import info_3 from "#lib/assets/Info/486472957_1099990898815960_4489023814266972445_n.jpg";
  import info_4 from "#lib/assets/Info/486350089_3022987951186923_5141150337232987951_n.jpg";
</script>

<h1 class="text-center">Giới thiệu</h1>
<p class="text-center">
  Cửa hàng máy tính Minh Trí (còn gọi là Alo Vi tính hoặc alovitinh.com) là cửa
  hàng mua bán - sửa chữa – lắp đặt máy tính và camera giám sát nằm tại 98/1 Y
  Wang, Phường Ea Kao, tỉnh Dak Lak. Cửa hàng do Đỗ Toàn thành lập vào năm 2015,
  đến nay đã hơn 10 năm hoạt động bền bỉ trên toàn phường Ea Kao với dịch vụ mua
  bán, sửa chữa và lắp đặt thiết bị điện tử toàn diện theo nhu cầu. Từ mua bán
  máy tính cũ và mới cùng camera giám sát từ các hãng uy tín như Hikvision hay
  Ezviz và các phụ kiện máy tính như máy in và tai nghe, sửa chữa – nâng cấp máy
  tính toàn diện cho đến dịch vụ lắp đặt máy tính và camera giám sát tại nhà và
  cơ quan, cửa hàng mang đến công nghệ số cho khách hàng một cách uy tín, bền bỉ
  và an tâm, cùng dịch vụ bảo hành thuận tiện và đảm bảo.
</p>
<br />
<p class="text-center">
  Đằng sau sự thành công của Alo Vi tính là dàn nhân viên dày dạn kinh nghiệm,
  có chuyên môn sâu rộng về công nghệ cùng khí thế làm việc năng động. Quy trình
  làm việc bài bản theo phương châm “Thân thiện – Bảo đảm – Uy tín” nhằm tạo
  dựng uy tín giữa cửa hàng và khách hàng, đảm bảo khách hàng có những sản phẩm
  bền bỉ và an toàn nhất, với những nhân viên thân thiện và cởi mở. Nhờ môi
  trường làm việc cởi mở và bài bản, các sinh viên thực tập tại Alo Vi tính có
  thể tiếp thu kinh nghiệm và dự án thực tế khi trở thành nhân viên cửa hàng,
  với điều kiện tốt nhất để rèn luyện kỹ năng và mở rộng tiềm năng của bản thân
  một cách tối ưu.
</p>
<br />
<h1 class="text-center">Dịch vụ mua bán</h1>
<section>
  <Container class="text-center d-grid gap-3">
    <Row>
      <Col sizing={8} class = "my-auto">
        <h2 class="text-center">Camera giám sát</h2>
        <p>
          Cửa hàng cung cấp các loại camera giám sát từ các hãng uy tín như
          Hikvision và Ezviz, từ camera tới hệ thống ghi hình, đáp ứng mọi nhu
          cầu giám sát cần thiết của khách hàng. Đội ngũ giàu kinh nghiệm sẽ
          thực hiện công việc lắp đặt và thiết lập hệ thống tại nơi khách hàng
          yêu cầu, đồng thời thực hiện bảo trì khi có sự cố.
        </p>
      </Col>
      <Col sizing={4}>
        <img src={info_1} alt="Camera giám sát" class="img-fluid" />
      </Col>
    </Row>
    <Row>
      <Col><img src={info_2} alt="Máy tính 1" class="img-fluid" /></Col>
      <Col sizing={6} class = "my-auto">
        <h2 class="text-center">Máy tính (Lắp đặt và sửa chữa)</h2>
        <p>
          Cửa hàng cung cấp dịch vụ lắp đặt và sửa chữa máy tính toàn diện, từ
          việc nâng cấp và sửa chữa phần cứng, đến cài đặt phần mềm thiết yếu và
          hỗ trợ cứu vớt dữ liệu. Từ máy tính bàn cho tới laptop, dù cũ hay mới,
          đội ngũ kỹ thuật viên giàu kinh nghiệm sẽ đảm bảo máy tính hoạt động
          ổn định và hiệu quả.
        </p>
      </Col>
      <Col><img src={info_3} alt="Máy tính 2" class="img-fluid" /></Col>
    </Row>
    <Row>
      <Col sizing={4}>
        <img src={info_4} alt="Phụ kiện máy tính" class="img-fluid" />
      </Col>
      <Col sizing={8} class = "my-auto">
        <h2 class="text-center">Phụ kiện máy tính</h2>
        <p>
          Cửa hàng cung cấp các loại phụ kiện máy tính từ các hãng uy tín, từ
          bàn phím, chuột, loa, tai nghe, màn hình, máy in và cáp mạng. Đội ngũ
          bán hàng tận tâm sẽ giúp khách hàng lựa chọn những phụ kiện phù hợp
          với nhu cầu và đảm bảo chất lượng sản phẩm.
        </p>
      </Col>
    </Row>
  </Container>
</section>
<br />
<h1 class="text-center">Liên hệ</h1>
<section>
  <Container class="text-center d-grid gap-3">
    <Row>
      <Col sizing={4}>
        <iframe
          title="Facebook Page Plugin"
          src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Falovitinh%2F&amp;tabs=timeline&amp;width=350&amp;height=750&amp;small_header=false&amp;hide_cover=false&amp;adapt_container_width=true"
          width="350"
          height="750"
          style="border:none;overflow:hidden"
          scrolling="no"
          frameborder="0"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        ></iframe>
      </Col>
      <Col sizing={8}>
        <div style="width: 100%">
          <iframe
            title="Google Maps Plugin"
            width="100%"
            height="600"
            frameborder="0"
            scrolling="no"
            marginheight="0"
            marginwidth="0"
            style="border:0"
            allowfullscreen
            src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBVizdQeh3udy11xDc5Ao2YStR2gLc-rfc&amp;q=98b%20Y%20Wang%2C%20Ea%20Kao%2C%20%C4%90%E1%BA%AFk%20L%E1%BA%AFk%2063000%2C%20Vi%E1%BB%87t%20Nam&amp;maptype=roadmap&amp;zoom=14"
          >
            <a href="https://www.gps.ie/" rel="nofollow">4G GPS</a>
          </iframe>
        </div>
      </Col>
    </Row>
  </Container>
</section>
