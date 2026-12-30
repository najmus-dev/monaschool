import "server-only";
import { ObjectId } from "mongodb";
import { getCollection } from "./db";

export type Inquiry = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  /** The message plus any extra answers from the form. */
  details: string;
  handled: boolean;
  createdAt: Date;
};

export type Subscriber = {
  firstName: string;
  lastName: string;
  email: string;
  interest: string;
  createdAt: Date;
};

const inquiries = () => getCollection<Inquiry>("inquiries");
const subscribers = () => getCollection<Subscriber>("subscribers");

export async function addInquiry(inquiry: Omit<Inquiry, "handled" | "createdAt">) {
  await (await inquiries()).insertOne({ ...inquiry, handled: false, createdAt: new Date() });
}

export async function addSubscriber({ email, ...rest }: Omit<Subscriber, "createdAt">) {
  await (await subscribers()).updateOne(
    { email: email.toLowerCase() },
    { $set: rest, $setOnInsert: { email: email.toLowerCase(), createdAt: new Date() } },
    { upsert: true },
  );
}

export async function listInquiries() {
  const rows = await (await inquiries()).find().sort({ createdAt: -1 }).toArray();
  return rows.map(({ _id, ...row }) => ({ ...row, id: _id.toString() }));
}

export async function listSubscribers() {
  const rows = await (await subscribers()).find().sort({ createdAt: -1 }).toArray();
  return rows.map(({ _id, ...row }) => ({ ...row, id: _id.toString() }));
}

export async function setInquiryHandled(id: string, handled: boolean) {
  if (!ObjectId.isValid(id)) return;
  await (await inquiries()).updateOne({ _id: new ObjectId(id) }, { $set: { handled } });
}

export async function deleteInquiry(id: string) {
  if (!ObjectId.isValid(id)) return;
  await (await inquiries()).deleteOne({ _id: new ObjectId(id) });
}

export async function deleteSubscriber(id: string) {
  if (!ObjectId.isValid(id)) return;
  await (await subscribers()).deleteOne({ _id: new ObjectId(id) });
}
