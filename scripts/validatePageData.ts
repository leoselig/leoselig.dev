import { readFile } from "fs/promises";

import { z } from "zod";
import { parse } from "yaml";

import {
  certificationsDataSchema,
  contactDataSchema,
  cvDataSchema,
  experienceDataSchema,
  imprintDataSchema,
  skillsDataSchema,
  homeDataSchema,
} from "../common/dataSchemas";

const readYamlFile = async (path: string) =>
  parse((await readFile(path)).toString());

(async () => {
  const result = z
    .object({
      cvData: cvDataSchema,
      skillsData: skillsDataSchema,
      contactData: contactDataSchema,
      certificationsData: certificationsDataSchema,
      imprintData: imprintDataSchema,
      experienceData: experienceDataSchema,
      homeData: homeDataSchema,
    })
    .safeParse({
      skillsData: await readYamlFile("./data/skills.yaml"),
      contactData: await readYamlFile("./data/contact.yaml"),
      imprintData: await readYamlFile("./data/imprint.yaml"),
      experienceData: await readYamlFile("./data/experience.yaml"),
      cvData: await readYamlFile("./data/cv.yaml"),
      certificationsData: await readYamlFile("./data/certifications.yaml"),
      homeData: await readYamlFile("./data/home.yaml"),
    });

  if (result.error) {
    console.error(result.error);
    process.exitCode = 1;
  }
})();
