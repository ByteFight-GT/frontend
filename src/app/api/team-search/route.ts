import { NextRequest, NextResponse } from "next/server";

import { searchTeam } from "@/api/bytefight";
import type { SearchTeamParams } from "@/api/model";
import { ApiError } from "@/app/types/api-error";

type CompetitionTeamSearchParams = SearchTeamParams & {
  competitionSlug: string;
};

function parseNonNegativeInteger(value: string | null, fallback: number) {
  if (value === null) {
    return fallback;
  }

  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) || parsed < 0 ? fallback : parsed;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const competitionSlug = searchParams.get("competitionSlug")?.trim();
  const searchParam = searchParams.get("searchParam")?.trim();

  if (!competitionSlug || !searchParam) {
    return NextResponse.json(
      { error: "competitionSlug and searchParam are required" },
      { status: 400 },
    );
  }

  const params: CompetitionTeamSearchParams = {
    competitionSlug,
    searchParam,
    page: parseNonNegativeInteger(searchParams.get("page"), 0),
    size: parseNonNegativeInteger(searchParams.get("size"), 24),
  };

  try {
    return NextResponse.json(await searchTeam(params));
  } catch (error) {
    if (error instanceof ApiError) {
      return NextResponse.json(error.problem ?? { error: error.message }, {
        status: error.status,
      });
    }

    console.error("Failed to search for teams", error);
    return NextResponse.json(
      { error: "Failed to search for teams" },
      { status: 500 },
    );
  }
}
