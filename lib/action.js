"use server";
import { revalidatePath } from "next/cache.js";
import { saveMeal } from "./meals.js";
import { redirect } from "next/navigation";

function validateText(text) {
  return text === "" || text.trim() === "";
}
export async function shareMeal(prevState, formData) {
  const meal = {
    title: formData.get("title"),
    summary: formData.get("summary"),
    instructions: formData.get("instructions"),
    creator: formData.get("name"),
    creator_email: formData.get("email"),
    image: formData.get("image"),
  };
  if (
    validateText(meal.title) ||
    validateText(meal.summary) ||
    validateText(meal.instructions) ||
    validateText(meal.creator) ||
    validateText(meal.creator_email) ||
    !meal.creator_email.includes("@")
  ) {
    return {
      message: "Invalid input - all fields are required.",
    };
  }
  await saveMeal(meal);
  revalidatePath("/meals", "layout");
  redirect("/meals");
}
