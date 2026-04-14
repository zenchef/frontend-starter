import { NextRequest, NextResponse } from "next/server";

interface Slot {
  time: string;
  period: "lunch" | "dinner";
  available: boolean;
  covers: number;
}

interface SlotsResponse {
  date: string;
  slots: Slot[];
}

const MOCK_SLOTS: Record<string, Slot[]> = {
  default: [
    { time: "12:00", period: "lunch", available: true, covers: 4 },
    { time: "12:30", period: "lunch", available: true, covers: 2 },
    { time: "13:00", period: "lunch", available: false, covers: 0 },
    { time: "13:30", period: "lunch", available: true, covers: 6 },
    { time: "19:00", period: "dinner", available: true, covers: 6 },
    { time: "19:30", period: "dinner", available: true, covers: 4 },
    { time: "20:00", period: "dinner", available: true, covers: 2 },
    { time: "20:30", period: "dinner", available: false, covers: 0 },
    { time: "21:00", period: "dinner", available: true, covers: 4 },
  ],
};

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const date = searchParams.get("date");

  if (!date) {
    return NextResponse.json(
      { error: "Missing required query parameter: date" },
      { status: 400 }
    );
  }

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  const slots = MOCK_SLOTS["default"];

  const response: SlotsResponse = {
    date,
    slots,
  };

  return NextResponse.json(response);
}
