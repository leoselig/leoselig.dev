import { HomePage } from "../../common/home/HomePage";
import { getHomeMetadata } from "../../common/home/homeMetadata";

export default function EnglishHomePage() {
  return <HomePage language="en" />;
}

export const metadata = getHomeMetadata("en");
