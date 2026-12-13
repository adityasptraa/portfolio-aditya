import ticketMusica from "../assets/design/musica.jpg";
import certificateDesign from "../assets/design/sertif.jpg";
import ticketJamming from "../assets/design/jamming.jpg";
import posterJamming from "../assets/design/posterjamming.jpg";
import merchDesign from "../assets/design/merch.jpg";
import nametagDesign from "../assets/design/nametag.jpg";
import posterNightFm01 from "../assets/design/Flyer CRS 01-10-26.png";
import posterNightFm08 from "../assets/design/08.OCT-(CRS-x-NOZZLE).png";
import posterNightFm15 from "../assets/design/15.OCT(CRS-x-NOZZLE).png";
import posterNightFm29 from "../assets/design/Flyer-CRS-29-10-26.png";

export const designCategories = [
  "All",
  "Poster",
  "Ticket",
  "Merch",
  "Certificate",
  "Nametag",
];

export const allDesigns = [
  {
    id: 7,
    title: "Night FM Flyer — 01 Oct",
    category: "Poster",
    issuer: "Canggu Radio Station × Nozzle",
    description: "Adobe Photoshop",
    image: posterNightFm01,
  },
  {
    id: 8,
    title: "Night FM Flyer — 08 Oct",
    category: "Poster",
    issuer: "Canggu Radio Station × Nozzle",
    description: "Adobe Photoshop",
    image: posterNightFm08,
  },
  {
    id: 9,
    title: "Night FM Flyer — 15 Oct",
    category: "Poster",
    issuer: "Canggu Radio Station × Nozzle",
    description: "Adobe Photoshop",
    image: posterNightFm15,
  },
  {
    id: 10,
    title: "Night FM Flyer — 29 Oct",
    category: "Poster",
    issuer: "Canggu Radio Station × Nozzle",
    description: "Adobe Photoshop",
    image: posterNightFm29,
  },
  {
    id: 4,
    title: "Main Event Poster Design",
    category: "Poster",
    issuer: "Jamming Session #7",
    description: "Adobe Photoshop",
    image: posterJamming,
  },
  {
    id: 1,
    title: "Ticket Design",
    category: "Ticket",
    issuer: "Musica Holic Talkshow #5",
    description: "Adobe Photoshop",
    image: ticketMusica,
  },
  {
    id: 3,
    title: "Ticket Design",
    category: "Ticket",
    issuer: "Jamming Session #7",
    description: "Adobe Photoshop",
    image: ticketJamming,
  },
  {
    id: 5,
    title: "Merch Design",
    category: "Merch",
    issuer: "Musicaholic Talkshow #5",
    description: "Adobe Photoshop",
    image: merchDesign,
  },
  {
    id: 2,
    title: "Certificate Design",
    category: "Certificate",
    issuer: "Musicaholic Talkshow #5",
    description: "Adobe Photoshop",
    image: certificateDesign,
  },
  {
    id: 6,
    title: "Nametag Design",
    category: "Nametag",
    issuer: "Musicaholic Talkshow #5",
    description: "Adobe Photoshop",
    image: nametagDesign,
  },
];
