export function downloadJson(json: string, filename: string) {
  downloadFile(new Blob([json], { type: "application/json" }), filename);
}

export function downloadFile(file: Blob, filename: string) {
  const url = URL.createObjectURL(file);
  downloadLink(url, filename);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadLink(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
}
