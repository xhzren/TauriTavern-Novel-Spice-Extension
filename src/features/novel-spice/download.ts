/* 文件下载与上传读取辅助 */

export function formatFileTimestamp(date = new Date()): string {
    const pad = (value: number) => String(value).padStart(2, '0');
    return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`;
}

export function sanitizeFileName(name: string, fallback = 'novel'): string {
    const cleaned = name
        .replace(/[\\/:*?"<>|]/g, '_')
        .replace(/[\u0000-\u001f]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    return cleaned.slice(0, 80) || fallback;
}

export function downloadTextFile(fileName: string, content: string, mimeType = 'text/plain;charset=utf-8'): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = fileName;
    anchor.rel = 'noopener';
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

function decodeStrict(bytes: ArrayBuffer, encoding: string): string | null {
    try {
        return new TextDecoder(encoding, { fatal: true }).decode(bytes);
    } catch {
        return null;
    }
}

export interface DecodedTextFile {
    text: string;
    encoding: string;
}

/**
 * 读取上传的文本文件：
 * 1) 有 BOM 的 UTF-16 直接按 UTF-16 解码
 * 2) UTF-8 严格解码
 * 3) 常见中文编码（GB18030、Big5）尝试解码
 * 4) 兜底 UTF-8（替换非法字节）
 */
export async function readTextFile(file: File): Promise<DecodedTextFile> {
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);

    if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
        return { text: new TextDecoder('utf-16le').decode(buffer), encoding: 'utf-16le' };
    }

    if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
        return { text: new TextDecoder('utf-16be').decode(buffer), encoding: 'utf-16be' };
    }

    // 看起来是 UTF-16 无 BOM 的文本（含大量 0x00 字节）
    if (bytes.length >= 4 && bytes.length % 2 === 0) {
        let zeroEven = 0;
        let zeroOdd = 0;
        const sampleLength = Math.min(bytes.length, 4096);
        for (let index = 0; index < sampleLength; index += 1) {
            if (bytes[index] === 0) {
                if (index % 2 === 0) zeroEven += 1;
                else zeroOdd += 1;
            }
        }
        if (zeroOdd > sampleLength / 4 && zeroEven === 0) {
            return { text: new TextDecoder('utf-16le').decode(buffer), encoding: 'utf-16le' };
        }
        if (zeroEven > sampleLength / 4 && zeroOdd === 0) {
            return { text: new TextDecoder('utf-16be').decode(buffer), encoding: 'utf-16be' };
        }
    }

    const utf8 = decodeStrict(buffer, 'utf-8');
    if (utf8 !== null) {
        return { text: utf8, encoding: 'utf-8' };
    }

    for (const encoding of ['gb18030', 'big5']) {
        const decoded = decodeStrict(buffer, encoding);
        if (decoded !== null && !decoded.includes('\uFFFD')) {
            return { text: decoded, encoding };
        }
    }

    return { text: new TextDecoder('utf-8').decode(buffer), encoding: 'utf-8' };
}
