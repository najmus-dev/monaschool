import "server-only";
import { ObjectId } from "mongodb";
import type { LiveFormat } from "./class-options";
import { findClass, listClasses, type ScheduledClass } from "./classes";
import type { Status } from "./crm-options";
import { getCollection } from "./db";
import { floridaToday } from "./format-date";

/** A signup. No card or bank details are ever stored. */
export type RegistrationInput = {
  classId: string;
  courseSlug: string;
  format: LiveFormat;
  startDate: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  price: number;
  status: Status;
  source: "website" | "admin";
  paymentMethod: string;
  amountPaid: number;
  paidOn: string; // YYYY-MM-DD
  bookStatus: string;
  adminNotes: string;
  acknowledgedPolicyAt: Date | null;
  createdAt: Date;
};

export type Registration = RegistrationInput & { id: string };

/** What the public may see: no Zoom link and no private notes. */
export type OpenClass = Omit<ScheduledClass, "zoomLink" | "notes" | "published"> & {
  seatsLeft: number;
};

async function collection() {
  return getCollection<RegistrationInput>("registrations");
}

const holdsSeat = { status: { $ne: "cancelled" as const } };

async function toOpenClass(item: ScheduledClass): Promise<OpenClass> {
  const taken = await (await collection()).countDocuments({ classId: item.id, ...holdsSeat });
  // List the public fields one by one so private ones are never sent by accident.
  const { id, courseSlug, format, startDate, endDate, startTime, endTime, location, seats, price } = item;
  return {
    id, courseSlug, format, startDate, endDate, startTime, endTime, location, seats, price,
    seatsLeft: Math.max(0, seats - taken),
  };
}

const isOpen = (item: ScheduledClass) =>
  item.published && item.startDate >= floridaToday();

/** Published future classes, for one course or all of them. */
export async function listOpenClasses(courseSlug?: string): Promise<OpenClass[]> {
  const classes = (await listClasses()).filter(
    (item) => (!courseSlug || item.courseSlug === courseSlug) && isOpen(item),
  );
  return Promise.all(classes.map(toOpenClass));
}

export async function findOpenClass(id: string): Promise<OpenClass | null> {
  const item = await findClass(id);
  return item && isOpen(item) ? toOpenClass(item) : null;
}

const toRegistration = ({ _id, ...row }: RegistrationInput & { _id: ObjectId }): Registration => ({
  ...row,
  id: _id.toString(),
});

export async function listRegistrations(filter: { email?: string } = {}) {
  const rows = await (await collection()).find(filter).sort({ createdAt: -1 }).toArray();
  return rows.map(toRegistration);
}

export async function findRegistration(id: string) {
  if (!ObjectId.isValid(id)) return null;
  const row = await (await collection()).findOne({ _id: new ObjectId(id) });
  return row ? toRegistration(row) : null;
}

export async function hasRegistered(classId: string, email: string) {
  return Boolean(await (await collection()).findOne({ classId, email, ...holdsSeat }));
}

export async function addRegistration(registration: RegistrationInput) {
  const result = await (await collection()).insertOne({ ...registration });
  return result.insertedId.toString();
}

export async function updateRegistration(id: string, changes: Partial<RegistrationInput>) {
  if (!ObjectId.isValid(id)) return;
  await (await collection()).updateOne({ _id: new ObjectId(id) }, { $set: changes });
}

export async function updateContact(email: string, name: string, phone: string) {
  await (await collection()).updateMany({ email }, { $set: { name, phone } });
}

export async function deleteRegistration(id: string) {
  if (!ObjectId.isValid(id)) return;
  await (await collection()).deleteOne({ _id: new ObjectId(id) });
}
