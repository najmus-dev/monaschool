import { connection } from "next/server";
import { courseTitle, formatNames } from "@/lib/class-options";
import { classDates, formatMoney } from "@/lib/format-date";
import { listOpenClasses, type OpenClass } from "@/lib/registrations";
import { HomeUpcoming } from "./home-upcoming";

/** The home page's upcoming list, filled from the classes published in admin. */
export async function LiveUpcoming() {
  await connection();

  let classes: OpenClass[] = [];
  try {
    classes = await listOpenClasses();
  } catch (error) {
    console.error("[home classes]", error);
  }

  return (
    <HomeUpcoming
      sessions={classes.slice(0, 5).map((item) => ({
        id: item.id,
        courseSlug: item.courseSlug,
        title: courseTitle(item.courseSlug),
        when: classDates(item),
        timeZone: "Eastern Time",
        formatLabel: formatNames[item.format],
        priceLabel: item.price ? formatMoney(item.price) : "",
      }))}
    />
  );
}
