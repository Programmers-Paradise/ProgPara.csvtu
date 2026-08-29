import { NextResponse } from "next/server";
import { getProjectMediaFromFolder } from "@/lib/projectsMedia";

export async function GET() {
  const project1Media = getProjectMediaFromFolder("/projects-nx/project1");
  const project2Media = getProjectMediaFromFolder("/projects-nx/project2");

  return NextResponse.json({
    "arduino-led-controller": project1Media,
    "autonomous-obstacle-robot": project2Media,
  });
}
