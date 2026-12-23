import type { JSX } from "solid-js";
import { DISCORD, SIGN_UP_URL } from "~/lib/site";
import { appUrl } from "~/lib/track";

/**
 * The page's two calls to action, written once.
 *
 * WHY "TRY FREE". Anyone can sign up, and the Free plan behind the button
 * costs nothing and asks for no card, so the label is a promise the next
 * screen keeps. The paid cards in Pricing say "Get started" instead: they
 * are free during the beta too, but not a trial that turns into a bill, and
 * "Try free" on a card with a price on it reads as one.
 *
 * WHY JUST "DISCORD". Naming the place says where the button goes before it
 * is pressed. The accessible name spells it out for screen readers.
 *
 * The umami events are `signup-*` and `discord-*`. `signup-*` replaced
 * `waitlist-*` when sign-up opened: the click now starts an account, so
 * the two are different numbers and must not be read as one line.
 */

type CtaProps = {
  /** The pill class and its padding (`cta …` or `cta-ghost …`). */
  class: string;
  /** The umami event, e.g. `signup-hero`. */
  event: string;
  /** Wording override; the default is the page-wide label. */
  children?: JSX.Element;
};

/** The sign-up button. `plan` is the slug of the card it sits on: the app
 *  keeps it through sign-up and marks that plan on its own plan screen
 *  (radious-web's plan-hint.ts). It chooses nothing for anyone. */
export function TryFreeLink(props: CtaProps & { plan?: string }): JSX.Element {
  return (
    <a
      href={appUrl(SIGN_UP_URL, props.plan ? { plan: props.plan } : undefined)}
      class={props.class}
      data-umami-event={props.event}
    >
      {props.children ?? "Try free"}
    </a>
  );
}

/** The Discord button: plain "Discord". */
export function DiscordLink(props: CtaProps): JSX.Element {
  return (
    <a
      href={DISCORD}
      rel="noopener"
      class={props.class}
      data-umami-event={props.event}
      aria-label="Join the Radious Discord"
      title="Join the Radious Discord"
    >
      {props.children ?? "Discord"}
    </a>
  );
}
