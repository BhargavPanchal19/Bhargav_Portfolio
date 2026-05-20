import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getFirestoreDb } from "@/lib/firebase";

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

const COLLECTION =
  import.meta.env.VITE_FIREBASE_CONTACT_COLLECTION ?? "contactMessages";

export async function submitContactMessage(
  payload: ContactPayload,
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) {
    throw new Error(
      "Firebase is not configured. Add VITE_FIREBASE_* keys to artifacts/portfolio/.env",
    );
  }

  await addDoc(collection(db, COLLECTION), {
    name: payload.name.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
    createdAt: serverTimestamp(),
  });
}
