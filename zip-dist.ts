import fs from "fs";
import path from "path";
import AdmZip from "adm-zip";

function zipDist() {
  const distPath = path.join(process.cwd(), "dist");
  const outputPath = path.join(distPath, "sketsa-cpanel-ready.zip");

  if (!fs.existsSync(distPath)) {
    console.error("Dist folder does not exist! Run npm run build first.");
    process.exit(1);
  }

  console.log("Preparing cPanel ZIP archive from: " + distPath);

  const zip = new AdmZip();

  // Recurse directories
  function addDirectory(localDir: string) {
    const files = fs.readdirSync(localDir);
    for (const file of files) {
      const fullPath = path.join(localDir, file);
      const stat = fs.statSync(fullPath);
      const relativePath = path.relative(distPath, fullPath);

      // Skip the zip file itself if it already exists in dist
      if (file === "sketsa-cpanel-ready.zip") {
        continue;
      }

      if (stat.isDirectory()) {
        addDirectory(fullPath);
      } else {
        zip.addLocalFile(fullPath, path.dirname(relativePath) === "." ? "" : path.dirname(relativePath));
      }
    }
  }

  addDirectory(distPath);

  // Write ZIP to output
  zip.writeZip(outputPath);
  console.log("SUCCESS! Created ready-to-extract cPanel zip bundle at: " + outputPath);
}

zipDist();
