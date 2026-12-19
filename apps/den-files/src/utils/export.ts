// All exports stay on the visitor's device.
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    window.alert('Clipboard access was unavailable. Please try again or use a download option where available.');
    return false;
  }
}

export function downloadText(filename: string, text: string, type = 'text/plain;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 3000);
}

export function printText(text: string) {
  const sheet = document.createElement('pre');
  sheet.className = 'wd-print-sheet';
  sheet.textContent = text;
  document.body.appendChild(sheet);
  document.body.classList.add('wd-print-only');
  const cleanup = () => {
    sheet.remove();
    document.body.classList.remove('wd-print-only');
  };
  window.addEventListener('afterprint', cleanup, { once: true });
  try {
    window.print();
  } catch {
    window.removeEventListener('afterprint', cleanup);
    cleanup();
    window.alert('Printing is unavailable in this browser. Use Download to save the list.');
  }
}
