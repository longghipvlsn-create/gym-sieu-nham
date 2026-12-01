# Gym Siêu Nhẩm – app theo dõi tập luyện dùng chung

Mỗi người vào bằng **họ tên + mã PIN (4–6 số)** do quản lý cấp. Mỗi người chọn tập theo giáo án BABE có sẵn hoặc tự tạo buổi tập, tự chọn bài. Không có phần tiền phạt. Có: điểm danh tập / ăn / cân / chạy mỗi ngày, ghi set–rep–kg cho 6 buổi BABE (ảnh bài, nhóm cơ, lỗi cần tránh), tổng kết buổi, kỷ lục mới, gợi ý tăng tạ, InBody, huy hiệu.

Gồm:
- `index.html`, `tap.js`, thư mục `ex/` (ảnh bài tập) → đưa lên GitHub Pages
- `supabase.sql` → chạy trên Supabase để tạo cơ sở dữ liệu

## Bước 1 – Tạo cơ sở dữ liệu Supabase (khoảng 5 phút)
1. Vào https://supabase.com → đăng nhập → **New project** (đặt tên `gym-sieu-nham`, chọn vùng Singapore).
2. Vào **SQL Editor → New query**, dán toàn bộ nội dung file `supabase.sql` → **Run**. Thấy "Success" là xong.
2b. Tạo tài khoản quản lý (chạy 1 lần, đổi PIN của anh):
   `select public.gym_bootstrap_admin('Mai Tài Long', '123456');`
3. Vào **Project Settings → API** (hoặc Data API), chép 2 thứ:
   - **Project URL**, dạng `https://abcxyz.supabase.co`
   - Khoá **anon public** (chuỗi dài bắt đầu bằng `eyJ…`, hoặc khoá publishable `sb_publishable_…`)

## Bước 2 – Điền cấu hình vào `index.html`
Mở `index.html`, tìm 2 dòng:
```js
const SB_URL='https://YOUR-PROJECT.supabase.co';
const SB_KEY='YOUR-ANON-PUBLIC-KEY';
```
Thay bằng Project URL và khoá anon public vừa chép. Khoá anon được phép để công khai: trình duyệt chỉ gọi được các hàm `gym_*`, mỗi người chỉ đọc/ghi dữ liệu của chính mình.

## Bước 3 – Đưa lên GitHub Pages
1. Trên GitHub tạo repo mới, để **Public** (GitHub Pages miễn phí cần repo public), ví dụ `gym-sieu-nham`.
2. **Add file → Upload files**: kéo thả `index.html`, `tap.js` và cả thư mục `ex` → Commit.
3. **Settings → Pages → Branch: main, thư mục / (root) → Save**.
4. Sau 1–2 phút có link dạng `https://<tên-github>.github.io/gym-sieu-nham/`. Gửi link này cho mọi người.

Muốn dùng tên miền trung tâm (ví dụ `gym.vatlysieunham.edu.vn`): ở Settings → Pages nhập Custom domain, rồi bên quản lý tên miền thêm bản ghi CNAME trỏ về `<tên-github>.github.io`.

## Dùng trên điện thoại
Mở link → đăng nhập bằng họ tên + PIN được cấp. Thêm vào màn hình chính:
- iPhone: Safari → Chia sẻ → Thêm vào MH chính
- Android: Chrome → ⋮ → Thêm vào màn hình chính

## Quản lý (tab "Quản lý" chỉ hiện với tài khoản quản lý)
- **Thêm người**: nhập họ tên + PIN → Thêm → gửi họ link app, họ tên và PIN.
- **Đặt lại PIN / xoá người**: bấm vào tên trong danh sách.
- Danh sách có số buổi tập và số ngày ăn chuẩn trong 7 ngày gần nhất của từng người.
- Nhập sai PIN 5 lần liền thì tài khoản tạm khoá 10 phút.

## Lưu ý
- Tính năng "chụp ảnh để điền" chỉ có ở bản app trong Claude, bản web này không có.
- Luật tuần: tập 4 buổi, ăn chuẩn 5 ngày; ngày 29, 30, 31 hằng tháng là ngày nghỉ, mỗi ngày nghỉ trong tuần giảm 1 buổi tập và 1 ngày ăn phải đạt.
