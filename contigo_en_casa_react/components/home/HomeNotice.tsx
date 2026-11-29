"use client";
import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api/apiClient";
import type { Notice } from "@/types/notice";
export default function HomeNotice() {
  const [notice, setNotice] = useState<Notice | null>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    apiRequest<Notice[]>("/api/avisos", { signal: controller.signal }).then((items) => { if (items.length) setNotice(items[0]); }).catch(() => { /* El aviso es opcional. */ });
    return () => controller.abort();
  }, []);
  if (!notice || !visible) return null;
  return <div className="alert alert-info alert-dismissible shadow-sm mb-4 border-0 rounded-3" role="alert"><div className="d-flex align-items-center gap-2 pe-3"><i className="bi bi-bell-fill fs-5 text-primary" aria-hidden="true" /><div><strong>{notice.titulo} ({notice.categoria}): </strong>{notice.mensaje}</div></div><button type="button" className="btn-close" aria-label="Cerrar aviso" onClick={() => setVisible(false)} /></div>;
}
