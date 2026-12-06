import ecommerceImg from '@/assets/images/web-ecommerce.svg'
import dashboardImg from '@/assets/images/web-dashboard.svg'
import landingImg from '@/assets/images/web-landing.svg'
import learningImg from '@/assets/images/web-learning.svg'
import bookingImg from '@/assets/images/web-booking.svg'
import portfolioImg from '@/assets/images/web-portfolio.svg'
import blogImg from '@/assets/images/web-blog.svg'
import heroWeblabImg from '@/assets/images/hero-weblab.svg'

export const PROJECTS = [
  {
    id: 'ecommerce-minimal',
    title: 'Website Bán hàng & Giỏ hàng Tối giản',
    category: 'Thương mại điện tử',
    image: ecommerceImg,
    gallery: [
      { label: 'Trang chủ cửa hàng', src: ecommerceImg },
      { label: 'Hệ thống lưới 12 cột', src: heroWeblabImg },
      { label: 'Trang quản trị đơn hàng', src: dashboardImg },
      { label: 'Trang sản phẩm nổi bật', src: landingImg },
    ],
    duration: '6 giờ thực hành',
    durationHours: 6,
    level: 'Cơ bản',
    techStack: 'Vue 3 · Grid 12 cột',
    tags: ['Vue 3', 'Grid 12 cột', 'Responsive'],
    badgeText: 'Dự án mới',
    views: 4820,
    viewsText: '4.8k',
    isNew: true,
    isPopular: false,
    format: 'Miễn phí Blueprint · Có lớp cuối tuần',
    screensCount: '5 màn hình chuẩn',
    breakpoints: 'Desktop · Tablet · Mobile',
    shortDesc:
      'Thiết kế trang chủ cửa hàng trực tuyến, thẻ sản phẩm cân đối, trang chi tiết và bố cục giỏ hàng chuẩn UX.',
    overview:
      'Dự án nền tảng giúp bạn làm chủ cách xây dựng giao diện một website thương mại điện tử hiện đại. Trọng tâm là hệ thống lưới 12 cột cân bằng khoảng trắng, phân cấp thông tin thẻ sản phẩm, thanh lọc thuộc tính và ngăn kéo giỏ hàng mượt mà.',
    highlights: [
      'Xây dựng Header cố định tích hợp ô tìm kiếm và badge số lượng giỏ hàng.',
      'Thiết kế ProductCard chuẩn tỉ lệ ảnh 16:11, giữ nút hành động thẳng hàng.',
      'Tổ chức trang Danh mục gồm Sidebar bộ lọc 3 cột + Lưới sản phẩm 9 cột.',
      'Tối ưu trải nghiệm chọn biến thể sản phẩm & tóm tắt đơn hàng trên Mobile.',
    ],
    codeSnippet: `<section class="container grid-12">
  <aside class="col-3 col-md-12 filter-panel">
    <FilterSidebar v-model="filters" />
  </aside>
  <div class="col-9 col-md-12 grid-12">
    <ProductCard
      v-for="item in filteredProducts"
      :key="item.id"
      class="col-4 col-md-6 col-sm-12"
      :product="item"
    />
  </div>
</section>`,
    checklist: [
      'Thanh điều hướng sticky có backdrop-blur và menu responsive trên mobile',
      'Thẻ sản phẩm đồng đều chiều cao bằng Flexbox (margin-top: auto cho footer card)',
      'Bộ lọc danh mục hoạt động reactive theo giá và danh mục',
      'Kiểm tra độ tương phản chữ và focus ring cho bàn phím',
    ],
    mentor: {
      name: 'Hoàng Anh',
      role: 'Senior Frontend Engineer · Mentor UI Architecture',
      initials: 'HA',
      experience: '10 năm thiết kế & xây dựng giao diện Web Production',
    },
  },
  {
    id: 'saas-analytics',
    title: 'Dashboard Quản trị & Thống kê SaaS',
    category: 'Dashboard & Quản trị',
    image: dashboardImg,
    gallery: [
      { label: 'Tổng quan KPI & Biểu đồ', src: dashboardImg },
      { label: 'Bố cục Grid System', src: heroWeblabImg },
      { label: 'Trang chi tiết đơn hàng', src: ecommerceImg },
      { label: 'Hệ thống lịch vận hành', src: bookingImg },
    ],
    duration: '8 giờ thực hành',
    durationHours: 8,
    level: 'Trung cấp',
    techStack: 'Vue 3 · CSS Grid',
    tags: ['Vue 3', 'Grid 12 cột', 'Responsive'],
    badgeText: 'Dự án mới',
    views: 5390,
    viewsText: '5.4k',
    isNew: true,
    isPopular: true,
    format: 'Kèm Starter Repo · Mentor Review 1:1',
    screensCount: '6 màn hình SaaS',
    breakpoints: 'Wide Desktop · Tablet · Mobile',
    shortDesc:
      'Xây dựng giao diện quản trị gồm sidebar thu gọn, thẻ KPI, vùng biểu đồ trực quan và bảng dữ liệu dễ đọc.',
    overview:
      'Thực chiến xây dựng giao diện ứng dụng quản trị SaaS hiện đại theo phong cách Linear/Vercel. Bạn sẽ học cách chia layout Sidebar + Main Workspace, hiển thị thẻ chỉ số tăng trưởng, biểu đồ SVG sạch mắt và bảng dữ liệu có thanh lọc.',
    highlights: [
      'Cấu trúc App Shell gồm Sidebar cố định bên trái và Topbar tìm kiếm nhanh.',
      'Thiết kế dải thẻ KPI với trạng thái xu hướng tăng/giảm rõ ràng.',
      'Dựng biểu đồ cột & vòng tròn tiến độ bằng SVG kết hợp CSS Variables.',
      'Thiết kế Data Table có thanh cuộn ngang an toàn trên màn hình nhỏ.',
    ],
    codeSnippet: `.dashboard-shell {
  display: grid;
  grid-template-columns: 248px minmax(0, 1fr);
  min-height: 100vh;
}
.kpi-row {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 20px;
}`,
    checklist: [
      'Sidebar hỗ trợ trạng thái thu gọn mượt mà bằng CSS Grid transition',
      'Hỗ trợ đồng bộ hai chế độ Light Mode và Dark Mode qua CSS custom properties',
      'Bảng dữ liệu giữ tiêu đề dễ đọc và phân tách trạng thái bằng badge rõ ràng',
      'Biểu đồ SVG scale sắc nét trên mọi độ phân giải Retina',
    ],
    mentor: {
      name: 'Minh Thư',
      role: 'Product Designer & UI Engineer',
      initials: 'MT',
      experience: '7 năm xây dựng Design System cho sản phẩm SaaS B2B',
    },
  },
  {
    id: 'product-launch',
    title: 'Landing Page Ra mắt Sản phẩm Công nghệ',
    category: 'Landing Page',
    image: landingImg,
    gallery: [
      { label: 'Hero & Bảng giá 3 gói', src: landingImg },
      { label: 'Kiến trúc lưới 12 cột', src: heroWeblabImg },
      { label: 'Tích hợp Dashboard demo', src: dashboardImg },
      { label: 'Khối Portfolio đối tác', src: portfolioImg },
    ],
    duration: '4 giờ thực hành',
    durationHours: 4,
    level: 'Cơ bản',
    techStack: 'HTML5 · CSS3 · Responsive',
    tags: ['HTML/CSS', 'Responsive', 'Grid 12 cột'],
    badgeText: 'Dự án mới',
    views: 3560,
    viewsText: '3.6k',
    isNew: true,
    isPopular: false,
    format: 'Phù hợp người mới · Có video hướng dẫn',
    screensCount: '1 Long-page 7 section',
    breakpoints: 'Desktop · Tablet · Mobile',
    shortDesc:
      'Thực hành chia bố cục hero banner ấn tượng, Bento Grid tính năng và bảng giá 3 gói dịch vụ nổi bật.',
    overview:
      'Landing page là bài thực hành tuyệt vời để luyện cảm nhận nhịp điệu thị giác (visual rhythm). Bạn sẽ học cách tạo điểm nhấn cho Hero Section, sắp xếp Bento Grid hiện đại và làm nổi bật gói dịch vụ đề xuất trong bảng giá.',
    highlights: [
      'Thiết kế Hero typography kết hợp gradient text và CTA phân cấp rõ ràng.',
      'Xây dựng Bento Grid không đối xứng trên lưới 12 cột cho phần tính năng.',
      'Thiết kế Pricing Table 3 cột với badge "Phổ biến nhất" và toggle Tháng/Năm.',
      'Tối ưu hiệu ứng hover tinh tế không gây giật layout.',
    ],
    codeSnippet: `<div class="grid-12 pricing-grid">
  <article
    v-for="plan in plans"
    :key="plan.name"
    :class="['col-4 col-md-12 pricing-card', { featured: plan.featured }]"
  >
    <h3>{{ plan.name }}</h3>
    <p class="price">{{ billing === 'year' ? plan.yearly : plan.monthly }}</p>
  </article>
</div>`,
    checklist: [
      'Phân cấp tiêu đề H1 → H2 → H3 chuẩn Semantic HTML5',
      'Toggle chuyển đổi chu kỳ thanh toán cập nhật giá tức thì',
      'Khoảng cách section đồng nhất giúp mắt lướt tự nhiên',
      'Nút CTA luôn nổi bật ở tỷ lệ tương phản WCAG AA',
    ],
    mentor: {
      name: 'Quốc Bảo',
      role: 'Lead Frontend Instructor',
      initials: 'QB',
      experience: '8 năm giảng dạy HTML/CSS hiện đại và tối ưu UI Conversion',
    },
  },
  {
    id: 'lms-classroom',
    title: 'Website Học trực tuyến LMS & Video Bài giảng',
    category: 'Giáo dục & LMS',
    image: learningImg,
    gallery: [
      { label: 'Màn hình trình phát bài giảng', src: learningImg },
      { label: 'Lưới tài liệu & bài tập', src: blogImg },
      { label: 'Bảng tiến độ học tập', src: dashboardImg },
      { label: 'Trang chủ giới thiệu khóa', src: heroWeblabImg },
    ],
    duration: '7 giờ thực hành',
    durationHours: 7,
    level: 'Trung cấp',
    techStack: 'Vue 3 · Component UI',
    tags: ['Vue 3', 'Responsive', 'Grid 12 cột'],
    badgeText: 'Xem nhiều nhất',
    views: 6240,
    viewsText: '6.2k',
    isNew: false,
    isPopular: true,
    format: 'Workshop Thực chiến · Kèm Figma File',
    screensCount: '4 màn hình học tập',
    breakpoints: 'Desktop · Tablet · Mobile',
    shortDesc:
      'Giao diện trình phát bài giảng kết hợp danh sách học phần bên phải, tối ưu cho việc đọc và theo dõi tiến độ.',
    overview:
      'Xây dựng giao diện nền tảng học trực tuyến tập trung tối đa vào khả năng tập trung của người học. Bố cục 8 cột trình phát kết hợp 4 cột danh sách chương bài giúp chuyển bài nhanh và theo dõi phần trăm hoàn thành.',
    highlights: [
      'Chia tỷ lệ 8/4 cân đối giữa khung video 16:9 và Syllabus Accordion.',
      'Hiển thị thanh tiến độ hoàn thành khóa học và trạng thái từng bài.',
      'Thiết kế khu vực ghi chú bài giảng và tài liệu đính kèm dạng tab.',
      'Chuyển đổi mượt sang bố cục xếp dọc trên thiết bị di động.',
    ],
    codeSnippet: `<div class="grid-12 lms-workspace">
  <div class="col-8 col-md-12">
    <VideoPlayer :lesson="activeLesson" />
    <LessonTabs :notes="activeLesson.notes" />
  </div>
  <aside class="col-4 col-md-12 syllabus-panel">
    <LessonList v-model:activeId="activeLessonId" :modules="modules" />
  </aside>
</div>`,
    checklist: [
      'Khung video giữ đúng tỷ lệ 16:9 ở mọi kích thước màn hình',
      'Danh sách bài học cuộn độc lập không làm trôi khung video trên desktop',
      'Đánh dấu hoàn thành bài học cập nhật thanh progress bar trực tiếp',
      'Cỡ chữ khu vực đọc ghi chú đạt chuẩn 15-16px dễ đọc',
    ],
    mentor: {
      name: 'Hoàng Anh',
      role: 'Senior Frontend Engineer · Mentor UI Architecture',
      initials: 'HA',
      experience: '10 năm thiết kế & xây dựng giao diện Web Production',
    },
  },
  {
    id: 'workshop-booking',
    title: 'Website Đặt lịch Workshop & Không gian Sáng tạo',
    category: 'Đặt lịch & Dịch vụ',
    image: bookingImg,
    gallery: [
      { label: 'Danh sách địa điểm & Lịch đặt', src: bookingImg },
      { label: 'Trang chi tiết phòng Lab', src: ecommerceImg },
      { label: 'Lịch quản lý chỗ ngồi', src: dashboardImg },
      { label: 'Trang giới thiệu không gian', src: landingImg },
    ],
    duration: '6.5 giờ thực hành',
    durationHours: 6.5,
    level: 'Cơ bản',
    techStack: 'Vue 3 · Grid 12 cột',
    tags: ['Vue 3', 'Grid 12 cột', 'Responsive'],
    badgeText: 'Xem nhiều nhất',
    views: 5410,
    viewsText: '5.4k',
    isNew: false,
    isPopular: true,
    format: 'Miễn phí Blueprint · Có buổi Live Q&A',
    screensCount: '4 màn hình đặt lịch',
    breakpoints: 'Desktop · Tablet · Mobile',
    shortDesc:
      'Xây dựng thanh tìm kiếm bộ lọc nhanh, danh sách thẻ không gian workshop và widget lịch chọn khung giờ trực quan.',
    overview:
      'Dự án mô phỏng hệ thống đặt chỗ cho không gian sáng tạo hoặc phòng thực hành. Bạn sẽ luyện kỹ năng xử lý thanh tìm kiếm đa tiêu chí, danh sách thẻ ngang và thẻ đặt lịch sticky bám theo cuộn trang.',
    highlights: [
      'Thanh tìm kiếm đa trường (Địa điểm, Ngày tham gia, Số lượng ghế).',
      'Hiển thị danh sách phòng workshop dạng Horizontal Card gọn gàng.',
      'Widget chọn ngày và khung giờ tương tác với trạng thái còn chỗ/hết chỗ.',
      'Modal xác nhận giữ chỗ với thông báo trực quan.',
    ],
    codeSnippet: `<div class="booking-slots">
  <button
    v-for="slot in availableSlots"
    :key="slot.time"
    :class="['slot-pill', { active: selectedTime === slot.time }]"
    :disabled="slot.seatsLeft === 0"
    @click="selectedTime = slot.time"
  >
    {{ slot.time }} · Còn {{ slot.seatsLeft }} chỗ
  </button>
</div>`,
    checklist: [
      'Thanh bộ lọc nhanh gói gọn trên 1 hàng ở desktop và xếp tầng hợp lý trên mobile',
      'Trạng thái nút chọn ngày/giờ phân biệt rõ ràng khi active và disabled',
      'Thẻ tóm tắt đặt chỗ sticky hoạt động ổn định trên màn hình lớn',
      'Form xác nhận có kiểm tra dữ liệu đầu vào cơ bản',
    ],
    mentor: {
      name: 'Minh Thư',
      role: 'Product Designer & UI Engineer',
      initials: 'MT',
      experience: '7 năm xây dựng Design System cho sản phẩm SaaS B2B',
    },
  },
  {
    id: 'dev-portfolio',
    title: 'Website Portfolio Kỹ sư & Studio Thiết kế',
    category: 'Portfolio & Blog',
    image: portfolioImg,
    gallery: [
      { label: 'Trang chủ Bento Portfolio', src: portfolioImg },
      { label: 'Case Study dự án mẫu', src: blogImg },
      { label: 'Hệ thống lưới cân bằng', src: heroWeblabImg },
      { label: 'Landing page giới thiệu', src: landingImg },
    ],
    duration: '4.5 giờ thực hành',
    durationHours: 4.5,
    level: 'Cơ bản',
    techStack: 'HTML5 · Modern CSS',
    tags: ['HTML/CSS', 'Responsive'],
    badgeText: 'Phổ biến',
    views: 4920,
    viewsText: '4.9k',
    isNew: false,
    isPopular: true,
    format: 'Dự án đầu tay khuyên dùng',
    screensCount: '3 màn hình hồ sơ',
    breakpoints: 'Desktop · Tablet · Mobile',
    shortDesc:
      'Bố cục giới thiệu hồ sơ năng lực kỹ sư phần mềm & nhà thiết kế, lưới trưng bày dự án ấn tượng với Bento UI.',
    overview:
      'Mỗi lập trình viên hay nhà thiết kế website đều cần một trang Portfolio mang dấu ấn riêng. Dự án này hướng dẫn bạn kết hợp typography lớn, bố cục Bento giới thiệu kỹ năng, kinh nghiệm và bộ lọc tác phẩm đã thực hiện.',
    highlights: [
      'Bố cục Hero cá nhân ngắn gọn, súc tích với avatar và trạng thái sẵn sàng nhận dự án.',
      'Trình bày Tech Stack và tác phẩm nổi bật theo lưới Bento 12 cột.',
      'Trang chi tiết Case Study kể lại bài toán, giải pháp UI và kết quả đạt được.',
      'Chuyển đổi mượt mà giữa giao diện Sáng và Tối.',
    ],
    codeSnippet: `.bento-portfolio {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 20px;
}
.bento-card:hover {
  transform: translateY(-4px);
  border-color: var(--brand-primary);
}`,
    checklist: [
      'Typography cân bằng giữa tiêu đề cá tính và đoạn mô tả dễ đọc',
      'Các ô Bento co giãn chuẩn xác từ 12 cột xuống 1 cột trên điện thoại',
      'Liên kết ngoài (GitHub, Behance, Email) có hiệu ứng hover rõ nét',
      'Tốc độ tải nhẹ, không dùng thư viện nặng không cần thiết',
    ],
    mentor: {
      name: 'Quốc Bảo',
      role: 'Lead Frontend Instructor',
      initials: 'QB',
      experience: '8 năm giảng dạy HTML/CSS hiện đại và tối ưu UI Conversion',
    },
  },
  {
    id: 'tech-editorial',
    title: 'Website Tạp chí Công nghệ & Blog Đọc sâu',
    category: 'Portfolio & Blog',
    image: blogImg,
    gallery: [
      { label: 'Trang chủ Tạp chí & Tin mới', src: blogImg },
      { label: 'Màn hình đọc bài chuyên sâu', src: learningImg },
      { label: 'Trang Portfolio tác giả', src: portfolioImg },
      { label: 'Hệ thống lưới Typography', src: heroWeblabImg },
    ],
    duration: '5 giờ thực hành',
    durationHours: 5,
    level: 'Cơ bản',
    techStack: 'HTML5 · Typography',
    tags: ['HTML/CSS', 'Responsive', 'Grid 12 cột'],
    badgeText: 'Cơ bản',
    views: 3740,
    viewsText: '3.7k',
    isNew: false,
    isPopular: false,
    format: 'Tự học cùng tài liệu chuẩn',
    screensCount: '3 màn hình biên tập',
    breakpoints: 'Desktop · Tablet · Mobile',
    shortDesc:
      'Bố cục bài viết nổi bật kết hợp cột tin mới và lưới bài viết dễ đọc, tối ưu độ rộng dòng và nhịp chữ.',
    overview:
      'Thực hành thiết kế giao diện xuất bản nội dung kỹ thuật chuyên nghiệp. Bạn sẽ nắm vững quy tắc độ rộng cột đọc (65-75 ký tự/dòng), phân chia bài viết tiêu điểm 7/5 và thanh mục lục bám theo nội dung.',
    highlights: [
      'Bố cục Featured Story 7 cột kết hợp danh sách bài mới 5 cột bên phải.',
      'Thiết lập tỷ lệ line-height và khoảng cách đoạn văn giúp đọc lâu không mỏi.',
      'Thẻ tag chủ đề bài viết và thời gian đọc ước tính.',
      'Thanh tiến độ đọc bài viết (Reading Progress Bar) ở mép trên.',
    ],
    codeSnippet: `.article-prose {
  max-width: 68ch;
  margin-inline: auto;
  font-size: 16.5px;
  line-height: 1.78;
  color: var(--text-secondary);
}`,
    checklist: [
      'Độ dài dòng văn bản nằm trong khoảng 60-75 ký tự tối ưu cho mắt',
      'Khối code snippet trong bài viết có nền tối dễ phân biệt',
      'Hỗ trợ lọc bài viết theo chủ đề Frontend / UI Design / Performance',
      'Footer tích hợp form đăng ký bản tin hàng tuần gọn gàng',
    ],
    mentor: {
      name: 'Quốc Bảo',
      role: 'Lead Frontend Instructor',
      initials: 'QB',
      experience: '8 năm giảng dạy HTML/CSS hiện đại và tối ưu UI Conversion',
    },
  },
  {
    id: 'design-system-kit',
    title: 'Hệ thống Component UI & Design System Kit',
    category: 'Dashboard & Quản trị',
    image: heroWeblabImg,
    gallery: [
      { label: 'Kiến trúc Grid & Token', src: heroWeblabImg },
      { label: 'Bảng điều khiển hệ thống', src: dashboardImg },
      { label: 'Tài liệu Component mẫu', src: blogImg },
      { label: 'Ứng dụng trên Landing Page', src: landingImg },
    ],
    duration: '10 giờ thực hành',
    durationHours: 10,
    level: 'Nâng cao',
    techStack: 'Vue 3 · Design Tokens',
    tags: ['Vue 3', 'Grid 12 cột', 'Responsive'],
    badgeText: 'Nâng cao',
    views: 4180,
    viewsText: '4.2k',
    isNew: true,
    isPopular: false,
    format: 'Track Chuyên sâu · Review 1:1',
    screensCount: '8+ Component Blueprint',
    breakpoints: 'Full Design Token Matrix',
    shortDesc:
      'Xây dựng thư viện UI Component tái sử dụng gồm Button, Input, Modal, Card, Toast và hệ thống biến màu Light/Dark.',
    overview:
      'Dự án nâng cao dành cho những bạn muốn chuyển từ viết giao diện đơn lẻ sang tư duy xây dựng hệ thống thiết kế (Design System). Bạn sẽ chuẩn hóa CSS Variables, đóng gói Vue 3 Component linh hoạt qua Props/Slots/Emits.',
    highlights: [
      'Chuẩn hóa bảng màu Semantic Tokens hỗ trợ Light/Dark Theme tức thì.',
      'Đóng gói Component có tính tái sử dụng cao với Vue 3 Props & Slots.',
      'Xây dựng Modal & Toast Notification đạt chuẩn Accessibility (focus & keyboard).',
      'Tạo trang Showcase tương tác để kiểm thử từng trạng thái nút và form.',
    ],
    codeSnippet: `:root {
  --brand-primary: #4f46e5;
  --bg-surface: #ffffff;
  --border-subtle: rgba(15, 23, 42, 0.08);
}
[data-theme="dark"] {
  --brand-primary: #6366f1;
  --bg-surface: #111827;
  --border-subtle: rgba(255, 255, 255, 0.09);
}`,
    checklist: [
      'Tất cả màu sắc đều đi qua biến token, không hardcode màu rải rác',
      'Component Button hỗ trợ đủ các biến thể primary, outline, ghost, sm, lg',
      'Modal đóng được bằng phím Escape hoặc click nền backdrop',
      'Chuyển đổi Light/Dark theme không bị nhấp nháy hay mất độ tương phản',
    ],
    mentor: {
      name: 'Minh Thư',
      role: 'Product Designer & UI Engineer',
      initials: 'MT',
      experience: '7 năm xây dựng Design System cho sản phẩm SaaS B2B',
    },
  },
]

