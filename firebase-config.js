// Import các thư viện Firebase cần thiết từ CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

// Cấu hình Firebase của bạn
const firebaseConfig = {
  apiKey: "AIzaSyBHDg9tbRZhe-08ft8Oy1dyVinmUKza8go",
  authDomain: "video-c140c.firebaseapp.com",
  projectId: "video-c140c",
  storageBucket: "video-c140c.firebasestorage.app",
  messagingSenderId: "243475210991",
  appId: "1:243475210991:web:62b674fa5f1a7b3b69311a",
  measurementId: "G-TKWF15NL2X"
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);

