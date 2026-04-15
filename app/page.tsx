const featuredProjects = [
  {
    title: "The River Crest Villa",
    type: "Residential Landmark",
    description:
      "Biệt thự ven sông với hệ kính panorama, không gian mở và vật liệu hoàn thiện tuyển chọn.",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Kim Horizon Tower",
    type: "Premium Office",
    description:
      "Tổ hợp văn phòng cao cấp đặt trọng tâm vào tính biểu tượng, trải nghiệm khách hàng và hiệu suất vận hành.",
    image:
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Seaside Pavilion",
    type: "Hospitality Concept",
    description:
      "Không gian nghỉ dưỡng mang chất liệu đương đại, kết nối cảnh quan biển và nhịp sống tinh tế.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  },
];

const serviceSteps = [
  {
    index: "01",
    title: "Tư vấn chiến lược",
    text: "Phân tích quỹ đất, nhu cầu thị trường và định vị sản phẩm trước khi bắt đầu thiết kế.",
  },
  {
    index: "02",
    title: "Thiết kế đồng bộ",
    text: "Kiến trúc, nội thất và cảnh quan được phát triển như một hệ thống nhất quán.",
  },
  {
    index: "03",
    title: "Triển khai chuẩn xác",
    text: "Kiểm soát vật liệu, tiến độ và chất lượng thi công để giữ đúng tinh thần thiết kế.",
  },
];

const insights = [
  { value: "18+", label: "Năm kinh nghiệm" },
  { value: "42", label: "Dự án hoàn thành" },
  { value: "96%", label: "Tỉ lệ khách hàng quay lại" },
];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-overlay" />
        <header className="topbar">
          <div className="brand-lockup">
            <span className="brand-mark">KG</span>
            <div>
              <p className="brand-name">Kim Groups</p>
              <p className="brand-caption">Luxury Development Studio</p>
            </div>
          </div>
          <nav className="nav">
            <a href="#about">Giới thiệu</a>
            <a href="#projects">Dự án</a>
            <a href="#process">Quy trình</a>
            <a href="#contact">Liên hệ</a>
          </nav>
        </header>

        <div className="hero-content">
          <p className="eyebrow">Beyond Buildings, We Shape Presence</p>
          <h1>Không gian cao cấp dành cho những thương hiệu muốn khác biệt.</h1>
          <p className="hero-text">
            Kim Groups phát triển các dự án bất động sản, kiến trúc và hospitality
            với ngôn ngữ đương đại, tỉ lệ chuẩn xác và trải nghiệm giàu cảm xúc.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">
              Xem dự án
            </a>
            <a className="ghost-button" href="#contact">
              Đặt lịch tư vấn
            </a>
          </div>
        </div>
      </section>

      <section className="stats-band">
        {insights.map((item) => (
          <article key={item.label} className="stat-card">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </section>

      <section className="about-grid" id="about">
        <div className="about-copy">
          <p className="section-kicker">About Us</p>
          <h2>Tư duy phát triển mang tính biểu tượng, không chạy theo xu hướng ngắn hạn.</h2>
          <p>
            Chúng tôi kết hợp định hướng kinh doanh, cảm quan thẩm mỹ và tiêu chuẩn thi
            công để tạo ra các không gian có giá trị bền vững. Mỗi dự án đều bắt đầu từ
            một câu hỏi rõ ràng: công trình này sẽ đại diện cho điều gì trong 10 năm tới?
          </p>
        </div>
        <div className="about-visual">
          <div className="floating-note">
            <span>Signature Method</span>
            <p>Architecture, branding và vận hành được phát triển cùng một chiến lược.</p>
          </div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading">
          <p className="section-kicker">Featured Projects</p>
          <h2>Danh mục dự án tiêu biểu</h2>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project) => (
            <article
              key={project.title}
              className="project-card"
              style={{ backgroundImage: `linear-gradient(180deg, rgba(8, 8, 8, 0.05), rgba(8, 8, 8, 0.78)), url(${project.image})` }}
            >
              <p>{project.type}</p>
              <h3>{project.title}</h3>
              <span>{project.description}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-heading">
          <p className="section-kicker">How We Work</p>
          <h2>Quy trình phát triển cô đọng và kiểm soát chặt.</h2>
        </div>
        <div className="timeline">
          {serviceSteps.map((step) => (
            <article key={step.index} className="timeline-card">
              <span>{step.index}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="section-kicker">Contact</p>
          <h2>Bắt đầu một dự án có dấu ấn riêng.</h2>
        </div>
        <div className="contact-panel">
          <p>
            Nếu bạn muốn tôi tiếp tục bám sát Figma hơn ở mức pixel-level, bước tiếp theo
            là lấy được ảnh chụp hoặc design context từ file gốc để map đúng nội dung và khoảng cách.
          </p>
          <a className="primary-button" href="mailto:hello@kimgroups.vn">
            hello@kimgroups.vn
          </a>
        </div>
      </section>
    </main>
  );
}