export const PROJECT_CATEGORIES = [
  'Tất cả dự án',
  'Thương mại điện tử',
  'Dashboard & Quản trị',
  'Landing Page',
  'Giáo dục & LMS',
  'Đặt lịch & Dịch vụ',
  'Portfolio & Blog',
]

export const WORKSHOP_SESSIONS = [
  {
    id: 'session-grid-saas',
    title: 'Lab Cuối Tuần: Xây Dashboard SaaS chuẩn Lưới 12 Cột',
    date: 'Thứ 7, 14/12 · 09:00 – 12:00',
    format: 'Offline Studio Q.1 & Online Meet',
    mentor: 'Minh Thư',
    level: 'Trung cấp',
    takenSeats: 16,
    totalSeats: 20,
    projectId: 'saas-analytics',
  },
  {
    id: 'session-ecommerce-ux',
    title: 'Workshop Thực Hành: Giao diện Thương mại điện tử & Cart UX',
    date: 'Chủ Nhật, 15/12 · 14:00 – 17:30',
    format: 'Offline Studio Q.1',
    mentor: 'Hoàng Anh',
    level: 'Cơ bản',
    takenSeats: 14,
    totalSeats: 20,
    projectId: 'ecommerce-minimal',
  },
  {
    id: 'session-landing-bento',
    title: 'Sprint 4 Giờ: Thiết kế Landing Page Bento Grid Hiện Đại',
    date: 'Thứ 4, 18/12 · 19:00 – 21:30',
    format: 'Online Live Coding',
    mentor: 'Quốc Bảo',
    level: 'Cơ bản',
    takenSeats: 22,
    totalSeats: 30,
    projectId: 'product-launch',
  },
]

