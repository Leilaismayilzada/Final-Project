// const multer = require("multer");

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/");
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, file.fieldname + "-" + uniqueSuffix + "-" + file.originalname);
//   },
// });

// // export const uploadFile = (req, res) => {
// //   const file = req.file;
// //   if (!file) {
// //     return res.status(400).send("No file uploaded.");
// //   }
// //   res.status(200).json({
// //     message: "File uploaded successfully",
// //     file: file,
// //   });
// // };
// // export const uploadFiles = (req, res) => {
// //   const files = req.files;
// //   if (!files || files.length === 0) {
// //     return res.status(400).send("No files uploaded.");
// //   }
// //   res.status(200).json({
// //     message: "Files uploaded successfully",
// //     files: files,
// //   });
// // };
// export default upload = multer({ storage: storage });
