# Phiêu Lưu Tin Học 4: Cùng Bạn Đến Trường (Bài 6)

Website trò chơi tương tác chuyển thể từ bài giảng PowerPoint **Tin học 4 · Chủ đề 4: Đạo đức, pháp luật và văn hóa trong môi trường số · Bài 6: Sử dụng phần mềm khi được phép**.

## Tính năng nổi bật

- **5 Trạm học qua chơi bám sát 19 slide bài giảng:**
  1. **Trạm 1:** Phân loại 8 thẻ phần mềm (*Miễn phí* vs *Không miễn phí*) và mở khóa Ghi nhớ 1.
  2. **Trạm 2:** Chọn phần mềm miễn phí + **Mini-game Luyện gõ phím** (hỗ trợ cả chế độ có dấu và không dấu, đo thời gian, độ chính xác, tốc độ từ/phút cùng bàn phím gợi ý sáng phím).
  3. **Trạm 3:** Truyện tranh tương tác Khoa, An, Minh + **Cố vấn nhí cho Lan** + mở khóa 4 chiếc khiên *Lí do dùng phần mềm có bản quyền* và Ghi nhớ 2.
  4. **Trạm 4:** Mini-game đi cảnh màn hình ngang **Cùng Bạn Đến Trường** với 4 chướng ngại vật (3 câu trắc nghiệm + tình huống anh Bình).
  5. **Trạm 5:** Bảng vàng thành tích & **Giấy chứng nhận Công dân số nhí** có thể in hoặc lưu PDF trực tiếp.
- **Chế độ Giáo viên (Trình chiếu lớp học):** Mở khóa tự do cả 5 trạm và bật chế độ chữ lớn cho máy chiếu.
- **An toàn & siêu nhẹ:** 100% đồ họa SVG tự vẽ và âm thanh tổng hợp bằng Web Audio API, lưu tiến độ bằng `localStorage` cục bộ, không thu thập dữ liệu trẻ em, đạt tương phản WCAG 2.2 AA.

## Chạy thử tại máy

Mở trực tiếp `index.html` trên trình duyệt hoặc chạy máy chủ tĩnh:

```bash
python3 -m http.server 8080
```

## Xuất bản lên GitHub Pages

Kho mã nguồn đi kèm workflow tự động `.github/workflows/pages.yml`. Chỉ cần đẩy lên nhánh `main` và bật **Settings → Pages → Source: GitHub Actions**.
