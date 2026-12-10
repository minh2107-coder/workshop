# workshop

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
# workshop

## Tài khoản và phân quyền

Chạy `npm run dev`, mở `/signup` để tạo tài khoản client hoặc `/login` để đăng nhập. Nút chính ở đầu trang hiển thị **Đăng nhập** khi chưa có phiên. Sau khi đăng nhập, người dùng trở về trang chủ và nút chính đổi thành **Đăng xuất** cho cả client và admin. Chỉ admin thấy mục **Quản trị** trong thanh điều hướng. Client đăng ký thực hành từ nội dung trang.

Để cấp quyền admin, đăng ký tài khoản mình kiểm soát, sau đó chạy trên máy chủ:

```sh
npm run grant-admin -- ban@example.com
```

Lệnh thu hồi phiên cũ. Đăng nhập lại để dùng quyền mới. Tài khoản và phiên được lưu trong `~/.webcraft-workshop/accounts.sqlite`. Có thể đặt `WEBCRAFT_DB` thành đường dẫn tuyệt đối bên ngoài thư mục web. Dùng cùng đường dẫn cho máy chủ và lệnh cấp quyền.

Bản triển khai dùng Node.js: chạy `npm run build` rồi `npm start`. Máy chủ phục vụ giao diện và API trên cổng `PORT` (mặc định 3000) tại 127.0.0.1. Đặt HTTPS reverse proxy phía trước để trình duyệt gửi cookie phiên an toàn.
