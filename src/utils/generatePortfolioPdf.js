import { jsPDF } from "jspdf";
import { hero, aboutMe, socialLinks, technologies, cvSkills } from "../data";
import { projects } from "../data/projects";
import { allDesigns } from "../data/design";

const COLORS = {
  bg: [244, 248, 253], // #F4F8FD
  white: [255, 255, 255],
  ice100: [232, 241, 251], // #E8F1FB
  ice200: [208, 226, 247], // #D0E2F7
  sky300: [147, 197, 253], // #93C5FD
  primary: [29, 78, 216], // #1D4ED8
  cobalt: [37, 99, 235], // #2563EB
  navy950: [7, 23, 43], // #07172B
  navy900: [15, 39, 68], // #0F2744
  navy800: [30, 58, 95], // #1E3A5F
  slateBlue: [75, 103, 138], // #4B678A
};

// A4 Landscape (PowerPoint-style 297mm x 210mm)
const PAGE_W = 297;
const PAGE_H = 210;
const MARGIN = 14;
const CONTENT_W = PAGE_W - MARGIN * 2;
const TOTAL_SLIDES = 7;

const SLIDE_ABOUT_TEXT =
  "Information Technology student at Bali State Polytechnic with hands-on experience in graphic design, event branding, UI/UX design, and frontend web development. Skilled in translating ideas into clean visual communication and responsive digital interfaces using Adobe Creative Suite, Figma, and React.js.";

function loadImageAsJpeg(src, options = {}) {
  const { maxDim = 960, cropAspect = null, bgFill = "#EFF5FC" } = options;

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      const natW = img.naturalWidth || img.width;
      const natH = img.naturalHeight || img.height;

      let sx = 0;
      let sy = 0;
      let sW = natW;
      let sH = natH;

      if (cropAspect && natW > 0 && natH > 0) {
        const currentAspect = natW / natH;
        if (currentAspect > cropAspect) {
          sW = natH * cropAspect;
          sx = (natW - sW) / 2;
        } else if (currentAspect < cropAspect) {
          sH = natW / cropAspect;
          sy = (natH - sH) * 0.15;
        }
      }

      const scale = Math.min(1, maxDim / Math.max(sW, sH));
      const outW = Math.max(1, Math.round(sW * scale));
      const outH = Math.max(1, Math.round(sH * scale));

      const canvas = document.createElement("canvas");
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = bgFill;
      ctx.fillRect(0, 0, outW, outH);
      ctx.drawImage(img, sx, sy, sW, sH, 0, 0, outW, outH);

      resolve({
        dataUrl: canvas.toDataURL("image/jpeg", 0.88),
        width: outW,
        height: outH,
      });
    };

    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function drawFittedImage(doc, imgObj, boxX, boxY, boxW, boxH) {
  if (!imgObj) return;
  const imgRatio = imgObj.width / imgObj.height;
  const boxRatio = boxW / boxH;

  let drawW = boxW;
  let drawH = boxH;
  if (imgRatio > boxRatio) {
    drawH = boxW / imgRatio;
  } else {
    drawW = boxH * imgRatio;
  }

  const x = boxX + (boxW - drawW) / 2;
  const y = boxY + (boxH - drawH) / 2;
  doc.addImage(imgObj.dataUrl, "JPEG", x, y, drawW, drawH);
}

function drawSlideBackground(doc) {
  doc.setFillColor(...COLORS.bg);
  doc.rect(0, 0, PAGE_W, PAGE_H, "F");

  doc.setFillColor(...COLORS.cobalt);
  doc.rect(0, 0, PAGE_W, 2.2, "F");
}

function drawSlideHeader(doc, sectionLabel, title, subtitle) {
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.primary);
  doc.text(sectionLabel, MARGIN, 14);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...COLORS.navy950);
  doc.text(title, MARGIN, 21.5);

  if (subtitle) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(...COLORS.slateBlue);
    doc.text(subtitle, PAGE_W - MARGIN, 21.5, { align: "right" });
  }

  doc.setDrawColor(...COLORS.ice200);
  doc.setLineWidth(0.4);
  doc.line(MARGIN, 26, PAGE_W - MARGIN, 26);
}

