/**
 * ============================================================================
 * GOOGLE APPS SCRIPT (Code.gs) - TRUNG TÂM CỜ VUA BRIGHT CHESS
 * 1. Nhận dữ liệu từ Form Đăng ký Học thử và ghi vào 10 cột Google Sheet
 * 2. Lưu & đồng bộ lời chúc Giáng Sinh (Christmas Wish Tree) vào tab LoiChucGiangSinh
 * ============================================================================
 *
 * THỨ TỰ 10 CỘT TRONG GOOGLE SHEET (Form Đăng ký Học thử):
 * - Cột A (1): Dấu thời gian (Tự động lấy giờ hệ thống GMT+7 khi submit)
 * - Cột B (2): HỌ VÀ TÊN CỦA BÉ (vd: NGUYỄN VĂN A)
 * - Cột C (3): NĂM SINH CỦA BÉ (vd: 2020)
 * - Cột D (4): MỨC ĐỘ HIỂU BIẾT VỀ CỜ VUA CỦA BÉ
 * - Cột E (5): SỐ ĐIỆN THOẠI CỦA PHỤ HUYNH (lưu ý có Zalo)
 * - Cột F (6): PHỤ HUYNH CÓ LƯU Ý GÌ VỀ BÉ MÀ TRUNG TÂM CẦN BIẾT KHÔNG
 * - Cột G (7): TÌNH HÌNH CỦA BÉ (khả năng tiếp thu, tập trung, tính cách,...)
 * - Cột H (8): PHỤ HUYNH CÓ THẮC MẮC CÓ THỂ ĐẶT CÂU HỎI ĐỂ TRUNG TÂM CÓ THỂ GIẢI ĐÁP
 * - Cột I (9): PHỤ HUYNH KIỂM TRA KỸ THÔNG TIN TRƯỚC KHI GỬI (Nút tick xác nhận)
 * - Cột J (10): MỤC TIÊU HỌC CỜ VUA CỦA BÉ (giải trí, phát triển tư duy, thi đấu...)
 */

// Tên trang tính (Tab) cho Form Đăng ký. Để trống "" nếu muốn ghi vào sheet đầu tiên đang mở.
var SHEET_NAME = "";

// Tên trang tính (Tab) cho Cây thông lời chúc Giáng Sinh (tự động tạo nếu chưa có)
var WISH_SHEET_NAME = "LoiChucGiangSinh";

var HEADERS = [
  "Dấu thời gian",
  "HỌ VÀ TÊN CỦA BÉ",
  "NĂM SINH CỦA BÉ",
  "MỨC ĐỘ HIỂU BIẾT VỀ CỜ VUA CỦA BÉ",
  "SỐ ĐIỆN THOẠI CỦA PHỤ HUYNH (lưu ý có Zalo)",
  "PHỤ HUYNH CÓ LƯU Ý GÌ VỀ BÉ MÀ TRUNG TÂM CẦN BIẾT KHÔNG",
  "TÌNH HÌNH CỦA BÉ (khả năng tiếp thu, tập trung, tính cách,...)",
  "PHỤ HUYNH CÓ THẮC MẮC CÓ THỂ ĐẶT CÂU HỎI ĐỂ TRUNG TÂM CÓ THỂ GIẢI ĐÁP",
  "PHỤ HUYNH KIỂM TRA KỸ THÔNG TIN TRƯỚC KHI GỬI",
  "MỤC TIÊU HỌC CỜ VUA CỦA BÉ (giải trí, phát triển tư duy, thi đấu...)"
];

var WISH_HEADERS = ["id", "senderName", "message", "color", "approved", "createdAt"];
var ORNAMENT_COLORS = ["red", "gold", "green", "white"];

/**
 * Hàm chạy 1 lần (tùy chọn) để tự động tạo dòng tiêu đề 10 cột nếu Sheet đang trống
 */
function setupSheetHeaders() {
  var sheet = getTargetSheet_();
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
}

/**
 * Xử lý HTTP GET:
 * - ?action=wishes -> trả về danh sách lời chúc Giáng Sinh đã duyệt
 * - Mặc định -> kiểm tra trạng thái hoạt động của Web App
 */
