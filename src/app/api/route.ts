export async function GET() {
  return new Response("PinGrab API - Pinterest Downloader Service", {
    status: 200,
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
