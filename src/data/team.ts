import type { ImageMetadata } from "astro";
import andrea from "../assets/images/team/andrea-saba.jpeg";
import alberto from "../assets/images/team/alberto-ganau.jpg";
import daniela from "../assets/images/team/daniela-sotgiu.jpg";
import pacifica from "../assets/images/team/pacifica-andrisani.jpg";
import carlo from "../assets/images/team/carlo-caria.jpg";

export interface TeamMember {
  name: string;
  role: string;
  photo: ImageMetadata;
}

export const founder = {
  name: "Andrea Saba",
  role: "Architetto · Fondatore",
  photo: andrea,
};

export const team: TeamMember[] = [
  { name: "Alberto Ganau", role: "Ingegnere strutturista", photo: alberto },
  { name: "Daniela Sotgiu", role: "Geometra · Efficientamento energetico", photo: daniela },
  { name: "Pacifica Andrisani", role: "Architetto · Grafica", photo: pacifica },
  { name: "Carlo Caria", role: "Architetto · Grafico renderista", photo: carlo },
];