export const WORKSHOP_MENTORS = [
  {
    name: 'Hoàng Anh',
    initials: 'HA',
    role: 'Senior Frontend Engineer · Co-founder WebCraft',
    bio: '10+ năm xây dựng kiến trúc Frontend cho các nền tảng thương mại điện tử và EdTech. Trực tiếp review code và cấu trúc component cho học viên.',
    tags: ['Vue 3 Architecture', 'CSS Grid', 'Web Performance'],
  },
  {
    name: 'Minh Thư',
    initials: 'MT',
    role: 'Design Systems Lead',
    bio: 'Chuyên gia chuyển hóa bản thiết kế Figma thành giao diện web có độ chính xác pixel, đảm bảo hệ thống màu sắc và khả năng tiếp cận.',
    tags: ['Design Tokens', 'Figma-to-Code', 'SaaS UI'],
  },
  {
    name: 'Quốc Bảo',
    initials: 'QB',
    role: 'Lead Frontend Instructor',
    bio: 'Từng hướng dẫn hơn 1.500 học viên xây dựng Portfolio cá nhân và trang web đầu tay chuẩn Semantic HTML5, Responsive đa thiết bị.',
    tags: ['Modern CSS', 'Responsive UI', 'Typography'],
  },
]

export const WORKSHOP_TRACKS = [
  {
    step: 'Track 01',
    title: 'Nền tảng Layout & Modern CSS',
    duration: '4 tuần · 4 dự án thực hành',
    desc: 'Làm chủ hệ thống lưới 12 cột, Flexbox, Responsive Breakpoints, Typography và cách phân tích bản thiết kế Figma trước khi code.',
    outcomes: ['Landing Page Sản phẩm', 'Portfolio Cá nhân', 'Blog Công nghệ'],
  },
  {
    step: 'Track 02',
    title: 'Frontend Component với Vue 3',
    duration: '6 tuần · 4 dự án thực hành',
    desc: 'Tách giao diện thành các Component độc lập, quản lý trạng thái bộ lọc, giỏ hàng, form đặt lịch và tương tác mượt mà.',
    outcomes: ['Website Bán hàng', 'Đặt lịch Workshop', 'Nền tảng LMS'],
  },
  {
    step: 'Track 03',
    title: 'Product UI Engineering & Design System',
    duration: '6 tuần · 3 dự án chuyên sâu',
    desc: 'Xây dựng Dashboard quản trị SaaS, thiết kế bộ biến Light/Dark Theme, tối ưu hiệu năng và quy trình review code 1:1.',
    outcomes: ['Dashboard SaaS', 'UI Design System Kit', 'Live Review 1:1'],
  },
]

