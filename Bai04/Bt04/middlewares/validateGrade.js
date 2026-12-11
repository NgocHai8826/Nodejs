function parseScore(rawValue, label) {
  if (rawValue === undefined || rawValue === null || String(rawValue).trim() === '') {
    return { error: `${label} không được để trống.` };
  }

  const normalized = String(rawValue).trim().replace(',', '.');
  const num = Number(normalized);

  if (Number.isNaN(num) || !Number.isFinite(num)) {
    return { error: `${label} phải là một giá trị số hợp lệ.` };
  }

  if (num < 0 || num > 10) {
    return { error: `${label} phải nằm trong thang điểm từ 0 đến 10.` };
  }

  return { value: num };
}

function validateGradeMiddleware(req, res, next) {
  const { fullName = '', subject = '', regularScore, midtermScore, finalScore } = req.body;
  const errors = [];

  const cleanName = String(fullName).trim();
  const cleanSubject = String(subject).trim() || 'Lập trình Node.js';

  if (!cleanName) {
    errors.push('Họ và tên sinh viên không được để trống.');
  } else if (cleanName.length < 2) {
    errors.push('Họ và tên sinh viên phải có ít nhất 2 ký tự.');
  } else if (cleanName.length > 80) {
    errors.push('Họ và tên sinh viên không được vượt quá 80 ký tự.');
  }

  const regular = parseScore(regularScore, 'Điểm thường xuyên (20%)');
  const midterm = parseScore(midtermScore, 'Điểm giữa kỳ (30%)');
  const final = parseScore(finalScore, 'Điểm cuối kỳ (50%)');

  if (regular.error) errors.push(regular.error);
  if (midterm.error) errors.push(midterm.error);
  if (final.error) errors.push(final.error);

  if (errors.length > 0) {
    const err = new Error('Dữ liệu đầu vào không hợp lệ.');
    err.status = 400;
    err.isValidationError = true;
    err.errors = errors;
    err.formData = {
      fullName: cleanName,
      subject: String(subject).trim(),
      regularScore: regularScore ?? '',
      midtermScore: midtermScore ?? '',
      finalScore: finalScore ?? ''
    };
    return next(err);
  }

  req.validatedGrade = {
    fullName: cleanName,
    subject: cleanSubject,
    regularScore: regular.value,
    midtermScore: midterm.value,
    finalScore: final.value
  };

  next();
}

module.exports = validateGradeMiddleware;
