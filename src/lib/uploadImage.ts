/* Uploads a picture to ImgBB and returns its URL */
async function uploadImageToImgBB(file: File) {
  const body = new FormData();
  body.append("image", file);

  try {
    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
      { method: "POST", body },
    );
    if (!res.ok) return null;

    const result = (await res.json()) as { data: { url: string } };
    return result.data.url;
  } catch (err) {
    console.error(err);
    return null;
  }
}

export default uploadImageToImgBB;