function doGet(e) {
  try {
    var action = e && e.parameter ? e.parameter.action : "";
    if (action === "wishes") {
      var wishes = readApprovedWishes_();
      return jsonResponse_({
        result: "success",
        wishes: wishes,
        totalCount: wishes.length
      });
    }

    return jsonResponse_({
      result: "success",
      message: "Bright Chess Google Sheet Webhook đang hoạt động!"
    });
  } catch (error) {
    return jsonResponse_({
      result: "error",
      message: error.toString()
    });
  }
}

/**
 * Xử lý HTTP POST từ Website (Form Đăng ký Học thử & Cây thông Lời chúc Giáng Sinh)
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000); // Đảm bảo an toàn khi nhiều người gửi cùng lúc

  try {
    var data = parseRequestData_(e);

    // Nhánh 1: Gửi lời chúc Giáng Sinh lên Cây thông
    if (data && data.action === "add_wish") {
      return handleAddWish_(data);
    }

    // Nhánh 2: Ghi Form Đăng ký Học thử vào 10 cột Google Sheet
    var sheet = getTargetSheet_();

    // Nếu Sheet hoàn toàn trống (chưa có dòng tiêu đề), tự động tạo tiêu đề ở hàng 1
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }

    // Cột A: Dấu thời gian hệ thống (Múi giờ Việt Nam GMT+7)
    var timestamp = Utilities.formatDate(
      new Date(),
      "Asia/Ho_Chi_Minh",
      "dd/MM/yyyy HH:mm:ss"
    );

    // Chuẩn hóa từng trường (nếu không nhập thì trả về chuỗi rỗng "" để ô Sheet để trống)
    var childName = cleanString_(data.childName);
    var birthYear = cleanString_(data.birthYear);
    var chessLevel = cleanString_(data.chessLevel);
    var parentPhone = formatPhoneForSheet_(data.parentPhone);
    var parentNotes = cleanString_(data.parentNotes);
    var childStatus = cleanString_(data.childStatus);
    var parentQuestions = cleanString_(data.parentQuestions);
    var confirmed = cleanString_(data.confirmed);
    var learningGoal = cleanString_(data.learningGoal);

    // Map chính xác theo thứ tự 10 cột từ Cột A -> Cột J
    var newRow = [
      timestamp,        // Cột A: Dấu thời gian
      childName,        // Cột B: HỌ VÀ TÊN CỦA BÉ
      birthYear,        // Cột C: NĂM SINH CỦA BÉ
      chessLevel,       // Cột D: MỨC ĐỘ HIỂU BIẾT VỀ CỜ VUA CỦA BÉ
      parentPhone,      // Cột E: SỐ ĐIỆN THOẠI CỦA PHỤ HUYNH (lưu ý có Zalo)
      parentNotes,      // Cột F: PHỤ HUYNH CÓ LƯU Ý GÌ VỀ BÉ MÀ TRUNG TÂM CẦN BIẾT KHÔNG
      childStatus,      // Cột G: TÌNH HÌNH CỦA BÉ (khả năng tiếp thu, tập trung, tính cách,...)
      parentQuestions,  // Cột H: PHỤ HUYNH CÓ THẮC MẮC CÓ THỂ ĐẶT CÂU HỎI ĐỂ TRUNG TÂM CÓ THỂ GIẢI ĐÁP
      confirmed,        // Cột I: PHỤ HUYNH KIỂM TRA KỸ THÔNG TIN TRƯỚC KHI GỬI
      learningGoal      // Cột J: MỤC TIÊU HỌC CỜ VUA CỦA BÉ (giải trí, phát triển tư duy, thi đấu...)
    ];

    sheet.appendRow(newRow);

    return jsonResponse_({
      result: "success",
      row: sheet.getLastRow(),
      timestamp: timestamp
    });
  } catch (error) {
    return jsonResponse_({
      result: "error",
      message: error.toString()
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Xử lý lưu một lời chúc Giáng Sinh mới vào tab LoiChucGiangSinh
 */
