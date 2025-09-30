const fs = require("fs/promises");
const csv = require("csv-parser");
const path = require("path");
const { createReadStream } = require("fs");

const results = [];
const adjectives = ["Quick", "Fast", "Speedy"];

createReadStream("websites.csv")
  .pipe(csv())
  .on("data", (data) => results.push(data))
  .on("end", async () => {
    for (const site of results) {
      try {
        const siteDir = path.join(__dirname, "build", site.domain);

        // Create site folder
        await fs.mkdir(siteDir, { recursive: true });

        // Copy template folder
        await fs.cp("template", siteDir, { recursive: true });

        // Replace Hero placeholder directly in Hero.tsx
        const heroPath = path.join(siteDir, "src/components/Hero.tsx");
        let heroContent = await fs.readFile(heroPath, "utf-8");
        const adjective =
          adjectives[Math.floor(Math.random() * adjectives.length)];
        heroContent = heroContent.replace(
          "[[ Quick | Fast | Speedy ]] delivery service in dhaka.",
          `${adjective} delivery service in dhaka.`
        );
        await fs.writeFile(heroPath, heroContent, "utf-8");

        // Update Contact info in data.json
        const dataPath = path.join(siteDir, "src/data.json");
        const contactData = {
          phone: site.phone || "",
          address: site.address || "",
        };
        await fs.writeFile(
          dataPath,
          JSON.stringify(contactData, null, 2),
          "utf-8"
        );

        console.log(`✅ Generated site for ${site.domain}`);
      } catch (err) {
        console.error(`❌ Failed to generate site for ${site.domain}:`, err);
      }
    }
    console.log("🎉 All sites generated successfully!");
  });
