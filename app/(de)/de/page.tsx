import { HomePage } from "../../../common/home/HomePage";
import { getHomeMetadata } from "../../../common/home/homeMetadata";

export default function GermanHomePage() {
  return <HomePage language="de" />;
}

export const metadata = getHomeMetadata("de");