function handleAddWish_(data) {
  var rawMsg = typeof data.message === "string" ? data.message : "";
  var rawSender = typeof data.senderName === "string" ? data.senderName : "";

  if (containsUnsafeOrBlockedWish_(rawMsg) || containsUnsafeOrBlockedWish_(rawSender)) {
    return jsonResponse_({
      result: "error",
      error: "Nội dung chứa ký tự không hợp lệ hoặc từ ngữ chưa phù hợp. Vui lòng kiểm tra lại."
    });
  }

  var cleanMsg = sanitizeWishText_(rawMsg);
  var cleanSender = sanitizeWishText_(rawSender).slice(0, 40);

  if (cleanMsg.length < 3 || cleanMsg.length > 150) {
    return jsonResponse_({
      result: "error",
      error: "Lời chúc cần có độ dài từ 3 đến 150 ký tự."
    });
  }

  var wishSheet = getOrCreateWishSheet_();
  var color = ORNAMENT_COLORS.indexOf(data.color) !== -1
    ? data.color
    : ORNAMENT_COLORS[Math.floor(Math.random() * ORNAMENT_COLORS.length)];

  var newWish = {
    id: "wish_" + new Date().getTime() + "_" + Math.random().toString(36).slice(2, 7),
    senderName: cleanSender,
    message: cleanMsg,
    color: color,
    approved: true,
    createdAt: new Date().toISOString()
  };

  wishSheet.appendRow([
    newWish.id,
    newWish.senderName,
    newWish.message,
    newWish.color,
    "TRUE",
    newWish.createdAt
  ]);

  var allApproved = readApprovedWishes_();
  return jsonResponse_({
    result: "success",
    wish: newWish,
    totalCount: allApproved.length
  });
}

function getOrCreateWishSheet_() {
  var doc = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = doc.getSheetByName(WISH_SHEET_NAME);
  if (!sheet) {
    sheet = doc.insertSheet(WISH_SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(WISH_HEADERS);
    sheet.getRange(1, 1, 1, WISH_HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

function readApprovedWishes_() {
  var doc = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = doc.getSheetByName(WISH_SHEET_NAME);
  if (!sheet || sheet.getLastRow() <= 1) return [];

  var values = sheet.getDataRange().getValues();
  var list = [];
  for (var i = 1; i < values.length; i++) {
    var row = values[i];
    var id = cleanString_(row[0]);
    var message = cleanString_(row[2]);
    var approvedVal = String(row[4]).trim().toUpperCase();
    if (!id || !message || approvedVal === "FALSE") continue;

    list.push({
      id: id,
      senderName: cleanString_(row[1]),
      message: message,
      color: cleanString_(row[3]) || "gold",
      approved: true,
      createdAt: cleanString_(row[5])
    });
  }
  return list;
}

function sanitizeWishText_(input) {
  if (typeof input !== "string") return "";
  return input
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function containsUnsafeOrBlockedWish_(text) {
  if (typeof text !== "string") return false;
  var patterns = [
    /<\s*script/i,
    /javascript:/i,
    /on\w+\s*=/i,
    /<\s*iframe/i,
    /(http|https):\/\/\S+/i
  ];
  for (var i = 0; i < patterns.length; i++) {
    if (patterns[i].test(text)) return true;
  }
  return false;
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/**
 * Lấy Sheet đích để ghi dữ liệu Form Đăng ký Học thử
 */
function getTargetSheet_() {
  var doc = SpreadsheetApp.getActiveSpreadsheet();
  if (SHEET_NAME && SHEET_NAME.trim() !== "") {
    var found = doc.getSheetByName(SHEET_NAME.trim());
    if (found) return found;
  }
  return doc.getSheets()[0];
}

/**
 * Đọc dữ liệu từ JSON payload hoặc form parameters
 */
function parseRequestData_(e) {
  if (!e) return {};
  if (e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_) {
      // Nếu không phải JSON thì fallback xuống e.parameter
    }
  }
  return e.parameter || {};
}

/**
 * Chuẩn hóa chuỗi: nếu null/undefined hoặc chỉ có khoảng trắng thì trả về "" (blank)
 */
function cleanString_(val) {
  if (val === undefined || val === null) return "";
  if (Array.isArray(val)) {
    var joined = val
      .map(function (item) {
        return String(item || "").trim();
      })
      .filter(Boolean)
      .join(", ");
    return joined;
  }
  var str = String(val).trim();
  return str === "" ? "" : str;
}

/**
 * Giữ số 0 ở đầu số điện thoại khi ghi vào Google Sheet
 */
function formatPhoneForSheet_(val) {
  var phone = cleanString_(val);
  if (!phone) return "";
  if (phone.charAt(0) === "0") {
    return "'" + phone;
  }
  return phone;
}