function drawSlideFooter(doc, slideNum, darkMode = false) {
  doc.setDrawColor(...(darkMode ? COLORS.navy800 : COLORS.ice200));
  doc.setLineWidth(0.3);
  doc.line(MARGIN, PAGE_H - 12, PAGE_W - MARGIN, PAGE_H - 12);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...(darkMode ? COLORS.sky300 : COLORS.slateBlue));
  doc.text(
    `${hero.firstName} ${hero.lastName}  •  Portfolio Presentation`,
    MARGIN,
    PAGE_H - 6.8
  );
  doc.text(
    `Slide ${slideNum} of ${TOTAL_SLIDES}`,
    PAGE_W - MARGIN,
    PAGE_H - 6.8,
    { align: "right" }
  );
}

function drawPill(doc, text, x, y, options = {}) {
  const {
    fill = COLORS.ice100,
    textColor = COLORS.navy800,
    borderColor = COLORS.ice200,
    fontSize = 7.2,
    padX = 2.6,
    height = 5,
  } = options;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(fontSize);
  const textW = doc.getTextWidth(text);
  const w = textW + padX * 2;

  doc.setFillColor(...fill);
  doc.setDrawColor(...borderColor);
  doc.setLineWidth(0.25);
  doc.roundedRect(x, y, w, height, 1.5, 1.5, "FD");

  doc.setTextColor(...textColor);
  doc.text(text, x + padX, y + height - 1.5);
  return w;
}

function drawProjectSlideColumn(doc, project, imgObj, x, y, w, h) {
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.ice200);
  doc.setLineWidth(0.35);
  doc.roundedRect(x, y, w, h, 3, 3, "FD");

  const pad = 4;
  const imgW = w - pad * 2;
  const imgH = 48;
  doc.setFillColor(...COLORS.ice100);
  doc.setDrawColor(...COLORS.ice200);
  doc.roundedRect(x + pad, y + pad, imgW, imgH, 2, 2, "FD");
  drawFittedImage(doc, imgObj, x + pad + 1.5, y + pad + 1.5, imgW - 3, imgH - 3);

  let curY = y + pad + imgH + 7;

  const catW = drawPill(doc, project.title.toUpperCase(), x + pad, curY - 4, {
    fill: COLORS.ice100,
    textColor: COLORS.primary,
    borderColor: COLORS.ice200,
    fontSize: 6.6,
    padX: 2.3,
    height: 4.8,
  });

  if (project.status) {
    drawPill(doc, project.status, x + pad + catW + 2, curY - 4, {
      fill: [219, 234, 254],
      textColor: COLORS.navy900,
      borderColor: COLORS.ice200,
      fontSize: 6.6,
      padX: 2.3,
      height: 4.8,
    });
  }

  curY += 6.5;

  const textW = w - pad * 2;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11.5);
  doc.setTextColor(...COLORS.navy950);
  const nameLines = doc.splitTextToSize(project.name, textW).slice(0, 2);
  doc.text(nameLines, x + pad, curY);
  curY += nameLines.length * 4.8 + 2;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.4);
  doc.setTextColor(...COLORS.slateBlue);
  const cleanDesc = project.description.replace(/\s+/g, " ").trim();
  const descLines = doc.splitTextToSize(cleanDesc, textW).slice(0, 7);
  doc.text(descLines, x + pad, curY);

  let pillX = x + pad;
  let pillY = y + h - 22;
  for (const t of project.tech) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.8);
    const estW = doc.getTextWidth(t) + 5;
    if (pillX + estW > x + w - pad) {
      pillX = x + pad;
      pillY += 5.8;
    }
    const pw = drawPill(doc, t, pillX, pillY, {
      fill: COLORS.bg,
      textColor: COLORS.navy800,
      borderColor: COLORS.ice200,
      fontSize: 6.8,
      padX: 2.3,
      height: 4.6,
    });
    pillX += pw + 1.8;
  }

  const linkUrl =
    project.figma && project.figma !== "#"
      ? project.figma
      : project.live && project.live !== "#"
        ? project.live
        : project.github && project.github !== "#"
          ? project.github
          : null;

  const linkY = y + h - 5.5;
  doc.setDrawColor(...COLORS.ice100);
  doc.line(x + pad, linkY - 4.5, x + w - pad, linkY - 4.5);

  if (linkUrl) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.6);
    doc.setTextColor(...COLORS.primary);
    const label = project.figma
      ? "Open Figma Design ->"
      : "Open Live Project ->";
    doc.textWithLink(label, x + pad, linkY, { url: linkUrl });
  } else {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.slateBlue);
    doc.text("Academic / Internal Showcase", x + pad, linkY);
  }
}

