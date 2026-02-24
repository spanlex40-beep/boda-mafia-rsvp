import { NextResponse } from "next/server";
import { google } from "googleapis";

function getEnv(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`Falta variable de entorno: ${name}`);
  return v;
}

function normalizePrivateKey(key: string) {
  return key.replace(/\\n/g, "\n");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Honeypot anti-bots
    if (body?.website) return NextResponse.json({ ok: true });

    const nombre = String(body?.nombre ?? "").trim();
    if (!nombre || nombre.length < 2) {
      return NextResponse.json(
        { ok: false, error: "El nombre es obligatorio" },
        { status: 400 }
      );
    }

    const lado = String(body?.lado ?? "").trim();
    const parentesco = String(body?.parentesco ?? "").trim();
    const telefono = String(body?.telefono ?? "").trim();
    const asistencia = String(body?.asistencia ?? "").trim();
    const alergia = String(body?.alergia ?? "").trim();
    const comentario = String(body?.comentario ?? "").trim();

    const SHEET_ID = getEnv("GOOGLE_SHEET_ID");
    const CLIENT_EMAIL = getEnv("GOOGLE_SERVICE_ACCOUNT_EMAIL");
    const PRIVATE_KEY = normalizePrivateKey(getEnv("GOOGLE_PRIVATE_KEY"));

    const auth = new google.auth.JWT({
      email: CLIENT_EMAIL,
      key: PRIVATE_KEY,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    const values = [[
      new Date().toISOString(),
      lado,
      parentesco,
      nombre,
      telefono,
      asistencia,
      alergia,
      comentario,
    ]];

    await sheets.spreadsheets.values.append({
      spreadsheetId: SHEET_ID,
      range: "RSVP!A:H",
      valueInputOption: "RAW",
      requestBody: { values },
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || "Error desconocido" },
      { status: 500 }
    );
  }
}