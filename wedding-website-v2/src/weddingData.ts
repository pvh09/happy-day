/** Lễ và tiệc tại tư gia dùng chung địa chỉ của mỗi gia đình. */
export const weddingData = {
  couple: { groom: 'Phí Hòa', bride: 'Khánh Chi', fullGroom: 'Phí Hòa', fullBride: 'Khánh Chi' },
  families: [
    {
      side: 'Nhà trai',
      date: '2027-04-25',
      ceremony: { title: 'Lễ cưới nhà trai', time: 'Đang cập nhật' },
      party: { title: 'Tiệc cưới nhà trai', time: 'Đang cập nhật' },
      father: 'Ông Phí Văn Thuận',
      mother: 'Bà Tạ Thị Hạnh',
      address: 'TDP Ninh Hà, Xã Tam Dương, Tỉnh Phú Thọ',
      mapUrl: 'https://www.google.com/maps/place/Nh%C3%A0+Thu%E1%BA%ADn+H%E1%BA%A1nh/@21.3859713,105.5837929,491m/data=!3m1!1e3!4m9!1m2!2m1!1zVERQIE5pbmggSMOgLCBYw6MgVGFtIETGsMahbmcsIFThu4luaCBQaMO6IFRo4buN!3m5!1s0x3134ef0024046793:0x397032751a11b0fa!8m2!3d21.3859285!4d105.5864211!16s%2Fg%2F11xz_fc6yw',
    },
    {
      side: 'Nhà gái',
      date: '2027-03-28',
      ceremony: { title: 'Lễ cưới nhà gái', time: 'Đang cập nhật' },
      party: { title: 'Tiệc cưới nhà gái', time: 'Đang cập nhật' },
      father: 'Ông Nguyễn Tiến Thắng',
      mother: 'Bà Dương Thị Lợi',
      address: 'Số 05, Ngách 42/3 Đường Lê Duy Điếm, Phường Thành Sen, Hà Tĩnh',
      mapUrl: 'https://maps.app.goo.gl/5gkK8TcFnhxbBcJh9',
    },
  ],
  invitation: 'Trân trọng kính mời bạn cùng gia đình đến chung vui trong ngày hạnh phúc của chúng mình.',
  storyIntro: 'Mỗi câu chuyện tình yêu đều có những khoảnh khắc đáng nhớ. Và đây là hành trình của chúng mình…',
  milestones: [
    { title: 'Lần đầu gặp nhau', date: 'Đang cập nhật', description: 'Nơi câu chuyện của chúng mình bắt đầu.', image: '/images/story-1.jpg' },
    { title: 'Bắt đầu hẹn hò', date: 'Đang cập nhật', description: 'Những ngày tháng cùng nhau trưởng thành.', image: '/images/story-2.jpg' },
    { title: 'Lời cầu hôn', date: 'Đang cập nhật', description: 'Một lời hẹn ước cho hành trình phía trước.', image: '/images/story-3.jpg' },
    { title: 'Lễ đính hôn', date: 'Đang cập nhật', description: 'Hai trái tim, một lời hứa.', image: '/images/story-4.jpg' },
    { title: 'Ngày thành đôi', date: 'Đang cập nhật', description: 'Một chương mới của tình yêu.', image: '/images/couple.jpg' }
  ],
  gallery: Array.from({ length: 10 }, (_, i) => ({
    src: `/photos/gallery-${i + 1}.webp`,
    card: `/photos/gallery-${i + 1}-card.webp`,
    thumb: `/photos/gallery-${i + 1}-thumb.webp`,
  })),
  gift: { groomQr: null as string | null, brideQr: null as string | null },
  // Dán URL Web App của Google Apps Script (Google Sheets) hoặc Formspree để lưu trực tiếp lời chúc & RSVP.
  // Xem hướng dẫn nhanh trong docs/google-sheets-setup.md.
  formEndpoint: 'https://script.google.com/macros/s/AKfycbyY7zSuDeU_nenPYqIaxO6t9BK4QHB22CteOnDyrNt5HvXCWIomq6TaVNaFM_dN0Nsz/exec',
  // Both files already start at 00:09, including on browsers without seeking.
  music: `${import.meta.env.BASE_URL}music/moi-duyen-vang.mp3`,
  musicFallback: `${import.meta.env.BASE_URL}music/moi-duyen-vang.m4a`
};
