/**
 * Realiza o download forçado de uma imagem via elemento âncora.
 */
export const downloadImage = (e: React.MouseEvent, imageUrl: string) => {
  e.stopPropagation();
  const link = document.createElement('a');
  link.href = imageUrl;
  link.download = `gallery-image-${Date.now()}.jpg`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
