// Përgjigje e simuluar për ushtrimin; lista ruhet lokalisht në shfletues.
export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Kërkesa nuk është e vlefshme." }, { status: 400 });
  }

  if (
    typeof payload !== "object" || payload === null ||
    typeof (payload as { tripId?: unknown }).tripId !== "string" ||
    typeof (payload as { saved?: unknown }).saved !== "boolean"
  ) {
    return Response.json({ error: "Të dhënat e udhëtimit mungojnë." }, { status: 400 });
  }

  // Simulojmë një përgjigje asinkrone që ndërfaqja të shfaqë gjendjen e ruajtjes.
  await new Promise((resolve) => setTimeout(resolve, 300));
  return Response.json({ saved: (payload as { saved: boolean }).saved });
}
