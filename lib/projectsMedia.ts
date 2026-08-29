import fs from "fs";
import path from "path";

export interface ProjectMedia {
  coverImage?: string;
  galleryImages: string[];
  videoUrl?: string;
  hasVideo: boolean;
  hasGallery: boolean;
}

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg", ".gif"]);
const VIDEO_EXTENSIONS = new Set([".mp4", ".webm", ".mov", ".m4v", ".ogv"]);

/**
 * Scans a folder under public/ and automatically detects all image and video filenames.
 * @param relativeFolder Path relative to public (e.g. "/projects-nx/project1")
 */
export function getProjectMediaFromFolder(relativeFolder: string): ProjectMedia {
  const cleanPath = relativeFolder.replace(/^\/?public\/?/, "").replace(/^\//, "");
  const absoluteDir = path.join(process.cwd(), "public", cleanPath);

  const media: ProjectMedia = {
    galleryImages: [],
    hasVideo: false,
    hasGallery: false,
  };

  if (!fs.existsSync(absoluteDir)) {
    return media;
  }

  try {
    const files = fs.readdirSync(absoluteDir);
    const sortedFiles = files.sort((a, b) => a.localeCompare(b));

    for (const file of sortedFiles) {
      const ext = path.extname(file).toLowerCase();
      const webPath = `/${cleanPath}/${file}`;

      if (VIDEO_EXTENSIONS.has(ext)) {
        if (!media.videoUrl) {
          media.videoUrl = webPath;
          media.hasVideo = true;
        }
      } else if (IMAGE_EXTENSIONS.has(ext)) {
        if (!media.coverImage && (file.toLowerCase().includes("cover") || file.toLowerCase().includes("led_controller") || file.toLowerCase().includes("robot_cover"))) {
          media.coverImage = webPath;
        }
        media.galleryImages.push(webPath);
      }
    }

    // Fallback cover image to first image if no explicitly named cover was found
    if (!media.coverImage && media.galleryImages.length > 0) {
      media.coverImage = media.galleryImages[0];
    }

    if (media.galleryImages.length > 1) {
      media.hasGallery = true;
    }
  } catch (err) {
    console.error(`Error reading media folder ${relativeFolder}:`, err);
  }

  return media;
}
