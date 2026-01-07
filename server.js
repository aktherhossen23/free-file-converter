<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Free File Converter</title>
</head>
<body>
<h2>Free File Converter</h2>

<form id="form">
  <input type="file" name="file" accept=".doc,.docx">
  <button type="submit">Convert</button>
</form>

<script>
document.getElementById("form").onsubmit = async e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const res = await fetch("/api/word-to-pdf", { method: "POST", body: data });
  const blob = await res.blob();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "converted.pdf";
  a.click();
};
</script>
</body>
</html>
