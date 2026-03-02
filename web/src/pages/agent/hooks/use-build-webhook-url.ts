import { useParams } from 'react-router';

export function useBuildWebhookUrl() {
  const { id } = useParams();

  const basePath = (import.meta.env.VITE_BASE_URL || '/').replace(/\/$/, '') || '';
  const text = `${location.protocol}//${location.host}${basePath}/api/v1/webhook/${id}`;
  return text;
}