/**
 * Generates and downloads a 7-slide A4 Landscape (PowerPoint-style)
 * monochrome-blue PDF portfolio with dedicated closing slide.
 */
export async function generatePortfolioPdf() {
  const posterDesigns = allDesigns.filter((d) => d.category === "Poster");
  const collateralDesigns = allDesigns.filter((d) => d.category !== "Poster");

  const [profileImg, aboutPortrait, projectImgs, posterImgs, collateralImgs] =
    await Promise.all([
      loadImageAsJpeg(hero.imageProfileLight, {
        maxDim: 960,
        cropAspect: 0.88,
        bgFill: "#FFFFFF",
      }),
      loadImageAsJpeg(aboutMe.imageAboutLight, {
        maxDim: 960,
        cropAspect: 2 / 3,
        bgFill: "#E8F1FB",
      }),
      Promise.all(
        projects.map((p) =>
          loadImageAsJpeg(p.image, { maxDim: 960, bgFill: "#E8F1FB" })
        )
      ),
      Promise.all(
        posterDesigns.map((d) =>
          loadImageAsJpeg(d.image, { maxDim: 900, bgFill: "#E8F1FB" })
        )
      ),
      Promise.all(
        collateralDesigns.map((d) =>
          loadImageAsJpeg(d.image, { maxDim: 900, bgFill: "#E8F1FB" })
        )
      ),
    ]);

  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  // =========================================================
  // SLIDE 1: POWERPOINT COVER / HERO
  // =========================================================
  const splitX = 182;

  doc.setFillColor(...COLORS.navy950);
  doc.rect(0, 0, splitX, PAGE_H, "F");

  doc.setFillColor(...COLORS.cobalt);
  doc.rect(0, 0, 3.5, PAGE_H, "F");

  doc.setFillColor(...COLORS.ice100);
  doc.rect(splitX, 0, PAGE_W - splitX, PAGE_H, "F");
  doc.setFillColor(...COLORS.cobalt);
  doc.rect(splitX, 0, PAGE_W - splitX, 2.2, "F");

  const coverX = 18;
  const coverW = splitX - 30;

  drawPill(doc, "PORTFOLIO PRESENTATION  •  2026", coverX, 26, {
    fill: COLORS.navy900,
    textColor: COLORS.sky300,
    borderColor: COLORS.cobalt,
    fontSize: 7.5,
    padX: 3.5,
    height: 6,
  });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(34);
  doc.setTextColor(...COLORS.white);
  doc.text(hero.firstName, coverX, 56);

  doc.setTextColor(...COLORS.sky300);
  doc.text(hero.lastName, coverX, 70);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11.5);
  doc.setTextColor(191, 219, 254);
  doc.text(hero.role.join("   •   "), coverX, 85);

  doc.setDrawColor(...COLORS.cobalt);
  doc.setLineWidth(0.7);
  doc.line(coverX, 94, coverX + 36, 94);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(219, 234, 254);
  const heroDesc = hero.description.replace(/\s+/g, " ").trim();
  const heroDescLines = doc.splitTextToSize(heroDesc, coverW);
  doc.text(heroDescLines, coverX, 105);

  doc.setDrawColor(...COLORS.navy800);
  doc.setLineWidth(0.35);
  doc.line(coverX, 162, splitX - 14, 162);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.sky300);
  doc.text("CONTACT & LINKS", coverX, 170);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.white);
  doc.textWithLink("aditya1609saputra@gmail.com", coverX, 178, {
    url: "mailto:aditya1609saputra@gmail.com",
  });
  doc.textWithLink("WhatsApp: +62 851-7444-1396", coverX + 66, 178, {
    url: hero.hire,
  });

  doc.setTextColor(...COLORS.sky300);
  doc.textWithLink("LinkedIn (/in/adityaasptraa)", coverX, 185, {
    url: socialLinks[0].href,
  });
  doc.textWithLink("Instagram (@adityaasptraa)", coverX + 66, 185, {
    url: socialLinks[2].href,
  });

  const frameW = 86;
  const frameH = 122;
  const frameX = splitX + (PAGE_W - splitX - frameW) / 2;
  const frameY = (PAGE_H - frameH) / 2;

  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.ice200);
  doc.setLineWidth(0.5);
  doc.roundedRect(frameX, frameY, frameW, frameH, 4, 4, "FD");

  drawFittedImage(doc, profileImg, frameX + 4, frameY + 4, frameW - 8, 96);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.navy950);
  doc.text("Bali, Indonesia", frameX + 5, frameY + 109);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.2);
  doc.setTextColor(...COLORS.primary);
  doc.text("IT & Design", frameX + frameW - 5, frameY + 109, {
    align: "right",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.slateBlue);
  doc.text("Bali State Polytechnic", frameX + 5, frameY + 115);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.slateBlue);
  doc.text(`Slide 1 of ${TOTAL_SLIDES}`, PAGE_W - MARGIN, PAGE_H - 6.8, {
    align: "right",
  });

  // =========================================================
  // SLIDE 2: ABOUT ME, SKILLS & STACK (BREATHABLE LAYOUT)
  // =========================================================
  doc.addPage();
  drawSlideBackground(doc);
  drawSlideHeader(
    doc,
    "ABOUT ME & CAPABILITIES",
    "Profile, Skills & Technical Stack",
    "Information Technology • Bali State Polytechnic"
  );

  const s2Y = 33;
  const s2H = 152;

  // Left: Large Portrait Card (84mm wide x 152mm tall)
  const portCardW = 84;
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.ice200);
  doc.setLineWidth(0.35);
  doc.roundedRect(MARGIN, s2Y, portCardW, s2H, 3, 3, "FD");

  const bigImgW = portCardW - 10;
  const bigImgH = 114;
  doc.setFillColor(...COLORS.ice100);
  doc.roundedRect(MARGIN + 5, s2Y + 5, bigImgW, bigImgH, 2.5, 2.5, "F");
  drawFittedImage(doc, aboutPortrait, MARGIN + 5, s2Y + 5, bigImgW, bigImgH);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(...COLORS.navy950);
  doc.text(`${hero.firstName} ${hero.lastName}`, MARGIN + 6, s2Y + 128);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.primary);
  doc.text("Creative Designer & Frontend Dev", MARGIN + 6, s2Y + 134);

  doc.setDrawColor(...COLORS.ice100);
  doc.line(MARGIN + 6, s2Y + 138, MARGIN + portCardW - 6, s2Y + 138);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.navy950);
  doc.text("Languages:", MARGIN + 6, s2Y + 144.5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...COLORS.slateBlue);
  doc.text("Indonesian (Fluent) • English (Interm.)", MARGIN + 23, s2Y + 144.5);

  // Right Area: Concise About + Compact 4x4 Stack
  const rX = MARGIN + portCardW + 8;
  const rW = CONTENT_W - portCardW - 8;

  // Top Right: About & Core Skills Card (62mm tall)
  const aboutBoxH = 64;
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.ice200);
  doc.roundedRect(rX, s2Y, rW, aboutBoxH, 3, 3, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.navy950);
  doc.text("About Me", rX + 6, s2Y + 9);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(...COLORS.navy800);
  const conciseLines = doc.splitTextToSize(SLIDE_ABOUT_TEXT, rW - 12);
  doc.text(conciseLines, rX + 6, s2Y + 16);

  // Skill highlight row inside About Box
  doc.setDrawColor(...COLORS.ice100);
  doc.line(rX + 6, s2Y + 37, rX + rW - 6, s2Y + 37);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.primary);
  doc.text("DESIGN & MULTIMEDIA:", rX + 6, s2Y + 43.5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...COLORS.slateBlue);
  doc.text(
    "Graphic Design • UI/UX • Photography • Videography • Video Editing • Social Media",
    rX + 43,
    s2Y + 43.5
  );

  doc.setFont("helvetica", "bold");
  doc.setTextColor(...COLORS.primary);
  doc.text("CORE SKILLS:", rX + 6, s2Y + 50.5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(...COLORS.slateBlue);
  doc.text(
    cvSkills[1].items.slice(0, 6).join(" • "),
    rX + 29,
    s2Y + 50.5
  );

  const pills = ["UI / UX Design", "Graphic & Event Branding", "Frontend Engineering"];
  let pX = rX + 6;
  for (const label of pills) {
    const pw = drawPill(doc, label, pX, s2Y + 54.5, {
      fill: COLORS.ice100,
      textColor: COLORS.primary,
      borderColor: COLORS.ice200,
      fontSize: 6.9,
      padX: 2.5,
      height: 5,
    });
    pX += pw + 2.5;
  }

  // Bottom Right: 4x4 Technologies Grid (y = s2Y + 70 .. s2Y + 152)
  const techLabelY = s2Y + aboutBoxH + 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(...COLORS.navy950);
  doc.text("Technologies & Creative Tools", rX, techLabelY);

  const tCols = 4;
  const tGapX = 3.5;
  const tGapY = 3.5;
  const tCellW = (rW - tGapX * (tCols - 1)) / tCols;
  const tCellH = 16.5;
  const tStartY = techLabelY + 4;

  technologies.forEach((tech, idx) => {
    const col = idx % tCols;
    const row = Math.floor(idx / tCols);
    const x = rX + col * (tCellW + tGapX);
    const y = tStartY + row * (tCellH + tGapY);

    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.ice200);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y, tCellW, tCellH, 2, 2, "FD");

    doc.setFillColor(...COLORS.cobalt);
    doc.circle(x + 4.5, y + tCellH / 2, 1.3, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    doc.setTextColor(...COLORS.navy950);
    doc.text(tech.name, x + 8, y + 7.2);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.8);
    doc.setTextColor(...COLORS.slateBlue);
    doc.text(
      tech.level === "learning" ? "Learning" : "Proficient",
      x + 8,
      y + 12.2
    );
  });

  drawSlideFooter(doc, 2);

  // =========================================================
  // SLIDE 3: PROJECTS (1 OF 2)
  // =========================================================
  doc.addPage();
  drawSlideBackground(doc);
  drawSlideHeader(
    doc,
    "FEATURED PROJECTS (1 OF 2)",
    "Selected Web & UI/UX Works",
    "Internship, Academic & Collaborative Digital Products"
  );

  const pGap = 7;
  const pColW = (CONTENT_W - pGap * 2) / 3;
  const pColH = 154;
  projects.slice(0, 3).forEach((project, idx) => {
    drawProjectSlideColumn(
      doc,
      project,
      projectImgs[idx],
      MARGIN + idx * (pColW + pGap),
      33,
      pColW,
      pColH
    );
  });

  drawSlideFooter(doc, 3);

  // =========================================================
  // SLIDE 4: PROJECTS (2 OF 2)
  // =========================================================
  doc.addPage();
  drawSlideBackground(doc);
  drawSlideHeader(
    doc,
    "FEATURED PROJECTS (2 OF 2)",
    "Selected Web & UI/UX Works",
    "Web Engineering & E-Commerce Interface Design"
  );

  projects.slice(3, 6).forEach((project, idx) => {
    drawProjectSlideColumn(
      doc,
      project,
      projectImgs[idx + 3],
      MARGIN + idx * (pColW + pGap),
      33,
      pColW,
      pColH
    );
  });

  drawSlideFooter(doc, 4);

  // =========================================================
  // SLIDE 5: GRAPHIC DESIGN — EVENT POSTERS (5 ITEMS)
  // =========================================================
  doc.addPage();
  drawSlideBackground(doc);
  drawSlideHeader(
    doc,
    "GRAPHIC DESIGN — POSTER (1 OF 2)",
    "Event Posters & Broadcast Flyers",
    "Category: Poster  •  Adobe Photoshop"
  );

  const posterCount = posterDesigns.length;
  const postGap = 5;
  const postW = (CONTENT_W - postGap * (posterCount - 1)) / posterCount;
  const postH = 154;
  const postY = 34;

  posterDesigns.forEach((design, idx) => {
    const x = MARGIN + idx * (postW + postGap);

    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.ice200);
    doc.setLineWidth(0.35);
    doc.roundedRect(x, postY, postW, postH, 3, 3, "FD");

    const pad = 3.5;
    const stageW = postW - pad * 2;
    const stageH = 104;
    doc.setFillColor(...COLORS.ice100);
    doc.setDrawColor(...COLORS.ice200);
    doc.roundedRect(x + pad, postY + pad, stageW, stageH, 2, 2, "FD");

    drawFittedImage(
      doc,
      posterImgs[idx],
      x + pad + 1.5,
      postY + pad + 1.5,
      stageW - 3,
      stageH - 3
    );

    const metaStartY = postY + pad + stageH + 7;
    drawPill(doc, design.category.toUpperCase(), x + pad, metaStartY - 4, {
      fill: COLORS.ice100,
      textColor: COLORS.primary,
      borderColor: COLORS.ice200,
      fontSize: 6.4,
      padX: 2.2,
      height: 4.6,
    });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.navy950);
    const titleLines = doc.splitTextToSize(design.title, stageW).slice(0, 2);
    doc.text(titleLines, x + pad, metaStartY + 5.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.slateBlue);
    const issuerLines = doc.splitTextToSize(design.issuer, stageW).slice(0, 2);
    doc.text(issuerLines, x + pad, metaStartY + 15.5);

    drawPill(doc, design.description, x + pad, postY + postH - 9, {
      fill: COLORS.bg,
      textColor: COLORS.navy800,
      borderColor: COLORS.ice200,
      fontSize: 6.5,
      padX: 2.2,
      height: 4.6,
    });
  });

  drawSlideFooter(doc, 5);

  // =========================================================
  // SLIDE 6: GRAPHIC DESIGN — EVENT COLLATERAL (CENTERED 3 + 2)
  // =========================================================
  doc.addPage();
  drawSlideBackground(doc);
  drawSlideHeader(
    doc,
    "GRAPHIC DESIGN — EVENT COLLATERAL (2 OF 2)",
    "Ticket, Merch, Certificate & Nametag",
    "Categories: Ticket • Merch • Certificate • Nametag"
  );

  const cCols = 3;
  const cGapX = 7;
  const cGapY = 6;
  const cW = (CONTENT_W - cGapX * (cCols - 1)) / cCols;
  const cH = 74;
  const cStartY = 33;

  collateralDesigns.forEach((design, idx) => {
    const isBottomRow = idx >= 3;
    const bottomRowOffset = (CONTENT_W - (cW * 2 + cGapX)) / 2;
    const col = isBottomRow ? idx - 3 : idx;
    const row = isBottomRow ? 1 : 0;
    const x =
      (isBottomRow ? MARGIN + bottomRowOffset : MARGIN) + col * (cW + cGapX);
    const y = cStartY + row * (cH + cGapY);

    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.ice200);
    doc.setLineWidth(0.35);
    doc.roundedRect(x, y, cW, cH, 3, 3, "FD");

    const pad = 4;
    const stageW = cW - pad * 2;
    const stageH = 43;
    doc.setFillColor(...COLORS.ice100);
    doc.setDrawColor(...COLORS.ice200);
    doc.roundedRect(x + pad, y + pad, stageW, stageH, 2, 2, "FD");

    drawFittedImage(
      doc,
      collateralImgs[idx],
      x + pad + 2,
      y + pad + 2,
      stageW - 4,
      stageH - 4
    );

    const metaY = y + pad + stageH + 6.5;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...COLORS.navy950);
    doc.text(design.title, x + pad, metaY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.slateBlue);
    doc.text(design.issuer, x + pad, metaY + 4.8);

    const catW = drawPill(doc, design.category, x + pad, y + cH - 9, {
      fill: COLORS.ice100,
      textColor: COLORS.primary,
      borderColor: COLORS.ice200,
      fontSize: 6.8,
      padX: 2.4,
      height: 4.8,
    });

    drawPill(doc, design.description, x + pad + catW + 2, y + cH - 9, {
      fill: COLORS.bg,
      textColor: COLORS.navy800,
      borderColor: COLORS.ice200,
      fontSize: 6.8,
      padX: 2.4,
      height: 4.8,
    });
  });

  drawSlideFooter(doc, 6);

  // =========================================================
  // SLIDE 7: CLOSING / THANK YOU SLIDE
  // =========================================================
  doc.addPage();
  doc.setFillColor(...COLORS.navy950);
  doc.rect(0, 0, PAGE_W, PAGE_H, "F");

  // Top & left cobalt accents
  doc.setFillColor(...COLORS.cobalt);
  doc.rect(0, 0, PAGE_W, 2.6, "F");
  doc.rect(0, 0, 4, PAGE_H, "F");

  // Subtle decorative right panel backdrop
  doc.setFillColor(...COLORS.navy900);
  doc.roundedRect(172, 26, 111, 152, 4, 4, "F");
  doc.setDrawColor(...COLORS.cobalt);
  doc.setLineWidth(0.4);
  doc.roundedRect(172, 26, 111, 152, 4, 4, "S");

  // Left Closing Message
  const clX = 20;
  drawPill(doc, "THANK YOU FOR VIEWING", clX, 38, {
    fill: COLORS.navy900,
    textColor: COLORS.sky300,
    borderColor: COLORS.cobalt,
    fontSize: 7.5,
    padX: 3.5,
    height: 6,
  });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(34);
  doc.setTextColor(...COLORS.white);
  doc.text("Let's Build", clX, 68);
  doc.setTextColor(...COLORS.sky300);
  doc.text("Something Memorable.", clX, 83);

  doc.setDrawColor(...COLORS.cobalt);
  doc.setLineWidth(0.8);
  doc.line(clX, 94, clX + 42, 94);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(219, 234, 254);
  const closeMsg = doc.splitTextToSize(
    "Open for UI/UX design, creative direction, event branding, multimedia production, and frontend web development collaborations.",
    136
  );
  doc.text(closeMsg, clX, 106);

  // Role pills
  let rpX = clX;
  for (const r of hero.role) {
    const rw = drawPill(doc, r, rpX, 134, {
      fill: COLORS.navy900,
      textColor: COLORS.sky300,
      borderColor: COLORS.navy800,
      fontSize: 7.5,
      padX: 3,
      height: 6,
    });
    rpX += rw + 3;
  }

  // Right Contact Card
  const ccX = 182;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...COLORS.sky300);
  doc.text("GET IN TOUCH", ccX, 44);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(...COLORS.white);
  doc.text(`${hero.firstName} ${hero.lastName}`, ccX, 54);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(191, 219, 254);
  doc.text("Denpasar, Bali — Indonesia", ccX, 61);

  doc.setDrawColor(...COLORS.navy800);
  doc.line(ccX, 68, 273, 68);

  const contactItems = [
    {
      label: "EMAIL",
      value: "aditya1609saputra@gmail.com",
      url: "mailto:aditya1609saputra@gmail.com",
    },
    {
      label: "WHATSAPP",
      value: "+62 851-7444-1396",
      url: hero.hire,
    },
    {
      label: "LINKEDIN",
      value: "linkedin.com/in/adityaasptraa",
      url: socialLinks[0].href,
    },
    {
      label: "INSTAGRAM",
      value: "@adityaasptraa",
      url: socialLinks[2].href,
    },
  ];

  contactItems.forEach((item, idx) => {
    const iy = 80 + idx * 23;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.sky300);
    doc.text(item.label, ccX, iy);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...COLORS.white);
    doc.textWithLink(item.value, ccX, iy + 6.5, { url: item.url });
  });

  drawSlideFooter(doc, 7, true);

  doc.save("Aditya_Saputra_Pratama_Portfolio.pdf");
}
