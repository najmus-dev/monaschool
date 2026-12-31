import "server-only";
import { ObjectId } from "mongodb";
import type { LiveFormat } from "./class-options";
import { getCollection } from "./db";

export type ClassInput = {
  courseSlug: string;
  format: LiveFormat;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD, same as startDate for one day
  /** Set together for a course with a break: last day before it, first day after it. */
  pauseAfter?: string;
  resumeOn?: string;
  startTime: string; // HH:MM, Eastern Time
  endTime: string;
  location: string;
  zoomLink: string;
  price: number; // USD
  published: boolean;
  notes: string;
  /** Set by "Cancel class"; publishing again clears it. */
  cancelled?: boolean;
};

export type ScheduledClass = ClassInput & { id: string };

async function collection() {
  return getCollection<ClassInput>("classes");
}

export async function listClasses(): Promise<ScheduledClass[]> {
  const rows = await (await collection())
    .find()
    .sort({ startDate: 1, startTime: 1 })
    .toArray();
  return rows.map(({ _id, ...row }) => ({ ...row, id: _id.toString() }));
}

export async function findClass(id: string): Promise<ScheduledClass | null> {
  if (!ObjectId.isValid(id)) return null;
  const row = await (await collection()).findOne({ _id: new ObjectId(id) });
  if (!row) return null;
  const { _id, ...rest } = row;
  return { ...rest, id: _id.toString() };
}

export async function saveClass(input: ClassInput, id?: string) {
  const classes = await collection();
  if (id && ObjectId.isValid(id)) {
    await classes.updateOne({ _id: new ObjectId(id) }, { $set: input });
  } else {
    await classes.insertOne({ ...input });
  }
}

export async function deleteClass(id: string) {
  if (!ObjectId.isValid(id)) return;
  await (await collection()).deleteOne({ _id: new ObjectId(id) });
}

export async function setPublished(id: string, published: boolean) {
  if (!ObjectId.isValid(id)) return;
  await (await collection()).updateOne(
    { _id: new ObjectId(id) },
    { $set: published ? { published, cancelled: false } : { published } },
  );
}

export async function markCancelled(id: string) {
  if (!ObjectId.isValid(id)) return;
  await (await collection()).updateOne(
    { _id: new ObjectId(id) },
    { $set: { cancelled: true, published: false } },
  );
}
