"use client";
import classes from "./page.module.css";
import ImagePicker from "@/components/meals/image-picker";
import MealsFromSubmit from "@/components/meals/meals-form-submit";
import { shareMeal } from "@/lib/action";
import { useFormState } from "react-dom";

export default function ShareMealPage() {
  const [state, formState] = useFormState(shareMeal, { message: null });
  return (
    <>
      <header className={classes.header}>
        <h1>
          Share your <span className={classes.highlight}>favorite meal</span>
        </h1>
        <p>Or any other meal you feel like sharing!</p>
      </header>
      <main className={classes.main}>
        <form className={classes.form} action={formState}>
          <div className={classes.row}>
            <p>
              <label htmlFor="name">Your name</label>
              <input type="text" id="name" name="name" required />
            </p>
            <p>
              <label htmlFor="email">Your email</label>
              <input type="email" id="email" name="email" required />
            </p>
          </div>
          <p>
            <label htmlFor="title">Titlel</label>
            <input type="text" id="title" name="title" required />
          </p>
          <p>
            <label htmlFor="summary">Short summary</label>
            <input type="text" id="summary" name="summary" required />
          </p>
          <p>
            <label htmlFor="instructions">Instructions</label>
            <textarea
              rows="10"
              id="instructions"
              name="instructions"
              required
            />
          </p>
          <ImagePicker label="Your image" name="image" />
          <p className={classes.actions}>
            <MealsFromSubmit />
          </p>
          {state.message && <p className={classes.error}>{state.message}</p>}
        </form>
      </main>
    </>
  );
}
