# 🎵 Hướng dẫn sử dụng chức năng phát nhạc

## ✨ Tính năng đã triển khai

### 1. **Nút phát nhạc ở dưới thumbnail**

- ✅ Nút **"Phát nhạc"** màu xanh khi dừng
- ✅ Nút **"Tạm dừng"** màu cam khi đang phát
- ✅ Hiệu ứng hover với scale và gradient đẹp mắt

### 2. **Hệ thống phát nhạc tự động**

- ✅ Tự động phát các bài có `status: 'approved'`
- ✅ Chuyển bài tự động khi kết thúc
- ✅ Hỗ trợ repeat count cho từng bài
- ✅ Hiển thị số bài trong queue

### 3. **Trích xuất audio từ YouTube**

- ✅ API endpoint `/api/extract-audio`
- ✅ Fallback với Invidious API
- ✅ Demo audio endpoint cho test
- ✅ Error handling đầy đủ

## 🚀 Cách sử dụng

### Bước 1: Phát nhạc

1. Vào phòng nhạc với bài hát có status "approved"
2. Nhấn nút **"Phát nhạc"** dưới thumbnail
3. Nhạc sẽ bắt đầu phát (hiện tại dùng demo audio)

### Bước 2: Điều khiển

- **Play/Pause**: Nhấn nút dưới thumbnail hoặc hover vào thumbnail
- **Skip**: Chỉ host/moderator có thể skip bài
- **Queue**: Xem số bài đang chờ ở góc phải trên

### Bước 3: Thêm bài vào queue

- Nhấn nút **Play** (▶️) ở danh sách "Sắp phát"
- Bài sẽ được thêm vào queue và phát theo thứ tự

## 🔧 Cấu hình âm thanh thực tế

### Cách 1: Sử dụng youtube-dl backend

```bash
# Tạo backend service riêng
npm install express youtube-dl-exec cors
node server.js  # Chạy trên port 3001
```

### Cách 2: Sử dụng Invidious API (Miễn phí)

```javascript
// Đã tích hợp sẵn, không cần cấu hình
// Tự động fallback khi API chính không hoạt động
```

### Cách 3: Upload file âm thanh

```bash
# Đặt file MP3 vào thư mục public/
public/demo-music.mp3
public/songs/song1.mp3
```

## 🎯 Demo hiện tại

**Trạng thái**: Hoạt động với demo audio

- ✅ UI hoàn chỉnh và đẹp mắt
- ✅ Logic phát nhạc đầy đủ
- ✅ API endpoints sẵn sàng
- ⏳ Cần cấu hình audio thực tế

## 📋 TODO để hoàn thiện

1. **Cài đặt youtube-dl backend**:

   ```bash
   npm install youtube-dl-exec
   # hoặc sử dụng Docker với yt-dlp
   ```

2. **Thêm file demo audio**:

   ```bash
   # Đặt file MP3 vào public/demo-music.mp3
   ```

3. **Cấu hình environment**:
   ```env
   NEXT_PUBLIC_YOUTUBE_DL_API=http://localhost:3001
   ```

## 🎪 Cách test

1. **Khởi động ứng dụng**:

   ```bash
   npm run dev
   ```

2. **Vào phòng nhạc**: `http://localhost:3000/ABC123`

3. **Test các chức năng**:
   - Nhấn nút "Phát nhạc" dưới thumbnail
   - Approve bài từ "Chờ duyệt" sang "Sắp phát"
   - Nhấn Play ở danh sách approved songs

## ⚠️ Lưu ý quan trọng

1. **YouTube Terms of Service**: Trích xuất audio có thể vi phạm ToS
2. **Rate Limiting**: YouTube có thể chặn nếu request quá nhiều
3. **CORS Policy**: Một số API có thể bị chặn
4. **Browser Autoplay**: Cần user interaction để phát âm thanh

## 🔗 Tài nguyên hữu ích

- [youtube-dl documentation](https://youtube-dl.org/)
- [yt-dlp (better alternative)](https://github.com/yt-dlp/yt-dlp)
- [Invidious instances](https://instances.invidio.us/)
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)

---

**Trạng thái**: ✅ Sẵn sàng sử dụng với demo audio, có thể cấu hình audio thực tế khi cần.
