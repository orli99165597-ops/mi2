/**
 * Firebase 설정 및 초기화
 * 뉴콘텐츠능력개발원 - 자격과정 등록관리 시스템
 */
const firebaseConfig = {
  apiKey: "AIzaSyCe3IPOXJPtXc303sj78oEbtkZbJ0WflUk",
  authDomain: "songbi-e4c24.firebaseapp.com",
  projectId: "songbi-e4c24",
  storageBucket: "songbi-e4c24.firebasestorage.app",
  messagingSenderId: "605273755948",
  appId: "1:605273755948:web:7b9a6a70b9cecb2c965c89",
  measurementId: "G-E1YRC2C9F6"
};

// Firebase 초기화
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// Cloudinary 설정
const CLOUDINARY_CLOUD_NAME = 'dmzrml6hm';
const CLOUDINARY_PRESET = 'songbi0509';
const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;
