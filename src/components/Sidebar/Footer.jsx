export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 px-4 mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Về chúng tôi */}
        <div>
          <h2 className="text-lg font-bold mb-4">VỀ CHÚNG TÔI</h2>
          <p className="text-sm leading-relaxed">
            Vuong-Group - Khoác lên niềm vui gia đình Việt Năm 2022, Công ty Cổ
            phần Thương mại và Dịch vụ Vuong -Group được thành lập với mục đích
            chính ban đầu là hoạt động trong lĩnh vực sản xuất hàng thời trang
            xuất khẩu với các sản phẩm chủ yếu làm từ len và sợi. Năm 2023
            thương hiệu thời trang VPS ra đời, tự hào trở thành một cột mốc đáng
            nhớ của doanh nghiệp Việt trong ngành thời trang. Mang đến niềm vui
            cho hàng triệu gia đình Việt VPS hướng đến mục tiêu mang lại niềm
            vui mặc mới mỗi ngày cho hàng triệu người tiêu dùng Việt. Chúng tôi
            tin rằng người dân Việt Nam cũng đang hướng đến một cuộc sống năng
            động, tích cực hơn.
          </p>
        </div>

        {/* Đường dẫn */}
        <div>
          <h2 className="text-lg font-bold mb-4">ĐƯỜNG DẪN</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:underline">
                Trang chủ
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Về chúng tôi
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Thông tin liên hệ
              </a>
            </li>
          </ul>
        </div>

        {/* Thông tin liên hệ */}
        <div>
          <h2 className="text-lg font-bold mb-4">THÔNG TIN LIÊN HỆ</h2>
          <ul className="text-sm space-y-2">
            <li>📍 Địa chỉ: 125A6 Trần Huy Liệu Quận Ba Đình Hà Nội</li>
            <li>📞 +84 363652758</li>
            <li>🌐 Facebook</li>
            <li>📧 nguyenvocvuong27042002@gmail.com</li>
          </ul>
          <div className="mt-4 flex">
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-3 py-2 text-black rounded-l-md"
            />
            <button className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-r-md">
              Gửi
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
