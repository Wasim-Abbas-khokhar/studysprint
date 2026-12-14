import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Server-only data access. The secret key never reaches the browser:
// "server-only" makes the build fail if a client component imports this file.

export type Deck = { id: string; name: string; created_at: string };
export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

const CARD_COLUMNS = "id, deck_id, front, back, box, created_at";

let client: SupabaseClient | null = null;

function supabase(): SupabaseClient {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY must be set (see env.example)");
  }
  client ??= createClient(url, key, { auth: { persistSession: false } });
  return client;
}

function check<T>(data: T | null, error: { message: string } | null): T {
  if (error) throw new Error(`Database error: ${error.message}`);
  return data as T;
}

export async function listDecks(): Promise<Deck[]> {
  const { data, error } = await supabase()
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: false });
  return check(data, error);
}

export async function createDeck(name: string): Promise<Deck> {
  const { data, error } = await supabase()
    .from("decks")
    .insert({ name })
    .select("id, name, created_at")
    .single();
  return check(data, error);
}

export async function getDeck(id: string): Promise<Deck | null> {
  const { data, error } = await supabase()
    .from("decks")
    .select("id, name, created_at")
    .eq("id", id)
    .maybeSingle();
  return check(data, error);
}

export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await supabase()
    .from("cards")
    .select(CARD_COLUMNS)
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  return check(data, error);
}

export async function addCard(deckId: string, front: string, back: string): Promise<Card> {
  const { data, error } = await supabase()
    .from("cards")
    .insert({ deck_id: deckId, front, back })
    .select(CARD_COLUMNS)
    .single();
  return check(data, error);
}

export async function getCard(id: string): Promise<Card | null> {
  const { data, error } = await supabase().from("cards").select(CARD_COLUMNS).eq("id", id).maybeSingle();
  return check(data, error);
}

export async function setCardBox(id: string, box: number): Promise<void> {
  const { error } = await supabase().from("cards").update({ box }).eq("id", id);
  check(null, error);
}