export const WORKSHOP_FAQS = [
  {
    q: 'Xưởng thực hành Website WebCraft hoạt động theo mô hình như thế nào?',
    a: 'Khác với các khóa học chỉ xem video thụ động, tại WebCraft bạn chọn một đề tài website thực tế từ thư viện, nhận bản đặc tả giao diện (Spec & Starter), tự tay lắp ghép giao diện trên hệ thống lưới 12 cột và tham gia các buổi Lab cuối tuần hoặc Online để Mentor góp ý trực tiếp từng dòng CSS/Component.',
  },
  {
    q: 'Người mới bắt đầu chưa biết nhiều về Vue 3 có tham gia được không?',
    a: 'Hoàn toàn được. Chúng tôi phân loại rõ các dự án theo cấp độ Cơ bản (chỉ cần HTML5/CSS3), Trung cấp (Vue 3 & quản lý state giao diện) và Nâng cao (Design System). Bạn có thể bắt đầu ngay với Landing Page hoặc Portfolio.',
  },
  {
    q: 'Tôi có được sử dụng các dự án hoàn thành tại xưởng vào Portfolio xin việc không?',
    a: 'Có. Mọi sản phẩm bạn tự tay hoàn thiện tại xưởng đều được Mentor gợi ý cách trình bày Case Study, tối ưu Responsive và deploy live lên web để bổ sung vào Portfolio cá nhân.',
  },
  {
    q: 'Tôi có thể tham gia thực hành trực tiếp tại không gian xưởng hay học từ xa?',
    a: 'WebCraft hỗ trợ mô hình Hybrid: bạn có thể ghé không gian Studio tại Quận 1 (TP.HCM) vào các buổi Workshop cuối tuần để làm việc nhóm cùng Mentor, hoặc tham gia phòng Live Coding trực tuyến qua Google Meet.',
  },
]
